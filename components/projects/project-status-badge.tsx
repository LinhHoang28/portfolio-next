import type { ProjectStatus } from '@/content/types';
import type { Dictionary } from '@/i18n/get-dictionary';
import { cn } from '@/lib/utils';

const STATUS_STYLES: Record<ProjectStatus, { text: string; dot: string }> = {
  done: {
    text: 'text-emerald-700 dark:text-emerald-400',
    dot: 'bg-emerald-500',
  },
  'in-progress': {
    text: 'text-amber-700 dark:text-amber-400',
    dot: 'bg-amber-500',
  },
  exploratory: {
    text: 'text-sky-700 dark:text-sky-400',
    dot: 'bg-sky-500',
  },
};

export function getProjectStatusLabel(
  status: ProjectStatus,
  projectsDict: Pick<
    Dictionary['projects'],
    'statusCompleted' | 'statusInProgress' | 'statusExploratory'
  >,
): string {
  const labels: Record<ProjectStatus, string> = {
    done: projectsDict.statusCompleted,
    'in-progress': projectsDict.statusInProgress,
    exploratory: projectsDict.statusExploratory,
  };
  return labels[status];
}

export function ProjectStatusBadge({
  status,
  label,
}: {
  status: ProjectStatus;
  label: string;
}) {
  const style = STATUS_STYLES[status];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-sans text-xs font-medium',
        style.text,
      )}
    >
      <span
        aria-hidden="true"
        className={cn('size-1.5 rounded-full', style.dot)}
      />
      {label}
    </span>
  );
}
