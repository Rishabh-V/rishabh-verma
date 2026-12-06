import {
  githubExcludeRepos,
  githubListDefaults,
  githubUsername,
  type GitHubListConfig,
} from "../data/github";

export type GitHubRepo = {
  name: string;
  description: string;
  url: string;
  language: string | null;
  stars: number;
  pushedAt: Date;
  fork: boolean;
  topics: string[];
};

type ApiRepo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
  topics?: string[];
};

let cached: GitHubRepo[] | null = null;

function shouldInclude(repo: ApiRepo, config: GitHubListConfig): boolean {
  const name = repo.name.toLowerCase();
  if (githubExcludeRepos.some((ex) => ex === name)) return false;
  if (!config.includeForks && repo.fork) return false;
  if (!config.includeArchived && repo.archived) return false;
  return true;
}

function mapRepo(repo: ApiRepo): GitHubRepo {
  const description = repo.description?.trim();
  return {
    name: repo.name,
    description: description || "Open repository on GitHub.",
    url: repo.html_url,
    language: repo.language,
    stars: repo.stargazers_count,
    pushedAt: new Date(repo.pushed_at),
    fork: repo.fork,
    topics: repo.topics ?? [],
  };
}

async function fetchReposPage(page: number, token?: string): Promise<ApiRepo[]> {
  const url = new URL(`https://api.github.com/users/${githubUsername}/repos`);
  url.searchParams.set("per_page", "100");
  url.searchParams.set("page", String(page));
  url.searchParams.set("sort", "pushed");
  url.searchParams.set("direction", "desc");

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "rishabh-verma-site",
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(url, { headers });
  if (!res.ok) {
    console.warn(`[github] API ${res.status} — skipping dynamic repos`);
    return [];
  }
  return (await res.json()) as ApiRepo[];
}

/**
 * Fetches public repos at build time (memoized per process).
 * Optional `GITHUB_TOKEN` raises rate limits in CI.
 */
export async function getGitHubRepos(
  config: GitHubListConfig = githubListDefaults,
): Promise<GitHubRepo[]> {
  if (cached) return cached;

  const token = typeof process !== "undefined" ? process.env.GITHUB_TOKEN : undefined;
  const raw: ApiRepo[] = [];

  for (let page = 1; page <= 5; page++) {
    const batch = await fetchReposPage(page, token);
    if (batch.length === 0) break;
    raw.push(...batch);
    if (batch.length < 100) break;
  }

  cached = raw
    .filter((repo) => shouldInclude(repo, config))
    .sort((a, b) => new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime())
    .map(mapRepo);

  return cached;
}

export function formatRepoPushed(date: Date): string {
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}