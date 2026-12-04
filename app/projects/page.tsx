import { Suspense, ViewTransition } from 'react';
import type { Metadata } from 'next';
import { getAllProjects } from '@/lib/project';
import { TagFilter } from '@/components/tag-filter';
import { ProjectList } from '@/components/project-list';
import { PageViewTransition } from '@/components/page-view-transition';

export const metadata: Metadata = {
  title: 'Dự án',
  description: 'Danh sách các dự án cá nhân và sản phẩm kỹ thuật đã thực hiện.',
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    title: 'Dự án',
    description: 'Danh sách các dự án cá nhân và sản phẩm kỹ thuật đã thực hiện.',
    url: '/projects',
  },
};

type Props = {
  searchParams: Promise<{ tag?: string | string[] }>;
};

function ProjectsContentSkeleton() {
  return (
    <div className="space-y-8" aria-label="Đang lọc danh sách dự án">
      <div className="flex gap-2">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="h-7 w-16 animate-pulse rounded-lg bg-muted"
          />
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 2 }).map((_, idx) => (
          <div
            key={idx}
            className="h-44 animate-pulse rounded-xl border bg-card/60 p-4"
          />
        ))}
      </div>
    </div>
  );
}

async function ProjectsContent({ searchParams }: Props) {
  const [{ tag }, projects] = await Promise.all([
    searchParams,
    getAllProjects(),
  ]);
  const activeTag = typeof tag === 'string' ? tag : '';

  const allTags = Array.from(new Set(projects.flatMap((p) => p.tags)));
  const filtered = activeTag
    ? projects.filter((p) => p.tags.includes(activeTag))
    : projects;

  return (
    <div className="space-y-8">
      <TagFilter tags={allTags} activeTag={activeTag} />
      <ViewTransition
        key={activeTag || 'all'}
        name="projects-list"
        share="auto"
        enter="auto"
        default="none"
      >
        <ProjectList projects={filtered} />
      </ViewTransition>
    </div>
  );
}

export default function ProjectsPage({ searchParams }: Props) {
  return (
    <PageViewTransition>
      <main className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
        <div className="space-y-2 border-b pb-6">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Projects
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Dự án</h1>
          <p className="max-w-2xl text-muted-foreground">
            Các sản phẩm, công cụ và bài tập nghiên cứu mình đã xây dựng.
          </p>
        </div>

        <Suspense fallback={<ProjectsContentSkeleton />}>
          <ProjectsContent searchParams={searchParams} />
        </Suspense>
      </main>
    </PageViewTransition>
  );
}
