// Imports downloaded photo originals into optimised site images.
//
// Usage: npm run media:import -- "<folder with downloads>"
//
// Each download is matched to src/content/media.ts by the photo ID (sourceId)
// in its file name (Pexels names downloads like "pexels-<name>-<ID>.jpg").
// Output: public/images/<key>.jpg (max 2400px wide, metadata stripped) and
// src/content/media-blur.json (tiny blurred placeholders).

import sharp from "sharp";
import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const inbox = process.argv[2];
if (!inbox) {
  console.error('Usage: npm run media:import -- "<folder>"');
  process.exit(1);
}

const manifest = await readFile(path.join(root, "src/content/media.ts"), "utf8");
const entries = [...manifest.matchAll(/(\w+): \{\s*key: "(\w+)",\s*source: "\w+",\s*sourceId: "([\w-]+)"/g)].map((m) => ({ key: m[2], id: m[3] }));
const files = (await readdir(inbox)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
const outDir = path.join(root, "public/images");
await mkdir(outDir, { recursive: true });

// The owner-supplied illustrations print an old tagline that names talent, and
// one shows a "Talent Solutions" panel. Each is cropped (left, top, width,
// height as fractions of the original) so that text never reaches the site.
const crops = {
  "sf-gen-team": [0, 0.245, 1, 0.755],
  "sf-gen-developers": [0, 0, 0.69, 1],
  "sf-gen-cloud": [0, 0.385, 1, 0.615],
  "sf-gen-banner": [0.458, 0.125, 0.542, 0.57],
};

async function load(file, id) {
  const img = sharp(file).rotate();
  const crop = crops[id];
  if (!crop) return img;
  const { width, height } = await sharp(file).rotate().metadata();
  const [l, t, w, h] = crop;
  const left = Math.round(l * width);
  const top = Math.round(t * height);
  return img.extract({ left, top, width: Math.min(Math.round(w * width), width - left), height: Math.min(Math.round(h * height), height - top) });
}

const blurFile = path.join(root, "src/content/media-blur.json");
let blur = {};
try {
  blur = JSON.parse(await readFile(blurFile, "utf8"));
} catch {}

let imported = 0;
for (const { key, id } of entries) {
  const file = files.find((f) => f.includes(id));
  if (!file) {
    console.log(`  missing  ${key.padEnd(11)} (${id})`);
    continue;
  }
  const input = path.join(inbox, file);
  const img = await load(input, id);
  await img
    .resize({ width: 2400, withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true, progressive: true })
    .toFile(path.join(outDir, `${key}.jpg`));
  const tiny = await (await load(input, id)).resize(16).blur(1).jpeg({ quality: 50 }).toBuffer();
  blur[key] = `data:image/jpeg;base64,${tiny.toString("base64")}`;
  imported++;
  console.log(`  imported ${key.padEnd(11)} <- ${file}`);
}

await writeFile(blurFile, JSON.stringify(blur, null, 2) + "\n");
console.log(`${imported}/${entries.length} photos imported into public/images`);
