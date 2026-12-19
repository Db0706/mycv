// Private review page for Dev10 Ventures applications.
// Protected by HTTP Basic auth in middleware.ts (password: VENTURES_REVIEW_PASS).

import type { Metadata } from 'next';
import { FIELDS } from '@/lib/ventures/fields';
import { getStore, storeConfigError, REVIEW_STATUSES, type ReviewStatus, type StoredApplication } from '@/lib/ventures/store';
import { notifyConfigured } from '@/lib/ventures/notify';
import styles from '../ventures.module.css';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Ventures review',
  robots: { index: false, follow: false },
};

const LABELS: Record<ReviewStatus, string> = { new: 'New', shortlist: 'Shortlist', pass: 'Pass' };

const ANSWERS: { key: keyof StoredApplication; label: string }[] = [
  { key: 'idea', label: FIELDS.idea.label },
  { key: 'proof', label: FIELDS.proof.label },
  { key: 'firstCustomers', label: FIELDS.firstCustomers.label },
  { key: 'operator', label: FIELDS.operator.label },
  { key: 'weeklyHours', label: FIELDS.weeklyHours.label },
  { key: 'twoWeekTest', label: FIELDS.twoWeekTest.label },
];

function formatDate(iso: string) {
  return new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/London' }).format(new Date(iso));
}

function ExternalLink({ href }: { href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer nofollow">
      {href}
    </a>
  );
}

export default async function ReviewPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status: statusParam } = await searchParams;
  const filter = REVIEW_STATUSES.includes(statusParam as ReviewStatus) ? (statusParam as ReviewStatus) : 'all';

  const store = getStore();
  let apps: StoredApplication[] = [];
  let loadError = false;
  if (store) {
    try {
      apps = await store.list();
    } catch (err) {
      loadError = true;
      console.error(`[ventures] review list failed: ${err instanceof Error ? err.message : 'unknown error'}`);
    }
  }

  const counts = { all: apps.length, new: 0, shortlist: 0, pass: 0 } as Record<ReviewStatus | 'all', number>;
  for (const a of apps) counts[a.status] += 1;
  const shown = filter === 'all' ? apps : apps.filter((a) => a.status === filter);
  const failedNotifications = apps.filter((a) => a.notifyStatus === 'failed').length;

  return (
    <div className={styles.page}>
      <style>{`html, body { background: #0a0a0a; }`}</style>
      <main className={styles.reviewMain}>
        <div className={styles.reviewTop}>
          <h1>Ventures applications</h1>
          <nav className={styles.filters} aria-label="Filter by status">
            {(['all', ...REVIEW_STATUSES] as const).map((s) => (
              <a
                key={s}
                href={s === 'all' ? '/ventures/review' : `/ventures/review?status=${s}`}
                className={styles.filter}
                aria-current={filter === s ? 'page' : undefined}
              >
                {s === 'all' ? 'All' : LABELS[s]} ({counts[s]})
              </a>
            ))}
          </nav>
        </div>

        {!store && (
          <p className={styles.notice} data-tone="warn">
            {storeConfigError()}
          </p>
        )}
        {store?.kind === 'local' && (
          <p className={styles.notice}>
            Development mode: applications are stored in <code>.data/venture-applications.json</code>, not Supabase.
          </p>
        )}
        {loadError && (
          <p className={styles.notice} data-tone="warn">
            Couldn’t load applications from the database. Check the server logs and Supabase settings.
          </p>
        )}
        {failedNotifications > 0 && (
          <p className={styles.notice} data-tone="warn">
            {failedNotifications} notification email{failedNotifications === 1 ? '' : 's'} failed to send. The
            applications are saved and listed below.
          </p>
        )}
        {store && !notifyConfigured() && (
          <p className={styles.notice}>Email notifications are off (RESEND_API_KEY and VENTURES_NOTIFY_TO aren’t set).</p>
        )}

        <details className={styles.rubric}>
          <summary>Review rubric</summary>
          <ol>
            <li>Can this person reach the proposed buyer today?</li>
            <li>Have they personally demonstrated sales, growth or delivery, and can they explain their role?</li>
            <li>Does their plan for the first 10 paying customers make commercial sense?</li>
            <li>Is someone clearly accountable for running the business?</li>
            <li>Can they test demand before Dev10 spends time building?</li>
          </ol>
          <p>Follower count, pitch polish and team size are context, not criteria.</p>
        </details>

        {shown.length === 0 && store && !loadError && <p className={styles.notice}>No applications here yet.</p>}

        {shown.map((a) => (
          <article key={a.id} id={`app-${a.id}`} className={styles.appCard}>
            <div className={styles.appHead}>
              <div>
                <h2>
                  {a.name}
                  {a.company ? ` · ${a.company}` : ''}
                </h2>
                <p className={styles.meta}>
                  <a href={`mailto:${a.email}`}>{a.email}</a> · {formatDate(a.createdAt)} · ID {a.id}
                  {a.reviewedAt ? ` · updated ${formatDate(a.reviewedAt)}` : ''}
                  {a.notifyStatus === 'failed' ? ` · email failed: ${a.notifyError ?? 'unknown error'}` : ''}
                </p>
              </div>
              <span className={styles.status} data-status={a.status}>
                {LABELS[a.status]}
              </span>
            </div>

            <dl className={styles.answers}>
              {ANSWERS.map(({ key, label }) => (
                <div key={key}>
                  <dt>{label}</dt>
                  <dd>{String(a[key] ?? '')}</dd>
                </div>
              ))}
              {(a.productUrl || a.proofLinks.length > 0) && (
                <div>
                  <dt>Links</dt>
                  <dd>
                    {[a.productUrl, ...a.proofLinks].filter(Boolean).map((href, i) => (
                      <span key={href as string}>
                        {i > 0 && <br />}
                        <ExternalLink href={href as string} />
                      </span>
                    ))}
                  </dd>
                </div>
              )}
            </dl>

            <form method="post" action="/api/ventures/review/status" className={styles.statusForm}>
              <input type="hidden" name="id" value={a.id} />
              <input type="hidden" name="filter" value={filter} />
              <span>Mark as</span>
              {REVIEW_STATUSES.map((s) => (
                <button key={s} type="submit" name="status" value={s} className={styles.statusButton} aria-pressed={a.status === s}>
                  {LABELS[s]}
                </button>
              ))}
            </form>
          </article>
        ))}
      </main>
    </div>
  );
}
