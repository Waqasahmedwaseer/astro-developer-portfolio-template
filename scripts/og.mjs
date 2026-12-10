// Captures the home hero at 1200x630 as the social share image. usage: node scripts/og.mjs <base-url>
import { chromium } from 'playwright';
const b = await chromium.launch({ channel: 'chromium', args: ['--disable-quic'] });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto(process.argv[2], { waitUntil: 'networkidle' });
await p.waitForTimeout(1500);
await p.screenshot({ path: 'public/og.jpg', type: 'jpeg', quality: 86 });
await b.close();
