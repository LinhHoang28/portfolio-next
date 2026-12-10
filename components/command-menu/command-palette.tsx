'use client';

import { useCallback, useState } from 'react';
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

  const togglePalette = useCallback(() => {
    setHasLoaded(true);
    setOpen((prev) => !prev);
  }, []);

  useHotkey('k', togglePalette);

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="sm"
        aria-label={t('palette', 'triggerAria')}
        title={t('palette', 'triggerAria')}
        onClick={() => {
          setHasLoaded(true);
          setOpen(true);
        }}
        className="hidden h-8 cursor-pointer items-center justify-center gap-2 bg-muted/35 px-0 text-xs text-muted-foreground hover:bg-muted/60 hover:text-foreground md:inline-flex md:w-8 lg:w-44 lg:justify-start lg:px-3 xl:w-60"
      >
        <Search className="size-3.5 shrink-0" />
        <span className="hidden lg:inline">{t('palette', 'triggerLabel')}</span>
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
