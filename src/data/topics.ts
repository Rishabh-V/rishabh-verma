import { withBase } from "../utils/paths";

export type TopicSlug =
  | "system-design"
  | "software-engineering"
  | "technology-strategy"
  | "engineering-leadership"
  | "ai-intelligent-systems"
  | "learning-research";

export type Topic = {
  slug: TopicSlug;
  label: string;
  hubPath: string;
  topLevelNav: boolean;
  description: string;
  seoDescription: string;
};

export const topics: Topic[] = [
  {
    slug: "system-design",
    label: "System design",
    hubPath: "/system-design/",
    topLevelNav: true,
    description:
      "Architecture, scale, and trade-offs—how complex systems are shaped, stressed, and simplified.",
    seoDescription:
      "System design notes and architecture perspectives from Rishabh Verma.",
  },
  {
    slug: "software-engineering",
    label: "Software engineering",
    hubPath: "/software-engineering/",
    topLevelNav: true,
    description:
      "Implementation craft, tooling, and practices—the work of building software that lasts.",
    seoDescription:
      "Software engineering writing on craft, tooling, and delivery.",
  },
  {
    slug: "technology-strategy",
    label: "Technology strategy",
    hubPath: "/writing/topics/technology-strategy/",
    topLevelNav: false,
    description: "Roadmaps, platforms, and deliberate technical bets.",
    seoDescription: "Technology strategy essays and notes.",
  },
  {
    slug: "engineering-leadership",
    label: "Engineering leadership",
    hubPath: "/writing/topics/engineering-leadership/",
    topLevelNav: false,
    description: "Teams, organizations, and leading technical people.",
    seoDescription: "Engineering leadership perspectives.",
  },
  {
    slug: "ai-intelligent-systems",
    label: "AI & intelligent systems",
    hubPath: "/writing/topics/ai-intelligent-systems/",
    topLevelNav: false,
    description: "Agents, intelligent systems, and experiments in production.",
    seoDescription: "AI and intelligent systems writing.",
  },
  {
    slug: "learning-research",
    label: "Learning & research",
    hubPath: "/writing/topics/learning-research/",
    topLevelNav: false,
    description: "Continuous learning, research interests, and exploration.",
    seoDescription: "Learning and research notes.",
  },
].map((topic) => ({
  ...topic,
  hubPath: withBase(topic.hubPath),
}));

export const secondaryTopics = topics.filter((t) => !t.topLevelNav);

export function getTopicBySlug(slug: string): Topic | undefined {
  return topics.find((t) => t.slug === slug);
}

export const topicSlugList = topics.map((t) => t.slug) as [TopicSlug, ...TopicSlug[]];