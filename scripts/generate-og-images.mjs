/**
 * Generate 1200×630 Open Graph images for guides that don't have one yet
 * (public/og/guides/<slug>.png). Existing images are never overwritten.
 * Style matches the original OG set: blue background, logo mark, title, excerpt.
 */
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const OUT_DIR = join("public", "og", "guides");
const source = readFileSync("src/data/guides.ts", "utf8");

/** Pull slug, title and excerpt for each guide from the data file. */
const guides = [
  ...source.matchAll(/slug: "([^"]+)",\s*title: "([^"]+)",\s*excerpt:\s*"([^"]+)"/g),
].map(([, slug, title, excerpt]) => ({ slug, title, excerpt }));

const escapeXml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Greedy word wrap by approximate character width. */
function wrap(text, maxChars, maxLines) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    kept[maxLines - 1] = `${kept[maxLines - 1].replace(/[\s,.;:]+\S*$/, "")}…`;
    return kept;
  }
  return lines;
}

function svgFor({ title, excerpt }) {
  const titleLines = wrap(title, 32, 3);
  const excerptLines = wrap(excerpt, 62, 2);
  const titleTop = 250;
  const titleLineHeight = 58;
  const excerptTop = titleTop + (titleLines.length - 1) * titleLineHeight + 34;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0f59f2"/>
      <stop offset="1" stop-color="#0a4fe0"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="81" y="81" width="86" height="86" rx="43" fill="none" stroke="#ffffff" stroke-width="3"/>
  <path d="M106 134 l14 -14 l10 10 l18 -18 M134 112 h14 v14" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  ${titleLines
    .map(
      (l, i) =>
        `<text x="80" y="${titleTop + i * titleLineHeight}" font-family="Helvetica, Arial, sans-serif" font-size="50" font-weight="700" fill="#ffffff">${escapeXml(l)}</text>`,
    )
    .join("\n  ")}
  ${excerptLines
    .map(
      (l, i) =>
        `<text x="80" y="${excerptTop + 24 + i * 36}" font-family="Helvetica, Arial, sans-serif" font-size="27" fill="#c7d7fd">${escapeXml(l)}</text>`,
    )
    .join("\n  ")}
  <text x="80" y="582" font-family="Helvetica, Arial, sans-serif" font-size="23" fill="#c7d7fd">LoanWise365 · loanwise365.com</text>
</svg>`;
}

mkdirSync(OUT_DIR, { recursive: true });
let created = 0;
for (const guide of guides) {
  const out = join(OUT_DIR, `${guide.slug}.png`);
  if (existsSync(out)) continue;
  await sharp(Buffer.from(svgFor(guide))).png().toFile(out);
  created++;
  console.log(`  ✓ ${out}`);
}
console.log(`OG images: ${created} created, ${guides.length - created} already present`);
