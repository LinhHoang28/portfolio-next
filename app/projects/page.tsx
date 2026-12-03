import type { Metadata } from 'next';
import { projects } from '@/lib/project';
import { TagFilter } from '@/components/TagFilter';
import { ProjectList } from '@/components/project-list';

export const metadata: Metadata = {
  title: 'Dự án',
  description: 'Danh sách các dự án cá nhân đã thực hiện.',
};

type Props = {
  searchParams: Promise<{ tag?: string | string[] }>;
};

export default async function ProjectsPage({ searchParams }: Props) {
  const { tag } = await searchParams;
  const activeTag = typeof tag === 'string' ? tag : '';

  const allTags = Array.from(new Set(projects.flatMap((p) => p.tags)));
  const filtered = activeTag
    ? projects.filter((p) => p.tags.includes(activeTag))
    : projects;

  return (
    <main className="p-8 space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">Dự án</h1>
        <p className="text-muted-foreground">
          Các sản phẩm và bài tập mình đã xây dựng.
        </p>
      </div>
      <TagFilter tags={allTags} activeTag={activeTag} />
      <ProjectList projects={filtered} />
    </main>
  );
}
