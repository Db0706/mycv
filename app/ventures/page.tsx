import type { Metadata } from 'next';
import { headers } from 'next/headers';
import ApplicationForm from './ApplicationFormLoader';
import styles from './ventures.module.css';

export const metadata: Metadata = {
  title: 'Dev10 Ventures: you bring the market, we build the app',
  description:
    'Dev10 Studios partners with people who can reach customers and want to run a consumer app business. We lead the build, you lead growth. Proposed 50/50 profit split, no upfront development fee for selected partnerships.',
  openGraph: {
    title: 'Dev10 Ventures',
    description: 'You bring the market. We build the app. A venture partnership programme from Dev10 Studios.',
    url: 'https://ventures.deandev10.info',
    siteName: 'Dev10 Studios',
    type: 'website',
  },
  alternates: { canonical: 'https://ventures.deandev10.info' },
};

const MAIN_SITE = 'https://www.deandev10.info';

export default async function VenturesPage() {
  // On ventures.deandev10.info, "/" is this page, so links back to the main
  // portfolio must point at the main domain.
  const host = ((await headers()).get('host') ?? '').toLowerCase();
  const home = host.startsWith('ventures.') ? MAIN_SITE : '';

  return (
    <div className={styles.page}>
      <style>{`html, body { background: #0a0a0a; }`}</style>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a href={home || '/'} className={styles.logo}>
            {'// Dean Dev'}
            <sup>10</sup>
          </a>
          <a href="#apply" className={styles.headerLink}>
            Apply
          </a>
        </div>
      </header>

      <main className={styles.main}>
        <p className={styles.eyebrow}>
          Dev10 Ventures <span>· by Dev10 Studios</span>
        </p>
        <h1 className={styles.headline}>
          You bring the market. <em>We build the app.</em>
        </h1>
        <p className={styles.lede}>
          Dev10 Studios partners with people who know how to reach customers and want to run a consumer app business.
          We lead the build. You lead growth and operations. We work towards a 50/50 profit split, with no upfront
          development fee for selected partnerships.
        </p>
        <div className={styles.ctaRow}>
          <a href="#apply" className={styles.cta}>
            Apply to partner
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
          </a>
          <span className={styles.ctaNote}>Applications are always open.</span>
        </div>
        <p className={styles.builtBy}>
          Built by Dev10: <a href={`${home}/projects/slops`}>SLOPS</a>,{' '}
          <a href={`${home}/projects/how-we-met`}>How We Met</a> and{' '}
          <a href={`${home}/projects/split-room`}>Split Room</a> are live, and{' '}
          <a href={`${home}/projects/scrolly`}>Scrolly</a> grew to 40k+ users.
        </p>

        <section className={styles.section} aria-labelledby="strong-application">
          <h2 id="strong-application" className={styles.h2}>
            What makes a strong application
          </h2>
          <p className={styles.sectionIntro}>
            We back people who already have a way to reach buyers, not just an idea. Show us three things.
          </p>
          <ul className={styles.points}>
            <li className={styles.point}>
              <h3>Who will buy it</h3>
              <p>
                A specific customer and why they’d pay. “Busy parents” is a category. “Parents at the 14 nurseries I
                already supply” is a buyer.
              </p>
            </li>
            <li className={styles.point}>
              <h3>What you’ve already sold or grown</h3>
              <p>One result you were personally responsible for, ideally with a number. It can come from another business or project.</p>
            </li>
            <li className={styles.point}>
              <h3>How you’ll get it in front of them</h3>
              <p>The channel you already have and the first offer you’d put in front of it.</p>
            </li>
          </ul>
          <div className={styles.example}>
            <p className={styles.exampleLabel}>Useful proof looks like this</p>
            <blockquote>
              “I run a paid community of 300 dog groomers. Most of them pay for a booking spreadsheet template because
              no app fits how they work.”
            </blockquote>
            <p className={styles.exampleNote}>A buyer, a channel and evidence they already pay, in two sentences.</p>
          </div>
          <p className={styles.smallPrint}>You don’t need a pitch deck, a big following or a team.</p>
        </section>

        <section className={styles.section} aria-labelledby="terms">
          <h2 id="terms" className={styles.h2}>
            The terms
          </h2>
          <div className={styles.roles}>
            <div className={styles.role}>
              <p className={styles.roleLabel}>You</p>
              <ul>
                <li>Bring the opportunity and validate demand</li>
                <li>Lead distribution and growth</li>
                <li>Run the business after launch</li>
              </ul>
            </div>
            <div className={styles.role}>
              <p className={styles.roleLabel}>Dev10</p>
              <ul>
                <li>Lead product design</li>
                <li>Lead engineering</li>
                <li>Build and launch the app with you</li>
              </ul>
            </div>
          </div>
          <ul className={styles.terms}>
            <li>
              <span>
                <strong>No upfront development fee</strong> for selected partnerships.
              </span>
            </li>
            <li>
              <span>
                <strong>A proposed 50/50 profit split</strong> after agreed costs.
              </span>
            </li>
            <li>
              <span>Ownership, costs and ongoing responsibilities are agreed by both sides before work starts.</span>
            </li>
            <li>
              <span>Solo operators and teams are welcome, with a fresh idea, a validated concept or an existing product.</span>
            </li>
            <li>
              <span>Applications stay open. Dean reviews them and reaches out when there’s a fit.</span>
            </li>
          </ul>
        </section>

        <section id="apply" className={styles.section} aria-labelledby="apply-heading" style={{ scrollMarginTop: '80px' }}>
          <h2 id="apply-heading" className={styles.h2}>
            Apply to partner
          </h2>
          <p className={styles.sectionIntro}>Three short steps, about ten minutes. No account or pitch deck needed.</p>
          <ApplicationForm />
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>© 2026 Dev10 Studios</span>
          <a href={home || '/'}>deandev10.info</a>
        </div>
      </footer>
    </div>
  );
}
