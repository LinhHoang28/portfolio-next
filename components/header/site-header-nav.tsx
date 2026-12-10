'use client';

import { useEffect, useRef, useState } from 'react';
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
      className="hidden items-center gap-0.5 md:flex lg:gap-1"
    >
      {navItems.map((item) => {
        const active = isRouteActive(pathname, item.href, lang);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'relative px-2 py-1.5 text-sm whitespace-nowrap transition-colors duration-150 lg:px-2.5',
              active
                ? 'font-semibold text-foreground after:absolute after:inset-x-2 after:bottom-0 after:h-[2px] after:bg-tech-accent lg:after:inset-x-2.5'
                : 'font-medium text-muted-foreground hover:text-foreground',
            )}
          >
            {t('nav', item.key)}
          </Link>
        );
      })}
      <div className="ml-2 flex items-center gap-1.5 border-l border-border pl-2.5">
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
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const navItems = getNavItems(lang);

  useEffect(() => {
    if (!mobileOpen) return;

    const drawer = drawerRef.current;
    const focusables = drawer
      ? Array.from(
        drawer.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      )
      : [];
    const firstItem = focusables[0];
    firstItem?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
        return;
      }

      if (e.key === 'Tab' && focusables.length > 0) {
        const cycle = toggleBtnRef.current
          ? [toggleBtnRef.current, ...focusables]
          : focusables;
        const first = cycle[0];
        const last = cycle[cycle.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (active === first || !cycle.includes(active as HTMLElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (active === last || !cycle.includes(active as HTMLElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        drawer &&
        !drawer.contains(target) &&
        !toggleBtnRef.current?.contains(target)
      ) {
        setMobileOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [mobileOpen]);

  return (
    <div className="md:hidden">
      <div className="flex items-center gap-1.5">
        <LanguageSwitcher lang={lang} />
        <ThemeToggle />
        <Button
          ref={toggleBtnRef}
          type="button"
          variant="ghost"
          size="icon"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? t('nav', 'closeMenu') : t('nav', 'openMenu')}
          className="size-11 cursor-pointer"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </Button>
      </div>

      {mobileOpen && (
        <div
          ref={drawerRef}
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label={t('nav', 'mobileNav')}
          className="fixed inset-x-0 top-15 z-50 border-b border-border bg-background px-4 py-3 shadow-xs"
        >
          <nav aria-label={t('nav', 'mobileNav')}>
            <ul className="flex flex-col gap-0.5">
              {navItems.map((item) => {
                const active = isRouteActive(pathname, item.key === 'home' ? `/${lang}` : item.href, lang);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        'flex min-h-11 items-center px-3 py-2 text-sm transition-colors duration-150',
                        active
                          ? 'border-l-2 border-tech-accent bg-muted/50 font-semibold text-foreground'
                          : 'font-medium text-muted-foreground hover:bg-muted/40 hover:text-foreground',
                      )}
                    >
                      {t('nav', item.key)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      )}
    </div>
  );
}
