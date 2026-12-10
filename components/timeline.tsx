import Link from 'next/link';
import type { Route } from 'next';
import { ArrowRight, Briefcase, FolderGit2, GraduationCap } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { pick } from '@/i18n/localized';
import { formatPeriod } from '@/lib/date';
import { education } from '@/content/education';
import { experiences } from '@/content/experience';
import { getVisibleProjects, localizeProject } from '@/content/projects';
import { has } from '@/content/types';
import { getProjectStatusLabel } from '@/components/projects/project-status-badge';
import { Button } from '@/components/ui/button';

type TimelineEntry = {
  id: string;
  kind: 'education' | 'experience' | 'project';
  sortKey: string;
  period: string;
  title: string;
  href?: Route;
  subtitle: string;
  details: string[];
  actionUrl?: string | null;
  actionLabel?: string;
};

export function Timeline({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const items: TimelineEntry[] = [];

  for (const edu of education) {
    if (!has(edu.start)) continue;
    const details: string[] = [];
    if (has(edu.gpa)) {
      details.push(`${dict.about.gpaLabel} ${edu.gpa.value}/${edu.gpa.scale}`);
    }
    if (has(edu.courses)) {
      details.push(`${dict.about.coursesLabel} ${pick(edu.courses, lang).join(', ')}`);
    }
    items.push({
      id: `edu-${edu.school.en}-${edu.start}`,
      kind: 'education',
      sortKey: edu.start,
      period: formatPeriod(
        edu.start,
        has(edu.end) ? edu.end : null,
        lang,
        dict.about.present,
        edu.expected ? dict.about.expected : undefined,
      ),
      title: `${pick(edu.degree, lang)} · ${pick(edu.field, lang)}`,
      subtitle: `${pick(edu.school, lang)} · ${pick(edu.location, lang)}`,
      details,
      actionUrl: has(edu.url) ? edu.url : null,
      actionLabel: dict.ui.facultyWebsite,
    });
  }

  for (const exp of experiences) {
    if (!has(exp.start)) continue;
    const subtitleParts = [pick(exp.organization, lang)];
    if (has(exp.location)) {
      subtitleParts.push(pick(exp.location, lang));
    }
    items.push({
      id: `exp-${exp.organization.en}-${exp.role.en}-${exp.start}`,
      kind: 'experience',
      sortKey: exp.start,
      period: formatPeriod(
        exp.start,
        has(exp.end) ? exp.end : null,
        lang,
        dict.about.present,
      ),
      title: pick(exp.role, lang),
      subtitle: subtitleParts.join(' · '),
      details: pick(exp.bullets, lang),
    });
  }

  for (const rawProject of getVisibleProjects()) {
    const project = localizeProject(rawProject, lang);
    const period =
      project.status === 'done'
        ? String(project.year)
        : `${project.year} · ${getProjectStatusLabel(project.status, dict.projects)}`;
    items.push({
      id: `project-${project.slug}`,
      kind: 'project',
      sortKey: String(project.year),
      period,
      title: project.title,
      href: `/${lang}/projects/${project.slug}` as Route,
      subtitle: project.role ?? '',
      details: [project.tagline],
    });
  }

  if (items.length === 0) return null;

  items.sort((a, b) => b.sortKey.localeCompare(a.sortKey));

  const heading =
    items.length < 3 ? dict.about.educationHeading : dict.about.timelineHeading;

  return (
    <section className="mt-14 border-t border-border pt-10">
      <h2 className="text-xl font-semibold tracking-tight">{heading}</h2>

      <ol className="relative mt-6 space-y-6 border-l border-border pl-6">
        {items.map((item) => {
          const Icon =
            item.kind === 'education'
              ? GraduationCap
              : item.kind === 'experience'
                ? Briefcase
                : FolderGit2;

          return (
            <li
              key={item.id}
              className="relative border-b border-border/60 pb-6 last:border-b-0 last:pb-0"
            >
              <span
                aria-hidden
                className="absolute -left-[34px] top-0.5 inline-flex size-5 items-center justify-center rounded-full border border-border bg-background text-tech-accent"
              >
                <Icon className="size-3" />
              </span>
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <h3 className="text-sm font-semibold tracking-tight">
                  {item.href ? (
                    <Link
                      href={item.href}
                      transitionTypes={['nav-forward']}
                      className="underline decoration-border underline-offset-4 transition-colors hover:text-tech-accent hover:decoration-tech-accent"
                    >
                      {item.title}
                    </Link>
                  ) : (
                    item.title
                  )}
                </h3>
                <span className="shrink-0 font-sans text-xs tabular-nums text-muted-foreground">
                  {item.period}
                </span>
              </div>
              {has(item.subtitle) && (
                <p className="mt-1 text-xs text-muted-foreground">
                  {item.subtitle}
                </p>
              )}
              {item.details.length > 0 && (
                <ul className="mt-2.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-muted-foreground">
                  {item.details.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              )}
              {has(item.actionUrl) && has(item.actionLabel) && (
                <div className="mt-3">
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="w-fit cursor-pointer"
                  >
                    <a
                      href={item.actionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.actionLabel}
                      <ArrowRight className="size-3.5" />
                    </a>
                  </Button>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
