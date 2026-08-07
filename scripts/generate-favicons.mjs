import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import pngToIco from "png-to-ico";

const PUBLIC = "public";
const SVG = readFileSync(join(PUBLIC, "favicon.svg"));

const PNG_SIZES = [
  { name: "favicon-16x16.png", size: 16 },
  { name: "favicon-32x32.png", size: 32 },
  { name: "favicon-48x48.png", size: 48 },
  { name: "apple-touch-icon.png", size: 180 },
  { name: "icon-192.png", size: 192 },
  { name: "icon-512.png", size: 512 },
];

async function main() {
  const pngBuffers = [];

  for (const { name, size } of PNG_SIZES) {
    const buffer = await sharp(SVG, { density: Math.max(72, size * 4) })
      .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png({ compressionLevel: 9, adaptiveFiltering: true })
      .toBuffer();

    writeFileSync(join(PUBLIC, name), buffer);
    console.log(`  ✓ ${name} (${size}×${size})`);

    if (size <= 48) pngBuffers.push(buffer);
  }

  const ico = await pngToIco(pngBuffers);
  writeFileSync(join(PUBLIC, "favicon.ico"), ico);
  console.log(`  ✓ favicon.ico (${pngBuffers.map((_, i) => [16, 32, 48][i]).join(", ")}px)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
