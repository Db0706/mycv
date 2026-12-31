import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Link from 'next/link';

const SITE_URL = 'https://www.deandev10.info';

export const metadata: Metadata = {
  title: 'About Dean Ball',
  description:
    'Dean Ball (DeanDev10) is a UK-based product engineer and founder of Dev10 Studios: ex military aircraft engineer, solo founder who scaled a product to 40k+ users, and independent privacy researcher.',
  alternates: { canonical: '/about' },
  openGraph: {
    type: 'profile',
    url: '/about',
    title: 'About Dean Ball (DeanDev10)',
    description:
      'UK-based product engineer and founder of Dev10 Studios: ex military aircraft engineer, solo founder who scaled a product to 40k+ users, and independent privacy researcher.',
    images: [{ url: '/dean.png', alt: 'Dean Ball (DeanDev10)' }],
  },
};

const aboutJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/about`,
      url: `${SITE_URL}/about`,
      name: 'About Dean Ball (DeanDev10)',
      mainEntity: { '@id': `${SITE_URL}/#dean` },
      isPartOf: { '@id': `${SITE_URL}/#website` },
      inLanguage: 'en-GB',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_URL}/about` },
      ],
    },
  ],
};

const h2: CSSProperties = { fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', color: '#ff6b35', margin: '40px 0 12px' };
const p: CSSProperties = { fontSize: '15px', color: '#999', lineHeight: 1.8, marginBottom: '16px', maxWidth: '600px' };

export default function AboutPage() {
  return (
    <div style={{ background: '#0a0a0a', color: '#e5e5e5', minHeight: '100vh', fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <header style={{ borderBottom: '1px solid #1a1a1a' }}>
        <div style={{ maxWidth: '680px', margin: '0 auto', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontSize: '13px', color: '#999', letterSpacing: '0.5px', textDecoration: 'none' }}>// Dean Dev<sup>10</sup></Link>
          <nav style={{ display: 'flex', gap: '20px' }}>
            <Link href="/projects" style={{ fontSize: '13px', color: '#999', textDecoration: 'none' }}>PROJECTS</Link>
            <Link href="/services" style={{ fontSize: '13px', color: '#999', textDecoration: 'none' }}>SERVICES</Link>
            <Link href="/research" style={{ fontSize: '13px', color: '#999', textDecoration: 'none' }}>RESEARCH</Link>
          </nav>
        </div>
      </header>

      <main style={{ maxWidth: '680px', margin: '0 auto', padding: '64px 24px' }}>
        <nav aria-label="Breadcrumb" style={{ marginBottom: '24px', fontSize: '13px', color: '#666' }}>
          <Link href="/" style={{ color: '#999', textDecoration: 'none' }}>Home</Link>
          <span style={{ margin: '0 8px' }}>/</span>
          <span style={{ color: '#e5e5e5' }}>About</span>
        </nav>

        <h1 style={{ fontSize: '36px', fontWeight: 700, marginBottom: '12px' }}>About Dean</h1>
        <p style={{ fontSize: '17px', color: '#999', lineHeight: 1.7, marginBottom: '8px', maxWidth: '600px' }}>
          Dean Ball, known online as <strong style={{ color: '#e5e5e5' }}>DeanDev10</strong>. UK-based product engineer,
          founder of <strong style={{ color: '#e5e5e5' }}>Dev10 Studios</strong>, and independent technology researcher.
        </p>

        <h2 style={h2}>From aircraft to software</h2>
        <p style={p}>
          I started my engineering life in military aircraft engineering, where the standard is simple: things
          either work, every time, or people get hurt. That background shaped how I build software: systems
          designed correctly from day one, disciplined under pressure, and no tolerance for &quot;should be fine&quot;.
        </p>
        <p style={p}>
          I moved into software as a self-taught engineer and never treated it as a career change so much as a
          change of material. The engineering mindset came with me; the iteration speed of software is what made
          me fall in love with it.
        </p>

        <h2 style={h2}>What I&apos;ve built</h2>
        <p style={p}>
          I build products end to end, usually alone. The original Scrolly platform went from a blank repo to a launched V1
          in 8 weeks and scaled to 40k+ users and 1.7M+ games played with me as the only engineer, on a £-shoestring
          marketing budget. Along the way I built its custom AI game engine, tournament infrastructure, payments and
          a B2B developer dashboard with an SDK integrated by third-party clients.
        </p>
        <p style={p}>
          I&apos;ve led as well as built: I ran the development team on a custom Android OS for Web3 traders,
          covering everything from AOSP and kernel work up to a custom launcher, and today I&apos;m lead engineer
          for a members club&apos;s apps, self-hosted AI and backend. My own live products include{' '}
          <Link href="/projects/slops" style={{ color: '#ff6b35', textDecoration: 'none' }}>SLOPS</Link> on the
          Solana dApp Store,{' '}
          <Link href="/projects/how-we-met" style={{ color: '#ff6b35', textDecoration: 'none' }}>How We Met</Link>,{' '}
          <Link href="/projects/split-room" style={{ color: '#ff6b35', textDecoration: 'none' }}>Split Room</Link>,{' '}
          <Link href="/projects/litmus" style={{ color: '#ff6b35', textDecoration: 'none' }}>Litmus</Link> and{' '}
          <Link href="/projects/scrolly" style={{ color: '#ff6b35', textDecoration: 'none' }}>Scrolly</Link>, now
          rebuilt for the Solana Seeker. One
          client build was taken from a one-line brief to beta and sold. The full list is on the{' '}
          <Link href="/projects" style={{ color: '#ff6b35', textDecoration: 'none' }}>projects page</Link>.
        </p>

        <h2 style={h2}>Recognition</h2>
        <ul style={{ margin: 0, padding: 0, listStyle: 'none', maxWidth: '600px' }}>
          <li style={{ display: 'flex', gap: '10px', fontSize: '15px', color: '#999', lineHeight: 1.8 }}>
            <span style={{ color: '#ff6b35' }}>•</span>Solana Mobile hackathon recognition for Scrolly.
          </li>
          <li style={{ display: 'flex', gap: '10px', fontSize: '15px', color: '#999', lineHeight: 1.8 }}>
            <span style={{ color: '#ff6b35' }}>•</span>Superteam UK Builder of the Year recognition.
          </li>
          <li style={{ display: 'flex', gap: '10px', fontSize: '15px', color: '#999', lineHeight: 1.8 }}>
            <span style={{ color: '#ff6b35' }}>•</span>Speaker at a Superteam UK x Solana ecosystem event.
          </li>
        </ul>

        <h2 style={h2}>Research</h2>
        <p style={p}>
          I fund and run my own research through{' '}
          <Link href="/research" style={{ color: '#ff6b35', textDecoration: 'none' }}>Nocturne Privacy</Link>:
          protocol-level privacy engineering, private information retrieval, applied cryptography and network
          privacy, alongside ongoing AI infrastructure research. Blockchain is one area I work in; it has never
          been the boundary of what I do.
        </p>

        <h2 style={h2}>Teaching</h2>
        <p style={p}>
          I make educational developer content on{' '}
          <a href="https://www.youtube.com/@deandev10" target="_blank" rel="noopener noreferrer" style={{ color: '#ff6b35', textDecoration: 'none' }}>YouTube</a>,{' '}
          <a href="https://www.tiktok.com/@deandev10" target="_blank" rel="noopener noreferrer" style={{ color: '#ff6b35', textDecoration: 'none' }}>TikTok</a> and{' '}
          <a href="https://www.instagram.com/codewithdev10" target="_blank" rel="noopener noreferrer" style={{ color: '#ff6b35', textDecoration: 'none' }}>Instagram</a>:
          what I built, what worked, and what didn&apos;t, aimed at junior and new developers learning what correct
          infrastructure looks like. Drawn from my own products, never client work.
        </p>

        <h2 style={h2}>Work with me</h2>
        <p style={p}>
          I take on one-off builds, MVPs and long-term product engagements through{' '}
          <Link href="/services" style={{ color: '#ff6b35', textDecoration: 'none' }}>Dev10 Studios</Link>. The short
          version of how I work: give me a full feature list, a one-line idea, or nothing at all, and I run with
          whatever exists. And if you have a market but no product, there&apos;s{' '}
          <Link href="/ventures" style={{ color: '#ff6b35', textDecoration: 'none' }}>Dev10 Ventures</Link>: you
          bring the buyers, we build the app together.
        </p>
        <a href="mailto:contact@deandev10.info" style={{ display: 'inline-block', background: '#ff6b35', color: 'white', padding: '12px 24px', borderRadius: '8px', fontSize: '14px', fontWeight: 500, textDecoration: 'none', marginTop: '8px' }}>
          contact@deandev10.info
        </a>
      </main>

      <footer style={{ borderTop: '1px solid #1a1a1a', padding: '32px 0' }}>
        <div style={{ maxWidth: '680px', margin: '0 auto', padding: '0 24px', display: 'flex', justifyContent: 'space-between' }}>
          <p style={{ fontSize: '13px', color: '#666', margin: 0 }}>© 2026 Dean Ball</p>
          <Link href="/" style={{ fontSize: '13px', color: '#999', textDecoration: 'none' }}>Back to home</Link>
        </div>
      </footer>
    </div>
  );
}
