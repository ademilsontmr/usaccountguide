import { readFileSync, writeFileSync } from "node:fs";
import { PRODUCT_INSIGHTS_UPDATED, PRODUCT_INSIGHT_IDS } from "../product-insight-ids.mjs";
import { GLOSSARY_INSIGHT_SLUGS, GLOSSARY_INSIGHTS_UPDATED, GLOSSARY_TERM_UPDATED } from "../glossary-insight-slugs.mjs";

const DOMAIN = "usaccountguide.com";
const LEGAL_DATE = "2026-12-29";
/** Keep in sync with UPDATED in src/routes/disclaimer.tsx. */
const DISCLAIMER_DATE = "2026-08-07";
/** Keep in sync with UPDATED in src/data/comparisons.ts. */
const COMPARISONS_DATE = "2026-12-15";
/** Keep in sync with UPDATED in src/routes/methodology.tsx. */
const METHODOLOGY_DATE = "2026-11-26";
const HOUSE_PAGES_DATE = readFileSync("src/data/payment-pages.ts", "utf8").match(/HOUSE_PAGES_UPDATED = "([\d-]+)"/)[1];
const HELOC_PAGES_DATE = readFileSync("src/data/payment-pages.ts", "utf8").match(/HELOC_PAGES_UPDATED = "([\d-]+)"/)[1];
const CARD_PAGES_DATE = readFileSync("src/data/payment-pages.ts", "utf8").match(/CARD_PAGES_UPDATED = "([\d-]+)"/)[1];
const PAYMENT_PAGES_DATE = readFileSync("src/data/payment-pages.ts", "utf8").match(/PAYMENT_PAGES_UPDATED = "([\d-]+)"/)[1];
/** The /payments hub itself did not change with the per-amount insights. */
const PAYMENTS_HUB_DATE = "2026-12-29";
const SALARY_PAGES_DATE = readFileSync("src/data/payment-pages.ts", "utf8").match(/SALARY_PAGES_UPDATED = "([\d-]+)"/)[1];

/** Read `const UPDATED = "YYYY-MM-DD"` from a data file so sitemap lastmod matches on-page dates. */
function readUpdated(file) {
  const match = readFileSync(file, "utf8").match(/const UPDATED = "(\d{4}-\d{2}-\d{2})"/);
  if (!match) throw new Error(`UPDATED constant not found in ${file}`);
  return match[1];
}

const CALC_DATE = readUpdated("src/data/calculators.ts");

/** Calculators with a literal `updated: "YYYY-MM-DD"` override the shared UPDATED date. */
const calcUpdated = Object.fromEntries(
  readFileSync("src/data/calculators.ts", "utf8")
    .split(/\n  \{\n/)
    .map((block) => [block.match(/slug: "([^"]+-calculator)"/)?.[1], block.match(/updated: "(\d{4}-\d{2}-\d{2})"/)?.[1]])
    .filter(([slug, date]) => slug && date),
);
const GLOSSARY_BASE_DATE = readUpdated("src/data/glossary.ts");
/** Terms with computed tables (glossary-insight-slugs.mjs) were updated later than the rest. */
const glossaryEnriched = new Set(GLOSSARY_INSIGHT_SLUGS);
const GLOSSARY_DATE = [GLOSSARY_BASE_DATE, GLOSSARY_INSIGHTS_UPDATED, ...Object.values(GLOSSARY_TERM_UPDATED)].sort().at(-1);

/** Per-guide `updated` dates, paired with slugs in file order. */
const guideUpdated = Object.fromEntries(
  [...readFileSync("src/data/guides.ts", "utf8").matchAll(/slug: "([^"]+)"[\s\S]*?updated: "([^"]+)"/g)].map(
    (m) => [m[1], m[2]],
  ),
);
const GUIDES_DATE = Object.values(guideUpdated).sort().at(-1);
/** Guide categories (/debt): the later of the page's own date and its newest guide, like updatedOf in src/components/guide-category-page.tsx. */
const categorySrc = readFileSync("src/data/guide-categories.ts", "utf8");
const GUIDE_CATEGORIES_DATE = categorySrc.match(/GUIDE_CATEGORIES_UPDATED = "([\d-]+)"/)[1];
const GUIDES_PER_CATEGORY_PAGE = Number(categorySrc.match(/GUIDES_PER_CATEGORY_PAGE = (\d+)/)[1]);
const guideCategoryDates = [
  ...readFileSync("src/data/guides.ts", "utf8").matchAll(/\n    slug: "[^"]+"[\s\S]*?\n    category: "([^"]+)"[\s\S]*?\n    updated: "([^"]+)"/g),
];
const guideCategoryEntries = [...categorySrc.matchAll(/slug: "([^"]+)",\s*name: "([^"]+)"/g)].flatMap(([, slug, name]) => {
  const dates = guideCategoryDates.filter((m) => m[1] === name).map((m) => m[2]);
  const lastmod = [...dates, GUIDE_CATEGORIES_DATE].sort().at(-1);
  const pages = Math.max(1, Math.ceil(dates.length / GUIDES_PER_CATEGORY_PAGE));
  return Array.from({ length: pages }, (_, i) => ({
    path: i ? `/${slug}/page/${i + 1}` : `/${slug}`,
    changefreq: "weekly",
    priority: i ? "0.5" : "0.8",
    lastmod,
  }));
});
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

const CATEGORY_IDS = ["loans", "mortgage", "auto", "student", "business", "debt", "interest", "insurance"];

const calcSlugs = extractSlugs("src/data/calculators.ts", /slug: "([^"]+)"/g);
const guideSlugs = extractSlugs("src/data/guides.ts", /slug: "([^"]+)"/g);
const glossarySlugs = [
  ...extractSlugs("src/data/glossary.ts", /slug: "([^"]+)"/g),
  ...extractSlugs("src/data/glossary-additions.ts", /term\(\s*\n?\s*"([^"]+)"/g),
];
/** Keep in sync with GUIDES_PER_PAGE in src/components/guides-listing.tsx. */
const GUIDES_PER_PAGE = 6;
const guidePageCount = Math.max(1, Math.ceil(guideSlugs.length / GUIDES_PER_PAGE));
const stateSlugs = extractSlugs("src/data/states.ts", /slug: "([^"]+)"/g);
const STATE_DATE = readFileSync("src/data/states.ts", "utf8").match(/updated: "(\d{4}-\d{2}-\d{2})"/)[1];

