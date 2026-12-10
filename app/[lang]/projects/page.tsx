import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { pageMetadata } from '@/lib/seo';
import type { ProjectCategory } from '@/content/types';
import { getActiveCategories, getAllProjects } from '@/content/projects';
import type { FilterOption } from '@/components/projects/tag-filter';
import { ProjectGridCard } from '@/components/projects/project-list';
import {
  ProjectsBrowser,
  type ProjectBrowserItem,
} from '@/components/projects/projects-browser';
import { PageViewTransition } from '@/components/page-view-transition';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};

  const dict = await getDictionary(lang);
  return pageMetadata(
    lang,
    '/projects',
    dict.projects.heading,
    dict.projects.subtitle,
  );
}

function ProjectsContentSkeleton({ label }: { label: string }) {
  return (
    <div className="space-y-8" aria-label={label}>
      <div className="flex gap-2">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="h-7 w-24 animate-pulse rounded-lg bg-muted"
          />
        ))}
      </div>
      <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2">
        {Array.from({ length: 2 }).map((_, idx) => (
          <div
            key={idx}
            className="h-72 animate-pulse rounded-md border border-border bg-card/60 p-4"
          />
        ))}
      </div>
    </div>
  );
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const [dict, projects] = await Promise.all([
    getDictionary(lang),
    getAllProjects(lang),
  ]);

  const categoryLabels: Record<ProjectCategory, string> = {
    web: dict.projects.catWeb,
    embedded: dict.projects.catEmbedded,
    simulation: dict.projects.catSimulation,
    'image-processing': dict.projects.catImageProcessing,
    'signal-processing': dict.projects.catSignalProcessing,
    ai: dict.projects.catAi,
    software: dict.projects.catSoftware,
  };

  const options: FilterOption[] = getActiveCategories(projects).map((cat) => ({
    value: cat,
    label: categoryLabels[cat],
  }));

  const items: ProjectBrowserItem[] = projects.map((project, idx) => ({
    slug: project.slug,
    categories: project.category,
    node: (
      <ProjectGridCard
        lang={lang}
        dict={dict}
        project={project}
        index={idx}
        headingTag="h2"
      />
    ),
  }));

  return (
    <PageViewTransition>
      <main className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
        <div className="space-y-2 border-b border-border pb-6">
          <p className="font-sans text-xs font-semibold tracking-[0.06em] uppercase text-tech-accent">
            {dict.projects.eyebrow}
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {dict.projects.heading}
          </h1>
          <p className="max-w-2xl text-muted-foreground">
            {dict.projects.subtitle}
          </p>
        </div>

        <Suspense
          fallback={
            <ProjectsContentSkeleton label={dict.ui.filteringProjects} />
          }
        >
          <ProjectsBrowser
            lang={lang}
            options={options}
            items={items}
            labels={{
              all: dict.ui.all,
              filterByTag: dict.ui.filterByTag,
              noMatchingProjects: dict.ui.noMatchingProjects,
            }}
          />
        </Suspense>
      </main>
    </PageViewTransition>
  );
}
