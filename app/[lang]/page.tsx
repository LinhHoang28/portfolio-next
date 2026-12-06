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
import { isContactDeliveryConfigured } from '@/lib/contact';
import { ContactForm } from '@/components/contact-form';
import { CornerCrosshairs } from '@/components/corner-crosshairs';
import { ProjectList } from '@/components/projects/project-list';
import { SignalLabBanner } from '@/components/signal-lab/signal-lab-banner';
import { Button } from '@/components/ui/button';
import { PageViewTransition } from '@/components/page-view-transition';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};

  return pageMetadata(
    lang,
    '/',
    `${profile.displayName} — ${pick(profile.title, lang)}`,
    pick(profile.summary, lang),
  );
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

  const sameAs = [profile.github, profile.linkedin].filter(has);
  const alumniOf = education.map((edu) => ({
    '@type': 'CollegeOrUniversity',
    name: pick(edu.school, lang),
    ...(has(edu.url) ? { url: edu.url } : {}),
  }));

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    inLanguage: lang,
    name: has(profile.legalName)
      ? pick(profile.legalName, lang)
      : profile.displayName,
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
      <main className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
        <Hero lang={lang} dict={dict} />

        {featured.length > 0 && (
          <section id="featured" className="scroll-mt-24 border-b py-14">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  <span className="text-muted-foreground/70">01 / </span>
                  {dict.home.featuredEyebrow}
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight">
                  {dict.home.featuredHeading}
                </h2>
              </div>
              <Button
                asChild
                variant="outline"
                size="sm"
                className="w-fit cursor-pointer"
              >
                <Link
                  href={`/${lang}/projects` as Route}
                  transitionTypes={['nav-forward']}
                >
                  {dict.ui.viewAllProjects}
                  <ArrowRight className="size-3.5" />
                </Link>
              </Button>
            </div>
            <ProjectList lang={lang} dict={dict} projects={featured} />
          </section>
        )}

        {site.features.lab && (
          <section aria-label={dict.ui.labCardTitle} className="border-b py-12">
            <SignalLabBanner
              lang={lang}
              dict={dict}
              variant="compact"
              sectionPrefix="02 /"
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

        {site.features.contact && (
          <section id="contact" className="scroll-mt-24 border-t py-14 text-center">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-blue-400">
              <span className="text-muted-foreground/70">04 / </span>
              {dict.home.connectEyebrow}
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight">
              {dict.home.contactHeading}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
              {dict.home.contactLeadBefore}{' '}
              <Link
                href={`/${lang}/projects` as Route}
                transitionTypes={['nav-forward']}
                className="font-medium text-foreground underline underline-offset-4"
              >
                {dict.home.contactLeadLink}
              </Link>
              {dict.home.contactLeadAfter}
            </p>
            <div className="relative mx-auto max-w-lg">
              <CornerCrosshairs />
              <ContactForm
                fallbackMailtoEmail={
                  !isContactDeliveryConfigured() && has(profile.email)
                    ? profile.email
                    : null
                }
              />
            </div>
          </section>
        )}
      </main>
    </PageViewTransition>
  );
}
