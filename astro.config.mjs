import { defineConfig } from 'astro/config';

// The site is plain static files in dist/, which Cloudflare publishes (see wrangler.jsonc).
// Set SITE_URL (e.g. https://example.ph) once the site has its address, so link previews
// can point at each page and its photo.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  outDir: './dist',
  devToolbar: { enabled: false },
});
