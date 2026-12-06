/** GitHub username — same as header social link */
export const githubUsername = "Rishabh-V" as const;

export const githubProfileUrl = `https://github.com/${githubUsername}`;

/** Repo names to omit from the public site (lowercase) */
export const githubExcludeRepos = ["vidyaforge", "bhaktisarthi-privacy"] as const;

export type GitHubListConfig = {
  includeForks: boolean;
  includeArchived: boolean;
};

export const githubListDefaults: GitHubListConfig = {
  includeForks: false,
  includeArchived: false,
};