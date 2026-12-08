// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

/**
 * SITE_URL and BASE_PATH are set by the GitHub Pages workflow.
 * - GitHub Pages project site: SITE_URL=https://<user>.github.io  BASE_PATH=/<repo>
 * - Custom domain later:       SITE_URL=https://example.org       BASE_PATH=/
 */
const site = process.env.SITE_URL ?? 'http://localhost:4321';
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [react(), sitemap()],
});
