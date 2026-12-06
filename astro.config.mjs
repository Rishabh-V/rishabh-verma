// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://rishabh-verma.in',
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
