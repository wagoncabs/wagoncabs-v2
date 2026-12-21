import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

import netlify from "@astrojs/netlify";

export default defineConfig({
  // Keep in sync with `siteUrl` in src/data/siteInfo.ts. The sitemap needs it.
  site: "https://wagoncabs.lk",
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  adapter: netlify({
    devFeatures: { edgeFunctions: true, environmentVariables: true },
  }),
});
