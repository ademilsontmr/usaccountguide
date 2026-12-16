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
  <g transform="translate(85 76.5) scale(0.242)"><path fill="#032755" d="M95.5 4L113.2 47.7L148 48.6L103 65.2L93.4 37.4L75.8 66.4L44 68L66.2 84.5L54.4 106.8L65.6 102.6L66.6 108.7L22 139.8L48.3 89.2L6 58.2L66.7 52.7Z"/><path fill="#056DE3" d="M70.8 130L70.8 101.9Q70.8 99.7 73 99.7L90.8 99.7Q93 99.7 93 101.9L93 130ZM98.8 129.6L98.8 86.9Q98.8 84.7 101 84.7L119.5 84.7Q121.7 84.7 121.7 86.9L121.7 127.8ZM126.8 127L126.8 69.9Q126.8 67.7 129 67.7L149 67.7Q151.2 67.7 151.2 69.9L151.2 120.6Q140 124.6 126.8 127ZM156 117.6L156 51.4Q156 49.2 158.2 49.2L177 49.2Q179.2 49.2 179.2 51.4L179.2 101.4Q170.5 110.5 156 117.6Z"/><path fill="#C01231" d="M4 171C5.3 169.1 9.6 162.3 12 159.3C14.4 156.3 14.3 155.8 18.3 153.2C22.3 150.6 31.2 145.7 35.8 143.5C40.4 141.3 41 141.4 46 140.2C51 139 55.1 137.1 65.5 136.2C75.9 135.3 97.9 135.2 108.3 134.5C118.7 133.8 122.4 132.8 127.8 131.8C133.2 130.8 136.5 129.9 140.5 128.7C144.5 127.5 146.8 127 151.7 124.7C156.6 122.4 165.3 117.8 169.7 115C174 112.2 175.5 110.3 177.8 107.7C180.2 105.1 182.8 100.6 183.8 99.2L184.3 101.7C184.1 102.9 184.2 105.7 182.8 108.8C181.4 111.9 179 116.6 175.7 120.3C172.4 124 167.5 127.9 163 130.8C158.5 133.8 153.4 136 148.7 138C144 140 140.7 141.4 134.7 143C128.7 144.6 122.8 146.9 112.8 147.8C102.8 148.7 84.2 147.8 74.8 148.3C65.4 148.8 63.6 149.2 56.2 150.8C48.8 152.5 39.2 154.8 30.5 158.2C21.8 161.6 8.4 168.9 4 171ZM44.7 171.8C46.8 170.7 52.1 167.2 57 165.3C61.9 163.5 65.3 161.8 74 160.7C82.7 159.6 98.8 160.3 109.3 159C119.8 157.7 130 154.8 137 152.7C144 150.6 147.1 148.7 151.2 146.7C155.3 144.7 157.9 142.9 161.3 140.7C164.7 138.4 168.4 136.1 171.7 133.2C175 130.3 179.7 125.1 181.3 123.5C180.8 125.3 180.3 129.9 178 134C175.8 138.1 172.2 143.5 167.8 147.8C163.4 152.1 157.5 156.4 151.5 159.8C145.5 163.3 137.9 166.4 131.8 168.5C125.7 170.6 119 171.6 114.7 172.3C110.4 173 117.5 172.9 105.8 172.8C94.1 172.7 54.9 172 44.7 171.8Z"/></g>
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
