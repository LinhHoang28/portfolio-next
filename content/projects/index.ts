import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Locale } from '@/i18n/config';
import { pick } from '@/i18n/localized';
import {
  hasTodo,
  type LocalizedProject,
  type Project,
  type ProjectCategory,
} from '../types';
import { uavFlightDynamicsSimulation } from './uav-flight-dynamics-simulation';
import { eegBciUavControl } from './eeg-based-brain-computer-interface-for-uav-control';
import { coordinateScanner3d } from './3d-coordinate-scanning-machine-design-and-prototyping';
import { infraredProductCounter } from './infrared-product-counter-circuit';
import { oopLogisticsSystem } from './object-oriented-logistics-management-system';
import { strokeRiskMl } from './machine-learning-for-stroke-risk-prediction';
import { portfolioNext } from './portfolio';
import { financePlanner } from './finance-planner';

export const projects: Project[] = [
  uavFlightDynamicsSimulation,
  eegBciUavControl,
  coordinateScanner3d,
  infraredProductCounter,
  oopLogisticsSystem,
  strokeRiskMl,
  portfolioNext,
  financePlanner,
];

export const ALL_PROJECT_CATEGORIES: ProjectCategory[] = [
  'web',
  'embedded',
  'simulation',
  'image-processing',
  'signal-processing',
  'ai',
  'software',
];

export function isProjectVisible(project: Project): boolean {
  if (process.env.NODE_ENV === 'production') {
    return (
      !hasTodo(project.title) &&
      !hasTodo(project.tagline) &&
      !hasTodo(project.bullets)
    );
  }
  return true;
}

export function sortProjects(list: Project[]): Project[] {
  return [...list].sort((a, b) => {
    if (a.featured !== b.featured) {
      return a.featured ? -1 : 1;
    }
    return b.year - a.year;
  });
}

export function localizeProject(
  project: Project,
  lang: Locale,
): LocalizedProject {
  const rawCover = project.coverImage ?? project.cover;
  const customCoverPublicPath = `/projects/${project.slug}/cover.webp`;
  const hasCustomCover = existsSync(
    join(process.cwd(), 'public', 'projects', project.slug, 'cover.webp'),
  );
  const resolvedAlt = project.coverAlt
    ? pick(project.coverAlt, lang)
    : rawCover && typeof rawCover !== 'string'
      ? pick(rawCover.alt, lang)
      : pick(project.title, lang);

  const resolvedCover = hasCustomCover
    ? {
        src: customCoverPublicPath,
        alt: resolvedAlt,
        width: 1200,
        height: 750,
      }
    : typeof rawCover === 'string'
      ? {
          src: rawCover,
          alt: resolvedAlt,
          width: 1280,
          height: 720,
        }
      : rawCover
        ? {
            src: rawCover.src,
            alt: resolvedAlt,
            width: rawCover.width,
            height: rawCover.height,
          }
        : null;

  return {
    slug: project.slug,
    year: project.year,
    status: project.status,
    featured: project.featured,
    category: project.category,
    title: pick(project.title, lang),
    tagline: pick(project.tagline, lang),
    role: project.role ? pick(project.role, lang) : null,
    stack: project.stack,
    problem: project.problem ? pick(project.problem, lang) : null,
    approach: project.approach ? pick(project.approach, lang) : null,
    bullets: pick(project.bullets, lang),
    result: project.result ? pick(project.result, lang) : null,
    results: project.results
      ? project.results.map((r) => ({
          label: pick(r.label, lang),
          value: r.value,
        }))
      : null,
    lessons: project.lessons ? pick(project.lessons, lang) : null,
    coverAlt: resolvedAlt,
    coverImage: resolvedCover,
    cover: resolvedCover,
    gallery: project.gallery
      ? project.gallery.map((g) => ({
          src: g.src,
          alt: pick(g.alt, lang),
          width: g.width,
          height: g.height,
        }))
      : null,
    links: project.links,
    inCv: project.inCv,
    updatedAt: project.updatedAt,
  };
}

export function getVisibleProjects(): Project[] {
  return sortProjects(projects.filter(isProjectVisible));
}

export async function getAllProjects(
  lang: Locale,
): Promise<LocalizedProject[]> {
  return getVisibleProjects().map((p) => localizeProject(p, lang));
}

export async function getFeaturedProjects(
  lang: Locale,
  limit = 3,
): Promise<LocalizedProject[]> {
  return getVisibleProjects()
    .filter((p) => p.featured)
    .slice(0, limit)
    .map((p) => localizeProject(p, lang));
}

export async function getProjectBySlug(
  slug: string,
  lang: Locale,
): Promise<LocalizedProject | undefined> {
  const found = getVisibleProjects().find((p) => p.slug === slug);
  return found ? localizeProject(found, lang) : undefined;
}

export async function getAdjacentProjects(
  slug: string,
  lang: Locale,
): Promise<{
  prev: { slug: string; title: string } | null;
  next: { slug: string; title: string } | null;
}> {
  const list = getVisibleProjects();
  const idx = list.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };

  const prevProj = idx > 0 ? list[idx - 1] : null;
  const nextProj = idx < list.length - 1 ? list[idx + 1] : null;

  return {
    prev: prevProj ? { slug: prevProj.slug, title: pick(prevProj.title, lang) } : null,
    next: nextProj ? { slug: nextProj.slug, title: pick(nextProj.title, lang) } : null,
  };
}

export function getActiveCategories(
  list: Pick<LocalizedProject, 'category'>[],
): ProjectCategory[] {
  const present = new Set<ProjectCategory>();
  for (const p of list) {
    for (const c of p.category) {
      present.add(c);
    }
  }
  return ALL_PROJECT_CATEGORIES.filter((c) => present.has(c));
}
