import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const OUT = 'public/assets';
mkdirSync(OUT, { recursive: true });

const source = 'public/assets/ml-shikhar-source.png';

const metadata = await sharp(source).metadata();
const width = metadata.width;
const height = metadata.height;
const { data, info } = await sharp(source).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const visited = new Uint8Array(width * height);
const queue = new Int32Array(width * height);
let head = 0;
let tail = 0;

const addBackgroundPixel = (index) => {
  if (visited[index]) return;
  visited[index] = 1;
  const r = data[index * 4];
  const g = data[index * 4 + 1];
  const b = data[index * 4 + 2];
  const isNearWhite = Math.min(r, g, b) > 225 && Math.max(r, g, b) - Math.min(r, g, b) < 32;
  if (isNearWhite && data[index * 4 + 3] > 0) queue[tail++] = index;
};

for (let x = 0; x < width; x++) {
  addBackgroundPixel(x);
  addBackgroundPixel((height - 1) * width + x);
}
for (let y = 0; y < height; y++) {
  addBackgroundPixel(y * width);
  addBackgroundPixel(y * width + width - 1);
}

while (head < tail) {
  const index = queue[head++];
  data[index * 4 + 3] = 0;
  const x = index % width;
  const y = Math.floor(index / width);
  if (x > 0) addBackgroundPixel(index - 1);
  if (x + 1 < width) addBackgroundPixel(index + 1);
  if (y > 0) addBackgroundPixel(index - width);
  if (y + 1 < height) addBackgroundPixel(index + width);
}

const cutout = await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
await sharp(cutout).toFile(`${OUT}/ml-shikhar-cutout.png`);

for (const width of [420, 720, 1100]) {
  await sharp(cutout)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 88 })
    .toFile(`${OUT}/ml-shikhar-${width}.webp`);
}

const portrait = await sharp(cutout).resize({ height: 600 }).png().toBuffer();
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
