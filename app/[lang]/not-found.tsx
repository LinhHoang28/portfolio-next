'use client';

import Link from 'next/link';
import type { Route } from 'next';
import { ArrowLeft, FolderGit2 } from 'lucide-react';
import { useI18n } from '@/i18n/dictionary-provider';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  const { lang, t } = useI18n();

  return (
    <main className="mx-auto flex max-w-5xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="font-sans text-sm font-semibold tabular-nums text-muted-foreground">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        {t('notFound', 'title')}
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
        {t('notFound', 'description')}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild className="cursor-pointer">
          <Link href={`/${lang}` as Route}>
            <ArrowLeft className="size-4" />
            {t('notFound', 'backHome')}
          </Link>
        </Button>
        <Button asChild variant="outline" className="cursor-pointer">
          <Link href={`/${lang}/projects` as Route}>
            <FolderGit2 className="size-4" />
            {t('notFound', 'viewProjects')}
          </Link>
        </Button>
      </div>
    </main>
  );
}
