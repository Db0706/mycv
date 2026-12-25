import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getServiceBySlug, getAllServiceSlugs, type Service } from '@/lib/services-data';

const SITE_URL = 'https://www.deandev10.info';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  const url = `/services/${service.slug}`;
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      url,
      title: `${service.metaTitle} | Dean Ball (DeanDev10)`,
      description: service.metaDescription,
    },
  };
}

function serviceJsonLd(service: Service) {
  const url = `${SITE_URL}/services/${service.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': url,
        url,
        name: `${service.metaTitle} | Dean Ball (DeanDev10)`,
        description: service.metaDescription,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        inLanguage: 'en-GB',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
          { '@type': 'ListItem', position: 3, name: service.title, item: url },
        ],
      },
    ],
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <div style={{ background: '#0a0a0a', color: '#e5e5e5', minHeight: '100vh', fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd(service)) }}
      />
      <header style={{ borderBottom: '1px solid #1a1a1a' }}>
        <div style={{ maxWidth: '680px', margin: '0 auto', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontSize: '13px', color: '#999', letterSpacing: '0.5px', textDecoration: 'none' }}>// Dean Dev<sup>10</sup></Link>
          <nav style={{ display: 'flex', gap: '20px' }}>
            <Link href="/services" style={{ fontSize: '13px', color: '#999', textDecoration: 'none' }}>ALL SERVICES</Link>
            <Link href="/projects" style={{ fontSize: '13px', color: '#999', textDecoration: 'none' }}>PROJECTS</Link>
          </nav>
        </div>
      </header>

      <main style={{ maxWidth: '680px', margin: '0 auto', padding: '64px 24px' }}>
        <nav aria-label="Breadcrumb" style={{ marginBottom: '24px', fontSize: '13px', color: '#666' }}>
          <Link href="/" style={{ color: '#999', textDecoration: 'none' }}>Home</Link>
          <span style={{ margin: '0 8px' }}>/</span>
          <Link href="/services" style={{ color: '#999', textDecoration: 'none' }}>Services</Link>
          <span style={{ margin: '0 8px' }}>/</span>
          <span style={{ color: '#e5e5e5' }}>{service.title}</span>
        </nav>

        <h1 style={{ fontSize: '36px', fontWeight: 700, marginBottom: '12px' }}>{service.title}</h1>
        <p style={{ fontSize: '17px', color: '#ff6b35', lineHeight: 1.6, marginBottom: '32px' }}>{service.oneLiner}</p>

        {service.body.map((paragraph, i) => (
          <p key={i} style={{ fontSize: '15px', color: '#999', lineHeight: 1.8, marginBottom: '16px', maxWidth: '600px' }}>{paragraph}</p>
        ))}

        <h2 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', color: '#666', margin: '40px 0 12px' }}>What you get</h2>
        <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {service.deliverables.map((item, i) => (
            <li key={i} style={{ display: 'flex', gap: '10px', fontSize: '15px', color: '#999', lineHeight: 1.8 }}>
              <span style={{ color: '#ff6b35' }}>•</span>{item}
            </li>
          ))}
        </ul>

        <h2 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', color: '#666', margin: '40px 0 12px' }}>Proof, not promises</h2>
        <div style={{ display: 'grid', gap: '12px' }}>
          {service.proof.map((item) => (
            <Link key={item.slug} href={`/projects/${item.slug}`} style={{ background: '#0f0f0f', border: '1px solid #1a1a1a', borderRadius: '8px', padding: '16px 20px', textDecoration: 'none', display: 'block' }}>
              <span style={{ fontSize: '15px', fontWeight: 600, color: '#e5e5e5' }}>{item.label}</span>
              <span style={{ fontSize: '14px', color: '#999' }}> · {item.note}</span>
            </Link>
          ))}
        </div>

        <h2 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', color: '#666', margin: '40px 0 12px' }}>Typical stack</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {service.stack.map((tech) => (
            <span key={tech} style={{ padding: '6px 14px', background: '#1a1a1a', border: '1px solid #262626', borderRadius: '6px', fontSize: '13px', color: '#999' }}>{tech}</span>
          ))}
        </div>

        <div style={{ marginTop: '48px', padding: '24px', background: '#0f0f0f', border: '1px solid #1a1a1a', borderRadius: '8px' }}>
          <p style={{ fontSize: '15px', color: '#e5e5e5', fontWeight: 600, margin: '0 0 6px' }}>Want this built?</p>
          <p style={{ fontSize: '14px', color: '#999', lineHeight: 1.7, margin: '0 0 16px' }}>
            Send whatever you have: a spec, a rough idea, or just the goal. I&apos;ll run with it.
          </p>
          <a href="mailto:contact@deandev10.info" style={{ display: 'inline-block', background: '#ff6b35', color: 'white', padding: '12px 24px', borderRadius: '8px', fontSize: '14px', fontWeight: 500, textDecoration: 'none' }}>
            contact@deandev10.info
          </a>
        </div>
      </main>

      <footer style={{ borderTop: '1px solid #1a1a1a', padding: '32px 0' }}>
        <div style={{ maxWidth: '680px', margin: '0 auto', padding: '0 24px', display: 'flex', justifyContent: 'space-between' }}>
          <p style={{ fontSize: '13px', color: '#666', margin: 0 }}>© 2026 Dean Ball</p>
          <Link href="/services" style={{ fontSize: '13px', color: '#999', textDecoration: 'none' }}>All services</Link>
        </div>
      </footer>
    </div>
  );
}
