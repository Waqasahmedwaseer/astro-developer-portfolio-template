// Single source for site-wide facts. Replace every value below with your own.
// SITE_URL drives canonical links, Open Graph URLs, the sitemap and JSON-LD.
export const SITE_URL = 'https://portfolio.wasevo.net';

export const site = {
  name: 'Waqas Waseer',
  role: 'Full-stack developer',
  roleLong: 'Full-stack developer, WHMCS and n8n automation builder',
  lang: 'en',
  // Demo build: keeps meta robots, X-Robots-Tag and robots.txt on noindex.
  // Set to true (and edit public/_headers) when you publish your own site.
  indexable: false,
  availability: 'Open to freelance projects and long-term work',
  email: 'hello@example.com',
  description:
    'Open source developer portfolio template built with Astro and Cloudflare Workers, shown with the work of Waqas Waseer: hosting platforms, automation and content engines.',
  ogImage: '/og.jpg',
  themeColor: '#2a1626',
  knowsAbout: ['Astro', 'Next.js', 'Laravel', 'PHP', 'WHMCS', 'n8n', 'Cloudflare Workers', 'REST APIs', 'SEO'],
  copyright: '© 2026 Waqas Waseer',
};
