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
import { pathToFileURL } from "node:url";
import opentype from "opentype.js";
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
  [/^$/, "Independent financial guide"],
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
  [/^(debt|credit|mortgages|auto-loans|banking|loans|fundamentals)(\/page\/\d+)?$/, "Guides"],
  [/^glossary\/[^/]+$/, "Glossary"],
  [/^glossary$/, "Glossary"],
  [/^best-banks\/accounts\/[^/]+$/, "Bank account review"],
  [/^best-credit-cards\/cards\/[^/]+$/, "Credit card review"],
  [/^best-(banks|credit-cards)\/compare\/[^/]+$/, "Head-to-head comparison"],
  [/^best-(banks|credit-cards)\/compare$/, "Side-by-side comparison"],
  [/^best-loans\/lenders\/[^/]+$/, "Lender review"],
  [/^best-(banks|credit-cards|loans)\/(accounts|cards|lenders)$/, "Directory"],
  [/^best-(banks|credit-cards|loans)(\/[^/]+)?$/, "Comparison"],
  [/^institutions\/[^/]+$/, "Institution profile"],
  [/^institutions$/, "Institutions"],
];
const labelFor = (rel) => LABELS.find(([re]) => re.test(rel))?.[1] ?? "USAccountGuide";

/*
 * Brand typography, drawn as outlines so the result never depends on fonts
 * installed on the build machine: Montserrat SemiBold (titles, buttons),
 * Montserrat Medium (labels) and Inter Regular (text).
 */
const loadFont = (pkg, file) => {
  const buf = readFileSync(join("node_modules", "@fontsource", pkg, "files", file));
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
};
const FONTS = {
  title: loadFont("montserrat", "montserrat-latin-600-normal.woff"),
  label: loadFont("montserrat", "montserrat-latin-500-normal.woff"),
  brand: loadFont("montserrat", "montserrat-latin-800-normal.woff"),
  text: loadFont("inter", "inter-latin-400-normal.woff"),
};
/** Official palette. */
const C = {
  navy: "#0B2D5B",
  royal: "#1E63C6",
  red: "#E31837",
  light: "#F4F6FA",
  slate: "#4B5563",
  soft: "#E3ECF9",
  line: "#DDE3EC",
};

/** Characters the Latin subset has no glyph for are swapped for plain equivalents. */
const FALLBACK = {
  "\u2212": "-",
  "\u2192": ">",
  "\u2248": "~",
  "\u2265": ">=",
  "\u2264": "<=",
  "\u00a0": " ",
};
const clean = (font, s) =>
  [...s]
    .map((ch) => (font.charToGlyphIndex(ch) > 0 || ch === " " ? ch : (FALLBACK[ch] ?? "")))
    .join("");

const widthOf = (font, text, size, tracking = 0) =>
  font.getAdvanceWidth(text, size) + tracking * Math.max(text.length - 1, 0);

/** One line of text as an SVG path. anchor: "start" | "end" | "middle". */
function line(font, text, x, y, size, fill, { anchor = "start", tracking = 0 } = {}) {
  const w = widthOf(font, text, size, tracking);
  const x0 = anchor === "end" ? x - w : anchor === "middle" ? x - w / 2 : x;
  const d = font.getPath(text, x0, y, size, { letterSpacing: tracking / size }).toPathData(1);
  return `<path fill="${fill}" d="${d}"/>`;
}

/** Greedy word wrap by measured width, with an ellipsis on overflow. */
function wrap(font, text, size, maxWidth, maxLines) {
  const lines = [];
  let current = "";
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const next = current ? `${current} ${word}` : word;
    if (current && widthOf(font, next, size) > maxWidth) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  if (lines.length <= maxLines) return lines;
  const kept = lines.slice(0, maxLines);
  let last = kept[maxLines - 1];
  while (last && widthOf(font, `${last}…`, size) > maxWidth) last = last.replace(/\s*\S+$/, "");
  kept[maxLines - 1] = `${last.replace(/[\s,.;:–—-]+$/, "")}…`;
  return kept;
}

