'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Route } from 'next';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import { useI18n } from '@/i18n/dictionary-provider';
import { cn } from '@/lib/utils';
import { site } from '@/content/site';
import { ThemeToggle } from '@/components/theme-toggle';
import { LanguageSwitcher } from '@/components/language-switcher';
import { Button } from '@/components/ui/button';

type NavItem = {
  href: Route;
  key: 'home' | 'about' | 'projects' | 'resume' | 'lab' | 'contact';
};

function getNavItems(lang: Locale): NavItem[] {
  const items: NavItem[] = [
    { href: `/${lang}` as Route, key: 'home' },
    { href: `/${lang}/about` as Route, key: 'about' },
    { href: `/${lang}/projects` as Route, key: 'projects' },
    { href: `/${lang}/cv` as Route, key: 'resume' },
  ];
  if (site.features.lab) {
    items.push({ href: `/${lang}/lab` as Route, key: 'lab' });
  }
  if (site.features.contact) {
    items.push({ href: `/${lang}/contact` as Route, key: 'contact' });
  }
  return items;
}

function isRouteActive(pathname: string, href: string, lang: Locale): boolean {
  if (href === `/${lang}`) return pathname === `/${lang}`;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function HeaderNav({ lang }: { lang: Locale }) {
  const pathname = usePathname();
  const { t } = useI18n();
  const navItems = getNavItems(lang);

  return (
    <nav
      aria-label={t('nav', 'mainNav')}
      className="hidden items-center gap-1 sm:flex"
    >
      {navItems.map((item) => {
        const active = isRouteActive(pathname, item.href, lang);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'rounded-md px-3 py-1.5 text-sm font-medium transition-colors duration-150',
              active
                ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground',
            )}
          >
            {t('nav', item.key)}
          </Link>
        );
      })}
      <div className="ml-2 flex items-center gap-1.5 border-l pl-2">
        <LanguageSwitcher lang={lang} />
        <ThemeToggle />
      </div>
    </nav>
  );
}

export function MobileNav({ lang }: { lang: Locale }) {
  const pathname = usePathname();
  const { t } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navItems = getNavItems(lang);

  return (
    <div className="sm:hidden">
      <div className="flex items-center gap-1">
        <LanguageSwitcher lang={lang} />
        <ThemeToggle />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? t('nav', 'closeMenu') : t('nav', 'openMenu')}
          className="cursor-pointer"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </Button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label={t('nav', 'mobileNav')}
          className="fixed inset-x-0 top-16 z-50 border-b bg-background px-4 py-3 shadow-sm"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = isRouteActive(pathname, item.href, lang);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'block rounded-md px-3 py-2 text-sm font-medium transition-colors duration-150',
                      active
                        ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                        : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground',
                    )}
                  >
                    {t('nav', item.key)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
}
