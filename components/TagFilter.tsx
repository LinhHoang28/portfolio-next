import Link from 'next/link';
import { Button } from '@/components/ui/button';

type Props = {
  tags: string[];
  activeTag?: string;
};

export function TagFilter({ tags, activeTag = '' }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        asChild
        size="sm"
        variant={activeTag === '' ? 'default' : 'outline'}
      >
        <Link href="/projects" aria-current={activeTag === '' ? 'page' : undefined}>
          Tất cả
        </Link>
      </Button>
      {tags.map((tag) => {
        const isActive = tag === activeTag;
        const href = isActive
          ? '/projects'
          : `/projects?tag=${encodeURIComponent(tag)}`;

        return (
          <Button
            key={tag}
            asChild
            size="sm"
            variant={isActive ? 'default' : 'outline'}
          >
            <Link href={href} aria-current={isActive ? 'page' : undefined}>
              {tag}
            </Link>
          </Button>
        );
      })}
    </div>
  );
}
