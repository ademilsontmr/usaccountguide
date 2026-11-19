/** Indexable paths for sitemap + post-build prerender (mirrors src/lib/prerender-paths.ts). */
import { readFileSync } from "node:fs";
import { SCENARIO_SLUGS } from "./scenario-slugs.mjs";

const CATEGORY_IDS = ["loans", "mortgage", "auto", "student", "business", "debt", "interest", "insurance"];

function extractSlugs(file, pattern) {
  return [...readFileSync(file, "utf8").matchAll(pattern)].map((m) => m[1]);
}

const calcSlugs = extractSlugs("src/data/calculators.ts", /slug: "([^"]+)"/g);
const guideSlugs = extractSlugs("src/data/guides.ts", /slug: "([^"]+)"/g);
const glossarySlugs = [
  ...extractSlugs("src/data/glossary.ts", /slug: "([^"]+)"/g),
  ...extractSlugs("src/data/glossary-additions.ts", /term\(\s*\n?\s*"([^"]+)"/g),
];
/** Keep in sync with GUIDES_PER_PAGE in src/components/guides-listing.tsx. */
const GUIDES_PER_PAGE = 6;
const guidePagePaths = Array.from(
  { length: Math.max(0, Math.ceil(guideSlugs.length / GUIDES_PER_PAGE) - 1) },
  (_, i) => `/guides/page/${i + 2}`,
);
const stateSlugs = extractSlugs("src/data/states.ts", /slug: "([^"]+)"/g);
const authorSlugs = extractSlugs("src/data/site.ts", /slug: "([^"]+)"/g);

/** Product pages: every product picked in src/data/comparison-picks.ts, routed by type. */
function productPagePaths() {
  const picked = new Set(
    [...readFileSync("src/data/comparison-picks.ts", "utf8").matchAll(/\bp\(\s*"([a-z0-9-]+)"/g)].map((m) => m[1]),
  );
  const types = Object.fromEntries(
    [...readFileSync("src/data/products.generated.ts", "utf8").matchAll(/"id": "([^"]+)",[\s\S]*?"type": "([^"]+)"/g)].map(
      (m) => [m[1], m[2]],
    ),
  );
  return [...picked]
    .filter((id) => types[id])
    .map((id) => (types[id] === "credit-card" ? `/best-credit-cards/cards/${id}` : `/best-banks/accounts/${id}`));
}

export const PRERENDER_PATHS = [
  "/",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/disclaimer",
  "/affiliate-disclosure",
  "/calculators",
  ...CATEGORY_IDS.map((id) => `/calculators/${id}`),
  ...calcSlugs.map((slug) => `/calculators/${slug}`),
  ...stateSlugs.map((slug) => `/calculators/mortgage-calculator/${slug}`),
  "/best-banks",
  ...["online-banks", "high-yield-savings-accounts", "checking-accounts", "no-monthly-fee-banks", "online-vs-traditional-banks"].map((s) => `/best-banks/${s}`),
  "/best-credit-cards",
  ...["cash-back", "travel", "no-annual-fee", "secured", "first-credit-card"].map((s) => `/best-credit-cards/${s}`),
  "/how-we-compare",
  ...productPagePaths(),
  "/guides",
  ...guidePagePaths,
  ...guideSlugs.map((slug) => `/guides/${slug}`),
  "/glossary",
  ...glossarySlugs.map((slug) => `/glossary/${slug}`),
  "/authors",
  ...authorSlugs.map((slug) => `/authors/${slug}`),
  "/scenarios",
  ...SCENARIO_SLUGS.map((slug) => `/scenarios/${slug}`),
];
