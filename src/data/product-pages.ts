import { COMPARISON_PICKS } from "@/data/comparison-picks";
import { comparisonPages } from "@/data/comparisons";
import type { ComparisonPage, FinancialProduct, ProductPick } from "@/data/product-types";
import { products } from "@/data/products.generated";
import { PRODUCT_PAGES_UPDATED } from "@/data/site";
import { PRODUCT_INSIGHTS_UPDATED, PRODUCT_INSIGHT_IDS } from "../../product-insight-ids.mjs";

const pickedIds = new Set(Object.values(COMPARISON_PICKS).flatMap((list) => list.map((p) => p.productId)));

/** Products with a page of their own: anything we pick or have an editorial summary for. */
export const pagedProducts: FinancialProduct[] = products.filter((p) => pickedIds.has(p.id) || p.editorial);

/**
 * Unambiguous product name for titles and headings: drops parenthetical
 * aliases and prefixes the brand when the product name doesn't include it
 * ("Online Savings Account" → "Marcus Online Savings Account").
 */
export function displayName(p: Pick<FinancialProduct, "product" | "brand">) {
  const name = p.product.replace(/\s*\(.*\)\s*$/, "");
  const words = p.brand.split(/\s+/).filter((w) => w.length >= 3 && !/^(bank|credit|union|the)$/i.test(w));
  return words.some((w) => name.toLowerCase().includes(w.toLowerCase())) ? name : `${p.brand} ${name}`;
}

export const isCardProduct = (p: Pick<FinancialProduct, "type">) => p.type === "credit-card";

export type ProductKind = "card" | "bank" | "loan";

const LOAN_TYPES: FinancialProduct["type"][] = ["personal-loan", "auto-loan", "mortgage"];

export const productKind = (p: Pick<FinancialProduct, "type">): ProductKind =>
  isCardProduct(p) ? "card" : LOAN_TYPES.includes(p.type) ? "loan" : "bank";

/** Where each kind of product lives and how we name it. */
export const KIND = {
  card: { hub: "best-credit-cards", base: "/best-credit-cards/cards", noun: "card", plural: "credit cards", label: "Best Credit Cards" },
  bank: { hub: "best-banks", base: "/best-banks/accounts", noun: "account", plural: "bank accounts", label: "Best Banks" },
  loan: { hub: "best-loans", base: "/best-loans/lenders", noun: "loan", plural: "loans", label: "Best Loans" },
} as const;

/** /best-credit-cards/cards/<id>, /best-banks/accounts/<id> or /best-loans/lenders/<id> (no trailing slash). */
export const productPath = (p: Pick<FinancialProduct, "id" | "type">) => `${KIND[productKind(p)].base}/${p.id}`;

export const productsOfKind = (kind: ProductKind) => pagedProducts.filter((p) => productKind(p) === kind);

export const pagedProductById = (id: string) => pagedProducts.find((p) => p.id === id);

/** Comparison pages that feature a product, with the pick text used there (hub pages first). */
export function featuredIn(productId: string): { page: ComparisonPage; pick: ProductPick }[] {
  return comparisonPages
    .map((page) => {
      const key = page.slug || page.hub;
      const pick = (COMPARISON_PICKS[key] ?? []).find((p) => p.productId === productId);
      return pick ? { page, pick } : null;
    })
    .filter((x): x is { page: ComparisonPage; pick: ProductPick } => Boolean(x))
    .sort((a, b) => Number(Boolean(a.page.slug)) - Number(Boolean(b.page.slug)));
}

/** Other picked products of the same type from the same institution or category. */
export function similarProducts(product: FinancialProduct, limit = 4) {
  // Circular neighbours in a list of same-type products grouped by category: the nearest
  // ones share the category, and every product (even one alone in its category) is linked
  // from the pages next to it instead of every page linking to the first few.
  const ring = pagedProducts
    .filter((p) => p.type === product.type)
    .sort((a, b) => (a.category ?? "").localeCompare(b.category ?? ""));
  const i = ring.findIndex((p) => p.id === product.id);
  const out: FinancialProduct[] = [];
  for (let step = 1; step < ring.length && out.length < limit; step++) {
    const offset = step % 2 ? Math.ceil(step / 2) : -Math.ceil(step / 2);
    const p = ring[(((i + offset) % ring.length) + ring.length) % ring.length];
    if (p && p.id !== product.id && !out.includes(p)) out.push(p);
  }
  return out;
}

