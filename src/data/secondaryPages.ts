/** Short SEO descriptions + in-page ledes for secondary hubs. */
export const careerPage = {
  /** PageLayout header + meta — keep to one line; story lives in the timeline. */
  description: "Engineering leadership at Wayfair, Google, and Microsoft.",
  timelineLead:
    "Nearly two decades of experience spanning technology consulting, product engineering, developer relations and engineering leadership.",
  aboutTeaser:
    "Microsoft, Google, and Wayfair—consulting, developer relations, and engineering leadership in one timeline.",
} as const;

export const booksPage = {
  description: "Technical books on .NET, Visual Studio extensibility, and modern C#.",
  lead: "Four books on .NET, Visual Studio extensibility, and concurrent C#—written for practitioners who learn by building.",
  aboutTeaser:
    "The best way to learn is to teach; the best way to understand is to write.",
} as const;

export const writingPage = {
  description:
    "Perspectives on engineering leadership, software architecture, technical craft and continuous learning.",
} as const;

export const recognitionPage = {
  mediaTitle: "Media",
  mediaLead: "Interviews, podcasts, articles, and talks in the press—linked to primary sources.",
  recognitionTitle: "Recognition",
  recognitionLead: "Awards, community honours, and milestones worth naming on the record.",
} as const;

export const learningPage = {
  /** @deprecated standalone /learning/ — content lives on /writing/#learning */
  description: "What I am studying now—and the books I teach from most often.",
  lede: {
    context: "Curiosity compounds: Roslyn one quarter, distributed systems the next, leadership models when teams need sharper defaults.",
    focus: "A public syllabus, not a performance—topics I am actively working through.",
  },
  writingLead:
    "An evolving learning roadmap featuring my current areas of study, recommended reading and the books that shape my teaching and practice.",
  shelfNote: "Books I have written are the ones I return to when teaching or mentoring.",
  nowStudying: [
    "Engineering management at scale—org design and delivery predictability",
    "Agentic workflows for software engineering, with evaluation instead of hype",
    "System design for ecommerce and data-heavy platforms",
    "Trade-off engineering and structured technical education for engineers",
  ],
} as const;

export const contactPage = {
  description: "Speaking, leadership conversations, and collaborations with a clear fit.",
  channelsLead:
    "Based in Bengaluru. I read every message and reply when the note is specific and practical.",
  goodFitHeading: "Usually a fit",
  goodFit: [
    "Engineering leadership and platform strategy",
    "Developer tools, .NET, Visual Studio, and AI",
    "Speaking on technical craft, teams",
    "AI-assisted development with real guardrails",
  ],
} as const;

export const contactChannelHints = {
  email: "Best for inquiries and speaking",
  github: "Repos, issues, and open source",
  linkedin: "Professional network",
  x: "Public conversation",
} as const;

export const aiTechnologyPage = {
  description: "AI in the IDE, responsible adoption, and experiments in public.",
  writingLead:
    "Gemini and Duet-style experiments for Visual Studio, built in public—with guardrails, opt-in adoption, and accountability for what ships.",
  lede: {
    context: "Models extend reach; humans keep accountability. The best rollout is one engineers opt into because it saves real minutes.",
    focus: "I explore AI where developers already work—the editor, the pull request, the compiler API.",
  },
  principles: [
    "Guardrails beat novelty—especially when production teams depend on the toolchain.",
    "Measure trust and time saved, not demo sparkle.",
    "Platformize assistance only when the org is ready to own evaluation and support.",
  ],
  inPractice: [
    "Open-source experiments: Gemini- and Duet-style assistants for Visual Studio 2022 (personal projects, not official Google products)",
    "Lab repos on IDE-native AI assistance and trade-off notes for engineering leaders",
    "Leadership lens: when to platformize AI assistance, when to keep it team-local",
  ],
} as const;
