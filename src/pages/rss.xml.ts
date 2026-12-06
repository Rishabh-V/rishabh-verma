import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { profile } from "../data/profile";
import { writingNav } from "../data/navigation";
import { withSiteUrl } from "../utils/seo";
import { buildWritingArchive } from "../utils/writing";

export async function GET(context) {
  const articles = await getCollection("articles");
  const perspectives = await getCollection("perspectives");
  const archive = buildWritingArchive(articles, perspectives);

  return rss({
    title: `${profile.name} — ${writingNav.label}`,
    description: profile.tagline,
    site: context.site ?? profile.domain,
    items: archive.map((item) => ({
      title: item.title,
      description: item.description,
      pubDate: item.date,
      link: withSiteUrl(item.href),
    })),
  });
}