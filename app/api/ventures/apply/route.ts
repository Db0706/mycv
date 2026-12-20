import { NextResponse } from 'next/server';
import { createHash, randomBytes } from 'crypto';
import { parseApplication, UUID_RE } from '@/lib/ventures/fields';
import { emailConfigError, sendApplicationEmail, type SendResult } from '@/lib/ventures/email';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BODY_BYTES = 40_000;
/** Faster than any person can fill in three steps; quicker submissions are bots. */
const MIN_FILL_MS = 5_000;
const RATE_LIMIT = { max: 5, windowMs: 60 * 60 * 1000 };

// Nothing is stored, so spam limits and duplicate handling live in this
// server instance's memory only. They reset on redeploys and aren't shared
// between instances; Resend's idempotency key is the backstop for duplicates.
const SALT = randomBytes(16).toString('hex');
const recentByIp = new Map<string, number[]>();
const sentKeys = new Map<string, number>();
const inFlight = new Map<string, Promise<SendResult>>();

function reply(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
}

function clientIp(req: Request): string | null {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim() || null;
  return req.headers.get('x-real-ip');
}

function prune(now: number) {
  for (const [ip, times] of recentByIp) {
    const kept = times.filter((t) => now - t < RATE_LIMIT.windowMs);
    if (kept.length) recentByIp.set(ip, kept);
    else recentByIp.delete(ip);
  }
  for (const [key, t] of sentKeys) if (now - t > 24 * 60 * 60 * 1000) sentKeys.delete(key);
}

export async function POST(req: Request) {
  const declared = Number(req.headers.get('content-length') || 0);
  if (declared > MAX_BODY_BYTES) return reply({ error: 'too_large' }, 413);

  let body: unknown;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY_BYTES) return reply({ error: 'too_large' }, 413);
    body = JSON.parse(raw);
  } catch {
    return reply({ error: 'bad_request' }, 400);
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return reply({ error: 'bad_request' }, 400);
  const input = body as Record<string, unknown>;

  // Spam: a hidden field people never see, and a minimum time to fill the form.
  // Bots get an ordinary-looking success so they don't learn to adapt; nothing is sent.
  const startedAt = Number(input.startedAt);
  const tooFast = !Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS;
  if ((typeof input.website === 'string' && input.website.trim() !== '') || tooFast) {
    return reply({ ok: true });
  }

  const clientKey = typeof input.clientKey === 'string' ? input.clientKey.toLowerCase() : '';
  if (!UUID_RE.test(clientKey)) return reply({ error: 'bad_request' }, 400);

  const parsed = parseApplication(input);
  if (!parsed.ok) return reply({ error: 'invalid', errors: parsed.errors }, 422);

  const configError = emailConfigError();
  if (configError) {
    console.error(`[ventures] ${configError}`);
    return reply({ error: 'not_configured' }, 503);
  }

  // A retry of an application that already went out gets the same success
  // back, and never counts against the limit.
  if (sentKeys.has(clientKey)) return reply({ ok: true });

  let sending = inFlight.get(clientKey);
  if (!sending) {
    const now = Date.now();
    prune(now);
    const ip = clientIp(req);
    const ipKey = ip ? createHash('sha256').update(`${SALT}:${ip}`).digest('hex') : null;
    if (ipKey && (recentByIp.get(ipKey)?.length ?? 0) >= RATE_LIMIT.max) {
      return reply({ error: 'rate_limited' }, 429);
    }

    sending = sendApplicationEmail(parsed.value, clientKey);
    inFlight.set(clientKey, sending);
    try {
      const result = await sending;
      if (result.ok) {
        sentKeys.set(clientKey, Date.now());
        if (ipKey) recentByIp.set(ipKey, [...(recentByIp.get(ipKey) ?? []), Date.now()]);
      } else {
        // Only the provider's status: never the applicant's answers.
        console.error(`[ventures] application email failed: ${result.error}`);
      }
    } finally {
      inFlight.delete(clientKey);
    }
  }

  const result = await sending;
  return result.ok ? reply({ ok: true }) : reply({ error: 'send_failed' }, 502);
}
