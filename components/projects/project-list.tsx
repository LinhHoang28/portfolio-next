import Link from 'next/link';
import type { Route } from 'next';
import { ArrowRight, FileText, FolderGit2 } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { has, type LocalizedProject } from '@/content/types';
import { ProjectCover } from '@/components/projects/project-cover';
import {
  ProjectStatusBadge,
  getProjectStatusLabel,
} from '@/components/projects/project-status-badge';
import { cn } from '@/lib/utils';

type Props = {
  lang: Locale;
  dict: Dictionary;
  projects: LocalizedProject[];
  variant?: 'grid' | 'featured';
};

function StackList({ stack }: { stack: string[] }) {
  if (!has(stack)) return null;
  const visible = stack.slice(0, 4);
  return (
    <ul className="flex flex-wrap gap-1.5">
      {visible.map((item) => (
        <li
          key={item}
          className="rounded-sm bg-muted/75 px-2 py-0.5 font-sans text-xs font-medium text-foreground/80"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function ProjectMeta({
  index,
  year,
  status,
  statusLabel,
}: {
  index: number;
  year: number | string;
  status: LocalizedProject['status'];
  statusLabel: string;
}) {
  const num = String(index + 1).padStart(2, '0');
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="font-sans text-xs tabular-nums text-muted-foreground">
        {num} · {year}
      </span>
      <ProjectStatusBadge status={status} label={statusLabel} />
    </div>
  );
}

function ProjectActions({
  lang,
  dict,
  project,
}: {
  lang: Locale;
  dict: Dictionary;
  project: LocalizedProject;
}) {
  const detailHref = `/${lang}/projects/${project.slug}` as Route;

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs font-medium">
      <Link
        href={detailHref}
        transitionTypes={['nav-forward']}
        className="group/link inline-flex min-h-10 items-center gap-1 text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-tech-accent hover:decoration-tech-accent sm:min-h-8"
      >
        <span>{dict.ui.viewDetails}</span>
        <ArrowRight className="size-3.5 transition-transform duration-150 ease-out group-hover/link:translate-x-0.5" />
      </Link>

      {has(project.links.repo) && (
        <a
          href={project.links.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center gap-1 text-muted-foreground transition-colors hover:text-foreground sm:min-h-8"
        >
          <FolderGit2 className="size-3.5" />
          <span>{dict.ui.sourceCode}</span>
        </a>
      )}

      {has(project.links.demo) && (
        <a
          href={project.links.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center gap-1 text-muted-foreground transition-colors hover:text-foreground sm:min-h-8"
        >
          <ArrowRight className="size-3.5" />
          <span>{dict.ui.demo}</span>
        </a>
      )}

      {has(project.links.report) && (
        <a
          href={project.links.report}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center gap-1 text-muted-foreground transition-colors hover:text-foreground sm:min-h-8"
        >
          <FileText className="size-3.5" />
          <span>{dict.ui.report}</span>
        </a>
      )}
    </div>
  );
}

export function ProjectList({
  lang,
  dict,
  projects,
  variant = 'grid',
}: Props) {
  if (projects.length === 0) {
    return (
      <div className="rounded-md border border-dashed border-border p-8 text-center">
        <p className="text-sm text-muted-foreground">
          {dict.ui.noMatchingProjects}
        </p>
      </div>
    );
  }

  const hasFeaturedLead = variant === 'featured' && projects.length === 3;
  const leadProject = hasFeaturedLead ? projects[0] : null;
  const gridProjects = hasFeaturedLead ? projects.slice(1) : projects;
  const CardHeading = variant === 'featured' ? 'h3' : 'h2';

  return (
    <div className="space-y-10">
      {leadProject && (
        <article className="grid grid-cols-1 items-center gap-6 border-b border-border pb-10 md:grid-cols-12 md:gap-8">
          <Link
            href={`/${lang}/projects/${leadProject.slug}` as Route}
            transitionTypes={['nav-forward']}
            className="group block md:col-span-7"
          >
            <ProjectCover
              cover={leadProject.coverImage ?? leadProject.cover}
              slug={leadProject.slug}
              category={leadProject.category}
              priority
              sizes="(max-width: 768px) 100vw, 560px"
              className="transition-colors duration-200 group-hover:border-tech-accent/55"
            />
          </Link>

          <div className="flex flex-col gap-3 md:col-span-5">
            <ProjectMeta
              index={0}
              year={leadProject.year}
              status={leadProject.status}
              statusLabel={getProjectStatusLabel(leadProject.status, dict.projects)}
            />

            <CardHeading className="font-heading text-xl font-bold leading-snug tracking-tight sm:text-2xl">
              <Link
                href={`/${lang}/projects/${leadProject.slug}` as Route}
                transitionTypes={['nav-forward']}
                className="transition-colors hover:text-tech-accent"
              >
                {leadProject.title}
              </Link>
            </CardHeading>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {leadProject.tagline}
            </p>

            {has(leadProject.result) && (
              <p className="border-l-2 border-tech-accent/60 pl-3 text-xs leading-relaxed font-medium text-foreground/90">
                {leadProject.result}
              </p>
            )}

            <StackList stack={leadProject.stack} />

            <ProjectActions lang={lang} dict={dict} project={leadProject} />
          </div>
        </article>
      )}

      <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2">
        {gridProjects.map((project, idx) => {
          const displayIndex = hasFeaturedLead ? idx + 1 : idx;
          const cardCover = project.coverImage ?? project.cover;
          const detailHref = `/${lang}/projects/${project.slug}` as Route;

          return (
            <article key={project.slug} className="flex h-full flex-col gap-3">
              <Link
                href={detailHref}
                transitionTypes={['nav-forward']}
                className="group block"
              >
                <ProjectCover
                  cover={cardCover}
                  slug={project.slug}
                  category={project.category}
                  className={cn(
                    'transition-colors duration-200 group-hover:border-tech-accent/55',
                  )}
                />
              </Link>

              <div className="flex flex-1 flex-col gap-2.5 pt-0.5">
                <ProjectMeta
                  index={displayIndex}
                  year={project.year}
                  status={project.status}
                  statusLabel={getProjectStatusLabel(project.status, dict.projects)}
                />

                <CardHeading className="font-heading text-lg font-semibold leading-snug tracking-tight">
                  <Link
                    href={detailHref}
                    transitionTypes={['nav-forward']}
                    className="transition-colors hover:text-tech-accent"
                  >
                    {project.title}
                  </Link>
                </CardHeading>

                <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {project.tagline}
                </p>

                {has(project.result) && (
                  <p className="border-l-2 border-tech-accent/55 pl-2.5 text-xs leading-relaxed font-medium text-foreground/85">
                    {project.result}
                  </p>
                )}

                <div className="mt-auto space-y-2.5 pt-1">
                  <StackList stack={project.stack} />
                  <ProjectActions lang={lang} dict={dict} project={project} />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
