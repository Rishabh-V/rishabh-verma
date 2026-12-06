import type { CollectionEntry } from "astro:content";
import { writingNav } from "../data/navigation";
import { getTopicBySlug, topics, type TopicSlug } from "../data/topics";
import { readingTimeForSlug } from "./readTime";
import { withBase } from "./paths";

export type ArticleEntry = CollectionEntry<"articles">;
export type PerspectiveEntry = CollectionEntry<"perspectives">;

export type WritingCard = {
  href: string;
  title: string;
  description: string;
  readingTime?: string;
  tags: string[];
  date: Date;
  featured?: boolean;
};

export type WritingTopicGroup = {
  topicSlug: TopicSlug;
  label: string;
  href: string;
  items: WritingCard[];
};

function articleToCard(article: ArticleEntry): WritingCard {
  return {
    href: withBase(`/writing/${article.id}/`),
    title: article.data.title,
    description: article.data.description,
    readingTime: readingTimeForSlug(article.id),
    tags: article.data.tags,
    date: article.data.date,
    featured: article.data.featured,
  };
}

function perspectiveToCard(entry: PerspectiveEntry): WritingCard {
  return {
    href: withBase(`/perspectives/${entry.id}/`),
    title: entry.data.title,
    description: entry.data.description,
    tags: entry.data.tags,
    date: entry.data.date,
  };
}

function topicForArticle(article: ArticleEntry): TopicSlug {
  return article.data.primaryTopic ?? "software-engineering";
}

function topicForPerspective(entry: PerspectiveEntry): TopicSlug {
  return entry.data.primaryTopic ?? "engineering-leadership";
}

export function pickFeaturedArticle(articles: ArticleEntry[]): ArticleEntry | undefined {
  const published = articles.filter((a) => !a.data.draft).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  return published.find((a) => a.data.featured) ?? published[0];
}

/** Single chronological list for /writing/ */
export function buildWritingArchive(articles: ArticleEntry[], perspectives: PerspectiveEntry[]): WritingCard[] {
  const published = articles.filter((a) => !a.data.draft);
  return [...published.map(articleToCard), ...perspectives.map(perspectiveToCard)].sort(
    (a, b) => b.date.valueOf() - a.date.valueOf(),
  );
}

/** Homepage + hubs: one bucket per topic, articles and essays together */
export function buildWritingTopicGroups(
  articles: ArticleEntry[],
  perspectives: PerspectiveEntry[],
): WritingTopicGroup[] {
  const buckets = new Map<TopicSlug, WritingCard[]>();

  for (const article of articles.filter((a) => !a.data.draft)) {
    const slug = topicForArticle(article);
    const list = buckets.get(slug) ?? [];
    list.push(articleToCard(article));
    buckets.set(slug, list);
  }

  for (const entry of perspectives) {
    const slug = topicForPerspective(entry);
    const list = buckets.get(slug) ?? [];
    list.push(perspectiveToCard(entry));
    buckets.set(slug, list);
  }

  for (const [slug, items] of buckets) {
    items.sort((a, b) => b.date.valueOf() - a.date.valueOf());
    buckets.set(slug, items);
  }

  return topics
    .filter((t) => buckets.has(t.slug))
    .map((t) => ({
      topicSlug: t.slug,
      label: t.label,
      href: t.hubPath,
      items: buckets.get(t.slug)!,
    }));
}

/** @deprecated use buildWritingTopicGroups */
export function groupArticlesByTopic(articles: ArticleEntry[]) {
  return buildWritingTopicGroups(articles, []);
}

export function topicLabelForArticle(article: ArticleEntry): string {
  const slug = article.data.primaryTopic;
  if (slug) return getTopicBySlug(slug)?.label ?? slug;
  return writingNav.label;
}