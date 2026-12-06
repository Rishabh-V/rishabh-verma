import { withBase } from "../utils/paths";

const p = (path: string) => withBase(path);

/** Set when a real résumé PDF is in `public/` (e.g. `/resume.pdf`). Until then, footer hides the link. */
export const resumeHref: string | null = null;

/** Canonical label + path for `/projects/` (use everywhere—nav, CTAs, eyebrows). */
export const projectsNav = {
  href: p("/projects/"),
  label: "Projects",
  hint: "GitHub repositories",
  pageDescription:
    "A portfolio of open-source contributions, developer tools and technical explorations built and shared with the developer community.",
} as const;

/** Canonical label + path for `/writing/` (URLs stay `/writing/`; brand name is Field notes). */
export const careerNav = {
  href: p("/career/"),
  label: "Career",
  hint: "Timeline & roles",
} as const;

export const booksNav = {
  href: p("/books/"),
  label: "Books",
  hint: "Technical authorship",
} as const;

export const writingNav = {
  href: p("/writing/"),
  label: "Field notes",
  hint: "Essays, topics & syllabus",
  archiveCta: "Full archive →",
  homeCta: "All field notes →",
  hubNavLabel: "All field notes",
} as const;

/**
 * Main nav = destinations visitors need often.
 * More = depth pages (hubs, essays, personal).
 * Contact lives on the primary “Connect” button — not duplicated in main nav.
 */
export const mainNav = [
  { href: projectsNav.href, label: projectsNav.label, hint: projectsNav.hint },
  { href: writingNav.href, label: writingNav.label, hint: writingNav.hint },
  { href: p("/about/"), label: "About", hint: "Story & leadership" },
] as const;

/**
 * Header “Explore” menu — depth pages not in the main bar.
 * Hubs (Architecture, .NET craft) and Writing sections (AI, Learning) are reached from Writing / homepage.
 */
export const exploreNav = [
  { href: careerNav.href, label: careerNav.label, hint: careerNav.hint },
  { href: booksNav.href, label: booksNav.label, hint: booksNav.hint },
  { href: p("/life-lessons/"), label: "Life lessons", hint: "Gita & reflection" },
  { href: p("/contact/"), label: "Contact", hint: "Email, speaking, and links" },
] as const;

export const moreNav = exploreNav;

/**
 * Compact cross-links on Career, Contact, etc.
 */
export const relatedHubLinks = [
  { href: writingNav.href, label: writingNav.label, hint: writingNav.hint },
  { href: projectsNav.href, label: projectsNav.label, hint: projectsNav.hint },
  { href: p("/about/"), label: "About", hint: "Story & leadership" },
] as const;

/** About page “Explore this site” grid. */
export const aboutExploreLinks = [
  { href: careerNav.href, label: careerNav.label, hint: "Timeline" },
  { href: booksNav.href, label: booksNav.label, hint: "Apress · Packt · BPB" },
  { href: writingNav.href, label: writingNav.label, hint: writingNav.hint },
  { href: projectsNav.href, label: projectsNav.label, hint: projectsNav.hint },
  { href: p("/contact/"), label: "Contact", hint: "Say hello" },
] as const;

export const footerLinks = [
  { href: projectsNav.href, label: projectsNav.label },
  { href: writingNav.href, label: writingNav.label },
  { href: p("/updates/"), label: "Updates" },
  { href: p("/about/"), label: "About" },
  { href: careerNav.href, label: careerNav.label },
  { href: booksNav.href, label: booksNav.label },
  { href: p("/contact/"), label: "Contact" },
] as const;

export const topicHubs = [
  {
    href: p("/system-design/"),
    label: "System Design",
    tag: "Architecture",
    blurb: "Trade-offs, scale, and platforms that survive org change.",
  },
  {
    href: p("/software-engineering/"),
    label: "Software Engineering",
    tag: "Craft",
    blurb: "Roslyn, .NET, extensibility, and engineering velocity as a product.",
  },
] as const;

export const socialLinks = [
  { href: "https://github.com/Rishabh-V", label: "GitHub", key: "github" },
  { href: "https://www.linkedin.com/in/rishabhverma/", label: "LinkedIn", key: "linkedin" },
  { href: "https://x.com/VermaRishabh", label: "X", key: "x" },
  { href: "mailto:rishabh.rcv@gmail.com", label: "Email", key: "email" },
] as const;

/** GitHub, LinkedIn, X — compact row in site header */
export const headerSocialLinks = socialLinks.filter(
  (s) => s.key === "github" || s.key === "linkedin" || s.key === "x",
);

export const focusPillars = [
  {
    title: "Engineering Leadership",
    description: "Growing teams that ship with clarity—especially through scale and change.",
  },
  {
    title: "Technology Strategy",
    description: "Platforms, boundaries, and bets that outlive a single release train.",
  },
  {
    title: "AI & Intelligent Systems",
    description: "Coding assistants and agentic workflows—with humans accountable for outcomes.",
  },
  {
    title: "Developer Experience",
    description: "Visual Studio extensions, compiler APIs, and tools builders actually use.",
  },
] as const;