// Downloads the Commons photos listed in src/config.js → optimised WebP in public/images/.
// Runs automatically before `npm run build`. Existing files are kept (so your own photos win).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { PHOTOS } from '../src/config.js';

const out = path.resolve('public/images');
fs.mkdirSync(out, { recursive: true });

const UA = 'ArihantTaxiLandingBuild/1.0 (https://arihanttaxiservice.com; infoarihanttaxiservice@gmail.com)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function download(file, width) {
  const url = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`;
  for (let attempt = 1; attempt <= 4; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (res.ok) return Buffer.from(await res.arrayBuffer());
    if (res.status === 429 || res.status >= 500) { await sleep(2000 * attempt); continue; }
    throw new Error(`${res.status} for ${file}`);
  }
  throw new Error(`Rate-limited fetching ${file}; run "npm run images" again in a minute`);
}

let failed = 0;
for (const [key, p] of Object.entries(PHOTOS)) {
  const targets = p.widths.map((w) => path.join(out, `${key}-${w}.webp`));
  if (targets.every((t) => fs.existsSync(t))) continue;
  try {
    const src = await download(p.file, Math.max(...p.widths));
    const [rw, rh] = p.ratio;
    for (const w of p.widths) {
      await sharp(src)
        .resize(w, Math.round((w * rh) / rw), { fit: 'cover', position: 'attention' })
        .webp({ quality: key === 'hero' ? 62 : 72, effort: 6 })
        .toFile(path.join(out, `${key}-${w}.webp`));
    }
    console.log(`✓ ${key}`);
    await sleep(1200); // be polite to Wikimedia
  } catch (e) {
    failed++;
    console.warn(`✗ ${key}: ${e.message}`);
  }
}

const credits = Object.entries(PHOTOS)
  .map(([k, p]) => `- ${k}: "${p.file}" by ${p.author}, ${p.license}, https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.file)}`)
  .join('\n');
fs.writeFileSync(path.join(out, 'CREDITS.md'), `# Photo credits (Wikimedia Commons)\n\n${credits}\n`);
if (failed) console.warn(`${failed} image(s) missing — the page still builds; re-run "npm run images".`);
