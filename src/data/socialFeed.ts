/**
 * /updates/ — posts from X and LinkedIn.
 *
 * Live data: set SOCIAL_RSS_LINKEDIN_URL and SOCIAL_RSS_X_URL (RSS.app, self-hosted RSSHub, etc.).
 * `npm run sync:social` refreshes `social-posts.generated.json` before build / on a schedule in CI.
 *
 * Neither LinkedIn nor X ships native profile RSS; third-party feeds are required.
 */
import generated from "./social-posts.generated.json";
import curated from "./social-feed-curated.json";
import { cleanSocialText, isClutteredSocialText } from "../utils/socialText";

export type SocialPlatform = "x" | "linkedin";

export type SocialPost = {
  id: string;
  platform: SocialPlatform;
  /** ISO date, e.g. 2026-03-15 */
  date: string;
  text: string;
  href: string;
};

export const updatesPage = {
  href: "/updates/" as const,
  label: "Updates",
  description: "Updates on LinkedIn and X.",
  perPlatform: 3,
} as const;

export const socialProfileLinks = {
  x: "https://x.com/VermaRishabh",
  linkedin: "https://www.linkedin.com/in/rishabhverma/",
} as const;

export const socialFeedMeta = {
  syncedAt: generated.syncedAt,
  source: generated.source,
} as const;

function polishPost(post: SocialPost, fallbackByHref: Map<string, SocialPost>): SocialPost {
  const fallback = fallbackByHref.get(post.href);
  const cleaned = cleanSocialText(post.text);
  if (cleaned) return { ...post, text: cleaned };
  if (fallback?.text) return { ...post, text: fallback.text };
  if (isClutteredSocialText(post.text) && fallback) return { ...post, text: fallback.text };
  return { ...post, text: cleaned || "View post on X" };
}

function mergePlatformPosts(
  live: SocialPost[],
  fallback: Array<SocialPost & { engagement?: number }>,
  limit: number,
  sortByEngagement = false,
  /** Prefer curated copy when URLs match (fixes noisy X/Jina sync). */
  fallbackFirst = false,
) {
  const seen = new Set<string>();
  const merged: Array<SocialPost & { engagement?: number }> = [];
  const fallbackByHref = new Map(fallback.map((p) => [p.href, p as SocialPost]));
  const stream = fallbackFirst ? [...fallback, ...live] : [...live, ...fallback];

  for (const post of stream) {
    if (seen.has(post.href)) continue;
    seen.add(post.href);
    merged.push(polishPost(post, fallbackByHref));
  }

  if (sortByEngagement) {
    merged.sort((a, b) => {
      const er = (b.engagement ?? 0) - (a.engagement ?? 0);
      if (er !== 0) return er;
      return b.date.localeCompare(a.date);
    });
  } else {
    merged.sort((a, b) => b.date.localeCompare(a.date));
  }

  return merged.slice(0, limit).map(({ id, platform, date, text, href }) => ({
    id,
    platform,
    date,
    text,
    href,
  }));
}

export const linkedinPosts = mergePlatformPosts(
  generated.linkedin as SocialPost[],
  curated.linkedin as Array<SocialPost & { engagement?: number }>,
  updatesPage.perPlatform,
  true,
);

export const xPosts = mergePlatformPosts(
  generated.x as SocialPost[],
  curated.x as SocialPost[],
  updatesPage.perPlatform,
  false,
  true,
);
