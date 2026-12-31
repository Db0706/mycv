import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { projectsData } from '@/lib/projects-data';

const SITE_URL = 'https://www.deandev10.info';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Engineering case studies by Dean Ball (DeanDev10): web platforms, mobile apps, AI developer tooling, custom game engines, a trader-native Android OS and privacy research projects.',
  alternates: { canonical: '/projects' },
  openGraph: {
    type: 'website',
    url: '/projects',
    title: 'Projects | Dean Ball (DeanDev10)',
    description:
      'Engineering case studies by Dean Ball (DeanDev10): web platforms, mobile apps, AI developer tooling, custom game engines, a trader-native Android OS and privacy research projects.',
  },
};

const GROUPS: { label: string; statuses: string[] }[] = [
  { label: 'Live', statuses: ['live'] },
  { label: 'Active', statuses: ['active'] },
  { label: 'Research & development', statuses: ['r-and-d'] },
  { label: 'In build', statuses: ['in-build', 'beta', 'mvp'] },
  { label: 'Delivered & sold', statuses: ['delivered', 'sold'] },
  { label: 'Past', statuses: ['sunset', 'past', 'archived'] },
];

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/projects` },
  ],
};

export default function ProjectsIndexPage() {
  return (
    <div style={{ background: '#0a0a0a', color: '#e5e5e5', minHeight: '100vh', fontFamily: "var(--font-geist-sans), -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <header style={{ borderBottom: '1px solid #1a1a1a' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontSize: '13px', color: '#999', letterSpacing: '0.5px', textDecoration: 'none' }}>// Dean Dev<sup>10</sup></Link>
          <nav style={{ display: 'flex', gap: '20px' }}>
            <Link href="/about" style={{ fontSize: '13px', color: '#999', textDecoration: 'none' }}>ABOUT</Link>
            <Link href="/services" style={{ fontSize: '13px', color: '#999', textDecoration: 'none' }}>SERVICES</Link>
            <Link href="/research" style={{ fontSize: '13px', color: '#999', textDecoration: 'none' }}>RESEARCH</Link>
          </nav>
        </div>
      </header>

      <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '64px 24px' }}>
        <nav aria-label="Breadcrumb" style={{ marginBottom: '24px', fontSize: '13px', color: '#666' }}>
          <Link href="/" style={{ color: '#999', textDecoration: 'none' }}>Home</Link>
          <span style={{ margin: '0 8px' }}>/</span>
          <span style={{ color: '#e5e5e5' }}>Projects</span>
        </nav>

        <h1 style={{ fontSize: '36px', fontWeight: 700, marginBottom: '12px' }}>Projects</h1>
        <p style={{ fontSize: '15px', color: '#999', lineHeight: 1.7, marginBottom: '48px', maxWidth: '560px' }}>
          Products I own, client engagements, research projects and past work. Each page is an
          engineering case study: what it is, how it was built, and where it stands today.
        </p>

        {GROUPS.map((group) => {
          const items = projectsData.filter((p) => group.statuses.includes(p.status));
          if (items.length === 0) return null;
          return (
            <section key={group.label} style={{ marginBottom: '40px' }}>
              <h2 style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', color: '#666', marginBottom: '12px' }}>{group.label}</h2>
              <div style={{ display: 'grid', gap: '16px', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 380px), 1fr))' }}>
                {items.map((project) => (
                  <Link
                    key={project.slug}
                    href={`/projects/${project.slug}`}
                    style={{ background: '#0f0f0f', border: '1px solid #1a1a1a', borderRadius: '10px', padding: '20px', textDecoration: 'none', display: 'block', overflow: 'hidden' }}
                  >
                    {project.showcase && (
                      <Image src={project.image} alt={`${project.title} preview`} width={1200} height={630} sizes="(max-width: 860px) 100vw, 480px" style={{ display: 'block', width: 'calc(100% + 40px)', maxWidth: 'none', height: 'auto', margin: '-20px -20px 20px', borderBottom: '1px solid #1a1a1a' }} />
                    )}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                      <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#e5e5e5', margin: 0 }}>{project.title}</h3>
                      <span style={{ fontSize: '11px', color: '#666' }}>· {project.category}</span>
                    </div>
                    <p style={{ fontSize: '14px', color: '#999', lineHeight: 1.6, margin: 0 }}>{project.description}</p>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </main>

      <footer style={{ borderTop: '1px solid #1a1a1a', padding: '32px 0' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 24px', display: 'flex', justifyContent: 'space-between' }}>
          <p style={{ fontSize: '13px', color: '#666', margin: 0 }}>© 2026 Dean Ball</p>
          <Link href="/" style={{ fontSize: '13px', color: '#999', textDecoration: 'none' }}>Back to home</Link>
        </div>
      </footer>
    </div>
  );
}
