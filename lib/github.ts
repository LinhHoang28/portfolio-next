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

/** Excluded noisy or profile-README repositories (lowercase names). */
export const EXCLUDED_REPOS = new Set<string>(['doan', 'linhhoang28']);

const PORTFOLIO_FALLBACK_DESC: Record<Locale, string> = {
  en: 'Personal engineering portfolio & interactive signal processing lab built with Next.js.',
  vi: 'Website portfolio kỹ thuật & phòng thí nghiệm xử lý tín hiệu tương tác xây dựng với Next.js.',
};

const PORTFOLIO_REACT_FALLBACK_DESC: Record<Locale, string> = {
  en: 'Personal React portfolio with grouped project filtering, interactive SVG sensor chart, and GitHub API offline cache.',
  vi: 'Trang portfolio cá nhân xây dựng bằng React 19: lọc dự án theo nhóm, biểu đồ cảm biến SVG và cache GitHub API offline.',
};

const PORTFOLIO_CLASSIC_FALLBACK_DESC: Record<Locale, string> = {
  en: 'Personal portfolio website built with pure HTML5, CSS3, and vanilla JavaScript.',
  vi: 'Trang web portfolio cá nhân xây dựng bằng HTML5, CSS3 và JavaScript thuần.',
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
  'portfolio-react': PORTFOLIO_REACT_FALLBACK_DESC,
  baitap3: PORTFOLIO_REACT_FALLBACK_DESC,
  portfolio: PORTFOLIO_CLASSIC_FALLBACK_DESC,
  hl: PORTFOLIO_CLASSIC_FALLBACK_DESC,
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

  return sorted.slice(0, GITHUB_REPO_LIMIT);
}

function isGitHubRepo(value: unknown): value is GitHubRepo {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === 'number' &&
    typeof v.name === 'string' &&
    typeof v.html_url === 'string' &&
    (typeof v.description === 'string' || v.description === null) &&
    (typeof v.language === 'string' || v.language === null) &&
    typeof v.stargazers_count === 'number' &&
    typeof v.pushed_at === 'string' &&
    typeof v.fork === 'boolean'
  );
}

export async function getCachedGitHubRepos(username: string): Promise<{
  repos: GitHubRepo[];
  error: string | null;
}> {
  const cleanUser = username.trim();
  if (!cleanUser) {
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
      {
        headers,
        next: {
          revalidate: 3600,
          tags: ['github-repos', `github-repos-${cleanUser}`],
        },
      },
    );

    if (!res.ok) {
      return { repos: [], error: `HTTP ${res.status}` };
    }

    const data: unknown = await res.json();
    if (!Array.isArray(data)) {
      return { repos: [], error: 'Invalid response' };
    }

    const projectRepoUrls = new Set(
      projects
        .map((p) => p.links.repo?.toLowerCase().replace(/\/$/, ''))
        .filter((u): u is string => Boolean(u)),
    );

    return {
      repos: curateGitHubRepos(data.filter(isGitHubRepo), projectRepoUrls),
      error: null,
    };
  } catch {
    return { repos: [], error: 'Network error' };
  }
}
