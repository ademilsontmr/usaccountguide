/**
 * Copy each "best" comparison page's on-page date into the sitemap, and do the
 * same for the calculator hub and category pages, whose dates come from the
 * calculators they list rather than from the site-wide content date.
 *
 * A comparison page's date depends on which products it picks and whether any
 * of their terms changed (comparisonUpdated in src/components/comparison-page.tsx),
 * which generate-sitemap.mjs cannot work out before the build. Run after
 * prerender-static.mjs: reads dateModified from each prerendered page and writes
 * it as <lastmod> in public/sitemap.xml and .output/public/sitemap.xml.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const SITEMAPS = ["public/sitemap.xml", ".output/public/sitemap.xml"];
/** Hubs (/best-banks), comparison pages (/best-banks/cd-rates); not product, directory or versus pages. */
const COMPARISON = /^\/best-(?:banks|credit-cards|loans)(?:\/(?!accounts\/|cards\/|lenders\/|compare\/)[a-z0-9-]+)?\/$/;
/** /calculators and its category pages (/calculators/mortgage), not single calculators. */
const CALC_HUB = /^\/calculators(?:\/(?![a-z0-9-]+-calculator\/)[a-z0-9-]+)?\/$/;

let updated = 0;
let checked = 0;
const sitemap = readFileSync(SITEMAPS[0], "utf8").replace(
  /<loc>https:\/\/[^/]+(\/[^<]*)<\/loc>(\s*)<lastmod>([^<]+)<\/lastmod>/g,
  (whole, path, gap, lastmod) => {
    if (!COMPARISON.test(path) && !CALC_HUB.test(path)) return whole;
    const file = `.output/public${path}index.html`;
    if (!existsSync(file)) throw new Error(`Prerendered page missing: ${file}`);
    const date = /"dateModified":"(\d{4}-\d{2}-\d{2}[^"]*)"/
      .exec(readFileSync(file, "utf8"))?.[1]
      // Dates without a known time are pinned to noon in the page (src/lib/seo.ts).
      .replace(/T12:00:00-0[45]:00$/, "");
    if (!date) throw new Error(`No dateModified in ${file}`);
    checked++;
    if (date === lastmod) return whole;
    updated++;
    return whole.replace(`<lastmod>${lastmod}</lastmod>`, `<lastmod>${date}</lastmod>`);
  },
);

for (const file of SITEMAPS) if (existsSync(file)) writeFileSync(file, sitemap);
console.log(`Sitemap dates: ${checked} comparison and calculator hub pages checked, ${updated} lastmod updated.`);
