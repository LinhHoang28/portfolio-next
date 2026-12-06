import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowUpRight, Mail } from 'lucide-react';
import { hasLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { pageMetadata } from '@/lib/seo';
import { isContactDeliveryConfigured } from '@/lib/contact';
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
  const fallbackMailto =
    !isContactDeliveryConfigured() && has(profile.email)
      ? profile.email
      : null;

  return (
    <PageViewTransition>
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="space-y-2 border-b pb-6">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-blue-400">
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
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              {dict.contact.directChannels}
            </h2>

            <div className="space-y-3">
              {has(profile.email) && (
                <div className="space-y-2.5 rounded-xl border border-border bg-card p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_1px_2px_rgba(0,0,0,0.25)]">
                  <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                    <Mail className="size-3.5 text-blue-600 dark:text-blue-400" />
                    <span>{dict.ui.emailLabel}</span>
                  </div>
                  <p className="font-mono text-sm break-all">{profile.email}</p>
                  <CopyEmailButton email={profile.email} />
                </div>
              )}

              {has(profile.github) && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 text-card-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-200 ease-out hover:border-blue-500/35 hover:shadow-sm dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_1px_2px_rgba(0,0,0,0.25)] dark:hover:border-blue-500/35"
                >
                  <div className="flex items-center gap-3">
                    <div className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/60 text-foreground transition-colors duration-200 group-hover:border-blue-500/35 group-hover:bg-blue-500/10 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                      <GitHubIcon className="size-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">GitHub</p>
                      <p className="font-mono text-xs text-muted-foreground">
                        @{profile.brandName}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                </a>
              )}

              {has(profile.linkedin) && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 text-card-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-200 ease-out hover:border-blue-500/35 hover:shadow-sm dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_1px_2px_rgba(0,0,0,0.25)] dark:hover:border-blue-500/35"
                >
                  <div className="flex items-center gap-3">
                    <div className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/60 text-foreground transition-colors duration-200 group-hover:border-blue-500/35 group-hover:bg-blue-500/10 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                      <LinkedInIcon className="size-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">LinkedIn</p>
                      <p className="font-mono text-xs text-muted-foreground">
                        hoang-linh-dang
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                </a>
              )}
            </div>
          </aside>

          <div className="space-y-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              {dict.contact.sendMessageHeading}
            </h2>
            <ContactForm
              fallbackMailtoEmail={fallbackMailto}
              className="mx-0 mt-0 max-w-none"
            />
          </div>
        </div>
      </main>
    </PageViewTransition>
  );
}
