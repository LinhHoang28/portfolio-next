import { ArrowUpRight, Code2, Star } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import {
  GITHUB_REPO_LIMIT,
  REPO_DESCRIPTION_FALLBACKS,
  getCachedGitHubRepos,
} from '@/lib/github';
import { has } from '@/content/types';
import { SpotlightCard } from '@/components/spotlight-card';
import { Button } from '@/components/ui/button';

type Props = {
  username: string;
  githubUrl?: string;
  lang: Locale;
  dict: Dictionary;
};

export function GitHubReposSkeleton({ label }: { label: string }) {
  return (
    <section aria-label={label} className="py-14">
      <div className="mb-6 flex items-end justify-between">
        <div className="space-y-2">
          <div className="h-3 w-20 animate-pulse rounded bg-muted" />
          <div className="h-7 w-48 animate-pulse rounded bg-muted" />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {Array.from({ length: GITHUB_REPO_LIMIT }).map((_, idx) => (
          <div
            key={idx}
            className="h-[112px] animate-pulse rounded-xl border bg-card/60 p-4"
          >
            <div className="h-4 w-1/2 rounded bg-muted" />
            <div className="mt-2.5 h-3 w-5/6 rounded bg-muted/80" />
            <div className="mt-4 flex gap-3">
              <div className="h-3 w-14 rounded bg-muted/70" />
              <div className="h-3 w-10 rounded bg-muted/70" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export async function GitHubRepos({
  username,
  githubUrl,
  lang,
  dict,
}: Props) {
  const { repos, error } = await getCachedGitHubRepos(username);

  if (error || repos.length === 0) {
    return null;
  }

  const dateFmt = new Intl.DateTimeFormat(lang, {
    month: 'short',
    year: 'numeric',
  });

  return (
    <section id="github" className="scroll-mt-24 py-14">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-blue-400">
            <span className="text-muted-foreground/70">03 / </span>
            {dict.home.openSourceEyebrow}
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight">
            {dict.home.githubHeading}
          </h2>
        </div>
        {has(githubUrl) && (
          <Button
            asChild
            variant="outline"
            size="sm"
            className="w-fit cursor-pointer"
          >
            <a href={githubUrl} target="_blank" rel="noopener noreferrer">
              {dict.ui.viewGithub}
              <ArrowUpRight className="size-3.5" />
            </a>
          </Button>
        )}
      </div>

      <ul className="mt-6 grid grid-cols-1 gap-3 text-left md:grid-cols-2">
        {repos.map((repo) => {
          const description =
            repo.description?.trim() ||
            REPO_DESCRIPTION_FALLBACKS[repo.name.toLowerCase()]?.[lang] ||
            null;
          const language = repo.language?.trim() || null;

          return (
            <li key={repo.id}>
              <SpotlightCard className="h-full rounded-xl">
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col justify-between rounded-xl border border-border bg-card p-4 text-card-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-200 ease-out hover:border-blue-500/35 hover:shadow-sm dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_1px_2px_rgba(0,0,0,0.25)] dark:hover:border-blue-500/35"
                >
                  <div className="relative z-20">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono text-sm font-semibold tracking-tight group-hover:underline">
                        {repo.name}
                      </span>
                      <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                    </div>
                    {description && (
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                        {description}
                      </p>
                    )}
                  </div>

                  <div className="relative z-20 mt-4 flex flex-wrap items-center gap-4 font-mono text-[11px] tabular-nums text-muted-foreground">
                    {language && (
                      <span className="inline-flex items-center gap-1">
                        <Code2 className="size-3.5" />
                        {language}
                      </span>
                    )}
                    {repo.stargazers_count > 0 && (
                      <span className="inline-flex items-center gap-1">
                        <Star className="size-3.5" />
                        {repo.stargazers_count}
                      </span>
                    )}
                    {repo.pushed_at && (
                      <span>
                        {dict.ui.updatedAt}{' '}
                        {dateFmt.format(new Date(repo.pushed_at))}
                      </span>
                    )}
                  </div>
                </a>
              </SpotlightCard>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
