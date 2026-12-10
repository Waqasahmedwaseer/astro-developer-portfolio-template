import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { absolute } from '../lib/url';

// Preview builds block every crawler. Set site.indexable to true to open the site and publish the sitemap line.
export const GET: APIRoute = () => {
  const body = site.indexable ? `User-agent: *\nAllow: /\n\nSitemap: ${absolute('/sitemap.xml')}\n` : `User-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
