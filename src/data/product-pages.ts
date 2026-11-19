import { COMPARISON_PICKS } from "@/data/comparison-picks";
import { comparisonPages } from "@/data/comparisons";
import type { ComparisonPage, FinancialProduct, ProductPick } from "@/data/product-types";
import { productById, products } from "@/data/products.generated";

/** Only products we actually pick get their own page. */
export const pagedProducts: FinancialProduct[] = [
  ...new Set(Object.values(COMPARISON_PICKS).flatMap((list) => list.map((p) => p.productId))),
]
  .map((id) => productById(id))
  .filter((p): p is FinancialProduct => Boolean(p));

/** Short brand from the institution, e.g. "Marcus", "Synchrony", "CIT", "American Express". */
function brandOf(institution: string) {
  const consumerBrand = institution.match(/\(([A-Z]\w+)\s+by\s+/)?.[1]; // "(Marcus by Goldman Sachs)", not "(issued by …)"
  if (consumerBrand) return consumerBrand;
  return institution
    .replace(/\s*\(.*\)/, "")
    .replace(/,?\s*(N\.A\.|SSB)\.?$/i, "")
    .replace(/\s+(National\s+)?Bank\b.*$/i, "")
    .replace(/,\s*$/, "")
    .trim();
}

/**
 * Unambiguous product name for titles and headings: drops parenthetical
 * aliases and prefixes the brand when the product name doesn't include it
 * ("Online Savings Account" → "Marcus Online Savings Account").
 */
export function displayName(p: Pick<FinancialProduct, "product" | "institution">) {
  const name = p.product.replace(/\s*\(.*\)\s*$/, "");
  const brand = brandOf(p.institution);
  const words = brand.split(/\s+/).filter((w) => w.length >= 3);
  return words.some((w) => name.toLowerCase().includes(w.toLowerCase())) ? name : `${brand} ${name}`;
}

export const isCardProduct = (p: Pick<FinancialProduct, "type">) => p.type === "credit-card";

/** /best-credit-cards/cards/<id> or /best-banks/accounts/<id> (no trailing slash). */
export const productPath = (p: Pick<FinancialProduct, "id" | "type">) =>
  isCardProduct(p) ? `/best-credit-cards/cards/${p.id}` : `/best-banks/accounts/${p.id}`;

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
  return pagedProducts
    .filter((p) => p.id !== product.id && p.type === product.type)
    .sort(
      (a, b) =>
        Number(b.category === product.category) - Number(a.category === product.category) ||
        Number(b.institution === product.institution) - Number(a.institution === product.institution),
    )
    .slice(0, limit);
}

export const allProducts = products;
