// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

/** GitHub project Pages: /rishabh-verma/ — override with ASTRO_BASE=/ when using custom domain only. */
const isGitHubActions = Boolean(process.env.GITHUB_ACTIONS);
const base = process.env.ASTRO_BASE?.trim() || (isGitHubActions ? '/rishabh-verma/' : '/');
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
