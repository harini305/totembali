// Converts the chosen ORIGINAL photos (docs/source-audit/original-assets) into web WebP files in public/images.
// Two widths per photo: <slug>.webp (native, max 1920) and <slug>-800.webp. Writes src/data/images.json (dimensions).
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const SRC = "docs/source-audit/original-assets";
const OUT = "public/images";
const MAP = {
  "hero-pool": "images/DSC0614-HDR-1.jpeg",
  "hero-shala": "images/DSC0506-HDR-1.jpeg",
  "hero-beach": "images/balangan.jpg",
  "hero-room": "images/DSC0542-HDR-1.jpeg",
  "yoga-triangle": "media-library-unused/Yog1.jpg",
  "shala-stretch": "images/les-filles.jpeg",
  "shala-headstand": "images/240814_LPM_SPPL-yooooog.jpeg",
  "room-twin-arch": "images/240814_LPM_SPPL-1.jpeg",
  "pool-garden": "images/DSC0608-HDR-1.jpeg",
  "food-wrap": "images/35-1.jpg",
  "food-pancakes": "images/29-1.jpg",
  "food-bruschetta": "images/31-1.jpg",
  "aka-surf": "images/Aka.jpeg",
  "lunch-table": "images/Repas.jpg",
  "shala-updog": "images/IMG_3906-1.jpeg",
  "sunset-cliffs": "media-library-unused/thumbnail_IMG_0543-1.webp",
  "room-arches": "images/DSC0467-HDR-1.jpeg",
  "room-round-window": "images/DSC0470-HDR.jpeg",
  "kitchen-dining": "images/DSC0593-HDR-1.jpeg",
  "lounge-bench": "images/DSC0605-HDR-1.jpeg",
  "bathroom": "images/DSC0626-HDR-1.jpeg",
  "terrace": "images/DSC0497-HDR-1.jpeg",
  "drone": "images/DJI_20250627140906_0101_D-1.jpeg",
  "cliff-bay": "images/thumbnail_IMG_2140-1.webp",
  "shala-mat": "images/laeti-2.jpeg",
  "mat-roll": "media-library-unused/IMG_3904.jpeg",
  "dining-pool": "images/DSC0599-HDR-1.jpeg",
  "room-twin-balcony": "images/DSC0473-HDR-1.jpeg",
  "room-twin-plates": "images/DSC0521-HDR-1.jpeg",
  "room-wardrobe": "images/DSC0572-HDR-1.jpeg",
  "room-arch-door": "images/DSC0620-HDR-1.jpeg",
  "elen": "images/Elen.jpg",
  "pin": "images/Pin-site.jpg",
  "sugi": "images/Sugi.jpeg",
  "bryan": "images/EK7A9485.jpg",
  "balcony-talk": "images/Laetitia-Amelie.jpeg",
};

fs.mkdirSync(OUT, { recursive: true });
const dims = {};
for (const [slug, rel] of Object.entries(MAP)) {
  const file = path.join(SRC, rel);
  const img = sharp(file).rotate();
  const meta = await img.metadata();
  const w = meta.height > meta.width ? Math.min(meta.width, 1200) : Math.min(meta.width, 1920);
  const full = await sharp(file).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 74, effort: 6 }).toFile(path.join(OUT, `${slug}.webp`));
  let small = null;
  if (full.width > 800) small = await sharp(file).rotate().resize({ width: 800 }).webp({ quality: 72, effort: 6 }).toFile(path.join(OUT, `${slug}-800.webp`));
  dims[slug] = { w: full.width, h: full.height, small: !!small };
  console.log(slug, full.width + "x" + full.height, Math.round(full.size / 1024) + "KB");
}
fs.writeFileSync("src/data/images.json", JSON.stringify(dims, null, 1));
