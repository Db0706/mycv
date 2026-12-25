import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a', color: '#e5e5e5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <div style={{ textAlign: 'center', padding: '24px' }}>
        <h1 style={{ fontSize: '48px', marginBottom: '16px' }}>404</h1>
        <p style={{ color: '#999', marginBottom: '24px' }}>That page doesn&apos;t exist (or has moved).</p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/" style={{ padding: '12px 24px', background: '#ff6b35', color: 'white', borderRadius: '8px', textDecoration: 'none', fontSize: '14px', fontWeight: 500 }}>
            Back to home
          </Link>
          <Link href="/projects" style={{ padding: '12px 24px', background: '#1a1a1a', color: '#e5e5e5', border: '1px solid #262626', borderRadius: '8px', textDecoration: 'none', fontSize: '14px' }}>
            Browse projects
          </Link>
        </div>
      </div>
    </div>
  );
}
