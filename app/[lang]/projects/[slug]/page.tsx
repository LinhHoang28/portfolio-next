import { Suspense } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { Route } from 'next';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  FileText,
  FolderGit2,
  Layers,
} from 'lucide-react';
import { notFound } from 'next/navigation';
import { hasLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { pageMetadata } from '@/lib/seo';
import { profile } from '@/content/profile';
import { site } from '@/content/site';
import { has } from '@/content/types';
import {
  getAdjacentProjects,
  getProjectBySlug,
  getVisibleProjects,
} from '@/content/projects';
import { ProjectCover } from '@/components/projects/project-cover';
import { ProjectStatusBadge } from '@/components/projects/project-status-badge';
import { Button } from '@/components/ui/button';
import { PageViewTransition } from '@/components/page-view-transition';

export function generateStaticParams() {
  const visible = getVisibleProjects();
  return locales.flatMap((lang) =>
    visible.map((project) => ({ lang, slug: project.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};

  const [dict, project] = await Promise.all([
    getDictionary(lang),
    getProjectBySlug(slug, lang),
  ]);

  if (!project) {
    return {
      title: dict.projects.notFoundTitle,
    };
  }

  return pageMetadata(
    lang,
    `/projects/${project.slug}`,
    project.title,
    project.tagline,
    'article',
  );
}

function ProjectDetailSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-7 w-40 animate-pulse rounded bg-muted" />
      <div className="space-y-3 border-t pt-6">
        <div className="h-9 w-2/3 animate-pulse rounded bg-muted" />
        <div className="h-5 w-full max-w-2xl animate-pulse rounded bg-muted/80" />
        <div className="flex gap-2 pt-1">
          <div className="h-6 w-16 animate-pulse rounded bg-muted/70" />
          <div className="h-6 w-16 animate-pulse rounded bg-muted/70" />
        </div>
      </div>
    </div>
  );
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();

  const [dict, project, adjacent] = await Promise.all([
    getDictionary(lang),
    getProjectBySlug(slug, lang),
    getAdjacentProjects(slug, lang),
  ]);

  if (!project) {
    notFound();
  }

  const isInProgress = project.status === 'in-progress';
  const statusLabel = isInProgress
    ? dict.projects.statusInProgress
    : dict.projects.statusCompleted;

  const projectJsonLd = {
    '@context': 'https://schema.org',
    '@type': has(project.links.repo) ? 'SoftwareSourceCode' : 'CreativeWork',
    name: project.title,
    description: project.tagline,
    url: `${site.url}/${lang}/projects/${project.slug}`,
    inLanguage: lang,
    dateModified: project.updatedAt,
    author: {
      '@type': 'Person',
      name: profile.displayName,
      url: `${site.url}/${lang}`,
    },
    ...(project.stack.length > 0 ? { keywords: project.stack.join(', ') } : {}),
    ...(has(project.links.repo) ? { codeRepository: project.links.repo } : {}),
  };

  return (
    <div className="space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <Button
        asChild
        variant="ghost"
        size="sm"
        className="-ml-2.5 cursor-pointer"
      >
        <Link
          href={`/${lang}/projects` as Route}
          transitionTypes={['nav-back']}
        >
          <ArrowLeft className="size-4" />
          {dict.ui.backToProjects}
        </Link>
      </Button>

      <article className="space-y-8 border-t pt-8">
      {/* 1. Đầu trang */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs tabular-nums text-muted-foreground">
          <span>{project.year}</span>
          {has(project.role) && <span>· {project.role}</span>}
          <ProjectStatusBadge status={project.status} label={statusLabel} />
        </div>

        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {project.title}
        </h1>

        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
          {project.tagline}
        </p>

        {(has(project.links.demo) ||
          has(project.links.repo) ||
          has(project.links.report)) && (
          <div className="flex flex-wrap gap-3 pt-1">
            {has(project.links.repo) && (
              <Button
                asChild
                variant="outline"
                size="sm"
                className="cursor-pointer"
              >
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FolderGit2 className="size-4" />
                  {dict.ui.viewSource}
                </a>
              </Button>
            )}
            {has(project.links.demo) && (
              <Button asChild size="sm" className="cursor-pointer">
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ArrowUpRight className="size-4" />
                  {dict.ui.liveDemo}
                </a>
              </Button>
            )}
            {has(project.links.report) && (
              <Button
                asChild
                variant="outline"
                size="sm"
                className="cursor-pointer"
              >
                <a
                  href={project.links.report}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText className="size-4" />
                  {dict.ui.report}
                </a>
              </Button>
            )}
          </div>
        )}
      </header>

      <div className="overflow-hidden rounded-xl border border-border">
        <ProjectCover
          cover={project.coverImage ?? project.cover}
          slug={project.slug}
          category={project.category}
          priority
          sizes="(max-width: 1024px) 100vw, 960px"
        />
      </div>

      {/* 2. Bài toán */}
      {has(project.problem) && (
        <section className="rounded-xl border border-border bg-card p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_1px_2px_rgba(0,0,0,0.25)]">
          <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-blue-400">
            {dict.projects.problemLabel}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-foreground/90">
            {project.problem}
          </p>
        </section>
      )}

      {/* 3. Cách làm */}
      {has(project.approach) && (
        <section className="rounded-xl border border-border bg-card p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_1px_2px_rgba(0,0,0,0.25)]">
          <div className="flex items-center gap-2">
            <Layers className="size-4 text-blue-600 dark:text-blue-400" />
            <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-blue-400">
              {dict.projects.approachLabel}
            </h2>
          </div>
          <ul className="mt-3 space-y-2 text-sm text-foreground/90">
            {project.approach.map((step) => (
              <li key={step} className="flex items-start gap-2">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-foreground/60" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 4. Kết quả */}
      {(has(project.results) || has(project.bullets)) && (
        <section className="space-y-5 rounded-xl border bg-card p-6">
          {has(project.results) && (
            <div>
              <h2 className="text-base font-semibold">
                {dict.projects.resultsHeading}
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {project.results.map((r) => (
                  <div
                    key={r.label}
                    className="rounded-lg border bg-muted/40 p-4"
                  >
                    <p className="font-mono text-xl font-bold">{r.value}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {r.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {has(project.bullets) && (
            <div>
              <h2 className="text-base font-semibold">
                {dict.projects.highlightsHeading}
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {project.bullets.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-foreground/60" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* 5. Công nghệ */}
      {has(project.stack) && (
        <section className="rounded-xl border bg-card p-6">
          <h2 className="text-base font-semibold">
            {dict.projects.techStackHeading}
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <span
                key={item}
                className="rounded-md bg-muted px-2.5 py-1 font-mono text-xs text-muted-foreground"
              >
                {item}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* 6. Bài học */}
      {has(project.lessons) && (
        <section className="rounded-xl border bg-card p-6">
          <h2 className="text-base font-semibold">
            {dict.projects.lessonsHeading}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {project.lessons}
          </p>
        </section>
      )}

      {has(project.gallery) && (
        <section className="space-y-4">
          <h2 className="text-base font-semibold">
            {dict.projects.galleryHeading}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {project.gallery.map((img) => (
              <div
                key={img.src}
                className="relative aspect-video overflow-hidden rounded-xl border bg-muted"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  sizes="(max-width: 640px) 100vw, 480px"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. Điều hướng dự án trước / sau */}
      {(adjacent.prev || adjacent.next) && (
        <nav
          aria-label="Project navigation"
          className="grid gap-3 border-t pt-6 sm:grid-cols-2"
        >
          {adjacent.prev ? (
            <Link
              href={`/${lang}/projects/${adjacent.prev.slug}` as Route}
              transitionTypes={['nav-back']}
              className="group rounded-xl border bg-card p-4 transition-colors hover:border-foreground/30"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
                {dict.projects.prevProject}
              </span>
              <p className="mt-1 truncate text-sm font-semibold">
                {adjacent.prev.title}
              </p>
            </Link>
          ) : (
            <div />
          )}

          {adjacent.next && (
            <Link
              href={`/${lang}/projects/${adjacent.next.slug}` as Route}
              transitionTypes={['nav-forward']}
              className="group rounded-xl border bg-card p-4 text-right transition-colors hover:border-foreground/30"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                {dict.projects.nextProject}
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
              <p className="mt-1 truncate text-sm font-semibold">
                {adjacent.next.title}
              </p>
            </Link>
          )}
        </nav>
      )}
      </article>
    </div>
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  return (
    <PageViewTransition>
      <main className="mx-auto max-w-5xl space-y-6 px-4 py-12 sm:px-6 sm:py-16">
        <Suspense fallback={<ProjectDetailSkeleton />}>
          <ProjectDetailContent params={params} />
        </Suspense>
      </main>
    </PageViewTransition>
  );
}
