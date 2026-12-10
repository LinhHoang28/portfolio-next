import { cacheLife, cacheTag } from 'next/cache';
import type { Locale } from '@/i18n/config';
import { projects } from '@/content/projects';

export type GitHubRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
};

/** Priority allowlist (lowercase repo names) rendered first when present. */
export const FEATURED_REPOS: readonly string[] = [];

/** Excluded noisy, duplicate portfolio, or test repositories (lowercase names). */
export const EXCLUDED_REPOS = new Set<string>([
  'doan',
  'portfolio',
  'portfolio-react',
  'linhhoang28',
]);

const PORTFOLIO_FALLBACK_DESC: Record<Locale, string> = {
  en: 'Personal engineering portfolio & interactive signal processing lab built with Next.js.',
  vi: 'Website portfolio kỹ thuật & phòng thí nghiệm xử lý tín hiệu tương tác xây dựng với Next.js.',
};

/** Optional localized fallback descriptions (by lowercase repo name) when GitHub API description is empty. */
export const REPO_DESCRIPTION_FALLBACKS: Record<
  string,
  Record<Locale, string>
> = {
  'portfolio-next': PORTFOLIO_FALLBACK_DESC,
  'portfolio-next.js': PORTFOLIO_FALLBACK_DESC,
  finance_planner: {
    en: 'Full-stack personal finance and expense tracking web application.',
    vi: 'Ứng dụng web quản lý tài chính và theo dõi chi tiêu cá nhân full-stack.',
  },
};

export const GITHUB_REPO_LIMIT = 4;

export function curateGitHubRepos(
  rawRepos: GitHubRepo[],
  projectRepoUrls: Set<string>,
): GitHubRepo[] {
  const featuredOrder = new Map(
    FEATURED_REPOS.map((name, idx) => [name.toLowerCase(), idx]),
  );

  const filtered = rawRepos.filter(
    (repo) => !repo.fork && !EXCLUDED_REPOS.has(repo.name.toLowerCase()),
  );

  const sorted = [...filtered].sort((a, b) => {
    const aFeatured = featuredOrder.get(a.name.toLowerCase());
    const bFeatured = featuredOrder.get(b.name.toLowerCase());
    if (aFeatured !== undefined && bFeatured !== undefined) {
      return aFeatured - bFeatured;
    }
    if (aFeatured !== undefined) return -1;
    if (bFeatured !== undefined) return 1;

    const aLinked = projectRepoUrls.has(
      a.html_url.toLowerCase().replace(/\/$/, ''),
    );
    const bLinked = projectRepoUrls.has(
      b.html_url.toLowerCase().replace(/\/$/, ''),
    );
    if (aLinked !== bLinked) return aLinked ? -1 : 1;

    const aHasDesc = Boolean(
      a.description?.trim() || REPO_DESCRIPTION_FALLBACKS[a.name.toLowerCase()],
    );
    const bHasDesc = Boolean(
      b.description?.trim() || REPO_DESCRIPTION_FALLBACKS[b.name.toLowerCase()],
    );
    if (aHasDesc !== bHasDesc) return aHasDesc ? -1 : 1;

    return (
      new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
    );
  });

  const targetCount =
    sorted.length >= GITHUB_REPO_LIMIT
      ? GITHUB_REPO_LIMIT
      : sorted.length >= 2
        ? sorted.length - (sorted.length % 2)
        : sorted.length;

  return sorted.slice(0, targetCount);
}

export async function getCachedGitHubRepos(username: string): Promise<{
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
      `https://api.github.com/users/${encodeURIComponent(cleanUser)}/repos?sort=pushed&per_page=20`,
      { headers },
    );

    if (!res.ok) {
      cacheLife('minutes');
      return { repos: [], error: `HTTP ${res.status}` };
    }

    const data: unknown = await res.json();
    if (!Array.isArray(data)) {
      cacheLife('minutes');
      return { repos: [], error: 'Invalid response' };
    }

    const projectRepoUrls = new Set(
      projects
        .map((p) => p.links.repo?.toLowerCase().replace(/\/$/, ''))
        .filter((u): u is string => Boolean(u)),
    );

    cacheLife('hours');
    return {
      repos: curateGitHubRepos(data as GitHubRepo[], projectRepoUrls),
      error: null,
    };
  } catch {
    cacheLife('minutes');
    return { repos: [], error: 'Network error' };
  }
}
