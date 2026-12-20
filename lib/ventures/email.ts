// Sends each venture application straight to Dean's inbox through Resend's
// HTTP API. Nothing is stored by the website: the email is the only copy.
//
// Settings: RESEND_API_KEY and VENTURES_NOTIFY_TO are required.
// VENTURES_NOTIFY_FROM is optional; without it Resend's shared sender is used,
// which can only deliver to the email address that owns the Resend account.

import { FIELDS, type CleanApplication } from './fields';

export function emailConfigError(): string | null {
  const missing = ['RESEND_API_KEY', 'VENTURES_NOTIFY_TO'].filter((k) => !process.env[k]);
  return missing.length ? `Application email is not configured: set ${missing.join(' and ')}.` : null;
}

function section(label: string, value: string | null | undefined): string {
  return `${label}\n${value && value.trim() ? value : '(not given)'}`;
}

export function applicationEmail(app: CleanApplication) {
  const who = app.company ? `${app.name} (${app.company})` : app.name;
  const text = [
    `New Dev10 Ventures application from ${who}.`,
    `Reply to this email to answer ${app.name} directly.`,
    '',
    '— THE OPPORTUNITY —',
    section(FIELDS.name.label, app.name),
    section(FIELDS.email.label, app.email),
    section(FIELDS.company.label, app.company),
    section(FIELDS.idea.label, app.idea),
    section(FIELDS.productUrl.label, app.productUrl),
    '',
    '— THE PROOF —',
    section(FIELDS.proof.label, app.proof),
    section(FIELDS.proofLinks.label, app.proofLinks.join('\n')),
    section(FIELDS.firstCustomers.label, app.firstCustomers),
    '',
    '— WHO RUNS IT —',
    section(FIELDS.operator.label, app.operator),
    section(FIELDS.weeklyHours.label, app.weeklyHours),
    section(FIELDS.twoWeekTest.label, app.twoWeekTest),
    '',
    'They confirmed they understand this is a selective venture partnership with a proposed 50/50 profit split, and that terms are agreed before any work begins.',
  ].join('\n\n').replace(/\n{3,}/g, '\n\n');

  return { subject: `Dev10 Ventures application: ${who}`.slice(0, 200), text };
}

export type SendResult = { ok: true } | { ok: false; error: string };

/**
 * Sends one application. `clientKey` is the browser's per-application key: it
 * doubles as Resend's idempotency key, so a retry of the same application
 * (double tap, lost response) never sends Dean a second email.
 */
export async function sendApplicationEmail(app: CleanApplication, clientKey: string): Promise<SendResult> {
  const { subject, text } = applicationEmail(app);
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `venture-application-${clientKey}`,
      },
      body: JSON.stringify({
        from: process.env.VENTURES_NOTIFY_FROM || 'Dev10 Ventures <onboarding@resend.dev>',
        to: process.env.VENTURES_NOTIFY_TO!.split(',').map((s) => s.trim()).filter(Boolean),
        reply_to: app.email,
        subject,
        text,
      }),
      signal: AbortSignal.timeout(15_000),
    });
    // 409: Resend already has (or is sending) an email with this idempotency
    // key, so this application has already gone out.
    if (res.ok || res.status === 409) return { ok: true };
    return { ok: false, error: `Email provider returned HTTP ${res.status}` };
  } catch (err) {
    return { ok: false, error: err instanceof Error && err.name === 'TimeoutError' ? 'Email provider timed out' : 'Email request failed' };
  }
}
