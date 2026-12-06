import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { Route } from 'next';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  ArrowUpRight,
  Award as AwardIcon,
  Briefcase,
  Cpu,
  Globe,
  GraduationCap,
  Waves,
} from 'lucide-react';
import portraitImg from '@/public/me.png';
import { hasLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { pick } from '@/i18n/localized';
import { formatPeriod } from '@/lib/date';
import { pageMetadata } from '@/lib/seo';
import { profile } from '@/content/profile';
import { education } from '@/content/education';
import { skills } from '@/content/skills';
import { experiences } from '@/content/experience';
import { awards } from '@/content/awards';
import { site } from '@/content/site';
import { has } from '@/content/types';
import { Button } from '@/components/ui/button';
import { PageViewTransition } from '@/components/page-view-transition';
import { SignalLabBanner } from '@/components/signal-lab/signal-lab-banner';
import { Timeline } from '@/components/timeline';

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
    '/about',
    dict.about.title,
    `${profile.displayName} — ${pick(profile.headline, lang)}`,
  );
}

const skillIcons = {
  embedded: Cpu,
  simulation: Waves,
  web: Globe,
};

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = await getDictionary(lang);

  return (
    <PageViewTransition>
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid items-start gap-10 md:grid-cols-[208px_1fr]">
          {has(profile.photo) && (
            <div className="mx-auto md:mx-0">
              <div className="size-44 overflow-hidden rounded-2xl border bg-muted shadow-sm sm:size-52">
                <Image
                  src={portraitImg}
                  alt={pick(profile.photo.alt, lang)}
                  width={480}
                  height={480}
                  priority
                  quality={90}
                  placeholder="blur"
                  sizes="(max-width: 768px) 220px, 260px"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-3 text-center font-mono text-xs text-muted-foreground md:text-left">
                {pick(profile.location, lang)}
              </p>
            </div>
          )}

          <div className="space-y-6">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-blue-400">
                {dict.about.eyebrow}
              </p>
              <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
                {profile.displayName}
              </h1>
              <ul
                aria-label={pick(profile.headline, lang)}
                className="mt-2.5 flex flex-wrap items-center gap-2 font-mono text-xs sm:text-[13px]"
              >
                {pick(profile.headline, lang)
                  .split(' · ')
                  .map((item) => item.trim())
                  .filter(Boolean)
                  .map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-border/70 bg-muted/50 px-2.5 py-0.5 text-foreground/85"
                    >
                      {item}
                    </li>
                  ))}
              </ul>
            </div>

            <div className="space-y-3 text-base leading-relaxed text-muted-foreground">
              {pick(profile.about, lang).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {has(profile.tagline) && (
                <blockquote className="border-l-2 pl-4 font-mono text-xs italic text-foreground/80">
                  {profile.tagline}
                </blockquote>
              )}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Button asChild className="cursor-pointer">
                <Link
                  href={`/${lang}/projects` as Route}
                  transitionTypes={['nav-forward']}
                >
                  {dict.ui.viewProjects}
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="cursor-pointer">
                <Link
                  href={`/${lang}/cv` as Route}
                  transitionTypes={['nav-forward']}
                >
                  {dict.ui.viewCv}
                </Link>
              </Button>
              {site.features.contact && (
                <Button
                  asChild
                  variant="ghost"
                  className="group cursor-pointer border border-transparent hover:border-border/60 hover:bg-accent hover:text-accent-foreground"
                >
                  <Link
                    href={`/${lang}/contact` as Route}
                    transitionTypes={['nav-forward']}
                  >
                    {dict.ui.contact}
                    <ArrowRight className="size-4 opacity-70 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>

        {education.length > 0 && (
          <section className="mt-14 border-t pt-10">
            <div className="flex items-center gap-2">
              <GraduationCap className="size-5 text-muted-foreground" />
              <h2 className="text-xl font-semibold tracking-tight">
                {dict.about.educationHeading}
              </h2>
            </div>
            <div className="mt-6 grid gap-4">
              {education.map((edu) => (
                <div
                  key={edu.school.en}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card p-5 text-card-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_1px_2px_rgba(0,0,0,0.25)] sm:flex-row sm:items-start"
                >
                  <div className="space-y-1.5">
                    <h3 className="text-base font-semibold tracking-tight">
                      {pick(edu.school, lang)}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {pick(edu.degree, lang)} · {pick(edu.field, lang)} ·{' '}
                      {pick(edu.location, lang)}
                    </p>
                    {has(edu.start) && (
                      <p className="font-mono text-xs tabular-nums text-muted-foreground">
                        {formatPeriod(
                          edu.start,
                          edu.end,
                          lang,
                          dict.about.present,
                          edu.expected ? dict.about.expected : undefined,
                        )}
                      </p>
                    )}
                    {has(edu.gpa) && (
                      <p className="font-mono text-xs text-muted-foreground">
                        {dict.about.gpaLabel} {edu.gpa.value}/{edu.gpa.scale}
                      </p>
                    )}
                    {has(edu.thesis) && (
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        <span className="font-medium text-foreground">
                          {dict.about.thesisLabel}{' '}
                        </span>
                        {pick(edu.thesis.title, lang)}
                        {has(edu.thesis.advisor) && (
                          <span>
                            {' '}
                            ({dict.about.advisorLabel} {edu.thesis.advisor})
                          </span>
                        )}
                      </p>
                    )}
                    {has(edu.courses) && (
                      <p className="text-xs text-muted-foreground">
                        <span className="font-medium text-foreground">
                          {dict.about.coursesLabel}{' '}
                        </span>
                        {pick(edu.courses, lang).join(', ')}
                      </p>
                    )}
                  </div>
                  {has(edu.url) && (
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="w-fit shrink-0 cursor-pointer"
                    >
                      <a
                        href={edu.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {dict.ui.facultyWebsite}
                        <ArrowUpRight className="size-3.5" />
                      </a>
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {experiences.length > 0 && (
          <section className="mt-14 border-t pt-10">
            <div className="flex items-center gap-2">
              <Briefcase className="size-5 text-muted-foreground" />
              <h2 className="text-xl font-semibold tracking-tight">
                {dict.about.experienceHeading}
              </h2>
            </div>
            <div className="mt-6 grid gap-4">
              {experiences.map((exp) => (
                <div
                  key={`${exp.organization.en}-${exp.start}`}
                  className="rounded-xl border bg-card p-5 text-card-foreground"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold">
                      {pick(exp.role, lang)}
                    </h3>
                    <span className="font-mono text-xs text-muted-foreground">
                      {formatPeriod(exp.start, exp.end, lang, dict.about.present)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {pick(exp.organization, lang)}
                    {has(exp.location) && ` · ${pick(exp.location, lang)}`}
                  </p>
                  <ul className="mt-3 list-disc space-y-1 pl-4 text-xs text-muted-foreground">
                    {pick(exp.bullets, lang).map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {awards.length > 0 && (
          <section className="mt-14 border-t pt-10">
            <div className="flex items-center gap-2">
              <AwardIcon className="size-5 text-muted-foreground" />
              <h2 className="text-xl font-semibold tracking-tight">
                {dict.about.awardsHeading}
              </h2>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {awards.map((award) => (
                <div
                  key={award.title.en}
                  className="rounded-xl border bg-card p-5 text-card-foreground"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold">
                      {pick(award.title, lang)}
                    </h3>
                    <span className="font-mono text-xs text-muted-foreground">
                      {award.year}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {pick(award.issuer, lang)}
                  </p>
                  {has(award.description) && (
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {pick(award.description, lang)}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        <Timeline lang={lang} dict={dict} />

        <section className="mt-14 border-t pt-10">
          <h2 className="text-xl font-semibold tracking-tight">
            {dict.about.skillsHeading}
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {skills.map((group) => {
              const Icon = skillIcons[group.id];
              return (
                <div
                  key={group.id}
                  className="rounded-xl border border-border bg-card p-5 text-card-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_1px_2px_rgba(0,0,0,0.25)]"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="inline-flex size-8 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-blue-600 dark:text-blue-400">
                      <Icon className="size-4" />
                    </div>
                    <h3 className="text-sm font-semibold tracking-tight">
                      {pick(group.category, lang)}
                    </h3>
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-border bg-muted/60 px-2.5 py-1 font-mono text-xs text-foreground/80"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {site.features.lab && (
          <section className="mt-14 border-t pt-10">
            <SignalLabBanner lang={lang} dict={dict} />
          </section>
        )}
      </main>
    </PageViewTransition>
  );
}
