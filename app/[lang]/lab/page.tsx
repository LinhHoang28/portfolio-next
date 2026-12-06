import type { Metadata } from 'next';
import Link from 'next/link';
import type { Route } from 'next';
import { notFound } from 'next/navigation';
import { ArrowLeft, Sigma } from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { hasLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/content/site';
import { PageViewTransition } from '@/components/page-view-transition';
import { SignalSandboxDynamic } from '@/components/signal-lab/signal-sandbox-dynamic';

function renderFormula(latex: string): string {
  return katex.renderToString(latex, {
    displayMode: true,
    throwOnError: false,
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang) || !site.features.lab) return {};

  const dict = await getDictionary(lang);
  return pageMetadata(
    lang,
    '/lab',
    dict.lab.pageTitle,
    dict.lab.pageSubtitle,
  );
}

export default async function LabPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang) || !site.features.lab) notFound();

  const dict = await getDictionary(lang);
  const nyquistHtml = renderFormula(String.raw`f_s \ge 2 f_{\max}`);
  const emaHtml = renderFormula(
    String.raw`y[n] = \alpha x[n] + (1 - \alpha)\, y[n - 1], \quad 0 < \alpha \le 1`,
  );

  return (
    <PageViewTransition>
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <Link
          href={`/${lang}/about` as Route}
          transitionTypes={['nav-back']}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          {dict.ui.backToAbout}
        </Link>

        <header className="mt-6 space-y-2 border-b pb-6">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-blue-400">
            {dict.lab.pageEyebrow}
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {dict.lab.pageTitle}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {dict.lab.pageSubtitle}
          </p>
        </header>

        <section className="mt-8">
          <SignalSandboxDynamic />
        </section>

        <section className="mt-10 rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_1px_2px_rgba(0,0,0,0.25)] sm:p-6">
          <div className="flex items-center gap-2 font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
            <Sigma className="size-4" />
            <span>{dict.lab.formulasTitle}</span>
          </div>

          <div className="mt-5 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-muted/40 p-4 dark:bg-background/60">
              <div
                className="overflow-x-auto py-2 text-center text-sm"
                dangerouslySetInnerHTML={{ __html: nyquistHtml }}
              />
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {dict.lab.nyquistExplain}
              </p>
            </div>

            <div className="rounded-xl border border-border bg-muted/40 p-4 dark:bg-background/60">
              <div
                className="overflow-x-auto py-2 text-center text-sm"
                dangerouslySetInnerHTML={{ __html: emaHtml }}
              />
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {dict.lab.emaExplain}
              </p>
            </div>
          </div>
        </section>
      </main>
    </PageViewTransition>
  );
}
