// Builds the responsive copies of the home page hero photo from public/hero-usa.webp.
// Run by hand after replacing the photo: node scripts/generate-hero-images.mjs
// Output: public/hero/hero-usa-<width>.avif and .webp, used by the <picture> in src/routes/index.tsx.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const SOURCE = "public/hero-usa.webp";
const OUT_DIR = "public/hero";
export const HERO_WIDTHS = [640, 960, 1280, 1476];

await mkdir(OUT_DIR, { recursive: true });
for (const width of HERO_WIDTHS) {
  const base = sharp(SOURCE).resize(width);
  const avif = await base.clone().avif({ quality: 50, effort: 6 }).toFile(`${OUT_DIR}/hero-usa-${width}.avif`);
  const webp = await base.clone().webp({ quality: 70, effort: 6 }).toFile(`${OUT_DIR}/hero-usa-${width}.webp`);
  console.log(`${width}w  avif ${(avif.size / 1024).toFixed(1)} KB  webp ${(webp.size / 1024).toFixed(1)} KB`);
}
