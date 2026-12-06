// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

/** CI sets ASTRO_BASE via deploy-pages.yml; local dev uses site root (/). */
function normalizeBase(path) {
  if (!path) return '/';
  const trimmed = path.trim();
  if (!trimmed || trimmed === '/') return '/';
  return trimmed.endsWith('/') ? trimmed : `${trimmed}/`;
}

const base = normalizeBase(process.env.ASTRO_BASE);
const site =
  process.env.ASTRO_SITE?.trim() ||
  (base === '/' ? 'https://rishabh-verma.in' : 'https://rishabh-v.github.io');

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory' },
  redirects: {
    '/perspectives/': '/writing/',
    '/learning/': '/writing/#learning',
    '/ai-technology/': '/writing/#ai',
    '/projects/distributed-cache-layer/': '/projects/',
    '/projects/engineering-velocity-platform/': '/projects/',
  },
  vite: { plugins: [tailwindcss()] },
  integrations: [mdx(), sitemap(), react()],
});
