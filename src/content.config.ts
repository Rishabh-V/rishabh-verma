import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const topicEnum = z.enum([
  "system-design",
  "software-engineering",
  "technology-strategy",
  "engineering-leadership",
  "ai-intelligent-systems",
  "learning-research",
]);

const articleSchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
  /** Homepage hero spotlight; falls back to newest published article */
  featured: z.boolean().default(false),
  readingTime: z.string().optional(),
  /** Open Graph / JSON-LD hero (path under `public/`, e.g. `/images/writing/cover.jpg`) */
  coverImage: z.string().optional(),
  primaryTopic: topicEnum.optional(),
  topics: z.array(topicEnum).optional(),
});

const perspectiveSchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  tags: z.array(z.string()).default([]),
  theme: z.string().optional(),
  primaryTopic: topicEnum.optional(),
});

const realizationSchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  tags: z.array(z.string()).default([]),
  sourceKind: z.enum(["gita", "bhakti", "life", "other"]).default("life"),
  sourceRef: z.string().optional(),
  sanskrit: z.string().optional(),
  transliteration: z.string().optional(),
  translation: z.string().optional(),
  /** Multi-śloka entries: each stanza stacked (Sanskrit, then transliteration, then English). */
  verses: z
    .array(
      z.object({
        sanskrit: z.string().optional(),
        transliteration: z.string().optional(),
        translation: z.string(),
      }),
    )
    .optional(),
  /** Primary Vedabase entry for this śloka (see also `vedabaseLinks` for ranges). */
  vedabaseUrl: z.string().url().optional(),
  vedabaseLinks: z
    .array(z.object({ label: z.string(), href: z.string().url() }))
    .optional(),
});

export const collections = {
  articles: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/articles" }),
    schema: articleSchema,
  }),
  perspectives: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/perspectives" }),
    schema: perspectiveSchema,
  }),
  realizations: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/realizations" }),
    schema: realizationSchema,
  }),
};
