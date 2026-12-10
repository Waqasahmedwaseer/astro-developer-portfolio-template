# SEO guide for this developer portfolio template

Keyword data comes from DataForSEO (Google Ads search volume and Labs keyword difficulty, United States, pulled on 10 December 2026). Volumes are monthly. Keyword difficulty (KD) runs from 0 to 100, and lower is easier.

## Keyword research

| Keyword | Searches per month | KD | Intent | Where it is used |
| --- | --- | --- | --- | --- |
| portfolio website for developers | 590 | 12 | Navigational | README opening paragraph, repo description |
| github portfolio template | 260 | 3 | Navigational | README title area, GitHub topics, repo name |
| developer portfolio template | 40 | 2 | Informational | README H1, repo description |
| astro portfolio template | 30 | 6 | Informational | README, repo name, topics |
| astro portfolio | 30 | 9 | Commercial | README body |
| portfolio website template github | 30 | 1 | Navigational | README body, topics |
| open source portfolio template | 10 | 44 | Navigational | README, licence section |
| free developer portfolio template | 10 | not rated | Transactional | README opening line |
| full stack developer portfolio template | 10 | 50 | Navigational | README, example persona |

What the numbers say:

- **The head terms are small.** "Template" searches for developers are tiny in volume, so a repository will not get most of its traffic from Google. Expect GitHub search, GitHub topics, social posts and Hacker News or Reddit to matter more.
- **The two realistic wins are "github portfolio template" (260 a month, KD 3) and "portfolio website for developers" (590 a month, KD 12).** Both have low competition. The repository name and the README title carry them.
- **"Astro" is a strong qualifier.** "astro portfolio" and "astro portfolio template" have almost no competition (KD 6 to 9), so a well-labelled Astro template can take the first page for them.
- **Volumes are falling year on year** for most of these terms. Do not build a business on them. Use them as labels, not as a content plan.

## Where to put the keywords

### GitHub repository

- **Name:** `astro-developer-portfolio-template` (covers "astro portfolio template" and "developer portfolio template").
- **Description (under 160 characters):** Free open source developer portfolio template built with Astro and Cloudflare Workers. A GitHub portfolio template for full-stack developers.
- **Website field:** the live demo URL.
- **Topics:** `portfolio`, `portfolio-template`, `developer-portfolio`, `astro`, `astro-template`, `github-portfolio`, `cloudflare-workers`, `open-source`, `full-stack-developer`, `n8n`.
- **Social preview image:** upload `public/og.jpg` in Settings, General.
- **Releases:** tag `v0.1.0`. Releases show up in GitHub search and give a changelog page.

### README

- One H1 with the primary phrase ("developer portfolio template").
- The first paragraph names the secondary phrases once each: "GitHub portfolio template", "Astro", "Cloudflare Workers".
- A live demo link above the fold, because it is the first thing visitors check.
- A screenshot with alt text.
- A step list that matches how people search ("clone", "make it yours", "publish it").

### The demo site

- Each page has a unique `<title>` and meta description in `src/data/pages.ts`.
- Canonical, Open Graph and Twitter tags come from `src/layouts/Base.astro`.
- `Person` JSON-LD is generated from `site.ts` and `social.ts`.
- Case study pages are one URL per project, so each can rank for the project's own name and stack.
- The demo is set to `noindex` on purpose. The demo shows one real portfolio, and indexing it would compete with the repository. Your own deployment should use `indexable: true`.

## On-page rules for your own portfolio

1. **Title tag:** `Your Name, full-stack developer` on the home page, then `Page | Your Name` elsewhere. Keep it under 60 characters.
2. **Meta description:** 120 to 155 characters, one concrete claim, one tool list.
3. **One H1 per page.** The template already does this through the hero component.
4. **Image alt text:** describe the screen, not the file. The data files carry an `alt` string for every screenshot.
5. **Real projects beat keywords.** A case study with a live demo, source link and a short story about a hard decision earns more links than any meta tag.
6. **Internal links:** every service page links to the projects that prove it, and every project links to the next one. Keep this when you edit.
7. **Speed:** the build ships no framework runtime. Keep images under 200 kB each after optimisation and keep GSAP as the only script.
8. **Sitemap and robots:** generated from `site.ts`. After you flip `indexable` to `true`, submit the sitemap in Search Console.

## Promotion checklist (the traffic that actually arrives)

- Post the repository on Reddit (`r/webdev`, `r/astrojs`), Hacker News (Show HN) and dev.to.
- Submit to the Astro themes directory and to "awesome" lists for portfolios and Astro.
- Add the demo link to your own GitHub profile README and LinkedIn.
- Write one short post on how you built and deployed it. Link it to the repository.
- Reply to "portfolio template" questions on forums with the demo link, only where it answers the question.

## Re-running the research

Use DataForSEO Labs `keyword_ideas` with seeds such as `developer portfolio template`, `astro portfolio template` and `github portfolio template`, filter volume above 100, and re-check every six months. Update the table above and the README opening.