export const allProducts = products;

/* ------------------------------ Institutions ------------------------------ */

export const brandSlug = (brand: string) =>
  brand
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export interface InstitutionGroup {
  slug: string;
  brand: string;
  accounts: FinancialProduct[];
  cards: FinancialProduct[];
  loans: FinancialProduct[];
}

const GROUP_KEY = { card: "cards", bank: "accounts", loan: "loans" } as const;

/** Brands with at least two covered products get an institution page. */
export const institutions: InstitutionGroup[] = Object.values(
  pagedProducts.reduce<Record<string, InstitutionGroup>>((acc, p) => {
    const slug = brandSlug(p.brand);
    const group = (acc[slug] ??= { slug, brand: p.brand, accounts: [], cards: [], loans: [] });
    group[GROUP_KEY[productKind(p)]].push(p);
    return acc;
  }, {}),
)
  .filter((g) => g.accounts.length + g.cards.length + g.loans.length >= 2)
  .sort((a, b) => a.brand.localeCompare(b.brand));

export const institutionBySlug = (slug: string) => institutions.find((g) => g.slug === slug);

export const institutionFor = (p: Pick<FinancialProduct, "brand">) => institutionBySlug(brandSlug(p.brand));

export { PRODUCT_PAGES_UPDATED } from "@/data/site";

/** ISO date (YYYY-MM-DD) a product's terms were checked, from asOf ("2026-12-21 (checked)"); null for free-text notes. */
export function productCheckedDate(p: Pick<FinancialProduct, "asOf">): string | null {
  return /^(\d{4}-\d{2}-\d{2})\b/.exec(p.asOf.trim())?.[1] ?? null;
}

/**
 * Date a product page was last updated: the day its published terms last
 * actually changed (termsChanged), or the date the product pages were last
 * rebuilt, whichever is later. A re-check that finds no change leaves the date;
 * the check itself is shown separately (productCheckedDate). Keep in sync with productPageDate in scripts/generate-sitemap.mjs.
 */
export function productPageUpdated(p: Pick<FinancialProduct, "termsChanged">): string {
  return p.termsChanged && p.termsChanged > PRODUCT_PAGES_UPDATED ? p.termsChanged : PRODUCT_PAGES_UPDATED;
}

const withInsights = new Set<string>(PRODUCT_INSIGHT_IDS);

/** Date shown on the product's own page: also moves when its computed tables were added. Mirrored in scripts/generate-sitemap.mjs. */
export function ownPageUpdated(p: Pick<FinancialProduct, "id" | "termsChanged">): string {
  const terms = productPageUpdated(p);
  return withInsights.has(p.id) && PRODUCT_INSIGHTS_UPDATED > terms ? PRODUCT_INSIGHTS_UPDATED : terms;
}

/** Latest page date among several products, for listings and comparisons that show them. */
export function latestProductUpdated(list: Pick<FinancialProduct, "termsChanged">[]): string {
  return list.reduce((max, p) => {
    const d = productPageUpdated(p);
    return d > max ? d : max;
  }, PRODUCT_PAGES_UPDATED);
}

const AS_OF_DATE = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

/** Reader-facing "as of" text: "2026-12-15 (checked)" becomes "December 15, 2026"; other notes pass through. */
export function asOfLabel(asOf: string): string {
  const m = /^(\d{4}-\d{2}-\d{2})(?: \((?:checked|attempted)\))?$/.exec(asOf.trim());
  return m ? AS_OF_DATE.format(new Date(`${m[1]}T00:00:00Z`)) : asOf;
}

/** End a sentence with a period unless the text already ends in punctuation. */
export function sentence(text: string): string {
  const t = text.trim();
  return /[.!?…]$/.test(t) ? t : `${t}.`;
}