/** Product pages (picked or with an editorial summary) and institution pages (brands with 2+ products). */
/** Research-dependent comparison pages: published once 3+ products qualify (mirrors comparisons.ts). */
function researchPagePaths() {
  const src = readFileSync("src/data/products.generated.ts", "utf8");
  const all = JSON.parse(src.slice(src.indexOf("= [") + 2, src.lastIndexOf("];") + 1)).filter((p) => p.editorial);
  const has = (p, re) => re.test(p.category ?? "") || (p.rateTable ?? []).some((r) => re.test(r.label));
  const count = (test) => all.filter(test).length;
  const personal = count((p) => p.type === "personal-loan");
  const auto = count((p) => p.type === "auto-loan");
  const mortgage = count((p) => p.type === "mortgage");
  const pages = [
    ["/best-loans", Math.min(personal, 3) + Math.min(auto, 3) + Math.min(mortgage, 3)],
    ["/best-loans/personal-loans", personal],
    ["/best-loans/personal-loans-for-bad-credit", personal],
    ["/best-loans/auto-loans", auto],
    ["/best-loans/used-car-loans", count((p) => p.type === "auto-loan" && has(p, /used/i))],
    ["/best-loans/auto-loan-refinance", count((p) => p.type === "auto-loan" && has(p, /refinanc/i))],
    ["/best-loans/mortgage-lenders", mortgage],
    ["/best-banks/credit-unions", count((p) => p.category === "credit-union" && (p.type === "checking" || p.type === "savings"))],
    ["/best-banks/small-business-banks", count((p) => p.category === "business" && p.type !== "credit-card")],
    ["/best-banks/banks-for-foreigners", count((p) => p.category === "newcomer")],
  ];
  return pages.filter(([, n]) => n >= 3).map(([path]) => path);
}

/** Payment-table pages (/payments/<amount>-<kind>-payment), from the amount lists in src/data/payment-pages.ts. */
function paymentPaths() {
  const src = readFileSync("src/data/payment-pages.ts", "utf8");
  const amounts = (name) => src.match(new RegExp(`${name} = \\[([^\\]]+)\\]`))[1].split(",").map((x) => x.trim()).filter(Boolean);
  return [
    "/payments",
    ...amounts("MORTGAGE_AMOUNTS").map((a) => `/payments/${a}-mortgage-payment`),
    ...amounts("AUTO_AMOUNTS").map((a) => `/payments/${a}-car-loan-payment`),
    ...amounts("PERSONAL_AMOUNTS").map((a) => `/payments/${a}-personal-loan-payment`),
    ...amounts("HOUSE_PRICES").map((a) =>
      a >= 1000000 ? `/payments/mortgage-on-${a / 1000000}-million-house` : `/payments/mortgage-on-${a / 1000}k-house`,
    ),
    ...amounts("SALARY_INCOMES").map((a) => `/payments/how-much-house-can-i-afford-on-${a / 1000}k-salary`),
    ...amounts("HELOC_AMOUNTS").map((a) => `/payments/heloc-payment-on-${a / 1000}k`),
    ...amounts("CARD_BALANCES").map((a) => `/payments/how-long-to-pay-off-${a}-credit-card`),
  ];
}

