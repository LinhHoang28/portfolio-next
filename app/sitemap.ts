import type { MetadataRoute } from 'next';
import { locales, localeMeta } from '@/i18n/config';
import { SITE_URL } from '@/lib/site-config';
import { getVisibleProjects } from '@/content/projects';
import { site } from '@/content/site';

const SITE_LAST_MODIFIED = new Date('2026-12-06');

function buildAlternates(path: string) {
  return {
    languages: Object.fromEntries(
      locales.map((l) => [localeMeta[l].hreflang, `${SITE_URL}/${l}${path}`]),
    ),
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    '',
    '/about',
    '/projects',
    '/cv',
    ...(site.features.lab ? ['/lab'] : []),
    ...(site.features.contact ? ['/contact'] : []),
  ];
  const visibleProjects = getVisibleProjects();

  const staticRoutes: MetadataRoute.Sitemap = locales.flatMap((lang) =>
    staticPaths.map((path) => ({
      url: `${SITE_URL}/${lang}${path}`,
      lastModified: SITE_LAST_MODIFIED,
      alternates: buildAlternates(path),
    })),
  );

  const projectRoutes: MetadataRoute.Sitemap = locales.flatMap((lang) =>
    visibleProjects.map((project) => {
      const path = `/projects/${project.slug}`;
      return {
        url: `${SITE_URL}/${lang}${path}`,
        lastModified: new Date(project.updatedAt),
        alternates: buildAlternates(path),
      };
    }),
  );

  return [...staticRoutes, ...projectRoutes];
}
