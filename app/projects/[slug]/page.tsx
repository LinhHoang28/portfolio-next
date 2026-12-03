import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProject, projects } from '@/lib/project';
import { Button } from '@/components/ui/button';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  return {
    title: project?.title ?? 'Không tìm thấy',
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="p-8 space-y-4">
      <Button asChild variant="ghost" size="sm">
        <Link href="/projects">← Quay lại danh sách dự án</Link>
      </Button>
      <h1 className="text-2xl font-bold">{project.title}</h1>
      <p className="text-muted-foreground">{project.description}</p>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </main>
  );
}
