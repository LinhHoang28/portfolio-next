'use client';

import { Fragment, useTransition, type ReactNode } from 'react';
import type { Route } from 'next';
import { useRouter, useSearchParams } from 'next/navigation';
import type { Locale } from '@/i18n/config';
import type { ProjectCategory } from '@/content/types';
import type { FilterOption } from '@/components/projects/tag-filter';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export type ProjectBrowserItem = {
  slug: string;
  categories: ProjectCategory[];
  node: ReactNode;
};

type Props = {
  lang: Locale;
  options: FilterOption[];
  items: ProjectBrowserItem[];
  labels: {
    all: string;
    filterByTag: string;
    noMatchingProjects: string;
  };
};

export function ProjectsBrowser({ lang, options, items, labels }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const activeCategory =
    searchParams.get('c') ?? searchParams.get('tag') ?? '';

  const showFilter = items.length > 3 && options.length > 1;

  const filtered = activeCategory
    ? items.filter((item) =>
        item.categories.includes(activeCategory as ProjectCategory),
      )
    : items;

  function selectCategory(next: string) {
    const target =
      next === '' || next === activeCategory
        ? `/${lang}/projects`
        : `/${lang}/projects?c=${encodeURIComponent(next)}`;

    startTransition(() => {
      router.replace(target as Route, { scroll: false });
    });
  }

  return (
    <div className="space-y-8">
      {showFilter && (
        <div
          role="group"
          aria-label={labels.filterByTag}
          className="flex flex-wrap gap-2"
        >
          <Button
            type="button"
            size="sm"
            variant={activeCategory === '' ? 'default' : 'outline'}
            aria-pressed={activeCategory === ''}
            onClick={() => selectCategory('')}
            className="cursor-pointer"
          >
            {labels.all}
          </Button>
          {options.map((opt) => {
            const active = opt.value === activeCategory;
            return (
              <Button
                key={opt.value}
                type="button"
                size="sm"
                variant={active ? 'default' : 'outline'}
                aria-pressed={active}
                onClick={() => selectCategory(opt.value)}
                className="cursor-pointer font-sans text-xs"
              >
                {opt.label}
              </Button>
            );
          })}
        </div>
      )}

      <div
        className={cn(
          'transition-opacity duration-150',
          isPending && 'opacity-70',
        )}
      >
        {filtered.length === 0 ? (
          <div className="rounded-md border border-dashed border-border p-8 text-center">
            <p className="text-sm text-muted-foreground">
              {labels.noMatchingProjects}
            </p>
          </div>
        ) : (
          <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2">
            {filtered.map((item) => (
              <Fragment key={item.slug}>{item.node}</Fragment>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
