// Regenerates the neutral placeholder images in src/assets (demo screenshots, portrait, certificate).
// Replace the PNGs with your own files, keeping the same names, or edit the list below. usage: node scripts/placeholders.mjs
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const INK = '#17141A', PLUM = '#7A2E65', GREY = '#E5E0E8', PAPER = '#F8F7F9', MUTED = '#615B68';
const work = [
  ['admin-ai-insights', 1200, 576], ['admin-dashboard', 1200, 555], ['admin-ticket-details', 1200, 577], ['admin-tickets', 1200, 544],
  ['agent-dashboard', 1200, 596], ['ai-lead-manager-email-output', 1200, 497], ['ai-lead-manager-google-sheets', 1200, 356],
  ['ai-lead-manager-workflow', 1200, 505], ['ai-reply-draft', 1200, 387], ['competitor-api-failure-email', 1200, 556],
  ['competitor-intelligence-workflow', 1200, 556], ['competitor-pricing-google-sheet', 1200, 495], ['competitor-pricing-report-email', 1200, 546],
  ['create-ticket-ai', 1200, 607], ['customer-dashboard', 1200, 544], ['customer-query-classification', 1200, 866],
  ['customer-support-email-response', 1200, 518], ['customer-support-email-workflow', 1200, 520], ['eshop-cart', 1200, 516],
  ['eshop-home', 1200, 529], ['eshop-product-details', 1200, 543], ['eshop-products', 1200, 419], ['n8n-workflow', 1200, 610],
];
const label = (k) => k.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase());

function screen(key, w, h) {
  const bars = Array.from({ length: 5 }, (_, i) => {
    const bw = 120 + ((i * 97) % 260);
    return `<rect x="${w * 0.08}" y="${h * 0.34 + i * (h * 0.1)}" width="${bw}" height="14" rx="7" fill="${GREY}"/>
      <rect x="${w * 0.08 + bw + 24}" y="${h * 0.34 + i * (h * 0.1)}" width="${w * 0.3 - (i % 3) * 40}" height="14" rx="7" fill="${GREY}" opacity=".6"/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <rect width="${w}" height="${h}" fill="${PAPER}"/>
    <rect width="${w}" height="${Math.round(h * 0.09)}" fill="${INK}"/>
    <circle cx="28" cy="${h * 0.045}" r="7" fill="${PLUM}"/><circle cx="52" cy="${h * 0.045}" r="7" fill="#8f8796"/><circle cx="76" cy="${h * 0.045}" r="7" fill="#8f8796"/>
    <rect x="${w * 0.08}" y="${h * 0.16}" width="${w * 0.34}" height="26" rx="13" fill="${PLUM}"/>
    <text x="${w * 0.08}" y="${h * 0.27}" font-family="Helvetica, Arial, sans-serif" font-size="${Math.round(h * 0.055)}" font-weight="600" fill="${INK}">${label(key)}</text>
    ${bars}
    <rect x="${w * 0.62}" y="${h * 0.34}" width="${w * 0.3}" height="${h * 0.45}" rx="18" fill="#fff" stroke="${GREY}" stroke-width="2"/>
    <rect x="${w * 0.65}" y="${h * 0.4}" width="${w * 0.12}" height="12" rx="6" fill="${PLUM}" opacity=".7"/>
    <rect x="${w * 0.65}" y="${h * 0.48}" width="${w * 0.2}" height="10" rx="5" fill="${GREY}"/>
    <rect x="${w * 0.65}" y="${h * 0.54}" width="${w * 0.16}" height="10" rx="5" fill="${GREY}"/>
    <text x="${w * 0.08}" y="${h * 0.93}" font-family="Helvetica, Arial, sans-serif" font-size="${Math.round(h * 0.035)}" fill="${MUTED}">Placeholder screenshot. Replace this file in src/assets/work.</text>
  </svg>`;
}

const portrait = `<svg xmlns="http://www.w3.org/2000/svg" width="1086" height="1448" viewBox="0 0 1086 1448">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${PLUM}"/><stop offset="1" stop-color="${INK}"/></linearGradient></defs>
  <rect width="1086" height="1448" fill="url(#g)"/>
  <circle cx="543" cy="560" r="190" fill="${PAPER}" opacity=".92"/>
  <path d="M143 1448c0-290 170-480 400-480s400 190 400 480z" fill="${PAPER}" opacity=".92"/>
  <text x="543" y="1330" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="36" fill="${PAPER}" opacity=".8">Placeholder portrait</text>
</svg>`;
const certificate = `<svg xmlns="http://www.w3.org/2000/svg" width="1054" height="1492" viewBox="0 0 1054 1492">
  <rect width="1054" height="1492" fill="${PAPER}"/><rect x="60" y="60" width="934" height="1372" rx="28" fill="#fff" stroke="${PLUM}" stroke-width="6"/>
  <text x="527" y="420" text-anchor="middle" font-family="Georgia, serif" font-size="64" fill="${INK}">Certificate</text>
  <rect x="227" y="480" width="600" height="14" rx="7" fill="${GREY}"/><rect x="287" y="540" width="480" height="14" rx="7" fill="${GREY}"/>
  <circle cx="527" cy="900" r="120" fill="none" stroke="${PLUM}" stroke-width="8"/>
  <text x="527" y="1260" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="32" fill="${MUTED}">Placeholder document</text>
</svg>`;

mkdirSync('src/assets/work', { recursive: true });
for (const [key, w, h] of work) await sharp(Buffer.from(screen(key, w, h))).png({ compressionLevel: 9, palette: true }).toFile(`src/assets/work/${key}.png`);
await sharp(Buffer.from(portrait)).png({ compressionLevel: 9 }).toFile('src/assets/portrait.png');
await sharp(Buffer.from(certificate)).png({ compressionLevel: 9, palette: true }).toFile('src/assets/certificate.png');
console.log('placeholders written');
