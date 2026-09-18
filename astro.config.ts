import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// The production origin — the single project-level source for canonical, Open Graph, JSON-LD, hreflang and the sitemap.
const site = 'https://siargaocloud9.org';
const configuredSite = site.trim() || undefined;

export default defineConfig({
  site: configuredSite,
  output: 'static',
  integrations: configuredSite ? [sitemap()] : [],
  vite: {
    plugins: [tailwindcss()],
  },
});
