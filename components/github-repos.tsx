import { ArrowRight, Star } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import {
  GITHUB_REPO_LIMIT,
  REPO_DESCRIPTION_FALLBACKS,
  getCachedGitHubRepos,
} from '@/lib/github';
import { has } from '@/content/types';

type Props = {
  username: string;
  githubUrl?: string;
  lang: Locale;
  dict: Dictionary;
};

export function GitHubReposSkeleton({ label }: { label: string }) {
  return (
    <section aria-label={label} className="pt-14 pb-14 md:pb-20">
      <div className="mb-6 flex items-end justify-between">
        <div className="h-7 w-48 animate-pulse rounded bg-muted" />
      </div>
      <div className="grid grid-cols-1 gap-x-8 border-t border-border md:grid-cols-2">
        {Array.from({ length: GITHUB_REPO_LIMIT }).map((_, idx) => (
          <div
            key={idx}
            className="h-[104px] animate-pulse border-b border-border py-4"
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

function formatRepoUpdatedAt(isoDate: string, lang: Locale): string {
  const date = new Date(isoDate);
  if (lang === 'vi') {
    return `Th${date.getMonth() + 1} ${date.getFullYear()}`;
  }
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    year: 'numeric',
  }).format(date);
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

  return (
    <section id="github" className="scroll-mt-24 pt-14 pb-16 md:pb-20">
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="font-sans text-xs font-semibold tracking-[0.06em] uppercase text-tech-accent">
            {dict.home.openSourceEyebrow}
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight">
            {dict.home.githubHeading}
          </h2>
        </div>
        {has(githubUrl) && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit items-center gap-1.5 text-sm font-medium text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-tech-accent"
          >
            <span>{dict.ui.viewGithub}</span>
            <ArrowRight className="size-3.5 transition-transform duration-150 ease-out group-hover:translate-x-0.5" />
          </a>
        )}
      </div>

      <ul className="grid grid-cols-1 gap-x-8 border-t border-border text-left md:grid-cols-2">
        {repos.map((repo) => {
          const description =
            repo.description?.trim() ||
            REPO_DESCRIPTION_FALLBACKS[repo.name.toLowerCase()]?.[lang] ||
            null;
          const language = repo.language?.trim() || null;

          return (
            <li key={repo.id} className="border-b border-border">
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group -mx-2 flex h-full flex-col justify-between rounded-md px-2 py-4 transition-colors duration-150 hover:bg-muted/45"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-sans text-sm font-semibold tracking-tight text-foreground transition-colors group-hover:text-tech-accent">
                      {repo.name}
                    </span>
                  </div>
                  {description && (
                    <p className="mt-1.5 mb-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {description}
                    </p>
                  )}
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-[11px] tabular-nums text-muted-foreground">
                  {language && (
                    <span className="inline-flex items-center gap-1.5 text-foreground/80">
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-tech-accent"
                      />
                      {language}
                    </span>
                  )}
                  {repo.stargazers_count > 0 && (
                    <span className="inline-flex items-center gap-1">
                      <Star className="size-3" />
                      {repo.stargazers_count}
                    </span>
                  )}
                  {repo.pushed_at && (
                    <span>
                      {dict.ui.updatedAt}{' '}
                      {formatRepoUpdatedAt(repo.pushed_at, lang)}
                    </span>
                  )}
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
