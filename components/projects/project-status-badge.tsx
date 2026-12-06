import type { ProjectStatus } from '@/content/types';
import { cn } from '@/lib/utils';

export function ProjectStatusBadge({
  status,
  label,
}: {
  status: ProjectStatus;
  label: string;
}) {
  const isInProgress = status === 'in-progress';

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[11px]',
        isInProgress
          ? 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-400'
          : 'border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'size-1.5 rounded-full',
          isInProgress ? 'bg-amber-500' : 'bg-emerald-500',
        )}
      />
      {label}
    </span>
  );
}
