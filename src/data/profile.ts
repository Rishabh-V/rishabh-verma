import { withBase } from "../utils/paths";
import { projectsNav, writingNav } from "./navigation";
import { writingPage } from "./secondaryPages";

/** Career clock: internship from Jan 2008 → 19th year in Jan 2027 */
export const careerEpoch = { label: "Jan 2008", yearsAsOf2026: 19 } as const;

export const bookPublishers = "Apress · Packt · BPB" as const;

export const brandMottoParts = [
  { stem: "Product", suffix: "led" },
  { stem: "Customer", suffix: "focused" },
  { stem: "Engineering", suffix: "driven" },
] as const;

export const brandMottoLine = brandMottoParts.map((p) => `${p.stem}-${p.suffix}`).join(". ");

export const profile = {
  name: "Rishabh Verma",
  domain: "https://rishabh-verma.in",
  /** SEO + footer — personal brand, not employer-led */
  tagline:
    "Engineering leadership, technical authorship and product thinking—focused on building systems that deliver meaningful impact.",
  brandConcept: "Technology · Leadership · Craft",
  heroHeadline: {
    before: "Building systems that ",
    accent: "developers love to build on",
    after: "and customers love to use.",
  },
  roleLine: "Senior Engineering Leader · Technical Author · Builder",
  heroLead:
    "I bring together engineering leadership, technical craft and product thinking to build better ways of creating software.",
  heroBody:
    "My work spans leading engineering organisations, shaping technology platforms, exploring developer tools and experimenting with AI-assisted development. Whether I'm building a tool, designing a system or growing a team, I start with the same question:",
  heroQuestion:
    "Does this make life meaningfully better for the people who use it?",
  heroBelief:
    "I believe great engineering goes beyond shipping code. It's about understanding people, solving the right problems and creating systems, tools and teams that make better work possible.",
  homeCareerTitle: "Where I have led and learned.",
  homeHowIBuildKicker: "How I build",
  homeHowIBuildTitle: "My leadership philosophy",
  homeHowIBuildLead:
    "Build with purpose. Lead with clarity. Enable ownership. Scale through people and systems.",
  homeBooksTitle: "Authored books",
  homeBooksLead: "Technical books on .NET, Visual Studio, and modern C#.",
  homeWritingTitle: writingNav.label,
  homeWritingLead: writingPage.description,
  homeContactHeadline: "Let's build something that holds up for real users.",
  homeContactLead:
    "",
  aboutPageDescription:
    "Engineering leader and technical author—nearly two decades building platforms, developer tools, and teams that ship for real users.",
  aboutPrinciplesLine:
    "Build with purpose. Lead with clarity. Enable ownership. Scale through people and systems.",
  aboutBelief:
    "I believe exceptional engineering organisations connect customer needs, business strategy, technical excellence and the potential of their people.",
  aboutNarrative: [
    "My leadership approach centres on setting clear direction, fostering ownership and enabling teams to make sound decisions with autonomy and accountability. I focus on aligning people around meaningful outcomes while creating the conditions for them to do their best work.",
    "I value outcomes over activity, thoughtful engineering over unnecessary complexity, and sustainable capabilities over short-term gains. I see strong platforms, developer experience and effective engineering practices as multipliers of organisational impact.",
    "I believe great organisations never stop evolving. They invest in people, challenge established thinking and embrace emerging technologies while preserving engineering judgment and accountability.",
  ],
  aboutOutcome:
    "Ultimately, I strive to build engineering organisations that create lasting customer value, develop exceptional talent and turn technology into a competitive advantage.",
  aboutCredentials: [
    { label: "Senior Engineering Manager", detail: "Wayfair" },
    { label: "Technical author", detail: "Apress, Packt, BPB" },
    { label: ".NET Foundation member", detail: "Community" },
    { label: `${careerEpoch.yearsAsOf2026} years in software`, detail: `Since ${careerEpoch.label}` },
    { label: "Speaker", detail: "Visual Studio & .NET" },
    { label: "Alumni", detail: "Microsoft · Google" },
  ],
  /** @deprecated use aboutCredentials */
  credentials: [
    ".NET Foundation member",
    `Published author · ${bookPublishers}`,
    "Speaker · Visual Studio & .NET",
    `${careerEpoch.yearsAsOf2026} years in software (since ${careerEpoch.label})`,
    "Microsoft · Google alumni",
  ],
  heroCta: {
    primary: { label: projectsNav.label, hint: projectsNav.hint, href: projectsNav.href },
    secondary: { label: writingNav.label, hint: writingNav.hint, href: writingNav.href },
  },
  portrait: {
    hero: withBase("/images/profile/hero.jpg"),
    intro: withBase("/images/profile/intro.jpg"),
    heroAlt: "Rishabh Verma — professional portrait",
    introAlt: "Rishabh Verma — editorial portrait",
  },
} as const;

export type { PublishedBook } from "./books";
export { amazonAuthorUrl, publishedBooks } from "./books";