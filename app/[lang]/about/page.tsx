import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { Route } from 'next';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  Cpu,
  Globe,
  Waves,
} from 'lucide-react';
import portraitImg from '@/public/me.png';
import { hasLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { pick } from '@/i18n/localized';
import { formatPeriod } from '@/lib/date';
import { pageMetadata } from '@/lib/seo';
import { profile } from '@/content/profile';
import { skills } from '@/content/skills';
import { experiences } from '@/content/experience';
import { awards } from '@/content/awards';
import { site } from '@/content/site';
import { has } from '@/content/types';
import { Button } from '@/components/ui/button';
import { PageViewTransition } from '@/components/page-view-transition';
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
    `${dict.site.name} — ${pick(profile.headline, lang)}`,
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
        <div className="grid items-start gap-10 md:grid-cols-[200px_1fr]">
          {has(profile.photo) && (
            <div className="mx-auto md:mx-0">
              <div className="size-44 overflow-hidden rounded-lg border border-border bg-muted sm:size-48">
                <Image
                  src={portraitImg}
                  alt={`${dict.about.portraitAlt} ${dict.site.name}`}
                  width={480}
                  height={480}
                  priority
                  quality={90}
                  placeholder="blur"
                  sizes="(max-width: 768px) 220px, 240px"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-2.5 text-center font-sans text-xs text-muted-foreground md:text-left">
                {pick(profile.location, lang)}
              </p>
            </div>
          )}

          <div className="space-y-6">
            <div>
              <p className="font-sans text-xs font-semibold tracking-[0.06em] uppercase text-tech-accent">
                {dict.about.eyebrow}
              </p>
              <h1 className="mt-1.5 text-3xl font-bold tracking-tight sm:text-4xl">
                {dict.site.name}
              </h1>
              <p className="mt-2.5 font-sans text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                {pick(profile.headline, lang)}
              </p>
            </div>

            <div className="max-w-prose space-y-3.5 text-base leading-relaxed text-muted-foreground">
              {pick(profile.about, lang).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {has(profile.tagline) && (
                <blockquote className="border-l-2 border-tech-accent/70 pl-4 text-sm italic text-foreground/85">
                  {profile.tagline}
                </blockquote>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
              <Button asChild className="cursor-pointer">
                <Link
                  href={`/${lang}/projects` as Route}
                  transitionTypes={['nav-forward']}
                >
                  {dict.ui.viewProjects}
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Link
                href={`/${lang}/cv` as Route}
                transitionTypes={['nav-forward']}
                className="inline-flex min-h-8 items-center text-sm font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-tech-accent hover:decoration-tech-accent"
              >
                {dict.ui.viewCv}
              </Link>
              {site.features.contact && (
                <Link
                  href={`/${lang}/contact` as Route}
                  transitionTypes={['nav-forward']}
                  className="group inline-flex min-h-8 items-center gap-1 text-sm font-medium text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-tech-accent"
                >
                  <span>{dict.ui.contact}</span>
                  <ArrowRight className="size-3.5 transition-transform duration-150 ease-out group-hover:translate-x-0.5" />
                </Link>
              )}
            </div>
          </div>
        </div>

        {experiences.length > 0 && (
          <section className="mt-14 border-t border-border pt-10">
            <h2 className="text-xl font-semibold tracking-tight">
              {dict.about.experienceHeading}
            </h2>
            <div className="mt-6 divide-y divide-border border-t border-b border-border">
              {experiences.map((exp) => (
                <div
                  key={`${exp.organization.en}-${exp.start}`}
                  className="grid gap-2 py-5 md:grid-cols-[200px_1fr] md:gap-8"
                >
                  <div className="space-y-1">
                    <p className="font-sans text-xs tabular-nums text-muted-foreground">
                      {formatPeriod(exp.start, exp.end, lang, dict.about.present)}
                    </p>
                    {has(exp.location) && (
                      <p className="font-sans text-[11px] text-muted-foreground">
                        {pick(exp.location, lang)}
                      </p>
                    )}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold tracking-tight">
                      {pick(exp.role, lang)}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {pick(exp.organization, lang)}
                    </p>
                    <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted-foreground">
                      {pick(exp.bullets, lang).map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {awards.length > 0 && (
          <section className="mt-14 border-t border-border pt-10">
            <h2 className="text-xl font-semibold tracking-tight">
              {dict.about.awardsHeading}
            </h2>
            <div className="mt-6 grid gap-x-8 border-t border-border sm:grid-cols-2">
              {awards.map((award) => (
                <div
                  key={award.title.en}
                  className="border-b border-border py-4"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-sm font-semibold">
                      {pick(award.title, lang)}
                    </h3>
                    <span className="shrink-0 font-sans text-xs tabular-nums text-muted-foreground">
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

        <section className="mt-14 border-t border-border pt-10">
          <h2 className="text-xl font-semibold tracking-tight">
            {dict.about.skillsHeading}
          </h2>
          <div className="mt-6 grid gap-8 sm:grid-cols-3">
            {skills.map((group) => {
              const Icon = skillIcons[group.id];
              return (
                <div key={group.id} className="space-y-3">
                  <div className="flex items-center gap-2 border-b border-border pb-2.5">
                    <Icon className="size-4 shrink-0 text-tech-accent" />
                    <h3 className="text-sm font-semibold tracking-tight">
                      {pick(group.category, lang)}
                    </h3>
                  </div>
                  <ul className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-sm bg-muted/75 px-2 py-0.5 font-sans text-xs font-medium text-foreground/85"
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
      </main>
    </PageViewTransition>
  );
}
