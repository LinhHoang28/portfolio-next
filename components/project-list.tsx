import Link from 'next/link';
import { ArrowUpRight, ExternalLink, FolderGit2 } from 'lucide-react';
import type { Project } from '@/lib/project';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';

type Props = {
  projects: Project[];
};

const statusLabels: Record<NonNullable<Project['status']>, string> = {
  completed: 'Hoàn thành',
  'in-progress': 'Đang phát triển',
  research: 'Nghiên cứu',
};

function TagBadges({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-md bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

export function ProjectList({ projects }: Props) {
  if (projects.length === 0) {
    return (
      <div className="rounded-xl border border-dashed p-8 text-center">
        <p className="text-sm text-muted-foreground">
          Không có dự án nào phù hợp với thẻ đang chọn.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {projects.map((project) => (
        <Card
          key={project.slug}
          className="transition-colors hover:border-foreground/25"
        >
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              {project.year && (
                <span className="font-mono text-xs text-muted-foreground">
                  {project.year}
                </span>
              )}
              {project.status && (
                <span className="rounded-full border bg-muted/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                  {statusLabels[project.status]}
                </span>
              )}
            </div>
            <CardTitle className="text-lg">{project.title}</CardTitle>
            <CardDescription className="leading-relaxed">
              {project.description}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-3">
            {project.highlights && project.highlights.length > 0 && (
              <ul className="space-y-1 text-xs text-muted-foreground">
                {project.highlights.slice(0, 2).map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 size-1 shrink-0 rounded-full bg-foreground/50" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
            <TagBadges tags={project.tags} />
          </CardContent>

          <CardFooter className="mt-auto flex-wrap gap-2">
            <Button asChild variant="outline" size="sm" className="cursor-pointer">
              <Link
                href={`/projects/${project.slug}`}
                transitionTypes={['nav-forward']}
              >
                Xem chi tiết
                <ArrowUpRight className="size-3.5" />
              </Link>
            </Button>

            {project.links?.repo && (
              <Button asChild variant="ghost" size="sm" className="cursor-pointer">
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FolderGit2 className="size-3.5" />
                  Mã nguồn
                </a>
              </Button>
            )}

            {project.links?.demo && (
              <Button asChild variant="ghost" size="sm" className="cursor-pointer">
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="size-3.5" />
                  Demo
                </a>
              </Button>
            )}
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
