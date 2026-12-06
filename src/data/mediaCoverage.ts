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
  /** Square portraits should sit inside the 16:9 frame instead of being cropped. */
  thumbFit?: "cover" | "contain";
  /** Short line from the source page, shown under the title. */
  summary?: string;
  sourceFile?: string;
};

export const mediaArchiveSection = {
  id: "press-archive",
  title: "Press & archives",
  lede: "Talks, videos, and press coverage of my work.",
} as const;

/** Live links shown before imported press clippings. Kept out of the generated manifest. */
const curatedMediaLinks: MediaCoverageItem[] = [
  {
    id: "youtube-bot-framework-teams-search",
    slug: "youtube-bot-framework-teams-search",
    title:
      ".NET Core + Bot Framework + Azure Cognitive Service + Microsoft Teams = Awesome Search Experience!",
    outlet: "YouTube",
    date: "2021-04-17",
    excerpt:
      "A 50-minute hands-on session on search and conversation with .NET Core, Bot Framework, Azure Cognitive Services, and Microsoft Teams.",
    href: "https://www.youtube.com/live/ljVYMXhbw2w",
    thumb: "https://i.ytimg.com/vi/ljVYMXhbw2w/hqdefault.jpg",
  },
  {
    id: "youtube-dotnet-core-2-by-example",
    slug: "youtube-dotnet-core-2-by-example",
    title: ".NET Core 2.0 by Example",
    outlet: "YouTube",
    date: "2018-04-16",
    excerpt: "Demo of a sample bot from the .NET Core 2.0 By Example book.",
    href: "https://youtu.be/K5sPdV4kkSA",
    thumb: "https://i.ytimg.com/vi/K5sPdV4kkSA/hqdefault.jpg",
  },
  {
    id: "sessionize-extending-visual-studio",
    slug: "sessionize-extending-visual-studio",
    title: "Extending Visual Studio IDE in 30 minutes",
    outlet: "Sessionize",
    date: "2022-05",
    excerpt:
      "Hands-on session on extending Visual Studio: fundamentals, a live code-search extension, Marketplace publishing, and tips for Visual Studio 2022.",
    summary:
      "Visual Studio is highly extensible. This hands-on session shows how to customize the IDE to improve productivity, tooling, and analysis.\n• Fundamentals for extending Visual Studio\n• A live extension for code search\n• Publishing the extension to the Visual Studio Marketplace\n• Tips and tricks, demonstrated in Visual Studio 2022 and applicable to earlier versions.",
    href: "https://sessionize.com/s/rishabh-verma/extending-visual-studio-ide-in-30-minutes/45896",
    thumb:
      "https://cdn.sessionize.com/image/16bd-400o400o2-fd-96d2-4c9a-9237-04256f9f06dd.3d4fb3cf-d001-41ef-9ebf-ed65b4298e87.jpg",
    thumbFit: "contain",
  },
  {
    id: "vs-marketplace-replace-var-with-type",
    slug: "vs-marketplace-replace-var-with-type",
    title: "Replace var With Type",
    outlet: "Visual Studio Marketplace",
    date: "2017-03-02",
    excerpt:
      'This is a code refactoring extension based on the .NET Compiler Platform ("Roslyn") which replaces the usage of var with strong type equivalent.',
    summary:
      'This is a code refactoring extension based on the .NET Compiler Platform ("Roslyn") which replaces the usage of var with strong type equivalent.',
    href: "https://marketplace.visualstudio.com/items?itemName=RishabhVerma.ReplacevarWithType",
    thumb: "/media/coverage/replace-var-with-type/thumb.png",
  },
];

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

const archivedCoverage: MediaCoverageItem[] = [...(generated.items as MediaCoverageItem[])]
  .map(enrichItem)
  .sort((a, b) => (b.date || "").localeCompare(a.date || ""));

/** Shown after press clippings. */
const closingMediaLinks: MediaCoverageItem[] = [
  {
    id: "dotnet-foundation-bio",
    slug: "dotnet-foundation-bio",
    title: "Community profile",
    outlet: ".NET Foundation",
    date: "",
    excerpt:
      "Speaker and mentor with the .NET Foundation, sharing work on .NET, Azure, and Visual Studio through books, articles, and conference talks.",
    summary:
      "Speaker and mentor with the .NET Foundation. Designs and delivers large-scale .NET and Azure systems, and shares that work through books, articles, and conference talks.",
    href: "https://dotnetfoundation.org/community/bio/rishabh-verma",
    thumb: "https://github.com/Rishabh-V.png",
    thumbFit: "contain",
  },
];

export const mediaCoverageItems: MediaCoverageItem[] = [
  ...curatedMediaLinks.map(enrichItem),
  ...archivedCoverage,
  ...closingMediaLinks.map(enrichItem),
];