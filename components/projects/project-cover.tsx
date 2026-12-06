import Image from 'next/image';
import { has, type LocalizedProject, type ProjectCategory } from '@/content/types';
import { ProjectSchematic } from '@/components/projects/project-schematics';

export function ProjectCover({
  cover,
  slug,
  category,
  priority = false,
  sizes = '(max-width: 640px) 100vw, 480px',
}: {
  cover: LocalizedProject['cover'];
  slug?: string;
  category: ProjectCategory[];
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-t-xl border-b border-border bg-muted/35 dark:bg-background/60">
      {has(cover) ? (
        <Image
          src={cover.src}
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
          priority={priority}
          sizes={sizes}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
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
