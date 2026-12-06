export type SeoProps = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  noindex?: boolean;
  ogType?: "website" | "article";
  article?: {
    publishedTime: string;
    modifiedTime?: string;
    author?: string;
    section?: string;
  };
};

const SITE = "https://rishabh-verma.in";
const DEFAULT_IMAGE = "/images/og-default.svg";

export function canonicalUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const withSlash = normalized.endsWith("/") ? normalized : `${normalized}/`;
  return `${SITE}${withSlash}`;
}

export function pageTitle(title: string): string {
  if (title.includes("Rishabh Verma")) return title;
  return `${title} — Rishabh Verma`;
}

export function seoTags(props: SeoProps) {
  const url = canonicalUrl(props.path ?? "/");
  const image = props.image ? `${SITE}${props.image}` : `${SITE}${DEFAULT_IMAGE}`;
  const ogType = props.ogType ?? "website";
  return {
    title: pageTitle(props.title),
    description: props.description,
    canonical: url,
    og: {
      title: pageTitle(props.title),
      description: props.description,
      url,
      image,
      type: ogType,
    },
    article: props.article,
    twitter: {
      card: "summary_large_image" as const,
      title: pageTitle(props.title),
      description: props.description,
      image,
    },
    robots: props.noindex ? "noindex, nofollow" : "index, follow",
  };
}

export function withSiteUrl(path: string) {
  const base = "https://rishabh-verma.in";
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
