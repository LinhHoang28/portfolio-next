import type { MetadataRoute } from 'next';
import { getAllProjects } from '@/lib/project';
import { siteUrl } from '@/lib/site';

const SITE_LAST_MODIFIED = new Date('2026-12-04');

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getAllProjects();

  const staticRoutes: MetadataRoute.Sitemap = [
    '',
    '/about',
    '/projects',
    '/resume',
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: SITE_LAST_MODIFIED,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${siteUrl}/projects/${project.slug}`,
    lastModified: project.updatedAt
      ? new Date(project.updatedAt)
      : SITE_LAST_MODIFIED,
  }));

  return [...staticRoutes, ...projectRoutes];
}
