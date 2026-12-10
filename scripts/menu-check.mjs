// Phone menu check at 390 wide: every way of closing it, then navigation and back/forward.
// usage: node scripts/menu-check.mjs <base-url>
import { chromium } from 'playwright';
const base = process.argv[2];
const b = await chromium.launch({ channel: 'chromium', args: ['--disable-quic'] });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
const p = await ctx.newPage();
const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
let fails = 0;
const ok = (name, pass) => { console.log(pass ? 'PASS' : 'FAIL', name); if (!pass) fails++; };
const state = () => p.evaluate(() => ({
  open: document.querySelector('[data-nav]').hasAttribute('data-open'),
  expanded: document.querySelector('[data-nav-toggle]').getAttribute('aria-expanded'),
  locked: getComputedStyle(document.documentElement).overflowY === 'hidden',
  sheet: getComputedStyle(document.querySelector('[data-nav-sheet]')).visibility,
}));
const isOpen = (s) => s.open && s.expanded === 'true' && s.locked && s.sheet === 'visible';
const isClosed = (s) => !s.open && s.expanded === 'false' && !s.locked && s.sheet === 'hidden';
const toggle = () => p.locator('[data-nav-toggle]');
const open = async () => { await toggle().tap(); await p.waitForTimeout(400); ok('opens', isOpen(await state())); };
const scrolls = async () => { await p.evaluate(() => scrollTo(0, 600)); await p.waitForTimeout(200); const y = await p.evaluate(() => scrollY); await p.evaluate(() => scrollTo(0, 0)); return y > 300; };
for (let t = 0; ; t++) { try { await p.goto(base + '/', { waitUntil: 'networkidle' }); break; } catch (e) { if (t >= 4) throw e; await p.waitForTimeout(1500); } }
await p.waitForTimeout(800);
ok('starts closed', isClosed(await state()));
await open(); await toggle().tap(); await p.waitForTimeout(400); ok('closes on the toggle', isClosed(await state()));
await open(); await p.touchscreen.tap(195, 760); await p.waitForTimeout(400); ok('closes on the backdrop', isClosed(await state()));
await open(); await p.keyboard.press('Escape'); await p.waitForTimeout(400);
ok('closes on Escape and returns focus', isClosed(await state()) && await p.evaluate(() => document.activeElement === document.querySelector('[data-nav-toggle]')));
await open(); await p.locator('[data-nav-sheet] a[href="/"]').tap(); await p.waitForTimeout(600); ok('closes on a link to the current page', isClosed(await state()));
await open(); await p.locator('[data-nav-sheet] a[href="/work/"]').tap(); await p.waitForURL('**/work/'); await p.waitForTimeout(1200);
ok('closed after navigating to /work/', isClosed(await state())); ok('page scrolls after navigation', await scrolls());
await open(); await toggle().tap(); await p.waitForTimeout(400); ok('toggle still works on the new page', isClosed(await state()));
await open(); await p.goBack(); await p.waitForTimeout(1500); ok('closed after back', new URL(p.url()).pathname === '/' && isClosed(await state())); ok('page scrolls after back', await scrolls());
await open(); await p.goForward(); await p.waitForTimeout(1500); ok('closed after forward', new URL(p.url()).pathname === '/work/' && isClosed(await state())); ok('page scrolls after forward', await scrolls());
await open(); await toggle().tap(); await p.waitForTimeout(400); ok('toggle works after back/forward', isClosed(await state()));
ok('no page errors', errs.length === 0);
await b.close();
console.log(fails ? `${fails} failed` : 'all passed');
process.exit(fails ? 1 : 0);
