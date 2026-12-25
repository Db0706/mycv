import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProjectBySlug, getAllProjectSlugs, type Project } from '@/lib/projects-data';
import ProjectDetail from '@/components/project-detail';

const SITE_URL = 'https://www.deandev10.info';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const url = `/projects/${project.slug}`;
  const ogImage = project.image || '/dean.png';

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: `${project.title} | Dean Ball (DeanDev10)`,
      description: project.description,
      images: [{ url: ogImage, alt: `${project.title} preview` }],
    },
    twitter: {
      card: project.image ? 'summary_large_image' : 'summary',
      title: `${project.title} | Dean Ball (DeanDev10)`,
      description: project.description,
      images: [project.image || '/dean.png'],
    },
  };
}

function projectJsonLd(project: Project) {
  const url = `${SITE_URL}/projects/${project.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${url}#software`,
        name: project.title,
        description: project.description,
        url: project.liveUrl || url,
        applicationCategory: project.category,
        author: { '@id': `${SITE_URL}/#dean` },
        ...(project.image ? { image: `${SITE_URL}${project.image}` } : {}),
      },
      {
        '@type': 'WebPage',
        '@id': url,
        url,
        name: `${project.title} | Dean Ball (DeanDev10)`,
        description: project.description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${url}#software` },
        inLanguage: 'en-GB',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/projects` },
          { '@type': 'ListItem', position: 3, name: project.title, item: url },
        ],
      },
    ],
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd(project)) }}
      />
      <ProjectDetail project={project} />
    </>
  );
}
