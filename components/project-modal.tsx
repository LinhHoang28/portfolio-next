'use client';

import { useRouter } from 'next/navigation';
import { ArrowUpRight, ExternalLink, FolderGit2 } from 'lucide-react';
import type { Project } from '@/lib/project';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

export function ProjectModal({ project }: { project: Project }) {
  const router = useRouter();

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) {
          router.back();
        }
      }}
    >
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            <span>Case Study Preview</span>
            {project.year && <span>· {project.year}</span>}
          </div>
          <DialogTitle className="text-xl">{project.title}</DialogTitle>
          <DialogDescription className="pt-1 leading-relaxed">
            {project.description}
          </DialogDescription>
        </DialogHeader>

        {project.caseStudy?.problem && (
          <div className="rounded-lg border bg-muted/30 p-3 text-xs leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">Bài toán: </span>
            {project.caseStudy.problem}
          </div>
        )}

        {project.highlights && project.highlights.length > 0 && (
          <ul className="space-y-1.5 text-xs text-muted-foreground">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 size-1 shrink-0 rounded-full bg-foreground/60" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-muted px-2.5 py-0.5 font-mono text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        <DialogFooter showCloseButton className="gap-2 sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {project.links?.repo && (
              <Button asChild variant="outline" size="sm" className="cursor-pointer">
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FolderGit2 className="size-3.5" />
                  Repo
                </a>
              </Button>
            )}
            {project.links?.demo && (
              <Button asChild variant="outline" size="sm" className="cursor-pointer">
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="size-3.5" />
                  Live Demo
                </a>
              </Button>
            )}
          </div>

          <Button asChild size="sm" className="cursor-pointer">
            <a href={`/projects/${project.slug}`}>
              Mở trang đầy đủ
              <ArrowUpRight className="size-3.5" />
            </a>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
