import { profile } from "../data/profile";
import { withSiteUrl } from "./paths";

const siteHome = () => withSiteUrl("/");

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteHome(),
    description: profile.tagline,
    jobTitle: "Senior Engineering Manager · Author · .NET Foundation",
    sameAs: [
      "https://www.linkedin.com/in/rishabhverma/",
      "https://github.com/Rishabh-V",
      "https://x.com/VermaRishabh",
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${profile.name}`,
    url: siteHome(),
    description: profile.tagline,
    inLanguage: "en-IN",
    publisher: {
      "@type": "Person",
      name: profile.name,
    },
  };
}

export function articleSchema(opts: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
}) {
  const url = withSiteUrl(opts.path);
  const imageUrl = withSiteUrl(opts.image ?? "/images/og-default.svg");
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    image: [imageUrl],
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    author: {
      "@type": "Person",
      name: profile.name,
      url: siteHome(),
    },
    publisher: {
      "@type": "Person",
      name: profile.name,
      url: siteHome(),
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: withSiteUrl(item.path),
    })),
  };
}

export function collectionPageSchema(opts: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: opts.name,
    description: opts.description,
    url: withSiteUrl(opts.path),
    isPartOf: { "@type": "WebSite", url: siteHome() },
  };
}

export function jsonLdString(data: object | object[]): string {
  return JSON.stringify(Array.isArray(data) ? data : data);
}
