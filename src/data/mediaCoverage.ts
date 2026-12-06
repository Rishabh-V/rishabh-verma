import { withBase } from "../utils/paths";
import generated from "./media-coverage.generated.json";

export type MediaCoverageItem = {
  id: string;
  slug: string;
  title: string;
  outlet: string;
  date: string;
  excerpt: string;
  href: string;
  thumb: string;
  sourceFile?: string;
};

export const mediaArchiveSection = {
  id: "press-archive",
  title: "Press & archives",
  lede: "Past media coverage of my work.",
} as const;

export const mediaCoverageMeta = {
  importedAt: generated.importedAt as string | null,
  sourceDir: generated.sourceDir as string | null,
} as const;

function decodeHtml(text: string) {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function enrichItem(item: MediaCoverageItem): MediaCoverageItem {
  const title = decodeHtml(item.title);
  const outlet =
    item.outlet ||
    (() => {
      const t = title.toLowerCase();
      if (t.includes("times of india")) return "Times of India";
      if (t.includes("business standard")) return "Business Standard";
      if (t.includes("rediff")) return "Rediff";
      if (t.includes("eyeway")) return "EYEWAY";
      if (t.includes("hindu business")) return "The Hindu Business Line";
      if (t.includes("microsoft uk")) return "Microsoft UK Health Blog";
      if (t.includes("hyderabad garage")) return "Hyderabad Garage";
      if (t.includes("science fair")) return "India Science Fair";
      if (t.includes("bouncing back")) return "Microsoft Stories (India)";
      return "";
    })();
  const resolvedOutlet = item.outlet || outlet;
  const href = item.href.startsWith("/") ? withBase(item.href) : item.href;
  const thumb = item.thumb.startsWith("/") ? withBase(item.thumb) : item.thumb;
  return {
    ...item,
    title,
    excerpt: decodeHtml(item.excerpt || item.title),
    outlet: resolvedOutlet,
    href,
    thumb,
  };
}

export const mediaCoverageItems: MediaCoverageItem[] = [...(generated.items as MediaCoverageItem[])]
  .map(enrichItem)
  .sort((a, b) => (b.date || "").localeCompare(a.date || ""));