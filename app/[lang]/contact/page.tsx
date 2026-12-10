import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/content/site';
import { ContactForm } from '@/components/contact-form';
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

        <div className="mx-auto mt-10 max-w-xl space-y-4">
          <h2 className="text-center font-sans text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground">
            {dict.contact.sendMessageHeading}
          </h2>
          <ContactForm className="mx-auto mt-0 w-full max-w-none" />
        </div>
      </main>
    </PageViewTransition>
  );
}
