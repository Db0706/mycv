// Optional email notification for a new application, sent through Resend's
// HTTP API when RESEND_API_KEY and VENTURES_NOTIFY_TO are set. The email holds
// only the application ID and a link to the private review page, never the
// applicant's answers. A failure is recorded on the application (visible on
// the review page) and never affects the stored application.

import type { VenturesStore } from './store';

export function notifyConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.VENTURES_NOTIFY_TO);
}

export async function notifyNewApplication(
  store: VenturesStore,
  app: { id: string; createdAt: string },
  reviewUrl: string,
): Promise<void> {
  if (!notifyConfigured()) {
    await store.setNotify(app.id, 'not_configured', null);
    return;
  }

  let error: string | null = null;
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `venture-application-${app.id}`,
      },
      body: JSON.stringify({
        from: process.env.VENTURES_NOTIFY_FROM || 'Dev10 Ventures <onboarding@resend.dev>',
        to: process.env.VENTURES_NOTIFY_TO!.split(',').map((s) => s.trim()).filter(Boolean),
        subject: 'New Dev10 Ventures application',
        text: `A new application arrived (${app.id}, ${app.createdAt}).\n\nReview it here: ${reviewUrl}\n`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) error = `Email provider returned HTTP ${res.status}`;
  } catch (err) {
    error = err instanceof Error && err.name === 'TimeoutError' ? 'Email provider timed out' : 'Email request failed';
  }

  if (error) console.error(`[ventures] notification failed for ${app.id}: ${error}`);
  await store.setNotify(app.id, error ? 'failed' : 'sent', error);
}
