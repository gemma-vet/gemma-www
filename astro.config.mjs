// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static site deployed to GitHub Pages at www.gemma.vet (see .github/workflows/deploy.yml).
export default defineConfig({
  site: 'https://www.gemma.vet',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      // Forwarders and redirect stubs are not indexable content.
      filter: (page) => !/\/(app|join|howItWorks)\/?$/.test(new URL(page).pathname),
    }),
  ],
  // Legacy www.gemma.vet routes (pre-2027 site) kept alive for inbound links.
  redirects: {
    '/howItWorks': '/vets',
  },
});
