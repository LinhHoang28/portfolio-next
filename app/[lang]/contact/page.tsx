import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowRight, Mail } from 'lucide-react';
import { hasLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { pageMetadata } from '@/lib/seo';
import { profile } from '@/content/profile';
import { site } from '@/content/site';
import { has } from '@/content/types';
import { GitHubIcon, LinkedInIcon } from '@/components/brand-icons';
import { ContactForm } from '@/components/contact-form';
import { CopyEmailButton } from '@/components/copy-email-button';
import { PageViewTransition } from '@/components/page-view-transition';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang) || !site.features.contact) return {};

  const dict = await getDictionary(lang);
  return pageMetadata(
    lang,
    '/contact',
    dict.contact.pageTitle,
    dict.contact.pageSubtitle,
  );
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang) || !site.features.contact) notFound();

  const dict = await getDictionary(lang);

  return (
    <PageViewTransition>
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="space-y-2 border-b border-border pb-6">
          <p className="font-sans text-xs font-semibold tracking-[0.06em] uppercase text-tech-accent">
            {dict.contact.pageEyebrow}
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {dict.contact.pageTitle}
          </h1>
          <p className="max-w-2xl text-muted-foreground">
            {dict.contact.pageSubtitle}
          </p>
        </div>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[320px_1fr]">
          <aside className="space-y-4">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground">
              {dict.contact.directChannels}
            </h2>

            <div className="divide-y divide-border border-t border-b border-border">
              {has(profile.email) && (
                <div className="space-y-1.5 py-4">
                  <div className="flex items-center gap-2 font-sans text-xs font-medium text-muted-foreground">
                    <Mail className="size-3.5 text-tech-accent" />
                    <span>{dict.ui.emailLabel}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-sans text-sm break-all text-foreground">
                      {profile.email}
                    </p>
                    <CopyEmailButton email={profile.email} />
                  </div>
                </div>
              )}

              {has(profile.github) && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 py-4 transition-colors hover:text-tech-accent"
                >
                  <div className="flex items-center gap-3">
                    <GitHubIcon className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-tech-accent" />
                    <div>
                      <p className="text-sm font-semibold">GitHub</p>
                      <p className="font-sans text-xs text-muted-foreground">
                        @{profile.brandName}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:text-tech-accent" />
                </a>
              )}

              {has(profile.linkedin) && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 py-4 transition-colors hover:text-tech-accent"
                >
                  <div className="flex items-center gap-3">
                    <LinkedInIcon className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-tech-accent" />
                    <div>
                      <p className="text-sm font-semibold">LinkedIn</p>
                      <p className="font-sans text-xs text-muted-foreground">
                        hoang-linh-dang
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:text-tech-accent" />
                </a>
              )}
            </div>
          </aside>

          <div className="space-y-4">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground">
              {dict.contact.sendMessageHeading}
            </h2>
            <ContactForm className="mx-0 mt-0 max-w-none" />
          </div>
        </div>
      </main>
    </PageViewTransition>
  );
}
