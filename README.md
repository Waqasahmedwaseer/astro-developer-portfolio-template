# Developer portfolio template (Astro)

A free, open source **developer portfolio template** built with Astro, GSAP and plain CSS. It is a ready-made **portfolio website for developers**: five pages, a case study page for every project, and a layout that works on phones and desktops. It builds to static HTML, scores near 100 on Lighthouse and deploys to Cloudflare Workers (free plan) with one command.

Use it as a **GitHub portfolio template** for a full-stack, frontend, backend or automation developer. Clone the repository, replace the sample content with yours and publish. No framework runtime, no backend, no cost to host.

**Live demo:** https://portfolio.wasevo.net (shown with the work of Waqas Waseer)

**Good for:** a free Astro portfolio, a full stack developer portfolio template, a portfolio website template on GitHub for freelancers, students and job seekers, and any open source portfolio template you want to fork and own.

![Desktop home page of the portfolio template](docs/preview-desktop.png)

<p align="center"><img src="docs/preview-mobile.png" alt="Mobile home page of the portfolio template" width="260"> &nbsp; <img src="docs/preview-screens.png" alt="Screens section showing a desktop and a phone screenshot" width="560"></p>

## What you get

- Five pages: home, about, services, work (with a case study page per project) and contact.
- Content lives in `src/data/*.ts`. Components hold no text, so you edit data and never touch markup.
- Responsive layout, dark hero, motion that respects `prefers-reduced-motion`, keyboard focus styles and a skip link.
- Search engine setup already done: canonical URLs, Open Graph and Twitter tags, `Person` JSON-LD, sitemap, robots.txt and one social share image.
- Self-hosted variable fonts (Clash Grotesk and Switzer), no third-party requests.
- Image pipeline: PNG sources in `src/assets` become AVIF and WebP at several sizes.
- A contact form that opens the visitor's email app. There is no backend to run.

## Quick start

```bash
git clone https://github.com/Waqasahmedwaseer/astro-developer-portfolio-template.git my-portfolio
cd my-portfolio
npm install
npm run dev        # http://localhost:4321
```

Node 20 or newer is required.

## Make it yours

1. **Identity.** Edit `src/data/site.ts` (name, role, email, description, `SITE_URL`) and `src/data/social.ts` (profile links).
2. **Copy.** Edit `src/data/pages.ts` (headlines and page text), `src/data/about.ts` (bio, education, experience) and `src/data/skills.ts`.
3. **Projects.** Edit `src/data/projects.ts`. One object makes one case study page at `/work/<slug>/`. Link each project to its demo and its GitHub repository.
4. **Services.** Edit `src/data/services.ts`. Each entry becomes `/services/<slug>/` and lists the projects that prove it.
5. **Images.** Replace the PNGs in `src/assets/work`, plus `src/assets/portrait.png` (hero and about page) and `src/assets/headshot.png`. Data files refer to images by file name without the extension.
6. **Colours.** Change the tokens in `src/styles/tokens.css`. Every colour on the site comes from that file.
7. **Social image.** Run `npm run build && npm run preview`, then `node scripts/og.mjs http://localhost:4321` to capture a new `public/og.jpg`.

## Publish it

### Cloudflare Workers (recommended, free)

```bash
npx wrangler login
npm run deploy
```

Edit `wrangler.jsonc` first: set `name`, and either delete the `routes` block to use a free `*.workers.dev` address or put your own domain in `pattern`. The domain must already be on your Cloudflare account.

### Any static host

`npm run build` writes plain files to `dist/`. Upload that folder to Netlify, Vercel, GitHub Pages or any web server.

### Switch from demo to indexable

The template ships with `indexable: false`, so search engines skip it. When your content is final:

1. Set `indexable: true` in `src/data/site.ts`.
2. Remove the `X-Robots-Tag: noindex, nofollow` line from `public/_headers`.
3. Set `SITE_URL` to your real address, rebuild and deploy.
4. Submit `https://your-domain/sitemap.xml` in Google Search Console.

## Project structure

```
src/
  assets/       project screenshots, portrait (PNG, optimised at build)
  components/   Nav, Footer, ProjectCard, ServiceRows and the rest
  data/         all text, links and project content
  layouts/      Base.astro (head tags, JSON-LD, shell)
  pages/        index, about, contact, services/[slug], work/[slug], sitemap, robots
  styles/       tokens.css, base.css, global.css
  scripts/      motion.ts (GSAP reveals and parallax)
scripts/        og.mjs (social image), shoot.mjs (screenshots)
public/         fonts, favicon, _headers, og.jpg
```

## SEO

The template follows the same checklist a paid audit would. Keyword research, the on-page rules it implements and a plan for ranking your own portfolio are in [docs/SEO.md](docs/SEO.md).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Local dev server |
| `npm run build` | Static build into `dist/` |
| `npm run preview` | Serve the build locally |
| `npm run deploy` | Build and publish with Wrangler |
| `npm run shots` | Screenshot every route with Playwright |

## Tech stack

Astro 7, TypeScript data files, GSAP for motion, Phosphor icons (one icon component), Cloudflare Workers static assets, Sharp for images. No UI framework runs in the browser.

## Contributing

Issues and pull requests are welcome. Good first contributions: a light theme, an extra case study layout, a blog route, translations. If the template helped you, a star on the repository helps others find it.

## Licence

[MIT](LICENSE). This is an open source portfolio template: use it, change it and ship it for free. The font files keep their own licences (Clash Grotesk and Switzer from Fontshare, ITF Free Font License). Read that licence before you reuse the font files outside this template.
