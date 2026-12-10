import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import type { Route } from 'next';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { hasLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { pick } from '@/i18n/localized';
import { pageMetadata } from '@/lib/seo';
import { profile } from '@/content/profile';
import { education } from '@/content/education';
import { site } from '@/content/site';
import { has } from '@/content/types';
import { getFeaturedProjects } from '@/content/projects';
import { Hero } from '@/components/hero';
import { GitHubRepos, GitHubReposSkeleton } from '@/components/github-repos';
import { ProjectList } from '@/components/projects/project-list';
import { PageViewTransition } from '@/components/page-view-transition';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};

  const dict = await getDictionary(lang);
  const fullTitle = `${dict.site.name} — ${pick(profile.title, lang)}`;

  return {
    ...pageMetadata(
      lang,
      '/',
      fullTitle,
      pick(profile.summary, lang),
    ),
    title: {
      absolute: fullTitle,
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const [dict, featured] = await Promise.all([
    getDictionary(lang),
    getFeaturedProjects(lang, 3),
  ]);

  const sameAs = [profile.github, profile.linkedin, profile.facebook].filter(has);
  const alumniOf = education.map((edu) => ({
    '@type': 'CollegeOrUniversity',
    name: pick(edu.school, lang),
    ...(has(edu.url) ? { url: edu.url } : {}),
  }));

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    inLanguage: lang,
    name: dict.site.name,
    url: `${site.url}/${lang}`,
    jobTitle: pick(profile.headline, lang),
    description: pick(profile.summary, lang),
    ...(alumniOf.length > 0 ? { alumniOf } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <PageViewTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <main className="mx-auto max-w-5xl px-4 sm:px-6">
        <Hero lang={lang} dict={dict} />

        {featured.length > 0 && (
          <section id="featured" className="scroll-mt-24 border-b border-border py-14">
            <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="font-sans text-xs font-semibold tracking-[0.06em] uppercase text-tech-accent">
                  {dict.home.featuredEyebrow}
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight">
                  {dict.home.featuredHeading}
                </h2>
              </div>
              <Link
                href={`/${lang}/projects` as Route}
                transitionTypes={['nav-forward']}
                className="group inline-flex w-fit items-center gap-1.5 text-sm font-medium text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-tech-accent"
              >
                <span>{dict.ui.viewAllProjects}</span>
                <ArrowRight className="size-3.5 transition-transform duration-150 ease-out group-hover:translate-x-0.5" />
              </Link>
            </div>
            <ProjectList
              lang={lang}
              dict={dict}
              projects={featured}
              variant="featured"
            />
          </section>
        )}

        {site.features.github && (
          <Suspense
            fallback={<GitHubReposSkeleton label={dict.ui.loadingGithub} />}
          >
            <GitHubRepos
              username={profile.brandName}
              githubUrl={profile.github}
              lang={lang}
              dict={dict}
            />
          </Suspense>
        )}
      </main>
    </PageViewTransition>
  );
}
