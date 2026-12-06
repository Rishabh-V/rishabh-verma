/**
 * Path helpers for Astro `base` (e.g. GitHub Pages project site `/rishabh-verma/`).
 */

export function withBase(path: string): string {
  if (!path) return path;
  if (/^(https?:|mailto:|tel:|#)/i.test(path)) return path;
  const base = import.meta.env.BASE_URL;
  if (base !== "/" && path.startsWith(base)) return path;
  const relative = path.startsWith("/") ? path.slice(1) : path;
  return `${base}${relative}`;
}

export function withSiteUrl(path: string): string {
  const relative = path.startsWith("/") ? path.slice(1) : path;
  return new URL(relative, import.meta.env.SITE + import.meta.env.BASE_URL).href;
}