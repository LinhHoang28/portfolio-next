import { cacheLife, cacheTag } from 'next/cache';
import { ArrowUpRight, Code2, Star } from 'lucide-react';

type GitHubRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
};

type Props = {
  username: string;
};

export function GitHubReposSkeleton() {
  return (
    <div
      aria-label="Đang tải danh sách repository GitHub"
      className="mt-6 grid gap-3 sm:grid-cols-2"
    >
      {Array.from({ length: 6 }).map((_, idx) => (
        <div
          key={idx}
          className="h-[104px] animate-pulse rounded-xl border bg-card/60 p-4"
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
  );
}

async function getCachedRepos(username: string): Promise<{
  repos: GitHubRepo[];
  error: string | null;
}> {
  'use cache';
  cacheTag('github-repos', `github-repos-${username}`);

  const cleanUser = username.trim();
  if (!cleanUser) {
    cacheLife('hours');
    return { repos: [], error: null };
  }

  try {
    const headers: HeadersInit = {
      Accept: 'application/vnd.github+json',
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(cleanUser)}/repos?sort=updated&per_page=10`,
      { headers },
    );

    if (!res.ok) {
      cacheLife('minutes');
      return { repos: [], error: `HTTP ${res.status}` };
    }

    const data: unknown = await res.json();
    if (!Array.isArray(data)) {
      cacheLife('minutes');
      return { repos: [], error: 'Dữ liệu không hợp lệ' };
    }

    const repos = (data as GitHubRepo[])
      .filter((repo) => !repo.fork)
      .slice(0, 6);

    cacheLife('hours');
    return { repos, error: null };
  } catch {
    cacheLife('minutes');
    return { repos: [], error: 'Không thể kết nối GitHub' };
  }
}

export async function GitHubRepos({ username }: Props) {
  const { repos, error } = await getCachedRepos(username);

  if (error) {
    return (
      <div
        role="alert"
        className="mt-6 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
      >
        Không thể tải danh sách repo GitHub ({error}).
      </div>
    );
  }

  if (repos.length === 0) {
    return (
      <p className="mt-6 text-sm text-muted-foreground">
        Chưa có repository công khai nào.
      </p>
    );
  }

  return (
    <ul className="mt-6 grid gap-3 text-left sm:grid-cols-2">
      {repos.map((repo) => (
        <li key={repo.id}>
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full flex-col justify-between rounded-xl border bg-card p-4 text-card-foreground transition-colors hover:border-foreground/30 hover:bg-muted/30"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="font-mono text-sm font-semibold tracking-tight group-hover:underline">
                  {repo.name}
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
              </div>
              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                {repo.description || 'Chưa có mô tả cho repository này.'}
              </p>
            </div>

            <div className="mt-4 flex items-center gap-4 font-mono text-[11px] text-muted-foreground">
              {repo.language && (
                <span className="inline-flex items-center gap-1">
                  <Code2 className="size-3.5" />
                  {repo.language}
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <Star className="size-3.5" />
                {repo.stargazers_count}
              </span>
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}
