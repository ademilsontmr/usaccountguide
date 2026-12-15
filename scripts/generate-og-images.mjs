/**
 * Generate a 1200×630 Open Graph image for every prerendered page.
 *
 * Runs after prerender-static.mjs: reads each .output/public/<path>/index.html,
 * takes its og:title and meta description, and writes .output/public/og/<path>.png
 * (og/home.png for "/"). The path rule must match ogImageFor() in src/lib/seo.ts.
 *
 * Images are build output, not committed: they are rebuilt on every deploy, so
 * they always match the current title. Visitors never download them; only
 * share previews (WhatsApp, Facebook, X…) do.
 */
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import sharp from "sharp";

const PUBLIC_DIR = ".output/public";
const OG_DIR = join(PUBLIC_DIR, "og");
const CONCURRENCY = 8;

const decode = (s) =>
  s
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
const escapeXml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Label shown in the chip above the title. */
const LABELS = [
  [/^$/, "Loan & financial calculators"],
  [/^calculators\/mortgage-calculator\/[^/]+$/, "Mortgage calculator by state"],
  [/^calculators\/[^/]+-calculator$/, "Calculator"],
  [/^calculators(\/|$)/, "Calculators"],
  [/^payments\/how-long-to-pay-off/, "Credit card payoff table"],
  [/^payments\/how-much-house/, "Affordability table"],
  [/^payments\/[^/]+$/, "Payment table"],
  [/^payments$/, "Payment tables"],
  [/^guides\/page\//, "Guides"],
  [/^guides\/[^/]+$/, "Guide"],
  [/^guides$/, "Guides"],
  [/^glossary\/[^/]+$/, "Glossary"],
  [/^glossary$/, "Glossary"],
  [/^best-banks\/accounts\/[^/]+$/, "Bank account review"],
  [/^best-credit-cards\/cards\/[^/]+$/, "Credit card review"],
  [/^best-loans\/lenders\/[^/]+$/, "Lender review"],
  [/^best-(banks|credit-cards|loans)\/(accounts|cards|lenders)$/, "Directory"],
  [/^best-(banks|credit-cards|loans)(\/[^/]+)?$/, "Comparison"],
  [/^institutions\/[^/]+$/, "Institution profile"],
  [/^institutions$/, "Institutions"],
];
const labelFor = (rel) => LABELS.find(([re]) => re.test(rel))?.[1] ?? "USAccountGuide";

/** Greedy word wrap by approximate character width, with an ellipsis on overflow. */
function wrap(text, maxChars, maxLines) {
  const lines = [];
  let line = "";
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  if (lines.length <= maxLines) return lines;
  const kept = lines.slice(0, maxLines);
  kept[maxLines - 1] = `${kept[maxLines - 1].replace(/[\s,.;:–—-]+\S*$/, "")}…`;
  return kept;
}

function svgFor({ title, description, label, rel }) {
  const titleLines = wrap(title, title.length > 60 ? 34 : 28, 3);
  const size = titleLines.length === 3 ? 54 : 62;
  const lineHeight = Math.round(size * 1.14);
  const titleTop = 276;
  const descLines = wrap(description, 64, 2);
  const descTop = titleTop + (titleLines.length - 1) * lineHeight + 36;
  const chipWidth = Math.round(label.length * 15.2 + 44);
  const shownPath = `usaccountguide.com${rel ? `/${rel}` : ""}`;
  const font = "Helvetica, Arial, 'Liberation Sans', 'DejaVu Sans', sans-serif";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0f59f2"/><stop offset="1" stop-color="#0841c2"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="1090" cy="80" r="260" fill="#ffffff" opacity="0.05"/>
  <circle cx="1150" cy="600" r="180" fill="#ffffff" opacity="0.04"/>
  <rect x="80" y="70" width="56" height="56" rx="14" fill="#ffffff"/>
  <path d="M95 106 l11 -11 l8 8 l13 -13 M117 90 h10 v10" fill="none" stroke="#0f59f2" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="152" y="108" font-family="Georgia, 'Times New Roman', 'DejaVu Serif', serif" font-size="32" font-weight="700" fill="#ffffff">USAccountGuide</text>
  <rect x="80" y="160" width="${chipWidth}" height="40" rx="20" fill="#ffffff" fill-opacity="0.14"/>
  <text x="102" y="187" font-family="${font}" font-size="20" font-weight="700" letter-spacing="1.5" fill="#ffffff">${escapeXml(label.toUpperCase())}</text>
  ${titleLines
    .map(
      (l, i) =>
        `<text x="80" y="${titleTop + i * lineHeight}" font-family="${font}" font-size="${size}" font-weight="700" fill="#ffffff">${escapeXml(l)}</text>`,
    )
    .join("\n  ")}
  ${descLines
    .map(
      (l, i) =>
        `<text x="80" y="${descTop + 26 + i * 38}" font-family="${font}" font-size="28" fill="#d6e2ff">${escapeXml(l)}</text>`,
    )
    .join("\n  ")}
  <line x1="80" y1="540" x2="1120" y2="540" stroke="#ffffff" stroke-opacity="0.2"/>
  <text x="80" y="580" font-family="${font}" font-size="22" fill="#d6e2ff">${escapeXml(shownPath)}</text>
  <text x="1120" y="580" text-anchor="end" font-family="${font}" font-size="22" font-weight="700" fill="#ffffff">Free · Formulas published</text>
</svg>`;
}

function findPages(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (full === OG_DIR || name === "assets") continue;
    if (statSync(full).isDirectory()) findPages(full, out);
    else if (name === "index.html") out.push(full);
  }
  return out;
}

const pages = findPages(PUBLIC_DIR);
let created = 0;
let skipped = 0;
let bytes = 0;

async function render(file) {
  const html = readFileSync(file, "utf8");
  if (/<meta name="robots" content="noindex/.test(html)) {
    skipped++;
    return;
  }
  const rel = relative(PUBLIC_DIR, dirname(file)).split(sep).join("/");
  const rawTitle =
    html.match(/<meta property="og:title" content="([^"]*)"/)?.[1] ??
    html.match(/<title>([^<]*)<\/title>/)?.[1] ??
    "";
  const title = decode(rawTitle).replace(/\s*\|\s*USAccountGuide$/, "");
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
  const out = join(OG_DIR, `${rel || "home"}.png`);
  mkdirSync(dirname(out), { recursive: true });
  const png = await sharp(Buffer.from(svgFor({ title, description, label: labelFor(rel), rel })))
    .png({ palette: true, quality: 90, compressionLevel: 9 })
    .toBuffer();
  writeFileSync(out, png);
  bytes += png.length;
  created++;
}

const queue = [...pages];
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (queue.length) await render(queue.shift());
  }),
);
console.log(
  `OG images: ${created} generated (${(bytes / 1024 / 1024).toFixed(1)} MB, avg ${Math.round(bytes / 1024 / Math.max(created, 1))} KB), ${skipped} noindex skipped`,
);
