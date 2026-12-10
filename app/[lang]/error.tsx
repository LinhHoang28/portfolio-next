'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import type { Route } from 'next';
import { RotateCcw } from 'lucide-react';
import { useI18n } from '@/i18n/dictionary-provider';
import { Button } from '@/components/ui/button';

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const { lang, t } = useI18n();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex max-w-5xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-destructive">
        {t('error', 'eyebrow')}
      </p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
        {t('error', 'title')}
      </h1>
      <p className="mt-3 max-w-md text-sm text-muted-foreground">
        {t('error', 'description')}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button type="button" onClick={() => retry()} className="cursor-pointer">
          <RotateCcw className="size-4" />
          {t('error', 'retry')}
        </Button>
        <Button asChild variant="outline" className="cursor-pointer">
          <Link href={`/${lang}` as Route}>{t('error', 'backHome')}</Link>
        </Button>
      </div>
    </main>
  );
}
