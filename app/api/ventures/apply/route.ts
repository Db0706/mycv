import { NextResponse, after } from 'next/server';
import { createHash } from 'crypto';
import { parseApplication, UUID_RE } from '@/lib/ventures/fields';
import { getStore, storeConfigError } from '@/lib/ventures/store';
import { notifyNewApplication } from '@/lib/ventures/notify';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BODY_BYTES = 40_000;
/** Faster than any person can fill in three steps; quicker submissions are bots. */
const MIN_FILL_MS = 5_000;
const RATE_LIMIT = { max: 5, windowMs: 60 * 60 * 1000 };

function reply(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
}

function clientIp(req: Request): string | null {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim() || null;
  return req.headers.get('x-real-ip');
}

function hashIp(ip: string | null): string | null {
  if (!ip) return null;
  const salt = process.env.VENTURES_IP_SALT || process.env.SUPABASE_SERVICE_ROLE_KEY || 'dev10-ventures-local';
  return createHash('sha256').update(`${salt}:${ip}`).digest('hex');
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
  // Bots get an ordinary-looking success so they don't learn to adapt; nothing is stored.
  const startedAt = Number(input.startedAt);
  const tooFast = !Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS;
  if ((typeof input.website === 'string' && input.website.trim() !== '') || tooFast) {
    return reply({ ok: true });
  }

  const clientKey = typeof input.clientKey === 'string' ? input.clientKey.toLowerCase() : '';
  if (!UUID_RE.test(clientKey)) return reply({ error: 'bad_request' }, 400);

  const parsed = parseApplication(input);
  if (!parsed.ok) return reply({ error: 'invalid', errors: parsed.errors }, 422);

  const store = getStore();
  if (!store) {
    console.error(`[ventures] ${storeConfigError()}`);
    return reply({ error: 'not_configured' }, 503);
  }

  try {
    // A retry of an application that was already saved (double tap, lost
    // response) gets the same success back, and never counts against the limit.
    const existing = await store.getByClientKey(clientKey);
    if (existing) return reply({ ok: true, id: existing.id });

    const ipHash = hashIp(clientIp(req));
    if (ipHash) {
      const since = new Date(Date.now() - RATE_LIMIT.windowMs).toISOString();
      if ((await store.countSince(ipHash, since)) >= RATE_LIMIT.max) return reply({ error: 'rate_limited' }, 429);
    }

    const { app, created } = await store.insertOnce({ ...parsed.value, clientKey, ipHash });

    if (created) {
      const reviewUrl = new URL('/ventures/review', process.env.VENTURES_REVIEW_ORIGIN || req.url).toString();
      after(async () => {
        try {
          await notifyNewApplication(store, app, reviewUrl);
        } catch {
          console.error(`[ventures] could not record notification status for ${app.id}`);
        }
      });
    }

    return reply({ ok: true, id: app.id });
  } catch (err) {
    console.error(`[ventures] save failed: ${err instanceof Error ? err.message : 'unknown error'}`);
    return reply({ error: 'save_failed' }, 500);
  }
}
