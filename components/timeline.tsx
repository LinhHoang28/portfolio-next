import { Briefcase, CalendarClock, GraduationCap } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { pick } from '@/i18n/localized';
import { formatPeriod } from '@/lib/date';
import { education } from '@/content/education';
import { experiences } from '@/content/experience';
import { has } from '@/content/types';

type TimelineEntry = {
  id: string;
  kind: 'education' | 'experience';
  start: string;
  end: string | null;
  expected?: boolean;
  title: string;
  subtitle: string;
  details: string[];
};

export function Timeline({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const items: TimelineEntry[] = [];

  for (const edu of education) {
    if (!has(edu.start)) continue;
    const details: string[] = [];
    if (has(edu.gpa)) {
      details.push(`${dict.about.gpaLabel} ${edu.gpa.value}/${edu.gpa.scale}`);
    }
    if (has(edu.thesis)) {
      details.push(`${dict.about.thesisLabel} ${pick(edu.thesis.title, lang)}`);
    }
    items.push({
      id: `edu-${edu.school.en}-${edu.start}`,
      kind: 'education',
      start: edu.start,
      end: has(edu.end) ? edu.end : null,
      expected: edu.expected,
      title: `${pick(edu.degree, lang)} · ${pick(edu.field, lang)}`,
      subtitle: `${pick(edu.school, lang)} · ${pick(edu.location, lang)}`,
      details,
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
      start: exp.start,
      end: has(exp.end) ? exp.end : null,
      title: pick(exp.role, lang),
      subtitle: subtitleParts.join(' · '),
      details: pick(exp.bullets, lang),
    });
  }

  if (items.length === 0) return null;

  items.sort((a, b) => b.start.localeCompare(a.start));

  return (
    <section className="mt-14 border-t pt-10">
      <div className="flex items-center gap-2">
        <CalendarClock className="size-5 text-muted-foreground" />
        <h2 className="text-xl font-semibold tracking-tight">
          {dict.about.timelineHeading}
        </h2>
      </div>

      <ol className="relative mt-6 space-y-6 border-l pl-6">
        {items.map((item) => {
          const Icon =
            item.kind === 'education' ? GraduationCap : Briefcase;
          const period = formatPeriod(
            item.start,
            item.end,
            lang,
            dict.about.present,
            item.expected ? dict.about.expected : undefined,
          );

          return (
            <li key={item.id} className="relative">
              <span
                aria-hidden
                className="absolute -left-[33px] top-1 inline-flex size-5 items-center justify-center rounded-full border bg-background text-muted-foreground"
              >
                <Icon className="size-3" />
              </span>
              <div className="rounded-xl border bg-card p-4 text-card-foreground">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    {period}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {item.subtitle}
                </p>
                {item.details.length > 0 && (
                  <ul className="mt-2.5 list-disc space-y-1 pl-4 text-xs text-muted-foreground">
                    {item.details.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