const LOAN_TYPES = ["personal-loan", "auto-loan", "mortgage"];

/** Keep in sync with PRODUCT_PAGES_UPDATED in src/data/site.ts. */
const PRODUCT_PAGES_DATE = readFileSync("src/data/site.ts", "utf8").match(/PRODUCT_PAGES_UPDATED = "([\d-]+)"/)[1];

/** Mirrors productPageUpdated in src/data/product-pages.ts: the later of the date the product's terms last changed and PRODUCT_PAGES_DATE. */
function productPageDate(p) {
  return p.termsChanged && p.termsChanged > PRODUCT_PAGES_DATE ? p.termsChanged : PRODUCT_PAGES_DATE;
}
/** Mirrors ownPageUpdated in src/data/product-pages.ts. */
const ownPageDate = (p) =>
  [productPageDate(p), PRODUCT_INSIGHT_IDS.includes(p.id) ? PRODUCT_INSIGHTS_UPDATED : ""].sort().at(-1);
const latestDate = (list) => list.map(productPageDate).reduce((a, b) => (b > a ? b : a), PRODUCT_PAGES_DATE);

function productData() {
  const src = readFileSync("src/data/products.generated.ts", "utf8");
  const all = JSON.parse(src.slice(src.indexOf("= [") + 2, src.lastIndexOf("];") + 1));
  const picked = new Set(
    [...readFileSync("src/data/comparison-picks.ts", "utf8").matchAll(/\b(?:p|auto)\(\s*"([a-z0-9-]+)"/g)].map((m) => m[1]),
  );
  const paged = all.filter((p) => picked.has(p.id) || p.editorial);
  const slug = (b) => b.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const byBrand = {};
  for (const p of paged) (byBrand[slug(p.brand)] ??= []).push(p);
  const cards = paged.filter((p) => p.type === "credit-card");
  const loans = paged.filter((p) => LOAN_TYPES.includes(p.type));
  const banks = paged.filter((p) => p.type !== "credit-card" && !LOAN_TYPES.includes(p.type));
  const institutionSlugs = Object.keys(byBrand).filter((s) => byBrand[s].length >= 2);
  return {
    products: [
      { path: "/best-credit-cards/cards", lastmod: latestDate(cards) },
      { path: "/best-banks/accounts", lastmod: latestDate(banks) },
      ...(loans.length ? [{ path: "/best-loans/lenders", lastmod: latestDate(loans) }] : []),
      ...paged.map((p) => ({
        path:
          p.type === "credit-card"
            ? `/best-credit-cards/cards/${p.id}`
            : LOAN_TYPES.includes(p.type)
              ? `/best-loans/lenders/${p.id}`
              : `/best-banks/accounts/${p.id}`,
        lastmod: ownPageDate(p),
      })),
    ],
    institutions: institutionSlugs.map((s) => ({ path: `/institutions/${s}`, lastmod: latestDate(byBrand[s]) })),
    institutionsDate: latestDate(institutionSlugs.flatMap((s) => byBrand[s])),
  };
}
/** Head-to-head pages (/best-credit-cards/compare/<a>-vs-<b>, /best-banks/compare/<a>-vs-<b>), mirrors src/data/versus-pages.ts. */
function versusPaths() {
  const src = readFileSync("src/data/products.generated.ts", "utf8");
  const all = JSON.parse(src.slice(src.indexOf("= [") + 2, src.lastIndexOf("];") + 1));
  const picked = new Set(
    [...readFileSync("src/data/comparison-picks.ts", "utf8").matchAll(/\b(?:p|auto)\(\s*"([a-z0-9-]+)"/g)].map((m) => m[1]),
  );
  const paged = new Map(all.filter((p) => picked.has(p.id) || p.editorial).map((p) => [p.id, p]));
  const pairs = [...readFileSync("src/data/versus-pages.ts", "utf8").matchAll(/\bvs\("([a-z0-9-]+)", "([a-z0-9-]+)"\)/g)];
  const paths = { card: [], bank: [] };
  const used = { card: [], bank: [] };
  for (const [, ida, idb] of pairs) {
    const a = paged.get(ida);
    const b = paged.get(idb);
    if (!a || !b || a.type !== b.type || LOAN_TYPES.includes(a.type)) continue;
    const kind = a.type === "credit-card" ? "card" : "bank";
    used[kind].push(a, b);
    paths[kind].push({ path: `/${kind === "card" ? "best-credit-cards" : "best-banks"}/compare/${ida}-vs-${idb}`, lastmod: latestDate([a, b]) });
  }
  return [
    ...(paths.card.length ? [{ path: "/best-credit-cards/compare", lastmod: latestDate(used.card) }, ...paths.card] : []),
    ...(paths.bank.length ? [{ path: "/best-banks/compare", lastmod: latestDate(used.bank) }, ...paths.bank] : []),
  ];
}
function productPagePaths() {
  const d = productData();
  return [...d.products, ...(d.institutions.length ? [{ path: "/institutions", lastmod: d.institutionsDate }, ...d.institutions] : [])];
}

const entries = [
  { path: "/", changefreq: "weekly", priority: "1.0", lastmod: CONTENT_DATE },
  { path: "/about", changefreq: "monthly", priority: "0.6", lastmod: LEGAL_DATE },
  { path: "/privacy", changefreq: "monthly", priority: "0.3", lastmod: LEGAL_DATE },
  { path: "/terms", changefreq: "monthly", priority: "0.3", lastmod: LEGAL_DATE },
  { path: "/contact", changefreq: "monthly", priority: "0.4", lastmod: LEGAL_DATE },
  { path: "/disclaimer", changefreq: "monthly", priority: "0.3", lastmod: DISCLAIMER_DATE },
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
    lastmod: calcUpdated[slug] ?? CALC_DATE,
  })),
  ...stateSlugs.map((slug) => ({
    path: `/calculators/mortgage-calculator/${slug}`,
    changefreq: "monthly",
    priority: "0.7",
    lastmod: STATE_DATE,
  })),
  ...[
    "/best-banks",
    ...["online-banks", "high-yield-savings-accounts", "checking-accounts", "no-monthly-fee-banks", "online-vs-traditional-banks", "cd-rates", "money-market-accounts", "banking-apps", "student-checking-accounts", "teen-checking-accounts", "international-students"].map((s) => `/best-banks/${s}`),
    "/best-credit-cards",
    ...["cash-back", "travel", "no-annual-fee", "secured", "first-credit-card", "balance-transfer", "airline", "hotel", "business", "everyday-spending", "student-credit-cards"].map((s) => `/best-credit-cards/${s}`),
  ].map((path) => ({ path, changefreq: "weekly", priority: path.split("/").length === 2 ? "0.9" : "0.85", lastmod: COMPARISONS_DATE })),
  ...researchPagePaths().map((path) => ({ path, changefreq: "weekly", priority: "0.8", lastmod: COMPARISONS_DATE })),
  { path: "/how-we-compare", changefreq: "monthly", priority: "0.4", lastmod: LEGAL_DATE },
  { path: "/methodology", changefreq: "monthly", priority: "0.5", lastmod: METHODOLOGY_DATE },
  ...productPagePaths().map(({ path, lastmod }) => ({ path, changefreq: "weekly", priority: "0.7", lastmod })),
  ...versusPaths().map(({ path, lastmod }) => ({ path, changefreq: "weekly", priority: path.endsWith("/compare") ? "0.8" : "0.7", lastmod })),
  { path: "/guides", changefreq: "weekly", priority: "0.8", lastmod: GUIDES_DATE },
  ...Array.from({ length: guidePageCount - 1 }, (_, i) => ({
    path: `/guides/page/${i + 2}`,
    changefreq: "weekly",
    priority: "0.5",
    lastmod: GUIDES_DATE,
  })),
  ...guideCategoryEntries,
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
    lastmod: [glossaryEnriched.has(slug) ? GLOSSARY_INSIGHTS_UPDATED : GLOSSARY_BASE_DATE, GLOSSARY_TERM_UPDATED[slug] ?? ""].sort().at(-1),
  })),
  ...paymentPaths().map((path) => ({
    path,
    changefreq: "monthly",
    priority: path === "/payments" ? "0.8" : "0.75",
    lastmod:
      path === "/payments"
        ? PAYMENTS_HUB_DATE
        : path.endsWith("-credit-card")
        ? CARD_PAGES_DATE
        : path.startsWith("/payments/heloc-payment-on-")
        ? HELOC_PAGES_DATE
        : path.endsWith("-salary")
          ? SALARY_PAGES_DATE
          : path.endsWith("-house")
          ? HOUSE_PAGES_DATE
          : PAYMENT_PAGES_DATE,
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
