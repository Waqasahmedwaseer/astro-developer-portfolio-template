// One entry per project. /work/<slug>/ renders from this file.
// Replace titles, text, links and screenshots (src/assets/work) with your own projects.
export type Shot = { img: string; alt: string; caption: string };

export const projects = [
  {
    slug: 'waseerhost',
    title: 'WaseerHost',
    kind: 'Hosting platform',
    tagline: 'Hosting site, client panel and support automation',
    summary: 'A hosting brand with a fast marketing site, a client panel on top of WHMCS and an AI chat for support.',
    cover: 'waseerhost',
    coverAlt: 'WaseerHost home page with the headline Web hosting in Pakistan from PKR 300 a month and a man holding a tablet',
    tags: ['Next.js', 'WHMCS', 'Hetzner', 'Cloudflare'],
    links: [
      { label: 'Visit the live site', href: 'https://waseerhost.com', icon: 'globe' },
      { label: 'More work', href: 'https://waqasahmedwaseer.com', icon: 'arrow-square-out' },
    ],
    overview: 'Customers compare plans, order, and manage services in one place. Billing stays in WHMCS, and the site talks to it through its API.',
    stepsTitle: 'From visitor to running service',
    steps: [
      { title: 'Compare plans', text: 'Shared hosting, VPS and domains on fast pages with live prices.' },
      { title: 'Order and pay', text: 'Checkout creates the order and invoice in WHMCS.' },
      { title: 'Provision', text: 'Shared accounts and Hetzner VPS servers are set up from the order.' },
      { title: 'Manage in the panel', text: 'Clients see services, invoices and tickets in the client panel.' },
      { title: 'Get help', text: 'An AI chat answers common questions and hands over to a person.' },
    ],
    note: '',
    galleryTitle: 'The home page',
    gallery: [
      { img: 'waseerhost', alt: 'WaseerHost home page on a desktop screen', caption: 'waseerhost.com on desktop' },
      { img: 'waseerhost-mobile', alt: 'WaseerHost home page on a phone screen', caption: 'The same page on a phone' },
    ] as Shot[],
    stack: [
      { group: 'Frontend', items: ['Next.js', 'React', 'Tailwind CSS'] },
      { group: 'Billing and provisioning', items: ['WHMCS', 'WHMCS API', 'Hetzner Cloud API'] },
      { group: 'Edge', items: ['Cloudflare'] },
    ],
  },
  {
    slug: 'flowmaticx',
    title: 'FlowMaticX',
    kind: 'SaaS site and blog engine',
    tagline: 'Lead generation and outreach automation',
    summary: 'The marketing site and publishing pipeline for a lead generation and automation product.',
    cover: 'flowmaticx',
    coverAlt: 'FlowMaticX home page with the headline Stop paying for 5 tools that do not talk to each other',
    tags: ['Marketing site', 'SEO', 'Blog API', 'n8n'],
    links: [
      { label: 'Visit the live site', href: 'https://flowmaticx.com', icon: 'globe' },
    ],
    overview: 'The product pitch, pricing and blog live on one site. Articles are researched, written, reviewed and published through a blog API, with no manual copy and paste.',
    stepsTitle: 'From keyword to published article',
    steps: [
      { title: 'Research', text: 'Winnable keywords come from search volume and difficulty data.' },
      { title: 'Write', text: 'A draft follows the search results and the product tone.' },
      { title: 'Review', text: 'A separate review step checks the draft before it goes out.' },
      { title: 'Publish', text: 'The article is posted to the blog API and goes live at once.' },
    ],
    note: 'A reviewer step sits between writing and publishing, so nothing goes live unchecked.',
    galleryTitle: 'The home page',
    gallery: [
      { img: 'flowmaticx', alt: 'FlowMaticX home page', caption: 'flowmaticx.com' },
    ] as Shot[],
    stack: [
      { group: 'Site', items: ['Marketing pages', 'Blog backed by a database', 'Ingest API'] },
      { group: 'SEO', items: ['Keyword research', 'SERP analysis', 'Schema markup'] },
    ],
  },
  {
    slug: 'techriseups',
    title: 'TechRiseUps',
    kind: 'Publication',
    tagline: 'A tech news and comparison site',
    summary: 'A tech publication with news, comparisons and ranked buying guides, fed by an article pipeline.',
    cover: 'techriseups',
    coverAlt: 'TechRiseUps home page with a lead story on the best VPS hosting in 2026 and a top stories list',
    tags: ['Publishing', 'SEO', 'Automation'],
    links: [
      { label: 'Visit the live site', href: 'https://techriseups.com', icon: 'globe' },
    ],
    overview: 'A newspaper-style front page, topic sections and long comparison articles. Each article runs through the same research, write, review and publish pipeline.',
    stepsTitle: 'How a story gets on the page',
    steps: [
      { title: 'Pick a topic', text: 'A category and a search intent decide what gets written.' },
      { title: 'Check the search results', text: 'People-also-ask questions and competing pages shape the outline.' },
      { title: 'Draft and review', text: 'A strict review step scores the draft and sends it back if it falls short.' },
      { title: 'Publish', text: 'The ingest API stores the article and the page appears on the site.' },
    ],
    note: '',
    galleryTitle: 'The front page',
    gallery: [
      { img: 'techriseups', alt: 'TechRiseUps front page', caption: 'techriseups.com' },
    ] as Shot[],
    stack: [
      { group: 'Content', items: ['Keyword research', 'Review gate', 'Ingest API'] },
      { group: 'Front end', items: ['Editorial layout', 'Dark mode', 'Fast static pages'] },
    ],
  },
];

export type Project = (typeof projects)[number];
