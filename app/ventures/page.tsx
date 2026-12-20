import type { Metadata } from 'next';
import { SHARE_IMAGE, ventureLinks, ventureOrigin } from '@/lib/ventures/links';
import { Dev10, Shell } from './chrome';
import styles from './ventures.module.css';

const TITLE = 'Dev10 Ventures: you bring the market, we build the app';
const DESCRIPTION =
  'Dev10 Studios partners with people who can reach customers and want to run a consumer app business. We lead the build, you lead growth. Proposed 50/50 profit split, no upfront development fee for selected partnerships.';
const SHARE_DESCRIPTION = 'You bring the market. We build the app. A venture partnership programme from Dev10 Studios.';

export async function generateMetadata(): Promise<Metadata> {
  // Share links point at the address being viewed, so they keep working
  // whether people use www.deandev10.info/ventures or the subdomain.
  const origin = await ventureOrigin();
  const url = origin.includes('ventures.') ? `${origin}/` : `${origin}/ventures`;
  return {
    metadataBase: new URL(origin),
    title: TITLE,
    description: DESCRIPTION,
    openGraph: { title: 'Dev10 Ventures', description: SHARE_DESCRIPTION, url, siteName: 'Dev10 Studios', type: 'website', images: [SHARE_IMAGE] },
    twitter: { card: 'summary_large_image', title: 'Dev10 Ventures', description: SHARE_DESCRIPTION, images: [SHARE_IMAGE.url] },
    alternates: { canonical: url },
  };
}

const LOOK_FOR = [
  {
    title: 'A buyer you can name',
    body: 'A specific customer and why they’d pay. “Busy parents” is a category. “Parents at the 14 nurseries I already supply” is a buyer.',
  },
  {
    title: 'Something you’ve already sold or grown',
    body: 'One result you were personally responsible for, ideally with a number. It can come from another business or project.',
  },
  {
    title: 'A way to reach them',
    body: 'The channel you already have, and the first offer you’d put in front of it.',
  },
];

const PROCESS = [
  { title: 'Apply', body: 'Three short steps, about ten minutes. No pitch deck or account needed.' },
  { title: 'Conversation', body: 'Dean reads every application and gets in touch when there’s a fit.' },
  { title: 'Prove demand', body: 'You run a short, practical test with real buyers before anything is built.' },
  { title: 'Agree and build', body: 'Ownership, costs and responsibilities are agreed by both sides. Then we build and launch together.' },
];

