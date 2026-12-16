import { defineConfig } from 'astro/config';

// Hosting-agnostic: root path on Vercel/Netlify/Cloudflare, project path on GitHub Pages.
// Override with BASE_PATH (the Pages workflow passes it) and SITE_URL.
const onVercel = Boolean(process.env.VERCEL);
const base = process.env.BASE_PATH ?? (onVercel ? '/' : '/my_portfolio');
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
});
