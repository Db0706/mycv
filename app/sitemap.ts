import type { MetadataRoute } from 'next';
import { getAllProjectSlugs } from '@/lib/projects-data';
import { getAllServiceSlugs } from '@/lib/services-data';

const SITE_URL = 'https://www.deandev10.info';

// Update these when the corresponding content meaningfully changes.
// See SEO_MAINTENANCE.md.
const LAST_MODIFIED = {
  home: new Date('2026-12-25'),
  projects: new Date('2026-12-25'),
  about: new Date('2026-12-25'),
  services: new Date('2026-12-25'),
  research: new Date('2026-12-25'),
};

export default function sitemap(): MetadataRoute.Sitemap {
  const projectEntries = getAllProjectSlugs().map((slug) => ({
    url: `${SITE_URL}/projects/${slug}`,
    lastModified: LAST_MODIFIED.projects,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const serviceEntries = getAllServiceSlugs().map((slug) => ({
    url: `${SITE_URL}/services/${slug}`,
    lastModified: LAST_MODIFIED.services,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: LAST_MODIFIED.home,
      changeFrequency: 'weekly' as const,
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: LAST_MODIFIED.about,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified: LAST_MODIFIED.projects,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: LAST_MODIFIED.services,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/research`,
      lastModified: LAST_MODIFIED.research,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/ventures`,
      lastModified: LAST_MODIFIED.home,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/ventures/apply`,
      lastModified: LAST_MODIFIED.home,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
    ...projectEntries,
    ...serviceEntries,
  ];
}
