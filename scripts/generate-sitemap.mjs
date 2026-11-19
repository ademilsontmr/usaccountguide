import { readFileSync, writeFileSync } from "node:fs";
import { SCENARIO_SLUGS } from "../scenario-slugs.mjs";

const DOMAIN = "loanwise365.com";
const LEGAL_DATE = "2026-08-07";

/** Read `const UPDATED = "YYYY-MM-DD"` from a data file so sitemap lastmod matches on-page dates. */
function readUpdated(file) {
  const match = readFileSync(file, "utf8").match(/const UPDATED = "(\d{4}-\d{2}-\d{2})"/);
  if (!match) throw new Error(`UPDATED constant not found in ${file}`);
  return match[1];
}

const CALC_DATE = readUpdated("src/data/calculators.ts");
const GLOSSARY_DATE = readUpdated("src/data/glossary.ts");

/** Per-guide `updated` dates, paired with slugs in file order. */
const guideUpdated = Object.fromEntries(
  [...readFileSync("src/data/guides.ts", "utf8").matchAll(/slug: "([^"]+)"[\s\S]*?updated: "([^"]+)"/g)].map(
    (m) => [m[1], m[2]],
  ),
);
const GUIDES_DATE = Object.values(guideUpdated).sort().at(-1);
const CONTENT_DATE = [CALC_DATE, GLOSSARY_DATE, GUIDES_DATE].sort().at(-1);

function absoluteUrl(path) {
  if (!path || path === "/") return `https://${DOMAIN}/`;
  const normalized = (path.startsWith("/") ? path : `/${path}`).replace(/\/+$/, "");
  if (/\.[a-z0-9]+$/i.test(normalized)) return `https://${DOMAIN}${normalized}`;
  return `https://${DOMAIN}${normalized}/`;
}

function extractSlugs(file, pattern) {
  return [...readFileSync(file, "utf8").matchAll(pattern)].map((m) => m[1]);
}

const CATEGORY_IDS = ["loans", "mortgage", "auto", "student", "business", "debt", "interest"];

const calcSlugs = extractSlugs("src/data/calculators.ts", /slug: "([^"]+)"/g);
const guideSlugs = extractSlugs("src/data/guides.ts", /slug: "([^"]+)"/g);
const glossarySlugs = [
  ...extractSlugs("src/data/glossary.ts", /slug: "([^"]+)"/g),
  ...extractSlugs("src/data/glossary-additions.ts", /term\(\s*\n?\s*"([^"]+)"/g),
];
/** Keep in sync with GUIDES_PER_PAGE in src/components/guides-listing.tsx. */
const GUIDES_PER_PAGE = 6;
const guidePageCount = Math.max(1, Math.ceil(guideSlugs.length / GUIDES_PER_PAGE));
const authorSlugs = extractSlugs("src/data/site.ts", /slug: "([^"]+)"/g);

const entries = [
  { path: "/", changefreq: "weekly", priority: "1.0", lastmod: CONTENT_DATE },
  { path: "/about", changefreq: "monthly", priority: "0.6", lastmod: LEGAL_DATE },
  { path: "/privacy", changefreq: "monthly", priority: "0.3", lastmod: LEGAL_DATE },
  { path: "/terms", changefreq: "monthly", priority: "0.3", lastmod: LEGAL_DATE },
  { path: "/contact", changefreq: "monthly", priority: "0.4", lastmod: LEGAL_DATE },
  { path: "/disclaimer", changefreq: "monthly", priority: "0.3", lastmod: LEGAL_DATE },
  { path: "/affiliate-disclosure", changefreq: "monthly", priority: "0.3", lastmod: LEGAL_DATE },
  { path: "/calculators", changefreq: "weekly", priority: "0.9", lastmod: CONTENT_DATE },
  ...CATEGORY_IDS.map((id) => ({
    path: `/calculators/${id}`,
    changefreq: "weekly",
    priority: "0.85",
    lastmod: CONTENT_DATE,
  })),
  ...calcSlugs.map((slug) => ({
    path: `/calculators/${slug}`,
    changefreq: "monthly",
    priority: "0.8",
    lastmod: CALC_DATE,
  })),
  { path: "/guides", changefreq: "weekly", priority: "0.8", lastmod: GUIDES_DATE },
  ...Array.from({ length: guidePageCount - 1 }, (_, i) => ({
    path: `/guides/page/${i + 2}`,
    changefreq: "weekly",
    priority: "0.5",
    lastmod: GUIDES_DATE,
  })),
  ...guideSlugs.map((slug) => ({
    path: `/guides/${slug}`,
    changefreq: "monthly",
    priority: "0.7",
    lastmod: guideUpdated[slug] ?? GUIDES_DATE,
  })),
  { path: "/glossary", changefreq: "weekly", priority: "0.7", lastmod: GLOSSARY_DATE },
  ...glossarySlugs.map((slug) => ({
    path: `/glossary/${slug}`,
    changefreq: "monthly",
    priority: "0.6",
    lastmod: GLOSSARY_DATE,
  })),
  { path: "/authors", changefreq: "monthly", priority: "0.5", lastmod: LEGAL_DATE },
  ...authorSlugs.map((slug) => ({
    path: `/authors/${slug}`,
    changefreq: "monthly",
    priority: "0.5",
    lastmod: LEGAL_DATE,
  })),
  { path: "/scenarios", changefreq: "weekly", priority: "0.75", lastmod: CONTENT_DATE },
  ...SCENARIO_SLUGS.map((slug) => ({
    path: `/scenarios/${slug}`,
    changefreq: "monthly",
    priority: "0.7",
    lastmod: CALC_DATE,
  })),
];

const urls = entries
  .map(
    (e) => `  <url>
    <loc>${absoluteUrl(e.path)}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`,
  )
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

writeFileSync("public/sitemap.xml", xml);
console.log(`Generated public/sitemap.xml (${entries.length} URLs)`);
