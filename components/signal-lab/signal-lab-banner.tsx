import Link from 'next/link';
import type { Route } from 'next';
import { Activity, ArrowRight } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type Props = {
  lang: Locale;
  dict: Dictionary;
  variant?: 'default' | 'compact';
  sectionPrefix?: string;
};

export function SignalLabBanner({
  lang,
  dict,
  variant = 'default',
}: Props) {
  const isCompact = variant === 'compact';

  return (
    <div
      className={cn(
        'flex flex-col justify-between gap-4 rounded-lg border border-border bg-card text-card-foreground transition-colors duration-150 hover:border-tech-accent/55 sm:flex-row sm:items-center',
        isCompact ? 'p-4 sm:px-6 sm:py-5' : 'p-5 sm:p-6',
      )}
    >
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <Activity className="size-4 shrink-0 text-tech-accent" />
          <h2
            className={cn(
              'font-semibold tracking-tight',
              isCompact ? 'text-base sm:text-lg' : 'text-lg',
            )}
          >
            {dict.ui.labCardTitle}
          </h2>
        </div>
        <p className="max-w-xl text-sm text-muted-foreground">
          {dict.ui.labCardDesc}
        </p>
      </div>

      <Button
        asChild
        variant={isCompact ? 'outline' : 'default'}
        className="w-fit shrink-0 cursor-pointer"
      >
        <Link
          href={`/${lang}/lab` as Route}
          transitionTypes={['nav-forward']}
        >
          {dict.ui.openLab}
          <ArrowRight className="size-4 transition-transform duration-150 ease-out group-hover/button:translate-x-0.5" />
        </Link>
      </Button>
    </div>
  );
}
