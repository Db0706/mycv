import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Link from 'next/link';

const SITE_URL = 'https://www.deandev10.info';

export const metadata: Metadata = {
  title: 'Research',
  description:
    'Independent technology research by Dean Ball (DeanDev10): privacy engineering through Nocturne Privacy, private information retrieval, applied cryptography, network privacy and AI infrastructure.',
  alternates: { canonical: '/research' },
  openGraph: {
    type: 'website',
    url: '/research',
    title: 'Research | Dean Ball (DeanDev10)',
    description:
      'Independent technology research by Dean Ball (DeanDev10): privacy engineering through Nocturne Privacy, private information retrieval, applied cryptography, network privacy and AI infrastructure.',
  },
};

const researchJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/research`,
      url: `${SITE_URL}/research`,
      name: 'Research | Dean Ball (DeanDev10)',
      description:
        'Independent technology research by Dean Ball (DeanDev10), including privacy engineering through Nocturne Privacy.',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      author: { '@id': `${SITE_URL}/#dean` },
      inLanguage: 'en-GB',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Research', item: `${SITE_URL}/research` },
      ],
    },
  ],
};

const h2: CSSProperties = { fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', color: '#ff6b35', margin: '40px 0 12px' };
const p: CSSProperties = { fontSize: '15px', color: '#999', lineHeight: 1.8, marginBottom: '16px', maxWidth: '600px' };
const li: CSSProperties = { display: 'flex', gap: '10px', fontSize: '15px', color: '#999', lineHeight: 1.8 };

export default function ResearchPage() {
  return (
    <div style={{ background: '#0a0a0a', color: '#e5e5e5', minHeight: '100vh', fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(researchJsonLd) }}
      />
      <header style={{ borderBottom: '1px solid #1a1a1a' }}>
        <div style={{ maxWidth: '680px', margin: '0 auto', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontSize: '13px', color: '#999', letterSpacing: '0.5px', textDecoration: 'none' }}>// Dean Dev<sup>10</sup></Link>
          <nav style={{ display: 'flex', gap: '20px' }}>
            <Link href="/about" style={{ fontSize: '13px', color: '#999', textDecoration: 'none' }}>ABOUT</Link>
            <Link href="/projects" style={{ fontSize: '13px', color: '#999', textDecoration: 'none' }}>PROJECTS</Link>
            <Link href="/services" style={{ fontSize: '13px', color: '#999', textDecoration: 'none' }}>SERVICES</Link>
          </nav>
        </div>
      </header>

      <main style={{ maxWidth: '680px', margin: '0 auto', padding: '64px 24px' }}>
        <nav aria-label="Breadcrumb" style={{ marginBottom: '24px', fontSize: '13px', color: '#666' }}>
          <Link href="/" style={{ color: '#999', textDecoration: 'none' }}>Home</Link>
          <span style={{ margin: '0 8px' }}>/</span>
          <span style={{ color: '#e5e5e5' }}>Research</span>
        </nav>

        <h1 style={{ fontSize: '36px', fontWeight: 700, marginBottom: '12px' }}>Research</h1>
        <p style={{ fontSize: '17px', color: '#999', lineHeight: 1.7, marginBottom: '8px', maxWidth: '600px' }}>
          Independently funded research into privacy engineering and infrastructure. Building products
          pays for it; curiosity drives it.
        </p>

        <h2 style={h2}>Nocturne Privacy</h2>
        <p style={p}>
          <strong style={{ color: '#e5e5e5' }}>Nocturne</strong> is my protocol-level research into privacy
          infrastructure on Solana. The goal is privacy that anyone can verify independently, without adding new
          trusted intermediaries. It began as an iOS privacy wallet MVP and has evolved into developer tooling
          and ongoing protocol research.
        </p>
        <p style={p}>
          Current capabilities: private retrieval of account data together with its cryptographic authentication
          witness in a single query; client-side zero-knowledge proofs of sufficient funds that hide the account,
          its balance and the threshold being proved; positional authentication that catches account-state
          manipulation an isolated LtHash consistency check would miss; and verification of account-state changes
          without rebuilding the whole account-state tree.
        </p>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '8px' }}>
          <a href="https://nocturneprivacy.xyz" target="_blank" rel="noopener noreferrer" style={{ background: '#ff6b35', color: 'white', padding: '10px 20px', borderRadius: '8px', fontSize: '14px', fontWeight: 500, textDecoration: 'none' }}>
            nocturneprivacy.xyz
          </a>
          <a href="https://research.nocturneprivacy.xyz" target="_blank" rel="noopener noreferrer" style={{ background: '#1a1a1a', color: '#e5e5e5', border: '1px solid #262626', padding: '10px 20px', borderRadius: '8px', fontSize: '14px', textDecoration: 'none' }}>
            research.nocturneprivacy.xyz
          </a>
          <Link href="/projects/nocturne" style={{ background: '#1a1a1a', color: '#e5e5e5', border: '1px solid #262626', padding: '10px 20px', borderRadius: '8px', fontSize: '14px', textDecoration: 'none' }}>
            Project history
          </Link>
        </div>

        <h2 style={h2}>Active research areas</h2>
        <ul style={{ margin: 0, padding: 0, listStyle: 'none', maxWidth: '600px' }}>
          <li style={li}><span style={{ color: '#ff6b35' }}>•</span>Private information retrieval</li>
          <li style={li}><span style={{ color: '#ff6b35' }}>•</span>Applied cryptography</li>
          <li style={li}><span style={{ color: '#ff6b35' }}>•</span>Account-state authentication</li>
          <li style={li}><span style={{ color: '#ff6b35' }}>•</span>Network privacy</li>
          <li style={li}><span style={{ color: '#ff6b35' }}>•</span>Decentralised infrastructure</li>
          <li style={li}><span style={{ color: '#ff6b35' }}>•</span>AI infrastructure and self-hosted model research</li>
        </ul>

        <h2 style={h2}>How findings are reported</h2>
        <p style={p}>
          Published work distinguishes clearly between research objectives, experimental findings, simulated
          results, local test results, live infrastructure results and validated conclusions. Experimental work
          is labelled as experimental; nothing is presented as production-ready unless it is. Full write-ups
          live on the Nocturne research site rather than being duplicated here.
        </p>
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
