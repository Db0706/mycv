import type { ReactNode } from 'react';
import styles from './ventures.module.css';

export const CONTACT = 'contact@deandev10.info';

/** "Dev¹⁰": the brand is written as a power of ten. */
export function Dev10() {
  return (
    <>
      Dev<sup className={styles.ten}>10</sup>
    </>
  );
}

type Links = { overview: string; apply: string; mainSite: string };

export function Shell({ links, nav, children }: { links: Links; nav: ReactNode; children: ReactNode }) {
  return (
    <div className={styles.page}>
      <style>{`html, body { background: #0a0a0a; }`}</style>
      <a href="#content" className={styles.skip}>
        Skip to content
      </a>
      <header className={styles.header}>
        <div className={`${styles.container} ${styles.headerInner}`}>
          <a href={links.overview} className={styles.wordmark}>
            <span className={styles.mark} aria-hidden="true" />
            <span>
              <Dev10 /> Ventures
            </span>
          </a>
          {nav}
        </div>
      </header>
      <div id="content">{children}</div>
      <footer className={styles.footer}>
        <div className={`${styles.container} ${styles.footerInner}`}>
          <span>
            © 2026 <Dev10 /> Studios
          </span>
          <nav aria-label="Footer" className={styles.footerLinks}>
            <a href={`mailto:${CONTACT}`}>{CONTACT}</a>
            <a href={links.mainSite}>deandev10.info</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
