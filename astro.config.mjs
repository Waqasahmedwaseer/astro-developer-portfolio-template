import { defineConfig } from 'astro/config';
import { SITE_URL } from './src/data/site.ts';

// Static build served by a Cloudflare Worker (static assets only).
export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  build: { format: 'directory', inlineStylesheets: 'always' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
