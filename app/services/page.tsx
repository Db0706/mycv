import type { Metadata } from 'next';
import Link from 'next/link';
import { servicesData } from '@/lib/services-data';

const SITE_URL = 'https://www.deandev10.info';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Work with Dean Ball (DeanDev10): product engineering, full-stack and mobile development, rapid MVPs, AI engineering, software architecture and blockchain development.',
  alternates: { canonical: '/services' },
  openGraph: {
    type: 'website',
    url: '/services',
    title: 'Services | Dean Ball (DeanDev10)',
    description:
      'Work with Dean Ball (DeanDev10): product engineering, full-stack and mobile development, rapid MVPs, AI engineering, software architecture and blockchain development.',
  },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
  ],
};

export default function ServicesIndexPage() {
  return (
    <div style={{ background: '#0a0a0a', color: '#e5e5e5', minHeight: '100vh', fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <header style={{ borderBottom: '1px solid #1a1a1a' }}>
        <div style={{ maxWidth: '680px', margin: '0 auto', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontSize: '13px', color: '#999', letterSpacing: '0.5px', textDecoration: 'none' }}>// Dean Dev<sup>10</sup></Link>
          <nav style={{ display: 'flex', gap: '20px' }}>
            <Link href="/about" style={{ fontSize: '13px', color: '#999', textDecoration: 'none' }}>ABOUT</Link>
            <Link href="/projects" style={{ fontSize: '13px', color: '#999', textDecoration: 'none' }}>PROJECTS</Link>
            <Link href="/research" style={{ fontSize: '13px', color: '#999', textDecoration: 'none' }}>RESEARCH</Link>
          </nav>
        </div>
      </header>

      <main style={{ maxWidth: '680px', margin: '0 auto', padding: '64px 24px' }}>
        <nav aria-label="Breadcrumb" style={{ marginBottom: '24px', fontSize: '13px', color: '#666' }}>
          <Link href="/" style={{ color: '#999', textDecoration: 'none' }}>Home</Link>
          <span style={{ margin: '0 8px' }}>/</span>
          <span style={{ color: '#e5e5e5' }}>Services</span>
        </nav>

        <h1 style={{ fontSize: '36px', fontWeight: 700, marginBottom: '12px' }}>Services</h1>
        <p style={{ fontSize: '15px', color: '#999', lineHeight: 1.7, marginBottom: '16px', maxWidth: '560px' }}>
          I work two ways. One-off builds and MVPs: tell me the end goal and I ship clean,
          working product, fast. Long-term and retainer work: tell me what your business looks
          like when it&apos;s successful, and I&apos;ll make sure your product gets you there.
        </p>
        <p style={{ fontSize: '14px', color: '#666', lineHeight: 1.7, marginBottom: '48px', maxWidth: '560px' }}>
          Every engagement is me, not an agency bench. Start a conversation at{' '}
          <a href="mailto:contact@deandev10.info" style={{ color: '#ff6b35', textDecoration: 'none' }}>contact@deandev10.info</a>.
        </p>

        <div style={{ display: 'grid', gap: '12px' }}>
          {servicesData.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              style={{ background: '#0f0f0f', border: '1px solid #1a1a1a', borderRadius: '8px', padding: '20px', textDecoration: 'none', display: 'block' }}
            >
              <h2 style={{ fontSize: '16px', fontWeight: 600, color: '#e5e5e5', margin: '0 0 8px' }}>{service.title}</h2>
              <p style={{ fontSize: '14px', color: '#999', lineHeight: 1.6, margin: 0 }}>{service.oneLiner}</p>
            </Link>
          ))}
        </div>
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
