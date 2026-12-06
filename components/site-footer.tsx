import Image from 'next/image';
import Link from 'next/link';
import type { Route } from 'next';
import { cacheLife } from 'next/cache';
import brandLogoImg from '@/public/images/logo.png';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { profile } from '@/content/profile';
import { site } from '@/content/site';
import { has } from '@/content/types';
import { BackToTopButton } from '@/components/back-to-top-button';
import { FooterConnectIcons } from '@/components/footer-connect-icons';

async function CurrentYear() {
  'use cache';
  cacheLife('days');
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter({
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
    <footer className="border-t border-border bg-card/60 print:hidden">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Tier 1: 3-column grid */}
        <div className="grid grid-cols-1 gap-8 py-12 md:grid-cols-12">
          {/* Column 1: Brand & Positioning */}
          <div className="space-y-4 md:col-span-5">
            <Link
              href={`/${lang}` as Route}
              className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-foreground"
            >
              <Image
                src={brandLogoImg}
                alt=""
                width={28}
                height={28}
                sizes="28px"
                className="size-7 rounded-md border border-blue-500/25 object-cover ring-1 ring-blue-500/10 transition-all duration-150 group-hover:border-blue-500/45"
              />
              <span>{profile.displayName}</span>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {dict.footer.bio}
            </p>

            {site.availability.open && (
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-3 py-1 text-xs text-muted-foreground">
                <span className="relative flex size-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                <span>{dict.footer.availability}</span>
              </div>
            )}
          </div>

          {/* Column 2: Navigation */}
          <div className="md:col-span-3">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-blue-400">
              {dict.footer.navHeading}
            </p>
            <nav aria-label={dict.nav.footerNav} className="mt-3.5">
              <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block transition-colors duration-150 hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Column 3: Icon-Only Connect */}
          <div className="md:col-span-4">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-blue-400">
              {dict.footer.connectHeading}
            </p>

            <p className="mt-3.5 mb-4 text-sm leading-relaxed text-muted-foreground">
              {dict.footer.connectDesc}
            </p>

            <FooterConnectIcons
              email={has(profile.email) ? profile.email : null}
              github={profile.github}
              linkedin={has(profile.linkedin) ? profile.linkedin : null}
              copiedLabel={dict.footer.copiedTooltip}
            />
          </div>
        </div>

        {/* Tier 2: Copyright & Back to Top */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <p className="font-medium text-foreground">
              © <CurrentYear /> {profile.displayName}
            </p>
            <span className="rounded-md border border-border bg-muted/60 px-2 py-0.5 font-mono text-[11px] text-foreground/80">
              Next.js 16 · Tailwind CSS v4
            </span>
          </div>

          <BackToTopButton label={dict.footer.backToTop} />
        </div>
      </div>
    </footer>
  );
}
