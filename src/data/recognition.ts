/** Add rows here; About shows Media / Recognition when arrays are non-empty. */

export type MediaKind = "article" | "podcast" | "video" | "interview";

export type MediaItem = {
  title: string;
  outlet: string;
  /** Display date, e.g. "Mar 2024" or "2024" */
  date: string;
  href: string;
  kind: MediaKind;
};

export type RecognitionItem = {
  title: string;
  issuer: string;
  year?: string;
  href?: string;
  note?: string;
};

export const mediaCoverage: MediaItem[] = [
  // Example:
  // {
  //   title: "Building developer tools teams actually adopt",
  //   outlet: "Example Podcast",
  //   date: "2024",
  //   href: "https://example.com/episode",
  //   kind: "podcast",
  // },
];

export const awardsAndRecognition: RecognitionItem[] = [
  // Example:
  // {
  //   title: "Microsoft MVP",
  //   issuer: "Microsoft",
  //   year: "2015–2020",
  //   href: "https://mvp.microsoft.com/",
  //   note: "Developer technologies",
  // },
];

const mediaKindLabels: Record<MediaKind, string> = {
  article: "Article",
  podcast: "Podcast",
  video: "Video",
  interview: "Interview",
};

export function mediaKindLabel(kind: MediaKind): string {
  return mediaKindLabels[kind];
}