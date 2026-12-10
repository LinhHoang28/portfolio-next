import Image from 'next/image';
import { has, type LocalizedProject, type ProjectCategory } from '@/content/types';
import { ProjectSchematic } from '@/components/projects/project-schematics';
import { cn } from '@/lib/utils';

export function ProjectCover({
  cover,
  slug,
  category,
  priority = false,
  sizes = '(max-width: 640px) 100vw, 480px',
  className,
}: {
  cover: LocalizedProject['cover'];
  slug?: string;
  category: ProjectCategory[];
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'relative aspect-[16/10] w-full overflow-hidden rounded-md border border-border bg-card dark:bg-card/80',
        className,
      )}
    >
      {has(cover) ? (
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.015]"
        />
      ) : (
        <div
          aria-hidden
          className="bg-engineering-grid flex h-full w-full items-center justify-center p-3"
        >
          <ProjectSchematic slug={slug} category={category} />
        </div>
      )}
    </div>
  );
}
