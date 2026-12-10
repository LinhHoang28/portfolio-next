'use client';

import { useTransition } from 'react';
import type { Route } from 'next';
import { useRouter, useSearchParams } from 'next/navigation';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import type { LocalizedProject, ProjectCategory } from '@/content/types';
import type { FilterOption } from '@/components/projects/tag-filter';
import { ProjectList } from '@/components/projects/project-list';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type Props = {
  lang: Locale;
  dict: Dictionary;
  projects: LocalizedProject[];
  options: FilterOption[];
};

export function ProjectsBrowser({ lang, dict, projects, options }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const activeCategory =
    searchParams.get('c') ?? searchParams.get('tag') ?? '';

  const showFilter = projects.length > 3 && options.length > 1;

  const filtered = activeCategory
    ? projects.filter((p) =>
        p.category.includes(activeCategory as ProjectCategory),
      )
    : projects;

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
          aria-label={dict.ui.filterByTag}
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
            {dict.ui.all}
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
        <ProjectList lang={lang} dict={dict} projects={filtered} />
      </div>
    </div>
  );
}
