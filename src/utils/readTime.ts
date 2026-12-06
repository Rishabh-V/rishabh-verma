const WORDS_PER_MINUTE = 220;

function slugFromGlobPath(path: string): string {
  return path.replace(/^.*\//, "").replace(/\.mdx?$/, "");
}

function stripFrontmatter(raw: string): string {
  return raw.replace(/^---[\s\S]*?---\s*/, "");
}

/** Rough word count for MD/MDX body (excludes fenced code). */
export function wordCountFromMarkdown(raw: string): number {
  const body = stripFrontmatter(raw)
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\[([^\]]+)]\([^)]+\)/g, "$1")
    .replace(/[#*_>`|[\]()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!body) return 0;
  return body.split(" ").length;
}

export function formatReadingTime(wordCount: number): string | undefined {
  if (wordCount <= 0) return undefined;
  const minutes = Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));
  return `${minutes} min`;
}

const rawArticles = import.meta.glob<string>("../content/articles/*.{md,mdx}", {
  query: "?raw",
  import: "default",
  eager: true,
});

const rawPerspectives = import.meta.glob<string>("../content/perspectives/*.{md,mdx}", {
  query: "?raw",
  import: "default",
  eager: true,
});

const rawBySlug = new Map<string, string>();
for (const [path, raw] of Object.entries({ ...rawArticles, ...rawPerspectives })) {
  rawBySlug.set(slugFromGlobPath(path), raw);
}

/** Estimate read time from on-disk content (ignores manual frontmatter). */
export function readingTimeForSlug(slug: string): string | undefined {
  const raw = rawBySlug.get(slug);
  if (!raw) return undefined;
  return formatReadingTime(wordCountFromMarkdown(raw));
}