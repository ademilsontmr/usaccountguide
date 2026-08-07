/** Indexable paths for sitemap + post-build prerender (mirrors src/lib/prerender-paths.ts). */
import { readFileSync } from "node:fs";
import { SCENARIO_SLUGS } from "./scenario-slugs.mjs";

const CATEGORY_IDS = ["loans", "mortgage", "auto", "student", "business", "debt", "interest"];

function extractSlugs(file, pattern) {
  return [...readFileSync(file, "utf8").matchAll(pattern)].map((m) => m[1]);
}

const calcSlugs = extractSlugs("src/data/calculators.ts", /slug: "([^"]+)"/g);
const guideSlugs = extractSlugs("src/data/guides.ts", /slug: "([^"]+)"/g);
const glossarySlugs = [
  ...extractSlugs("src/data/glossary.ts", /slug: "([^"]+)"/g),
  ...extractSlugs("src/data/glossary-additions.ts", /term\(\s*\n?\s*"([^"]+)"/g),
];
const authorSlugs = extractSlugs("src/data/site.ts", /slug: "([^"]+)"/g);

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
  "/guides",
  ...guideSlugs.map((slug) => `/guides/${slug}`),
  "/glossary",
  ...glossarySlugs.map((slug) => `/glossary/${slug}`),
  "/authors",
  ...authorSlugs.map((slug) => `/authors/${slug}`),
  "/scenarios",
  ...SCENARIO_SLUGS.map((slug) => `/scenarios/${slug}`),
];
