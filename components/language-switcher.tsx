'use client';

import Link from 'next/link';
import type { Route } from 'next';
import { usePathname } from 'next/navigation';
import { locales, localeMeta, type Locale } from '@/i18n/config';
import { useI18n } from '@/i18n/dictionary-provider';
import { cn } from '@/lib/utils';

function swapLocale(pathname: string, target: Locale): Route {
  const parts = pathname.split('/');
  if (parts.length > 1 && (locales as readonly string[]).includes(parts[1])) {
    parts[1] = target;
    return (parts.join('/') || `/${target}`) as Route;
  }
  return `/${target}${pathname === '/' ? '' : pathname}` as Route;
}

export function LanguageSwitcher({ lang }: { lang: Locale }) {
  const pathname = usePathname();
  const { t } = useI18n();

  return (
    <nav
      aria-label={t('nav', 'language')}
      className="inline-flex items-center rounded-md border bg-muted/40 p-0.5 font-sans text-xs"
    >
      {locales.map((l) => {
        const active = l === lang;
        return (
          <Link
            key={l}
            href={swapLocale(pathname, l)}
            hrefLang={localeMeta[l].hreflang}
            lang={l}
            aria-current={active ? 'true' : undefined}
            onClick={() => {
              document.cookie = `NEXT_LOCALE=${l}; path=/; max-age=31536000; samesite=lax`;
            }}
            className={cn(
              'inline-flex min-h-11 items-center justify-center rounded px-2.5 py-1 transition-colors sm:min-h-0 sm:px-2',
              active
                ? 'bg-background font-semibold text-foreground shadow-2xs'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {l.toUpperCase()}
          </Link>
        );
      })}
    </nav>
  );
}
