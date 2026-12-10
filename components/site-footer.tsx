import Image from 'next/image';
import Link from 'next/link';
import type { Route } from 'next';
import { cacheLife } from 'next/cache';
import { Compass, Send } from 'lucide-react';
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
    <footer className="border-t border-border/80 bg-[#F2EFE8]/75 dark:bg-zinc-900/55 print:hidden">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
        {/* Tier 1: Compact 3-column layout */}
        <div className="grid grid-cols-1 items-start gap-8 py-8 sm:py-9 md:grid-cols-12 md:gap-10 lg:gap-12">
          {/* Column 1: Identity */}
          <div className="md:col-span-5">
            <Link
              href={`/${lang}` as Route}
              className="group inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground transition-colors hover:text-tech-accent"
            >
              <Image
                src={brandLogoImg}
                alt=""
                width={26}
                height={26}
                sizes="26px"
                className="size-6.5 rounded-md border border-border object-cover transition-colors duration-150 group-hover:border-tech-accent/60"
              />
              <span>{dict.site.name}</span>
            </Link>

            <p className="mt-2.5 max-w-sm text-[13px] leading-relaxed text-muted-foreground">
              {dict.footer.bio}
            </p>

            {site.availability.open && (
              <div className="mt-3 inline-flex items-center gap-2 text-xs text-muted-foreground">
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rounded-full bg-emerald-500"
                />
                <span>{dict.footer.availability}</span>
              </div>
            )}
          </div>

          {/* Column 2: Navigation (2-col grid = 3 rows) */}
          <div className="md:col-span-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-foreground/80">
              <Compass aria-hidden="true" className="size-3.5 shrink-0 text-tech-accent" />
              <span>{dict.footer.navHeading}</span>
            </div>
            <nav aria-label={dict.nav.footerNav}>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[13px] text-muted-foreground">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-9 items-center py-0.5 transition-colors duration-150 hover:text-foreground sm:min-h-0"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Column 3: Connect */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-foreground/80">
              <Send aria-hidden="true" className="size-3.5 shrink-0 text-tech-accent" />
              <span>{dict.footer.connectHeading}</span>
            </div>

            <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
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

        {/* Tier 2: Centered Copyright & Back to Top */}
        <div className="grid grid-cols-1 items-center justify-items-center gap-2 border-t border-border/70 py-4 text-xs text-muted-foreground md:grid-cols-[1fr_auto_1fr]">
          <div className="hidden md:block" aria-hidden="true" />
          <p className="text-center tabular-nums">
            © <CurrentYear /> {dict.footer.copyrightAffiliation}
          </p>
          <div className="md:justify-self-end">
            <BackToTopButton label={dict.footer.backToTop} />
          </div>
        </div>
      </div>
    </footer>
  );
}
