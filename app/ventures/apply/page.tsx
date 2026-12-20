import type { Metadata } from 'next';
import { SHARE_IMAGE, ventureLinks, ventureOrigin } from '@/lib/ventures/links';
import ApplicationForm from '../ApplicationFormLoader';
import { CONTACT, Shell } from '../chrome';
import styles from '../ventures.module.css';

export async function generateMetadata(): Promise<Metadata> {
  const origin = await ventureOrigin();
  const url = origin.includes('ventures.') ? `${origin}/apply` : `${origin}/ventures/apply`;
  const description = 'Apply to partner with Dev10 Studios. Three short steps, about ten minutes.';
  return {
    metadataBase: new URL(origin),
    title: 'Apply to partner · Dev10 Ventures',
    description,
    openGraph: { title: 'Apply to partner · Dev10 Ventures', description, url, siteName: 'Dev10 Studios', type: 'website', images: [SHARE_IMAGE] },
    twitter: { card: 'summary_large_image', title: 'Apply to partner · Dev10 Ventures', description, images: [SHARE_IMAGE.url] },
    alternates: { canonical: url },
  };
}

export default async function ApplyPage() {
  const links = await ventureLinks();

  const nav = (
    <nav aria-label="Main" className={styles.nav}>
      <a href={links.overview} className={styles.backLink}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 12H5M11 18l-6-6 6-6" />
        </svg>
        Overview
      </a>
    </nav>
  );

  return (
    <Shell links={links} nav={nav}>
      <main className={`${styles.container} ${styles.applyLayout}`}>
        <aside className={styles.applyAside}>
          <h1 className={styles.applyTitle}>Apply to partner</h1>
          <p className={styles.applyLede}>
            Three short steps, about ten minutes. Your answers are kept in this tab as you go, so you can step back and
            forth freely.
          </p>
        </aside>

        <section className={styles.applyMain} aria-label="Application">
          <ApplicationForm />
        </section>

        <aside className={styles.applyDetails} aria-label="At a glance">
          <dl className={styles.glance}>
            <div>
              <dt>Profit split</dt>
              <dd>Proposed 50/50, after agreed costs</dd>
            </div>
            <div>
              <dt>Development fee</dt>
              <dd>None for selected partnerships</dd>
            </div>
            <div>
              <dt>What happens next</dt>
              <dd>Dean reads every application and gets in touch when there’s a fit.</dd>
            </div>
          </dl>

          <p className={styles.asideNote}>
            Questions first? Email <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
          </p>
        </aside>
      </main>
    </Shell>
  );
}
