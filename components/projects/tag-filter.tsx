import Link from 'next/link';
import type { Route } from 'next';
import type { Locale } from '@/i18n/config';
import { Button } from '@/components/ui/button';

export type FilterOption = {
  value: string;
  label: string;
};

type Props = {
  lang: Locale;
  options: FilterOption[];
  activeTag?: string;
  allLabel: string;
  ariaLabel: string;
};

export function TagFilter({
  lang,
  options,
  activeTag = '',
  allLabel,
  ariaLabel,
}: Props) {
  const basePath = `/${lang}/projects` as Route;

  return (
    <div role="group" aria-label={ariaLabel} className="flex flex-wrap gap-2">
      <Button
        asChild
        size="sm"
        variant={activeTag === '' ? 'default' : 'outline'}
        className="cursor-pointer"
      >
        <Link href={basePath} aria-current={activeTag === '' ? 'page' : undefined}>
          {allLabel}
        </Link>
      </Button>
      {options.map((opt) => {
        const isActive = opt.value === activeTag;
        const href = isActive
          ? basePath
          : ({ pathname: `/${lang}/projects`, query: { tag: opt.value } } as const);

        return (
          <Button
            key={opt.value}
            asChild
            size="sm"
            variant={isActive ? 'default' : 'outline'}
            className="cursor-pointer font-mono text-xs"
          >
            <Link href={href} aria-current={isActive ? 'page' : undefined}>
              {opt.label}
            </Link>
          </Button>
        );
      })}
    </div>
  );
}
