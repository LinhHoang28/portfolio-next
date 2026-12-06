import Link from 'next/link';
import type { Route } from 'next';
import { ArrowRight, ArrowUpRight, FileText, FolderGit2 } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { has, type LocalizedProject } from '@/content/types';
import { ProjectCover } from '@/components/projects/project-cover';
import { ProjectStatusBadge } from '@/components/projects/project-status-badge';
import { SpotlightCard } from '@/components/spotlight-card';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';

type Props = {
  lang: Locale;
  dict: Dictionary;
  projects: LocalizedProject[];
};

function StackBadges({ stack }: { stack: string[] }) {
  if (!has(stack)) return null;
  const visible = stack.slice(0, 4);
  return (
    <div className="flex flex-wrap gap-1.5">
      {visible.map((item) => (
        <span
          key={item}
          className="rounded-md border border-border bg-muted/60 px-2 py-0.5 font-mono text-[11px] text-foreground/80"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

export function ProjectList({ lang, dict, projects }: Props) {
  const statusLabels: Record<LocalizedProject['status'], string> = {
    done: dict.projects.statusCompleted,
    'in-progress': dict.projects.statusInProgress,
  };

  if (projects.length === 0) {
    return (
      <div className="rounded-xl border border-dashed p-8 text-center">
        <p className="text-sm text-muted-foreground">
          {dict.ui.noMatchingProjects}
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {projects.map((project) => {
        const cardCover = project.coverImage ?? project.cover;
        return (
          <SpotlightCard key={project.slug} className="h-full rounded-xl">
            <Card className="group flex h-full flex-col pt-0 transition-all duration-200 ease-out hover:border-blue-500/35 hover:shadow-sm dark:hover:border-blue-500/35">
              <ProjectCover
                cover={cardCover}
                slug={project.slug}
                category={project.category}
              />

            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {project.year}
                </span>
                <ProjectStatusBadge
                  status={project.status}
                  label={statusLabels[project.status]}
                />
              </div>
              <CardTitle className="line-clamp-2 min-h-[3.5rem] text-lg leading-snug">
                {project.title}
              </CardTitle>
              <CardDescription className="line-clamp-2 min-h-[2.75rem] leading-relaxed">
                {project.tagline}
              </CardDescription>
            </CardHeader>

            <CardContent className="flex flex-1 flex-col gap-3">
              {has(project.bullets) && (
                <ul className="space-y-1 text-xs text-muted-foreground">
                  {project.bullets.slice(0, 2).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 size-1 shrink-0 rounded-full bg-foreground/50" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-auto pt-1">
                <StackBadges stack={project.stack} />
              </div>
            </CardContent>

            <CardFooter className="mt-auto flex-wrap gap-2">
              <Button asChild variant="outline" size="sm" className="cursor-pointer">
                <Link
                  href={`/${lang}/projects/${project.slug}` as Route}
                  transitionTypes={['nav-forward']}
                >
                  {dict.ui.viewDetails}
                  <ArrowRight className="size-3.5 transition-transform duration-150 ease-out group-hover/button:translate-x-0.5" />
                </Link>
              </Button>

              {has(project.links.repo) && (
                <Button asChild variant="ghost" size="sm" className="cursor-pointer">
                  <a
                    href={project.links.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FolderGit2 className="size-3.5" />
                    {dict.ui.sourceCode}
                  </a>
                </Button>
              )}

              {has(project.links.demo) && (
                <Button asChild variant="ghost" size="sm" className="cursor-pointer">
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ArrowUpRight className="size-3.5" />
                    {dict.ui.demo}
                  </a>
                </Button>
              )}

              {has(project.links.report) && (
                <Button asChild variant="ghost" size="sm" className="cursor-pointer">
                  <a
                    href={project.links.report}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FileText className="size-3.5" />
                    {dict.ui.report}
                  </a>
                </Button>
              )}
            </CardFooter>
            </Card>
          </SpotlightCard>
        );
      })}
    </div>
  );
}
