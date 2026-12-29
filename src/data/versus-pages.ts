/**
 * Head-to-head pages: one product against another of the same type, e.g.
 * /best-credit-cards/compare/chase-sapphire-preferred-vs-capital-one-venture.
 *
 * Only matchups people actually weigh against each other are listed (no
 * every-pair-of-everything pages). Each pair is written as vs("<id>", "<id>")
 * on one line: prerender-paths.mjs and scripts/generate-sitemap.mjs read the
 * pairs from this file with a regex. A pair whose products are missing, have
 * no page of their own or are of different types is skipped.
 */
import type { FinancialProduct } from "@/data/product-types";
import { pagedProductById, productKind, type ProductKind } from "@/data/product-pages";

type Pair = readonly [string, string];
const vs = (a: string, b: string): Pair => [a, b];

const CARD_PAIRS: Pair[] = [
  // Travel
  vs("chase-sapphire-preferred", "capital-one-venture"),
  vs("chase-sapphire-preferred", "chase-sapphire-reserve"),
  vs("chase-sapphire-preferred", "amex-gold"),
  vs("chase-sapphire-preferred", "citi-strata-premier"),
  vs("chase-sapphire-reserve", "amex-platinum"),
  vs("chase-sapphire-reserve", "capital-one-venture-x"),
  vs("capital-one-venture-x", "amex-platinum"),
  vs("capital-one-venture", "capital-one-venture-x"),
  vs("capital-one-ventureone", "bofa-travel-rewards"),
  vs("wells-fargo-autograph", "bofa-travel-rewards"),
  // Cash back
  vs("citi-double-cash", "wells-fargo-active-cash"),
  vs("chase-freedom-unlimited", "citi-double-cash"),
  vs("chase-freedom-unlimited", "chase-freedom-flex"),
  vs("capital-one-quicksilver", "wells-fargo-active-cash"),
  vs("discover-it-cash-back", "chase-freedom-flex"),
  vs("amex-blue-cash-preferred", "amex-blue-cash-everyday"),
  vs("capital-one-savor-cash-rewards", "amex-blue-cash-preferred"),
  // Balance transfer
  vs("wells-fargo-reflect-card", "citi-simplicity-card"),
  vs("citi-diamond-preferred-card", "bankamericard-credit-card"),
  // Building credit
  vs("capital-one-platinum-secured", "chime-card-secured"),
  vs("discover-it-student-cash-back", "capital-one-savor-student"),
  // Airline and hotel
  vs("delta-skymiles-gold-amex", "chase-united-explorer"),
  vs("amex-hilton-honors", "amex-hilton-honors-surpass"),
  vs("chase-marriott-bonvoy-boundless", "chase-world-of-hyatt"),
  // Business
  vs("chase-ink-business-unlimited", "capital-one-spark-cash-plus"),
  vs("amex-blue-business-plus", "chase-ink-business-unlimited"),
];

const BANK_PAIRS: Pair[] = [
  // Savings
  vs("ally-online-savings", "marcus-online-savings"),
  vs("marcus-online-savings", "amex-high-yield-savings"),
  vs("ally-online-savings", "capital-one-360-performance-savings"),
  vs("synchrony-high-yield-savings", "marcus-online-savings"),
  vs("sofi-checking-and-savings", "ally-online-savings"),
  vs("capital-one-360-performance-savings", "amex-high-yield-savings"),
  vs("cit-platinum-savings", "synchrony-high-yield-savings"),
  vs("barclays-online-savings", "ally-online-savings"),
  // CDs
  vs("ally-high-yield-cd", "marcus-high-yield-cd"),
  // Checking
  vs("chase-total-checking", "wells-fargo-everyday-checking"),
  vs("pnc-virtual-wallet", "chase-total-checking"),
  vs("capital-one-360-checking", "ally-spending-account"),
  vs("sofi-checking", "capital-one-360-checking"),
  vs("schwab-bank-investor-checking", "capital-one-360-checking"),
  vs("citi-access-checking", "chase-total-checking"),
  vs("chime-checking-account", "varo-bank-account"),
  vs("chime-checking-account", "current-account"),
  // Business checking
  vs("chase-business-complete-banking", "bank-of-america-business-advantage-fundamentals"),
  vs("bluevine-business-checking", "novo-business-checking"),
];

export type VersusKind = Extract<ProductKind, "card" | "bank">;

export interface VersusPage {
  kind: VersusKind;
  slug: string;
  a: FinancialProduct;
  b: FinancialProduct;
}

/** Where head-to-head pages of each kind live (no trailing slash). */
export const VERSUS_BASE: Record<VersusKind, string> = {
  card: "/best-credit-cards/compare",
  bank: "/best-banks/compare",
};

export const versusSlug = (a: Pick<FinancialProduct, "id">, b: Pick<FinancialProduct, "id">) =>
  `${a.id}-vs-${b.id}`;

function resolve(kind: VersusKind, pairs: Pair[]): VersusPage[] {
  return pairs.flatMap(([ida, idb]) => {
    const a = pagedProductById(ida);
    const b = pagedProductById(idb);
    if (!a || !b || a.type !== b.type || productKind(a) !== kind) return [];
    return [{ kind, slug: versusSlug(a, b), a, b }];
  });
}

export const versusPages: VersusPage[] = [
  ...resolve("card", CARD_PAIRS),
  ...resolve("bank", BANK_PAIRS),
];

export const versusPath = (v: Pick<VersusPage, "kind" | "slug">) =>
  `${VERSUS_BASE[v.kind]}/${v.slug}`;

export const versusOfKind = (kind: VersusKind) => versusPages.filter((v) => v.kind === kind);

export const versusBySlug = (kind: VersusKind, slug: string) =>
  versusPages.find((v) => v.kind === kind && v.slug === slug);

/** Head-to-head pages that include a product, for links from its own page. */
export const versusFor = (productId: string) =>
  versusPages.filter((v) => v.a.id === productId || v.b.id === productId);

/**
 * Other head-to-head pages worth reading after this one: first those that share a product,
 * then the next ones of the same product type (the list wraps around, so every page gets links).
 */
export function relatedVersus(v: VersusPage, limit = 6): VersusPage[] {
  const all = versusOfKind(v.kind);
  const at = all.findIndex((o) => o.slug === v.slug);
  const others = [...all.slice(at + 1), ...all.slice(0, at)];
  const shares = (o: VersusPage) => [o.a.id, o.b.id].some((id) => id === v.a.id || id === v.b.id);
  return [
    ...others.filter(shares),
    ...others.filter((o) => !shares(o) && o.a.type === v.a.type),
  ].slice(0, limit);
}
