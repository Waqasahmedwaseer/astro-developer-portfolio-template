// Single source for site-wide facts. Replace every value below with your own.
// SITE_URL drives canonical links, Open Graph URLs, the sitemap and JSON-LD.
export const SITE_URL = 'https://portfolio.wasevo.net';

export const site = {
  name: 'Sam Rivera',
  role: 'Full-stack developer',
  roleLong: 'Full-stack developer and n8n automation builder',
  lang: 'en',
  // Demo build: keeps meta robots, X-Robots-Tag and robots.txt on noindex.
  // Set to true (and edit public/_headers) when you publish your own site.
  indexable: false,
  availability: 'Open to freelance projects and full-time roles',
  email: 'hello@example.com',
  description:
    'Open source developer portfolio template built with Astro and deployed on Cloudflare Workers. Showcase Next.js, FastAPI and n8n projects.',
  ogImage: '/og.jpg',
  themeColor: '#2a1626',
  knowsAbout: ['React.js', 'Next.js', 'JavaScript', 'Python', 'FastAPI', 'PostgreSQL', 'MySQL', 'Gemini AI', 'n8n', 'REST APIs'],
  copyright: '© 2026 Sam Rivera',
};
