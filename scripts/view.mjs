// Viewport screenshots at given scroll offsets. usage: node scripts/view.mjs <url> <out-prefix> <width> <height> <y1,y2,...>
import { chromium } from 'playwright';
const [url, out, w, h, ys] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'chromium', args: ['--disable-quic'] });
const p = await b.newPage({ viewport: { width: +w, height: +h } });
await p.goto(url, { waitUntil: 'networkidle' });
await p.waitForTimeout(1200);
for (const y of ys.split(',')) {
  await p.evaluate((y) => scrollTo(0, +y), y);
  await p.waitForTimeout(700);
  await p.screenshot({ path: `${out}-${y}.png` });
}
await b.close();
