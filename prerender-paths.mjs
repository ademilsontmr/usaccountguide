/** Indexable paths for sitemap + post-build prerender (mirrors src/lib/prerender-paths.ts). */
import { readFileSync } from "node:fs";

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
/** Guide categories, one page each at the root (/debt), split when it has many guides (/debt/page/2). */
const categorySrc = readFileSync("src/data/guide-categories.ts", "utf8");
const GUIDES_PER_CATEGORY_PAGE = Number(categorySrc.match(/GUIDES_PER_CATEGORY_PAGE = (\d+)/)[1]);
const guideCategoryNames = extractSlugs("src/data/guides.ts", /\n    category: "([^"]+)"/g);
const guideCategoryPaths = [...categorySrc.matchAll(/slug: "([^"]+)",\s*name: "([^"]+)"/g)].flatMap(([, slug, name]) => {
  const pages = Math.ceil(guideCategoryNames.filter((n) => n === name).length / GUIDES_PER_CATEGORY_PAGE);
  return [`/${slug}`, ...Array.from({ length: Math.max(0, pages - 1) }, (_, i) => `/${slug}/page/${i + 2}`)];
});
const guidePagePaths = Array.from(
  { length: Math.max(0, Math.ceil(guideSlugs.length / GUIDES_PER_PAGE) - 1) },
  (_, i) => `/guides/page/${i + 2}`,
);
const stateSlugs = extractSlugs("src/data/states.ts", /slug: "([^"]+)"/g);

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

function productData() {
  const src = readFileSync("src/data/products.generated.ts", "utf8");
  const all = JSON.parse(src.slice(src.indexOf("= [") + 2, src.lastIndexOf("];") + 1));
  const picked = new Set(
    [...readFileSync("src/data/comparison-picks.ts", "utf8").matchAll(/\b(?:p|auto)\(\s*"([a-z0-9-]+)"/g)].map((m) => m[1]),
  );
  const paged = all.filter((p) => picked.has(p.id) || p.editorial);
  const slug = (b) => b.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const counts = {};
  for (const p of paged) counts[slug(p.brand)] = (counts[slug(p.brand)] ?? 0) + 1;
  return {
    products: [
      "/best-credit-cards/cards",
      "/best-banks/accounts",
      ...(paged.some((p) => LOAN_TYPES.includes(p.type)) ? ["/best-loans/lenders"] : []),
      ...paged.map((p) =>
        p.type === "credit-card"
          ? `/best-credit-cards/cards/${p.id}`
          : LOAN_TYPES.includes(p.type)
            ? `/best-loans/lenders/${p.id}`
            : `/best-banks/accounts/${p.id}`,
      ),
    ],
    institutions: Object.keys(counts).filter((s) => counts[s] >= 2).map((s) => `/institutions/${s}`),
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
  for (const [, ida, idb] of pairs) {
    const a = paged.get(ida);
    const b = paged.get(idb);
    if (!a || !b || a.type !== b.type || LOAN_TYPES.includes(a.type)) continue;
    const kind = a.type === "credit-card" ? "card" : "bank";
    paths[kind].push(`/${kind === "card" ? "best-credit-cards" : "best-banks"}/compare/${ida}-vs-${idb}`);
  }
  return [
    ...(paths.card.length ? ["/best-credit-cards/compare", ...paths.card] : []),
    ...(paths.bank.length ? ["/best-banks/compare", ...paths.bank] : []),
  ];
}
function productPagePaths() {
  const d = productData();
  return [...d.products, ...(d.institutions.length ? ["/institutions", ...d.institutions] : [])];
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
  ...["online-banks", "high-yield-savings-accounts", "checking-accounts", "no-monthly-fee-banks", "online-vs-traditional-banks", "cd-rates", "money-market-accounts", "banking-apps", "student-checking-accounts", "teen-checking-accounts", "international-students"].map((s) => `/best-banks/${s}`),
  "/best-credit-cards",
  ...["cash-back", "travel", "no-annual-fee", "secured", "first-credit-card", "balance-transfer", "airline", "hotel", "business", "everyday-spending", "student-credit-cards"].map((s) => `/best-credit-cards/${s}`),
  ...researchPagePaths(),
  "/how-we-compare",
  "/methodology",
  ...productPagePaths(),
  ...versusPaths(),
  "/guides",
  ...guidePagePaths,
  ...guideCategoryPaths,
  ...guideSlugs.map((slug) => `/guides/${slug}`),
  "/glossary",
  ...glossarySlugs.map((slug) => `/glossary/${slug}`),
  ...paymentPaths(),
];
