import type { APIRoute } from "astro";
import { withBase } from "../utils/paths";
import { profile } from "../data/profile";

export const GET: APIRoute = () => {
  const manifest = {
    name: profile.name,
    short_name: "R. Verma",
    description: profile.tagline,
    start_url: withBase("/"),
    display: "standalone",
    background_color: "#080d17",
    theme_color: "#080d17",
    icons: [
      { src: withBase("/icon-192.png"), sizes: "192x192", type: "image/png" },
      { src: withBase("/apple-touch-icon.png"), sizes: "180x180", type: "image/png" },
    ],
  };

  return new Response(JSON.stringify(manifest), {
    headers: {
      "Content-Type": "application/manifest+json",
    },
  });
};