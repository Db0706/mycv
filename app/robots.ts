import type { MetadataRoute } from 'next';

const SITE_URL = 'https://www.deandev10.info';

// Search and AI-search crawlers are welcome on all public content.
// /prep is a private, password-gated page and /api serves the site itself.
// Note: no AI *training* crawlers are blocked here; that is a deliberate,
// documented decision pending Dean's preference (see SEO_IMPLEMENTATION_REPORT.md).
const DISALLOWED = ['/prep', '/prep.html', '/api/'];

const AI_SEARCH_BOTS = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Applebot',
  'Bingbot',
  'Googlebot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: DISALLOWED,
      },
      ...AI_SEARCH_BOTS.map((userAgent) => ({
        userAgent,
        allow: '/',
        disallow: DISALLOWED,
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
