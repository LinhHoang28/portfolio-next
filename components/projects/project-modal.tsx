'use client';

import { useRouter } from 'next/navigation';
import { ArrowRight, FileText, FolderGit2 } from 'lucide-react';
import { useI18n } from '@/i18n/dictionary-provider';
import { has, type LocalizedProject } from '@/content/types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

export function ProjectModal({ project }: { project: LocalizedProject }) {
  const router = useRouter();
  const { lang, t } = useI18n();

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
          <div className="flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.06em] tabular-nums text-muted-foreground">
            <span>{t('ui', 'caseStudyPreview')}</span>
            <span>· {project.year}</span>
          </div>
          <DialogTitle className="text-xl">{project.title}</DialogTitle>
          <DialogDescription className="pt-1 leading-relaxed">
            {project.tagline}
          </DialogDescription>
        </DialogHeader>

        {has(project.problem) && (
          <div className="rounded-lg border bg-muted/30 p-3 text-xs leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">
              {t('ui', 'problemPrefix')}{' '}
            </span>
            {project.problem}
          </div>
        )}

        {has(project.bullets) && (
          <ul className="space-y-1.5 text-xs text-muted-foreground">
            {project.bullets.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 size-1 shrink-0 rounded-full bg-foreground/60" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {has(project.stack) && (
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((item) => (
              <span
                key={item}
                className="rounded-md bg-muted px-2.5 py-0.5 font-sans text-xs font-medium text-muted-foreground"
              >
                {item}
              </span>
            ))}
          </div>
        )}

        <DialogFooter showCloseButton className="gap-2 sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {has(project.links.repo) && (
              <Button asChild variant="outline" size="sm" className="cursor-pointer">
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FolderGit2 className="size-3.5" />
                  {t('ui', 'repo')}
                </a>
              </Button>
            )}
            {has(project.links.demo) && (
              <Button asChild variant="outline" size="sm" className="cursor-pointer">
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ArrowRight className="size-3.5" />
                  {t('ui', 'liveDemo')}
                </a>
              </Button>
            )}
            {has(project.links.report) && (
              <Button asChild variant="outline" size="sm" className="cursor-pointer">
                <a
                  href={project.links.report}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText className="size-3.5" />
                  {t('ui', 'report')}
                </a>
              </Button>
            )}
          </div>

          <Button asChild size="sm" className="cursor-pointer">
            <a href={`/${lang}/projects/${project.slug}`}>
              {t('ui', 'openFullPage')}
              <ArrowRight className="size-3.5" />
            </a>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
