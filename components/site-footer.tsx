import Image from 'next/image';
import Link from 'next/link';
import type { Route } from 'next';
import { Compass, Send } from 'lucide-react';
import brandLogoImg from '@/public/images/logo.png';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { profile } from '@/content/profile';
import { site } from '@/content/site';
import { has } from '@/content/types';
import { BackToTopButton } from '@/components/back-to-top-button';
import {
  FacebookIcon,
  GitHubIcon,
  LinkedInIcon,
} from '@/components/brand-icons';
import { FooterCopyEmailButton } from '@/components/footer-connect-icons';

const FOOTER_ICON_BUTTON_BASE =
  'group relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-background/85 text-foreground/90 transition-colors duration-150 hover:border-tech-accent hover:bg-tech-accent hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.97] sm:h-9 sm:w-9 dark:bg-card/85 dark:hover:border-tech-accent dark:hover:bg-tech-accent dark:hover:text-zinc-950';

const FOOTER_TOOLTIP_BASE =
  'pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-sm border border-border bg-card px-2 py-0.5 font-sans text-[11px] font-medium text-foreground opacity-0 shadow-xs transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100';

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

  const socialLinks = [
    ...(has(profile.github)
      ? [{ label: 'GitHub', href: profile.github, Icon: GitHubIcon }]
      : []),
    ...(has(profile.linkedin)
      ? [{ label: 'LinkedIn', href: profile.linkedin, Icon: LinkedInIcon }]
      : []),
    ...(has(profile.facebook)
      ? [{ label: 'Facebook', href: profile.facebook, Icon: FacebookIcon }]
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

            <div className="mt-3.5 flex items-center gap-2">
              {has(profile.email) && (
                <FooterCopyEmailButton
                  email={profile.email}
                  copyLabel={dict.ui.copyEmail}
                  copiedLabel={dict.footer.copiedTooltip}
                  buttonClassName={FOOTER_ICON_BUTTON_BASE}
                  tooltipClassName={FOOTER_TOOLTIP_BASE}
                />
              )}

              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className={FOOTER_ICON_BUTTON_BASE}
                >
                  <Icon className="h-4 w-4" />
                  <span aria-hidden="true" className={FOOTER_TOOLTIP_BASE}>
                    {label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Tier 2: Centered Copyright & Back to Top */}
        <div className="grid grid-cols-1 items-center justify-items-center gap-2 border-t border-border/70 py-4 text-xs text-muted-foreground md:grid-cols-[1fr_auto_1fr]">
          <div className="hidden md:block" aria-hidden="true" />
          <p className="text-center tabular-nums">
            © {new Date().getFullYear()} {dict.footer.copyrightAffiliation}
          </p>
          <div className="md:justify-self-end">
            <BackToTopButton label={dict.footer.backToTop} />
          </div>
        </div>
      </div>
    </footer>
  );
}
