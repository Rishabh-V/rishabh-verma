import { profile } from "../data/profile";
import { withSiteUrl } from "./paths";

const siteHome = () => withSiteUrl("/");

export const personId = () => withSiteUrl("/#person");

const personSameAs = [
  "https://www.linkedin.com/in/rishabhverma/",
  "https://github.com/Rishabh-V",
  "https://x.com/VermaRishabh",
  "https://www.youtube.com/@rishabhverma3569",
  "https://sessionize.com/rishabh-verma",
  "https://dotnetfoundation.org/community/bio/rishabh-verma",
] as const;

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId(),
    name: profile.name,
    url: siteHome(),
    image: withSiteUrl("/images/profile/intro.jpg"),
    description: profile.aboutPageDescription,
    jobTitle: "Senior Engineering Manager",
    worksFor: {
      "@type": "Organization",
      name: "Wayfair",
    },
    alumniOf: [
      { "@type": "Organization", name: "Microsoft" },
      { "@type": "Organization", name: "Google" },
    ],
    knowsAbout: [
      "Engineering leadership",
      ".NET",
      "Visual Studio extensibility",
      "Developer tools",
    ],
    sameAs: [...personSameAs],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": withSiteUrl("/#website"),
    name: `${profile.name}`,
    url: siteHome(),
    description: profile.tagline,
    inLanguage: "en-IN",
    publisher: {
      "@type": "Person",
      "@id": personId(),
      name: profile.name,
    },
  };
}

export function aboutPageSchema(description: string) {
  const url = withSiteUrl("/about/");
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${url}#profile`,
    url,
    name: "About Rishabh Verma",
    description,
    inLanguage: "en-IN",
    primaryImageOfPage: withSiteUrl("/images/profile/intro.jpg"),
    isPartOf: { "@id": withSiteUrl("/#website") },
    mainEntity: { "@id": personId() },
    about: { "@id": personId() },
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
