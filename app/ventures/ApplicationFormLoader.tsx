'use client';

import dynamic from 'next/dynamic';
import styles from './ventures.module.css';

// The form restores unfinished answers from sessionStorage, which only exists
// in the browser, so it isn't server-rendered.
const ApplicationForm = dynamic(() => import('./ApplicationForm'), {
  ssr: false,
  loading: () => (
    <div className={styles.formWrap} style={{ minHeight: 560 }} aria-busy="true">
      <p className={styles.progressText}>Loading the application form…</p>
    </div>
  ),
});

export default function ApplicationFormLoader() {
  return <ApplicationForm />;
}
