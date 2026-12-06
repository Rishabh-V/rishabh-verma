# Writing new content

Copy a template into the right folder, rename the file (slug = filename without extension), set `draft: true` while editing, then set `draft: false` when ready to publish.

| Template | Copy to | Public URL |
|----------|---------|------------|
| `article.mdx` | `src/content/articles/your-slug.mdx` | `/writing/your-slug/` |
| `perspective.mdx` | `src/content/perspectives/your-slug.mdx` | `/perspectives/your-slug/` |
| `life-lesson.mdx` | `src/content/realizations/your-slug.mdx` | `/life-lessons/your-slug/` |
| `project.mdx` | `src/content/projects/your-slug.mdx` | `/projects/your-slug/` (on-site write-up) |

**Social posts (X / LinkedIn):** `/updates/` pulls up to 3 posts per network from `src/data/social-posts.generated.json`. Configure `SOCIAL_RSS_LINKEDIN_URL` and `SOCIAL_RSS_X_URL` (GitHub secrets or `.env`), then `npm run sync:social`.

**Press / media coverage (archived saves):** copy your Drive folder locally, then run:

```bash
npx playwright install chromium
npm run import:media -- --input "/path/to/rishabh_media"
```

Outputs PDFs + thumbnails under `public/media/coverage/<slug>/` and a manifest at `src/data/media-coverage.generated.json`. Use `--dry-run` first to preview slugs.

## Workflow

1. Duplicate the template:  
   `cp content-templates/article.mdx src/content/articles/my-new-post.mdx`
2. Run dev server: `npm run dev` (or `npm run dev` if already running at http://localhost:4321).
3. Open the URL from the table above.
4. When satisfied, set `draft: false` and commit.

## Topic slugs (articles & perspectives)

Use one or more of:

- `system-design`
- `software-engineering`
- `technology-strategy`
- `engineering-leadership`
- `ai-intelligent-systems`
- `learning-research`

## Media

- **Images:** `public/images/writing/your-file.png` → `![](/images/writing/your-file.png)`
- **Video file:** `public/video/clip.mp4` → `<video controls src="/video/clip.mp4" />`
- **YouTube:** use the `media-embed` block in `article.mdx` (embed URL, not watch URL).

Templates are **not** part of the Astro content collections and are never built as pages.