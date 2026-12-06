import Link from 'next/link';
import type { Route } from 'next';
import { Activity, ArrowRight } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { CornerCrosshairs } from '@/components/corner-crosshairs';
import { SpotlightCard } from '@/components/spotlight-card';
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
  sectionPrefix,
}: Props) {
  const isCompact = variant === 'compact';

  return (
    <SpotlightCard className="rounded-2xl">
      <div
        className={cn(
          'group relative flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card text-card-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-200 ease-out hover:border-blue-500/35 hover:shadow-sm dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_1px_2px_rgba(0,0,0,0.25)] dark:hover:border-blue-500/35 sm:flex-row sm:items-center',
          isCompact ? 'p-4 sm:px-6 sm:py-5' : 'p-5 sm:p-6',
        )}
      >
        <CornerCrosshairs />
        <div className="relative z-20 space-y-1.5">
          <div className="flex items-center gap-2 font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
            <Activity className="size-3.5" />
            <span>
              {sectionPrefix && (
                <span className="text-muted-foreground/70">{sectionPrefix} </span>
              )}
              {dict.lab.eyebrow}
            </span>
          </div>
          <h2
            className={cn(
              'font-semibold tracking-tight',
              isCompact ? 'text-base sm:text-lg' : 'text-lg',
            )}
          >
            {dict.ui.labCardTitle}
          </h2>
          <p className="max-w-xl text-sm text-muted-foreground">
            {dict.ui.labCardDesc}
          </p>
        </div>

        <Button
          asChild
          variant={isCompact ? 'outline' : 'default'}
          className="relative z-20 w-fit shrink-0 cursor-pointer"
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
    </SpotlightCard>
  );
}
