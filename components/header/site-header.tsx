import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Route } from 'next';
import brandLogoImg from '@/public/images/logo.png';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { buildSearchIndex } from '@/lib/search';
import { profile } from '@/content/profile';
import { site } from '@/content/site';
import { ThemeToggle } from '@/components/theme-toggle';
import { HeaderNav, MobileNav } from '@/components/header/site-header-nav';
import { ScrollProgressBar } from '@/components/header/scroll-progress-bar';
import { CommandPalette } from '@/components/command-menu/command-palette';

function HeaderNavFallback({
  lang,
  dict,
}: {
  lang: Locale;
  dict: Dictionary;
}) {
  const navItems: { href: Route; label: string }[] = [
    { href: `/${lang}` as Route, label: dict.nav.home },
    { href: `/${lang}/about` as Route, label: dict.nav.about },
    { href: `/${lang}/projects` as Route, label: dict.nav.projects },
    { href: `/${lang}/cv` as Route, label: dict.nav.resume },
    ...(site.features.lab
      ? [{ href: `/${lang}/lab` as Route, label: dict.nav.lab }]
      : []),
    ...(site.features.contact
      ? [{ href: `/${lang}/contact` as Route, label: dict.nav.contact }]
      : []),
  ];

  return (
    <nav
      aria-label={dict.nav.mainNav}
      className="hidden items-center gap-1 sm:flex"
    >
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
        >
          {item.label}
        </Link>
      ))}
      <div className="ml-2 border-l pl-2">
        <ThemeToggle />
      </div>
    </nav>
  );
}

export async function SiteHeader({
  lang,
  dict,
}: {
  lang: Locale;
  dict: Dictionary;
}) {
  const searchEntries = await buildSearchIndex(lang, dict);
  const pdfFileName =
    lang === 'en' ? 'LinhHoang_CV_EN.pdf' : 'LinhHoang_CV_VI.pdf';
  const staticCvHref = existsSync(
    join(process.cwd(), 'public', 'cv', pdfFileName),
  )
    ? `/cv/${pdfFileName}`
    : null;

  return (
    <header
      style={{ viewTransitionName: 'site-header' }}
      className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-xs print:hidden"
    >
      <div className="mx-auto flex h-15 max-w-[1100px] items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6">
        <Link
          href={`/${lang}` as Route}
          className="group inline-flex min-w-0 items-center gap-2.5 text-sm font-semibold tracking-tight transition-colors hover:text-tech-accent"
        >
          <Image
            src={brandLogoImg}
            alt=""
            width={28}
            height={28}
            priority
            sizes="28px"
            className="size-7 shrink-0 rounded-sm border border-border object-cover transition-colors duration-150 group-hover:border-tech-accent/60"
          />
          <span className="truncate font-heading">{dict.site.name}</span>
        </Link>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <Suspense fallback={null}>
            <CommandPalette
              entries={searchEntries}
              contactEmail={profile.email}
              staticCvHref={staticCvHref}
            />
          </Suspense>
          <Suspense fallback={<HeaderNavFallback lang={lang} dict={dict} />}>
            <HeaderNav lang={lang} />
          </Suspense>
          <Suspense
            fallback={
              <div className="flex items-center gap-1 sm:hidden">
                <ThemeToggle />
              </div>
            }
          >
            <MobileNav lang={lang} />
          </Suspense>
        </div>
      </div>
      <ScrollProgressBar />
    </header>
  );
}
