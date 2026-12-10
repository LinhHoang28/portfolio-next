'use client';

import { useDeferredValue, useMemo, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import type { Route } from 'next';
import { useTheme } from '@/components/theme-provider';
import {
  Activity,
  ArrowRight,
  Copy,
  Download,
  FileText,
  FolderKanban,
  Home,
  Languages,
  Mail,
  Monitor,
  Moon,
  Search,
  Sun,
  User,
} from 'lucide-react';
import { locales, type Locale } from '@/i18n/config';
import { useI18n } from '@/i18n/dictionary-provider';
import { normalizeVietnamese } from '@/lib/normalize';
import type { SearchEntry } from '@/lib/search';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

type PaletteItem = {
  id: string;
  group: string;
  label: string;
  subtitle?: string;
  normalizedSearch: string;
  icon: SearchEntry['icon'] | 'theme' | 'lang' | 'copy' | 'download';
  onSelect: () => void;
};

function swapPathLocale(pathname: string, target: Locale): Route {
  const parts = pathname.split('/');
  if (parts.length > 1 && (locales as readonly string[]).includes(parts[1])) {
    parts[1] = target;
    return (parts.join('/') || `/${target}`) as Route;
  }
  return `/${target}${pathname === '/' ? '' : pathname}` as Route;
}

function persistLocaleCookie(locale: Locale) {
  document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; samesite=lax`;
}

export function CommandPaletteDialog({
  open,
  onOpenChange,
  entries,
  contactEmail,
  staticCvHref,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  entries: SearchEntry[];
  contactEmail: string | null;
  staticCvHref: string | null;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const { lang, t } = useI18n();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const deferredQuery = useDeferredValue(query);

  const items = useMemo<PaletteItem[]>(() => {
    const closeAndReset = () => {
      onOpenChange(false);
      setQuery('');
      setActiveIndex(0);
    };

    const mapped: PaletteItem[] = entries.map((entry) => ({
      id: entry.id,
      group: entry.group,
      label: entry.label,
      subtitle: entry.subtitle,
      normalizedSearch: normalizeVietnamese(
        `${entry.label} ${entry.subtitle ?? ''} ${entry.keywords}`,
      ),
      icon: entry.icon,
      onSelect: () => {
        closeAndReset();
        if (entry.external) {
          window.open(entry.href, '_blank', 'noopener,noreferrer');
        } else {
          router.push(entry.href as Route);
        }
      },
    }));

    const utilGroup = t('palette', 'groupTheme');
    const nextTheme =
      theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light';
    const nextThemeLabel =
      nextTheme === 'light'
        ? t('palette', 'toLight')
        : nextTheme === 'dark'
          ? t('palette', 'toDark')
          : t('palette', 'toSystem');

    mapped.push({
      id: 'action-theme',
      group: utilGroup,
      label: nextThemeLabel,
      subtitle: t('palette', 'themeSub'),
      normalizedSearch: normalizeVietnamese(
        `${nextThemeLabel} theme dark light system giao dien sang toi`,
      ),
      icon: 'theme',
      onSelect: () => {
        setTheme(nextTheme);
        closeAndReset();
      },
    });

    const otherLang: Locale = lang === 'vi' ? 'en' : 'vi';
    mapped.push({
      id: 'action-lang',
      group: utilGroup,
      label: t('palette', 'switchLang'),
      subtitle: otherLang.toUpperCase(),
      normalizedSearch: normalizeVietnamese(
        `${t('palette', 'switchLang')} language ngon ngu tieng anh tieng viet`,
      ),
      icon: 'lang',
      onSelect: () => {
        persistLocaleCookie(otherLang);
        closeAndReset();
        router.push(swapPathLocale(pathname, otherLang));
      },
    });

    if (staticCvHref) {
      mapped.push({
        id: 'action-download-cv',
        group: utilGroup,
        label: t('palette', 'downloadCv'),
        subtitle: 'PDF',
        normalizedSearch: normalizeVietnamese(
          `${t('palette', 'downloadCv')} tai cv pdf resume`,
        ),
        icon: 'download',
        onSelect: () => {
          closeAndReset();
          const link = document.createElement('a');
          link.href = staticCvHref;
          link.download = '';
          link.click();
        },
      });
    }

    if (contactEmail) {
      mapped.push({
        id: 'action-copy-email',
        group: utilGroup,
        label: copiedMsg
          ? t('palette', 'copiedEmail')
          : t('palette', 'copyEmail'),
        subtitle: contactEmail,
        normalizedSearch: normalizeVietnamese(
          `${t('palette', 'copyEmail')} sao chep email ${contactEmail}`,
        ),
        icon: 'copy',
        onSelect: () => {
          void navigator.clipboard.writeText(contactEmail);
          setCopiedMsg(true);
          setTimeout(() => {
            setCopiedMsg(false);
            closeAndReset();
          }, 700);
        },
      });
    }

    return mapped;
  }, [
    entries,
    theme,
    setTheme,
    lang,
    pathname,
    router,
    t,
    onOpenChange,
    contactEmail,
    staticCvHref,
    copiedMsg,
  ]);

  const filtered = useMemo(() => {
    const q = normalizeVietnamese(deferredQuery.trim());
    if (!q) return items;
    return items.filter((item) => item.normalizedSearch.includes(q));
  }, [items, deferredQuery]);

  const safeIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  const renderIcon = (icon: PaletteItem['icon']) => {
    switch (icon) {
      case 'home':
        return <Home className="size-4" />;
      case 'user':
        return <User className="size-4" />;
      case 'projects':
      case 'project':
        return <FolderKanban className="size-4" />;
      case 'resume':
        return <FileText className="size-4" />;
      case 'lab':
        return <Activity className="size-4" />;
      case 'contact':
        return <Mail className="size-4" />;
      case 'lang':
        return <Languages className="size-4" />;
      case 'copy':
        return <Copy className="size-4" />;
      case 'download':
        return <Download className="size-4" />;
      case 'theme':
        return theme === 'light' ? (
          <Sun className="size-4" />
        ) : theme === 'dark' ? (
          <Moon className="size-4" />
        ) : (
          <Monitor className="size-4" />
        );
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        if (!next) {
          setQuery('');
          setActiveIndex(0);
        }
      }}
    >
      <DialogContent
        showCloseButton={false}
        className="gap-0 overflow-hidden p-0 sm:max-w-lg"
      >
        <DialogTitle className="sr-only">
          {t('palette', 'dialogTitle')}
        </DialogTitle>
        <div className="flex items-center border-b px-3.5">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(e) => {
              if (filtered.length === 0) return;
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveIndex((prev) => (prev + 1) % filtered.length);
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveIndex(
                  (prev) => (prev - 1 + filtered.length) % filtered.length,
                );
              } else if (e.key === 'Enter') {
                e.preventDefault();
                filtered[safeIndex]?.onSelect();
              }
            }}
            placeholder={t('palette', 'inputPlaceholder')}
            aria-label={t('palette', 'inputPlaceholder')}
            className="h-12 w-full bg-transparent px-3 text-sm outline-none placeholder:text-muted-foreground"
          />
          <kbd className="rounded border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              {t('palette', 'empty')}
            </p>
          ) : (
            <ul role="listbox" className="space-y-1">
              {filtered.map((item, idx) => {
                const selected = idx === safeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.onSelect}
                      className={cn(
                        'flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors',
                        selected
                          ? 'bg-muted text-foreground'
                          : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground',
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="shrink-0 text-muted-foreground">
                          {renderIcon(item.icon)}
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate font-medium text-foreground">
                            {item.label}
                          </span>
                          {item.subtitle && (
                            <span className="block truncate text-xs text-muted-foreground">
                              {item.subtitle}
                            </span>
                          )}
                        </span>
                      </span>
                      <span className="ml-3 flex shrink-0 items-center gap-2">
                        <span className="font-sans text-[10px] text-muted-foreground">
                          {item.group}
                        </span>
                        {selected && <ArrowRight className="size-3.5" />}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
