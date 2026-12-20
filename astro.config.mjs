import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Keep in sync with `siteUrl` in src/data/siteInfo.ts. The sitemap needs it.
  site: 'https://wagoncabs.lk',
  // Pages are served at /about-us, with no trailing slash, matching the live site's URLs.
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
