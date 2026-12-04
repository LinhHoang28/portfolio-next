import Link from 'next/link';
import { Button } from '@/components/ui/button';

type Props = {
  tags: string[];
  activeTag?: string;
};

export function TagFilter({ tags, activeTag = '' }: Props) {
  return (
    <div
      role="group"
      aria-label="Lọc dự án theo thẻ"
      className="flex flex-wrap gap-2"
    >
      <Button
        asChild
        size="sm"
        variant={activeTag === '' ? 'default' : 'outline'}
        className="cursor-pointer"
      >
        <Link href="/projects" aria-current={activeTag === '' ? 'page' : undefined}>
          Tất cả
        </Link>
      </Button>
      {tags.map((tag) => {
        const isActive = tag === activeTag;
        const href = isActive
          ? ('/projects' as const)
          : ({ pathname: '/projects', query: { tag } } as const);

        return (
          <Button
            key={tag}
            asChild
            size="sm"
            variant={isActive ? 'default' : 'outline'}
            className="cursor-pointer font-mono text-xs"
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
