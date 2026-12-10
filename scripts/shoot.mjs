// Screenshots every route at the given widths, and reports console errors and horizontal overflow.
// usage: node scripts/shoot.mjs <base-url> <tag> [widths, comma separated] [routes, comma separated]
import { chromium } from 'playwright';
const [base, tag, widthArg, routeArg] = process.argv.slice(2);
const widths = (widthArg || '390,1440').split(',').map(Number);
const routes = routeArg ? routeArg.split(',') : ['/', '/about/', '/services/', '/services/frontend-development/', '/services/backend-development/', '/services/api-integration/', '/services/ai-integration-and-automation/', '/work/', '/work/helpdesk-ai/', '/work/shop-starter/', '/work/ai-lead-manager/', '/work/competitor-pricing-intelligence-hub/', '/work/customer-support-email-automation/', '/contact/', '/nope/'];
const b = await chromium.launch({ channel: 'chromium', args: ['--disable-quic'] });
for (const w of widths) {
  const ctx = await b.newContext({ viewport: { width: w, height: w < 500 ? 844 : w >= 1900 ? 1080 : 900 }, deviceScaleFactor: 1 });
  for (const r of routes) {
    const p = await ctx.newPage();
    const errs = [];
    p.on('console', (m) => m.type() === 'error' && !/404 \(Not Found\)/.test(m.text()) && errs.push(m.text()));
    p.on('pageerror', (e) => errs.push(String(e)));
    for (let t = 0; ; t++) { try { await p.goto(base + r, { waitUntil: 'networkidle' }); break; } catch (e) { if (t >= 4) throw e; errs.length = 0; await p.waitForTimeout(1500); } }
    await p.waitForTimeout(900);
    const h = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += 400) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(90); }
    await p.waitForTimeout(500);
    const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(400);
    const name = r === '/' ? 'home' : r.replace(/^\/|\/$/g, '').replace(/\//g, '-');
    await p.screenshot({ path: `shots/${tag}-${name}-${w}.png`, fullPage: true });
    console.log(w, r, 'height', h, 'overflow', ov, 'errors', JSON.stringify(errs));
    await p.close();
  }
  await ctx.close();
}
await b.close();
