export type Role = {
  company: string;
  title: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
};

export const careerRoles: Role[] = [
  {
    company: "Wayfair",
    title: "Senior Engineering Leader",
    period: "Jan 2024 – Present",
    location: "Bengaluru, India",
    summary:
      "Leading engineering teams at Wayfair shipping product at ecommerce scale while growing people, process, and technical judgment.",
    highlights: [
      "Engineering leadership across delivery, quality, and team growth",
      "Bridging platform thinking with pragmatic product execution",
      "Building tools and platforms that make everyday engineering less brittle",
    ],
  },
  {
    company: "Google",
    title: "Senior Developer Relations Engineer",
    period: "Nov 2021 – Dec 2023",
    location: "Hyderabad, India",
    summary:
      "Represented .NET Google Cloud Client libraries and Visual Studio extensions for developers worldwide. This included new library updates,content, samples, and relationships that made Google’s developer story credible on Microsoft stacks.",
    highlights: [
      "Lead the Google Cloud .NET Client libraries team",
      "Delivered multiple impactful library enhancements like Exactly-once delivery for Pub/Sub and Time-based Retention for Cloud Storage, PgNumeric type for Cloud Spanner, Open Telemetry for Cloud Trace etc",
      "Developer advocacy for .NET, ASP.NET Core, and tooling",
      "Built developer relationships with Google's developer relations team",
      "Created developer content for Google's developer relations team",
      "Authored Visual Studio Extensibility Development 2nd Edition",
    ],
  },
  {
    company: "Microsoft",
    title: "Consulting · Senior Consultant",
    period: "Oct 2010 – Oct 2021",
    location: "Hyderabad, India",
    summary:
      "Eleven years in Microsoft Services—enterprise applications, architecture, and customer delivery driving Microsoft devloper tooling and technologies to help customers build and deploy their applications across .NET, Azure, and AI.",
    highlights: [
      "Trusted advisor on web, desktop, and modernization programs",
      "Built developer relationships with Microsoft's developer relations team",
      "Authored Visual Studio Extensibility Development 1st Edition, .NET Core 2.0 By Example, Parallel programming in C# and delivered multiple trainings and talks",
    ],
  },
];