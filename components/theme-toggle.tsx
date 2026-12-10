'use client';

import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/i18n/dictionary-provider';

const subscribeNoop = () => () => {};
const getClientMounted = () => true;
const getServerMounted = () => false;

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useI18n();
  const mounted = useSyncExternalStore(
    subscribeNoop,
    getClientMounted,
    getServerMounted,
  );

  const isDark = mounted && resolvedTheme === 'dark';
  const label = !mounted
    ? t('ui', 'toggleTheme')
    : isDark
      ? t('ui', 'switchToLight')
      : t('ui', 'switchToDark');

  function handleToggle() {
    const currentlyDark =
      resolvedTheme === 'dark' ||
      (resolvedTheme === undefined &&
        typeof document !== 'undefined' &&
        document.documentElement.classList.contains('dark'));
    setTheme(currentlyDark ? 'light' : 'dark');
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      aria-label={label}
      title={label}
      className="size-11 cursor-pointer border-border bg-muted/40 hover:bg-muted/70 sm:size-8"
      onClick={handleToggle}
    >
      <Sun aria-hidden="true" className="hidden size-4 dark:block" />
      <Moon aria-hidden="true" className="block size-4 dark:hidden" />
    </Button>
  );
}
