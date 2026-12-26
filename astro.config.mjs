import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The site is plain static files in dist/, which Cloudflare publishes (see wrangler.jsonc).
// Set SITE_URL (e.g. https://example.ph) once the site has its address, so link previews
// can point at each page and its photo, and so the list of pages for search engines is made.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  outDir: './dist',
  // The list of pages for search engines (sitemap-index.xml). It leaves out pages that are only design trials.
  integrations: [sitemap({ filter: page => !page.includes('/prototypes/') })],
  // Fetch a page of this site when the reader points at or touches its link, so it opens at once.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  devToolbar: { enabled: false },
});
