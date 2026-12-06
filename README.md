# rishabh-verma.in

Personal site for **Rishabh Verma** — [Astro](https://astro.build/) 7, Tailwind CSS 4, MDX content collections, GitHub Pages.

**Production:** [https://rishabh-verma.in](https://rishabh-verma.in)

---

## Prerequisites

- **Node.js** ≥ 22.23.4 (see `package.json` → `engines`)
- **npm** (lockfile: `package-lock.json`)
- **Git** and a GitHub repo with Pages + Actions enabled

---

## Local development

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (usually `http://localhost:4321`). Pages use **trailing slashes** (`/writing/` not `/writing`).

Other commands:

| Command | Purpose |
|---------|---------|
| `npm run build` | Production build → `dist/` (same as CI) |
| `npm run preview` | Serve `dist/` locally after a build |

---

## Project layout (what to edit)

```
src/
  content/           # MDX posts (see table below)
  data/              # Site copy: profile, career, nav, devotion
  pages/             # Routes (usually edit content/, not pages)
  components/        # UI
  layouts/           # Page shells
public/              # Static files (images, favicon, resume PDF)
```

### Content collections

| Collection | Folder | Public URL | Use |
|------------|--------|------------|-----|
| **articles** | `src/content/articles/` | `/writing/<slug>/` | Long-form posts; included in **RSS** |
| **perspectives** | `src/content/perspectives/` | `/perspectives/<slug>/` | Editorial essays |
| **projects** | `src/content/projects/` | `/projects/<slug>/` | Case studies & work |
| **realizations** | `src/content/realizations/` | `/life-lessons/<slug>/` | Gita notes & personal reflections |

**Slug** = filename without extension (e.g. `my-post.mdx` → `/writing/my-post/`).

### Shared copy (no MDX)

| File | What it controls |
|------|------------------|
| `src/data/profile.ts` | Name, tagline, about, hero CTAs, portrait paths |
| `src/data/career.ts` | Career timeline |
| `src/data/navigation.ts` | Header nav, footer links, focus pillars |
| `src/data/devotion.ts` | Life lessons page intro (Krishna / Bhakti Sarthi) |

### Static assets

| Path | Purpose |
|------|---------|
| `public/images/profile/hero.jpg` | Homepage hero portrait (4∶5) |
| `public/images/profile/intro.jpg` | About / intro portrait (5∶6) |
| `public/resume-placeholder.pdf` | Replace with your résumé (footer link) |

If portraits are missing, a SVG placeholder is shown on image error.

---

## Publish a new article

**Templates:** Copy from [`content-templates/`](content-templates/README.md) (`article.mdx`, `perspective.mdx`, etc.) — includes media examples and `draft: true` by default.

1. **Create** `src/content/articles/your-slug.mdx`:

```mdx
---
title: Your title
description: One sentence for SEO and cards.
date: 2026-03-20
tags: [leadership, dotnet]
readingTime: "6 min"
primaryTopic: engineering-leadership   # optional
topics: [engineering-leadership]       # optional
draft: false                           # true = hidden from /writing/ & RSS
---

Your body in Markdown/MDX.
```

2. **Preview:** `npm run dev` → visit `/writing/your-slug/`.

3. **Ship:**

```bash
git add src/content/articles/your-slug.mdx
git commit -m "Add article: Your title"
git push origin main
```

4. **Verify:** GitHub → **Actions** → “Deploy to GitHub Pages” succeeds → open the live URL.

### Other content types

Same flow; change folder and URL prefix:

- **Perspective:** `src/content/perspectives/*.mdx` → `/perspectives/<slug>/`
- **Project:** `src/content/projects/*.mdx` → `/projects/<slug>/`
- **Life lesson:** `src/content/realizations/*.mdx` → `/life-lessons/<slug>/`

**Life lesson frontmatter** (optional Sanskrit block + reflection body):

```mdx
---
title: Short title
description: Card summary.
date: 2026-03-20
tags: [karma-yoga]
sourceKind: gita
sourceRef: "Bhagavad Gita 2.47"
sanskrit: "..."
transliteration: "..."
translation: "..."
---

Reflection paragraphs below the verse panel.
```

Find **Life lessons** in the header under **More → Life lessons**, on **About**, in the **footer**, and at `/life-lessons/`.

### Web analytics (Google Analytics 4 — free)

**GA4 is free** for normal site traffic (paid tiers are only for large enterprises). The site already loads GA4 when you set a measurement ID at build time.

1. [Google Analytics](https://analytics.google.com/) → **Admin** → create an **Account** and **Property** for `rishabh-verma.in`.
2. **Data streams** → **Web** → add `https://rishabh-verma.in` → copy the **Measurement ID** (`G-XXXXXXXXXX`).
3. GitHub → **Settings → Secrets and variables → Actions → Variables**:
   - `PUBLIC_GA_MEASUREMENT_ID` = your `G-…` ID  
   - (Optional) `PUBLIC_ANALYTICS_PROVIDER` = `ga4`
4. Push to `main` or re-run **Deploy to GitHub Pages**.

In GA4: **Reports → Realtime** (live); **Reports → Acquisition** (referrers); **Demographics** (countries); **Engagement** (pages). Use **Explore** for visits by hour/day.

Other providers (`plausible`, `umami`, `cloudflare`) are supported via `PUBLIC_ANALYTICS_PROVIDER` — see `.env.example`.

Analytics is **off during `npm run dev`** unless `PUBLIC_ANALYTICS_DEV=true`.

### GitHub repositories (build-time)

The hero, homepage work section, and `/projects/` list public repos from [@Rishabh-V](https://github.com/Rishabh-V) via the GitHub API during `npm run build`.

- **Fetch logic:** `src/utils/github.ts`
- **Filters / excludes:** `src/data/github.ts` (`githubExcludeRepos`, fork/archived flags)
- **UI:** `src/components/GitHubRepoList.astro` (`compact` in hero, `grid` elsewhere)
- **Optional CI token:** set `GITHUB_TOKEN` in GitHub Actions secrets for higher API rate limits

MDX files under `src/content/projects/` remain as on-site **write-ups** below the repo grid on `/projects/`.

---

## Deploy (GitHub Pages)

Deploy is **fully automatic** on push to **`main`** or **`master`**.

1. Workflow: [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml)
2. Steps: `npm ci` → `npm run build` → upload `dist/` → GitHub Pages

**Manual deploy:** GitHub → **Actions** → “Deploy to GitHub Pages” → **Run workflow**.

### First-time GitHub setup

1. Push this repo to GitHub.
2. **Settings → Pages → Build and deployment:** Source = **GitHub Actions**.
3. Ensure the `github-pages` environment exists (created on first workflow run).
4. **Custom domain:** Settings → Pages → add `rishabh-verma.in`; configure DNS per GitHub docs.
5. `astro.config.mjs` already sets `site: 'https://rishabh-verma.in'` (sitemap, RSS, canonical URLs).

### If deploy fails

- Run `npm run build` locally and fix errors first.
- Actions log: Node version, `npm ci`, or Astro content schema errors (bad frontmatter).

---

## Pre-launch checklist

- [ ] Replace portraits in `public/images/profile/`
- [ ] Replace `public/resume-placeholder.pdf`
- [ ] Confirm `src/data/profile.ts` (role, email, story)
- [ ] Confirm career dates in `src/data/career.ts`
- [ ] Personalize `src/content/realizations/` and `src/data/devotion.ts`
- [ ] Google Search Console (optional): add verification in SEO config if used

---

## Stack

- Astro 7 · `@astrojs/mdx` · `@astrojs/sitemap` · `@astrojs/react`
- Tailwind CSS 4 (`@tailwindcss/vite`)
- Motion (client islands)
- Fonts: Space Grotesk, Inter, IBM Plex Mono via Fontsource

Agent/dev notes: see [`AGENTS.md`](AGENTS.md).

---

## License

Personal site content © Rishabh Verma unless otherwise noted.