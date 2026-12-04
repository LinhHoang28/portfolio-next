import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, FolderGit2, Layers } from 'lucide-react';
import { notFound } from 'next/navigation';
import { getProjectBySlug, projects } from '@/lib/project';
import { Button } from '@/components/ui/button';
import { PageViewTransition } from '@/components/page-view-transition';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Không tìm thấy dự án',
    };
  }

  return {
    title: project.title,
    description: project.description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: project.title,
      description: project.description,
      url: `/projects/${project.slug}`,
      type: 'article',
    },
  };
}

function ProjectDetailSkeleton() {
  return (
    <div className="space-y-6 border-t pt-6">
      <div className="space-y-3">
        <div className="h-9 w-2/3 animate-pulse rounded bg-muted" />
        <div className="h-5 w-full max-w-2xl animate-pulse rounded bg-muted/80" />
        <div className="flex gap-2 pt-1">
          <div className="h-6 w-16 animate-pulse rounded bg-muted/70" />
          <div className="h-6 w-16 animate-pulse rounded bg-muted/70" />
        </div>
      </div>
    </div>
  );
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="space-y-10 border-t pt-8">
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted-foreground">
          {project.year && <span>{project.year}</span>}
          {project.role && <span>· {project.role}</span>}
        </div>

        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {project.title}
        </h1>

        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-muted px-2.5 py-0.5 font-mono text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        {(project.links?.demo || project.links?.repo) && (
          <div className="flex flex-wrap gap-3 pt-2">
            {project.links.demo && (
              <Button asChild size="sm" className="cursor-pointer">
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="size-4" />
                  Xem Live Demo
                </a>
              </Button>
            )}
            {project.links.repo && (
              <Button asChild variant="outline" size="sm" className="cursor-pointer">
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FolderGit2 className="size-4" />
                  Xem mã nguồn
                </a>
              </Button>
            )}
          </div>
        )}
      </header>

      {project.caseStudy && (
        <section className="grid gap-6 md:grid-cols-2">
          {project.caseStudy.problem && (
            <div className="rounded-xl border bg-card p-6">
              <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                01 · Bài toán
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                {project.caseStudy.problem}
              </p>
            </div>
          )}

          {project.caseStudy.solution && (
            <div className="rounded-xl border bg-card p-6">
              <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                02 · Giải pháp kỹ thuật
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                {project.caseStudy.solution}
              </p>
            </div>
          )}
        </section>
      )}

      {project.caseStudy?.architecture &&
        project.caseStudy.architecture.length > 0 && (
          <section className="rounded-xl border bg-card p-6">
            <div className="flex items-center gap-2">
              <Layers className="size-4 text-muted-foreground" />
              <h2 className="text-base font-semibold">Kiến trúc &amp; Công nghệ</h2>
            </div>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {project.caseStudy.architecture.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border bg-muted/40 px-3.5 py-2.5 font-mono text-xs text-foreground/90"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        )}

      {project.highlights && project.highlights.length > 0 && (
        <section className="rounded-xl border bg-card p-6">
          <h2 className="text-base font-semibold">Điểm nhấn chính</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-foreground/60" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <PageViewTransition>
      <main className="mx-auto max-w-5xl space-y-6 px-4 py-12 sm:px-6 sm:py-16">
        <Button asChild variant="ghost" size="sm" className="-ml-2.5 cursor-pointer">
          <Link href="/projects" transitionTypes={['nav-back']}>
            <ArrowLeft className="size-4" />
            Quay lại danh sách dự án
          </Link>
        </Button>

        <Suspense fallback={<ProjectDetailSkeleton />}>
          <ProjectDetailContent params={params} />
        </Suspense>
      </main>
    </PageViewTransition>
  );
}
