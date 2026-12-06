import { withBase } from "../utils/paths";

const cover = (path: string) => withBase(path);

/** Amazon.in author store */
export const amazonAuthorUrl =
  "https://www.amazon.in/stores/author/B07C6WTBV6/allbooks" as const;

/** Covers live in /public/images/books (hotlinking Packt CDN is blocked in browsers). */
const covers = {
  vsExtensibility2nd: cover("/images/books/vs-extensibility-2nd.png"),
  vsExtensibility1st: cover("/images/books/vs-extensibility-1st.png"),
  parallelProgramming: cover("/images/books/parallel-programming.jpg"),
  netCore2ByExample: cover("/images/books/netcore-2-by-example.jpg"),
} as const;

export type PublishedBook = {
  title: string;
  subtitle?: string;
  edition?: string;
  note: string;
  publisher: string;
  year?: number;
  isbn?: string;
  coAuthors?: readonly string[];
  coverUrl: string;
  href: string;
  publisherHref?: string;
  amazonRating?: number;
  amazonReviewCount?: number;
};

export const publishedBooks: PublishedBook[] = [
  {
    title: "Visual Studio Extensibility Development",
    subtitle:
      "Extending Visual Studio IDE for Productivity, Quality, Tooling, Analysis, and Artificial Intelligence",
    edition: "2nd edition",
    note: "Visual Studio 2022, VSIX and editor extensions, marketplace publish, and ChatGPT in extensions.",
    publisher: "Apress",
    year: 2023,
    isbn: "9781484298749",
    coverUrl: covers.vsExtensibility2nd,
    href: "https://www.amazon.in/dp/1484298748",
    publisherHref: "https://link.springer.com/book/10.1007/978-1-4842-9875-6",
    amazonRating: 2.9,
    amazonReviewCount: 5,
  },
  {
    title: "Visual Studio Extensibility Development",
    subtitle:
      "Extending Visual Studio IDE for Productivity, Quality, Tooling, and Analysis",
    edition: "1st edition",
    note: "Roslyn, commands, tool windows, snippets, templates, CI, and the Visual Studio Marketplace.",
    publisher: "Apress",
    year: 2020,
    isbn: "9781484258521",
    coverUrl: covers.vsExtensibility1st,
    href: "https://www.amazon.in/dp/1484258525",
    publisherHref: "https://link.springer.com/book/10.1007/978-1-4842-5853-8",
    amazonRating: 3.7,
    amazonReviewCount: 8,
  },
  {
    title: "Parallel Programming with C# & .NET Core",
    subtitle:
      "Developing multithreaded applications using C# and .NET Core 3.1 from scratch",
    note: "Threading, async/await, patterns, unit testing, and debugging for concurrent .NET applications.",
    publisher: "BPB Publications",
    year: 2020,
    isbn: "9789389423327",
    coAuthors: ["Neha Shrivastava", "Ravindra Akella"],
    coverUrl: covers.parallelProgramming,
    href: "https://www.amazon.in/dp/9389423325",
    amazonRating: 4.2,
    amazonReviewCount: 27,
  },
  {
    title: ".NET Core 2.0 By Example",
    subtitle:
      "Learn to program in C# and .NET Core by building practical, cross-platform projects",
    note: "Hands-on .NET Core through tic-tac-toe, chat, SignalR, and Azure-backed sample apps.",
    publisher: "Packt",
    year: 2018,
    isbn: "9781788395090",
    coAuthors: ["Neha Shrivastava"],
    coverUrl: covers.netCore2ByExample,
    href: "https://www.amazon.in/dp/1788395093",
    publisherHref: "https://www.packtpub.com/product/net-core-2-0-by-example/9781788395090",
    amazonRating: 4.3,
    amazonReviewCount: 11,
  },
];