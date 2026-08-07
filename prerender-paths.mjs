/**
 * Reference list of all indexable paths (mirrors src/lib/prerender-paths.ts).
 * Not wired to vite.config — prerender is incompatible with Nitro cloudflare-module.
 * SSR (defaultSsr: true) serves crawler-visible HTML instead.
 */
import { readFileSync } from "node:fs";

const CATEGORY_IDS = ["loans", "mortgage", "auto", "student", "business", "debt", "interest"];

function extractSlugs(file, pattern) {
  return [...readFileSync(file, "utf8").matchAll(pattern)].map((m) => m[1]);
}

const calcSlugs = extractSlugs("src/data/calculators.ts", /slug: "([^"]+)"/g);
const guideSlugs = extractSlugs("src/data/guides.ts", /slug: "([^"]+)"/g);
const glossarySlugs = extractSlugs("src/data/glossary.ts", /slug: "([^"]+)"/g);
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
];
