import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const OUT = 'public/assets';
mkdirSync(OUT, { recursive: true });

const source = 'public/assets/ml-shikhar-source.jpeg';
for (const width of [420, 720, 1100]) {
  await sharp(source)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 88 })
    .toFile(`${OUT}/ml-shikhar-${width}.webp`);
}

const portrait = await sharp(source).resize({ height: 600 }).png().toBuffer();
const artwork = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#07070a"/><stop offset="1" stop-color="#171018"/>
    </linearGradient>
    <radialGradient id="glow"><stop offset="0" stop-color="#e5132b" stop-opacity=".45"/><stop offset="1" stop-color="#e5132b" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="920" cy="315" r="330" fill="url(#glow)"/>
  <circle cx="920" cy="315" r="220" fill="none" stroke="#ff3d5a" stroke-opacity=".3" stroke-width="2"/>
  <circle cx="920" cy="315" r="165" fill="none" stroke="#f4f1ec" stroke-opacity=".12" stroke-width="1"/>
  <text x="86" y="275" font-family="Arial, sans-serif" font-size="104" font-weight="700" fill="#f4f1ec" letter-spacing="2">ML SHIKHAR</text>
  <text x="92" y="345" font-family="Arial, sans-serif" font-size="28" font-weight="700" fill="#ff3d5a" letter-spacing="5">ELECTRICAL &amp; ELECTRONICS ENGINEERING</text>
  <text x="92" y="405" font-family="Arial, sans-serif" font-size="21" fill="#a7a6ad" letter-spacing="2">EV POWER ELECTRONICS · AI-DRIVEN BATTERY SYSTEMS</text>
  <text x="92" y="548" font-family="Arial, sans-serif" font-size="18" fill="#6d6c75" letter-spacing="4">BENGALURU, INDIA</text>
</svg>`);

await sharp(artwork)
  .composite([{ input: portrait, gravity: 'southeast' }])
  .jpeg({ quality: 88 })
  .toFile(`${OUT}/og-image.jpg`);
console.log('Social preview image built.');
