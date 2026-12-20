// Updates an application's review status from the private review page.
// Protected by HTTP Basic auth in middleware.ts, like the review page itself.

import { NextResponse } from 'next/server';
import { UUID_RE } from '@/lib/ventures/fields';
import { getStore, REVIEW_STATUSES, type ReviewStatus } from '@/lib/ventures/store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function isSameOrigin(req: Request): boolean {
  const site = req.headers.get('sec-fetch-site');
  if (site) return site === 'same-origin';
  const origin = req.headers.get('origin');
  const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host');
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  // Browsers resend Basic-auth credentials on cross-site form posts, so only
  // accept posts that come from this site's own pages: the browser says so in
  // Sec-Fetch-Site, or (older browsers) the Origin matches this host.
  if (!isSameOrigin(req)) return new NextResponse('Forbidden', { status: 403 });

  const form = await req.formData();
  const id = String(form.get('id') ?? '');
  const status = String(form.get('status') ?? '') as ReviewStatus;
  const filter = String(form.get('filter') ?? 'all');
  if (!UUID_RE.test(id) || !REVIEW_STATUSES.includes(status)) {
    return new NextResponse('Bad request', { status: 400 });
  }

  const store = getStore();
  if (!store) return new NextResponse('Application storage is not configured', { status: 503 });

  try {
    const updated = await store.setStatus(id, status);
    if (!updated) return new NextResponse('Application not found', { status: 404 });
  } catch (err) {
    console.error(`[ventures] status update failed: ${err instanceof Error ? err.message : 'unknown error'}`);
    return new NextResponse('Could not update the application. Go back and try again.', { status: 500 });
  }

  const back = new URL('/ventures/review', req.url);
  if (REVIEW_STATUSES.includes(filter as ReviewStatus)) back.searchParams.set('status', filter);
  back.hash = `app-${id}`;
  return NextResponse.redirect(back, 303);
}