export default async function VenturesPage() {
  const links = await ventureLinks();

  const nav = (
    <nav aria-label="Main" className={styles.nav}>
      <a href="#model" className={styles.navLink}>
        The model
      </a>
      <a href="#criteria" className={styles.navLink}>
        What we look for
      </a>
      <a href="#process" className={styles.navLink}>
        Process
      </a>
      <a href="#terms" className={styles.navLink}>
        Terms
      </a>
      <a href={links.apply} className={styles.navCta}>
        Apply
      </a>
    </nav>
  );

  return (
    <Shell links={links} nav={nav}>
      <main>
        <section className={`${styles.container} ${styles.hero}`}>
          <p className={styles.kicker}>
            A venture partnership from <Dev10 /> Studios
          </p>
          <h1 className={styles.display}>
            You bring the market.
            <br />
            <span className={styles.accent}>We build the app.</span>
          </h1>
          <p className={styles.heroLede}>
            <Dev10 /> Studios partners with people who know how to reach customers and want to run a consumer app
            business. We lead the build. You lead growth and operations. We work towards a 50/50 profit split, with no
            upfront development fee for selected partnerships.
          </p>
          <div className={styles.heroActions}>
            <a href={links.apply} className={styles.buttonPrimary}>
              Apply to partner
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a href="#model" className={styles.buttonGhost}>
              How it works
            </a>
          </div>
          <ul className={styles.credentials} aria-label="Track record">
            <li>Solana mobile hackathon winner</li>
            <li>Superteam UK Builder of the year 2026</li>
          </ul>
        </section>

        <section id="model" className={styles.band} aria-labelledby="model-title">
          <div className={`${styles.container} ${styles.split}`}>
            <div className={styles.splitLabel}>
              <h2 id="model-title" className={styles.h2}>
                The model
              </h2>
              <p className={styles.sectionLede}>A partnership, not a contract. Each side owns what it’s best at.</p>
            </div>
            <div className={styles.ledger}>
              <div className={styles.ledgerCol}>
                <p className={styles.ledgerHead}>You</p>
                <ul>
                  <li>Bring the opportunity and validate demand</li>
                  <li>Lead distribution and growth</li>
                  <li>Run the business after launch</li>
                </ul>
              </div>
              <div className={styles.ledgerCol}>
                <p className={styles.ledgerHead}>
                  <Dev10 />
                </p>
                <ul>
                  <li>Lead product design</li>
                  <li>Lead engineering</li>
                  <li>Build and launch the app with you</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="criteria" className={styles.band} aria-labelledby="criteria-title">
          <div className={`${styles.container} ${styles.split}`}>
            <div className={styles.splitLabel}>
              <h2 id="criteria-title" className={styles.h2}>
                What we look for
              </h2>
              <p className={styles.sectionLede}>
                We back people who already have a way to reach buyers, not just an idea. A pitch deck, a big following
                or a team aren’t required.
              </p>
            </div>
            <div>
              <ol className={styles.criteria}>
                {LOOK_FOR.map((item) => (
                  <li key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </li>
                ))}
              </ol>
              <figure className={styles.quote}>
                <blockquote>
                  “I run a paid community of 300 dog groomers. Most of them pay for a booking spreadsheet template because
                  no app fits how they work.”
                </blockquote>
                <figcaption>Useful proof: a buyer, a channel and evidence they already pay, in two sentences.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="process" className={styles.band} aria-labelledby="process-title">
          <div className={`${styles.container} ${styles.split}`}>
            <div className={styles.splitLabel}>
              <h2 id="process-title" className={styles.h2}>
                Process
              </h2>
              <p className={styles.sectionLede}>Demand is tested before time goes into building.</p>
            </div>
            <ol className={styles.process}>
              {PROCESS.map((item, i) => (
                <li key={item.title}>
                  <span className={styles.processNum}>{String(i + 1).padStart(2, '0')}</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="terms" className={styles.band} aria-labelledby="terms-title">
          <div className={`${styles.container} ${styles.split}`}>
            <div className={styles.splitLabel}>
              <h2 id="terms-title" className={styles.h2}>
                Terms
              </h2>
              <p className={styles.sectionLede}>The starting point for every partnership.</p>
            </div>
            <dl className={styles.termsList}>
              <div>
                <dt>Development fee</dt>
                <dd>None for selected partnerships.</dd>
              </div>
              <div>
                <dt>Profit split</dt>
                <dd>A proposed 50/50, after agreed costs.</dd>
              </div>
              <div>
                <dt>Agreement</dt>
                <dd>Ownership, costs and ongoing responsibilities are agreed by both sides before work starts.</dd>
              </div>
              <div>
                <dt>Who can apply</dt>
                <dd>Solo operators and teams, with a fresh idea, a validated concept or an existing product.</dd>
              </div>
              <div>
                <dt>Applications</dt>
                <dd>Always open. Dean reviews them and reaches out when there’s a fit.</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className={styles.band} aria-labelledby="closing-title">
          <div className={`${styles.container} ${styles.closing}`}>
            <h2 id="closing-title" className={styles.closingTitle}>
              Have the market? Let’s talk.
            </h2>
            <p className={styles.closingText}>About ten minutes. Your answers go straight to Dean.</p>
            <a href={links.apply} className={styles.buttonPrimary}>
              Apply to partner
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </section>
      </main>
    </Shell>
  );
}
