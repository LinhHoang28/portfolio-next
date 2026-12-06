'use client';

import { useCallback, useState, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import { Search } from 'lucide-react';
import { useI18n } from '@/i18n/dictionary-provider';
import type { SearchEntry } from '@/lib/search';
import { Button } from '@/components/ui/button';
import { useHotkey } from '@/hooks/use-hotkey';

const DynamicPaletteDialog = dynamic(
  () =>
    import('@/components/command-menu/command-palette-dialog').then(
      (mod) => mod.CommandPaletteDialog,
    ),
  { ssr: false },
);

const subscribeNoop = () => () => {};
const getIsMacSnapshot = () =>
  typeof navigator !== 'undefined' &&
  /Mac|iPhone|iPad|iPod/i.test(
    `${navigator.platform} ${navigator.userAgent}`,
  );
const getIsMacServer = () => false;

export function CommandPalette({
  entries,
  contactEmail,
  staticCvHref,
}: {
  entries: SearchEntry[];
  contactEmail: string | null;
  staticCvHref: string | null;
}) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const isMac = useSyncExternalStore(
    subscribeNoop,
    getIsMacSnapshot,
    getIsMacServer,
  );

  const togglePalette = useCallback(() => {
    setHasLoaded(true);
    setOpen((prev) => !prev);
  }, []);

  useHotkey('k', togglePalette);

  const shortcutHint = isMac ? '⌘ K' : 'Ctrl K';

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="sm"
        aria-label={`${t('palette', 'triggerAria')} (${shortcutHint})`}
        onClick={() => {
          setHasLoaded(true);
          setOpen(true);
        }}
        className="hidden h-8 cursor-pointer items-center gap-1.5 px-2.5 text-xs text-muted-foreground hover:text-foreground md:inline-flex"
      >
        <Search className="size-3.5" />
        <span>{t('palette', 'triggerLabel')}</span>
        <kbd className="rounded border border-border bg-muted/70 px-1.5 py-0.5 font-mono text-[10px] leading-none text-muted-foreground">
          {shortcutHint}
        </kbd>
      </Button>

      {hasLoaded && (
        <DynamicPaletteDialog
          open={open}
          onOpenChange={setOpen}
          entries={entries}
          contactEmail={contactEmail}
          staticCvHref={staticCvHref}
        />
      )}
    </>
  );
}
