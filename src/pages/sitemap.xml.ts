import type { APIRoute } from 'astro';
import { absolute } from '../lib/url';
import { services } from '../data/services';
import { projects } from '../data/projects';

export const GET: APIRoute = () => {
  const paths = ['/', '/about/', '/services/', ...services.map((s) => `/services/${s.slug}/`), '/work/', ...projects.map((p) => `/work/${p.slug}/`), '/contact/'];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${absolute(p)}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