const MARK = `<path fill="#032755" d="M95.5 4L113.2 47.7L148 48.6L103 65.2L93.4 37.4L75.8 66.4L44 68L66.2 84.5L54.4 106.8L65.6 102.6L66.6 108.7L22 139.8L48.3 89.2L6 58.2L66.7 52.7Z"/><path fill="#056DE3" d="M70.8 130L70.8 101.9Q70.8 99.7 73 99.7L90.8 99.7Q93 99.7 93 101.9L93 130ZM98.8 129.6L98.8 86.9Q98.8 84.7 101 84.7L119.5 84.7Q121.7 84.7 121.7 86.9L121.7 127.8ZM126.8 127L126.8 69.9Q126.8 67.7 129 67.7L149 67.7Q151.2 67.7 151.2 69.9L151.2 120.6Q140 124.6 126.8 127ZM156 117.6L156 51.4Q156 49.2 158.2 49.2L177 49.2Q179.2 49.2 179.2 51.4L179.2 101.4Q170.5 110.5 156 117.6Z"/><path fill="#C01231" d="M4 171C5.3 169.1 9.6 162.3 12 159.3C14.4 156.3 14.3 155.8 18.3 153.2C22.3 150.6 31.2 145.7 35.8 143.5C40.4 141.3 41 141.4 46 140.2C51 139 55.1 137.1 65.5 136.2C75.9 135.3 97.9 135.2 108.3 134.5C118.7 133.8 122.4 132.8 127.8 131.8C133.2 130.8 136.5 129.9 140.5 128.7C144.5 127.5 146.8 127 151.7 124.7C156.6 122.4 165.3 117.8 169.7 115C174 112.2 175.5 110.3 177.8 107.7C180.2 105.1 182.8 100.6 183.8 99.2L184.3 101.7C184.1 102.9 184.2 105.7 182.8 108.8C181.4 111.9 179 116.6 175.7 120.3C172.4 124 167.5 127.9 163 130.8C158.5 133.8 153.4 136 148.7 138C144 140 140.7 141.4 134.7 143C128.7 144.6 122.8 146.9 112.8 147.8C102.8 148.7 84.2 147.8 74.8 148.3C65.4 148.8 63.6 149.2 56.2 150.8C48.8 152.5 39.2 154.8 30.5 158.2C21.8 161.6 8.4 168.9 4 171ZM44.7 171.8C46.8 170.7 52.1 167.2 57 165.3C61.9 163.5 65.3 161.8 74 160.7C82.7 159.6 98.8 160.3 109.3 159C119.8 157.7 130 154.8 137 152.7C144 150.6 147.1 148.7 151.2 146.7C155.3 144.7 157.9 142.9 161.3 140.7C164.7 138.4 168.4 136.1 171.7 133.2C175 130.3 179.7 125.1 181.3 123.5C180.8 125.3 180.3 129.9 178 134C175.8 138.1 172.2 143.5 167.8 147.8C163.4 152.1 157.5 156.4 151.5 159.8C145.5 163.3 137.9 166.4 131.8 168.5C125.7 170.6 119 171.6 114.7 172.3C110.4 173 117.5 172.9 105.8 172.8C94.1 172.7 54.9 172 44.7 171.8Z"/>`;

export function svgFor({ title, description, label }) {
  const W = 1040;
  const cleanTitle = clean(FONTS.title, title);
  let size = 62;
  let titleLines = wrap(FONTS.title, cleanTitle, size, W, 3);
  if (titleLines.length === 3) {
    size = 54;
    titleLines = wrap(FONTS.title, cleanTitle, size, W, 3);
  }
  const lineHeight = Math.round(size * 1.16);
  const titleTop = 282;
  const descLines = wrap(FONTS.text, clean(FONTS.text, description), 27, W, 2);
  const descTop = titleTop + (titleLines.length - 1) * lineHeight + 62;
  const chip = clean(FONTS.title, label.toUpperCase());
  const chipWidth = Math.round(widthOf(FONTS.title, chip, 18, 1.4) + 44);
  const cta = "Free · Formulas published";
  const ctaWidth = Math.round(widthOf(FONTS.title, cta, 20) + 56);
  const brandX = 164;
  const brandGuideX = brandX + widthOf(FONTS.brand, "US Account ", 34);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${C.light}"/>
  <circle cx="1110" cy="70" r="250" fill="${C.royal}" opacity="0.07"/>
  <circle cx="1170" cy="610" r="170" fill="${C.navy}" opacity="0.05"/>
  <rect width="1200" height="12" fill="${C.navy}"/>
  <rect width="260" height="12" fill="${C.red}"/>
  <g transform="translate(80 62) scale(0.37)">${MARK}</g>
  ${line(FONTS.brand, "US Account ", brandX, 108, 34, C.navy)}
  ${line(FONTS.brand, "Guide", brandGuideX, 108, 34, C.royal)}
  <rect x="80" y="162" width="${chipWidth}" height="40" rx="20" fill="${C.soft}"/>
  ${line(FONTS.title, chip, 102, 188.5, 18, C.royal, { tracking: 1.4 })}
  ${titleLines.map((l, i) => line(FONTS.title, l, 80, titleTop + i * lineHeight, size, C.navy)).join("\n  ")}
  ${descLines.map((l, i) => line(FONTS.text, l, 80, descTop + i * 38, 27, C.slate)).join("\n  ")}
  <rect x="80" y="536" width="1040" height="2" fill="${C.line}"/>
  ${line(FONTS.text, "usaccountguide.com", 80, 588, 21, C.slate)}
  <rect x="${1120 - ctaWidth}" y="556" width="${ctaWidth}" height="48" rx="24" fill="${C.red}"/>
  ${line(FONTS.title, cta, 1120 - ctaWidth / 2, 587, 20, "#ffffff", { anchor: "middle" })}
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

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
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
    const png = await sharp(Buffer.from(svgFor({ title, description, label: labelFor(rel) })))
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
}
