import { defineConfig } from 'astro/config';

// Root path everywhere (local `npm run dev` at http://localhost:4321/, Vercel, Netlify, Cloudflare).
// Set BASE_PATH only to host under a sub-path, and SITE_URL to override the canonical origin.
const base = process.env.BASE_PATH ?? '/';
const site =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://hatosei03.github.io');

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  // Reviewer hidden (2026-12-22): old links to it go to the start page
  redirects: { '/reviewer/': base.replace(/\/?$/, '/') },
});
