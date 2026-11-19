import { calculators, categories } from "../data/calculators";
import { guides } from "../data/guides";
import { glossary } from "../data/glossary";
import { authors } from "../data/site";
import { paymentPages } from "../data/payment-pages";
import { getScenarioPaths } from "../data/scenarios";
import { states } from "../data/states";
import { comparisonPages, comparisonPath } from "../data/comparisons";
import { institutions, pagedProducts, productKind, productPath } from "../data/product-pages";
import { guidesPageCount } from "../components/guides-listing";

/** All indexable paths — prerendered at build time (scripts/prerender-static.mjs). */
export function getPrerenderPaths(): string[] {
  return [
    "/",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/disclaimer",
    "/affiliate-disclosure",
    "/calculators",
    ...categories.map((c) => `/calculators/${c.id}`),
    ...calculators.map((c) => `/calculators/${c.slug}`),
    ...states.map((s) => `/calculators/mortgage-calculator/${s.slug}`),
    ...comparisonPages.map(comparisonPath),
    "/how-we-compare",
    "/best-credit-cards/cards",
    ...(pagedProducts.some((p) => productKind(p) === "loan") ? ["/best-loans/lenders"] : []),
    "/best-banks/accounts",
    ...pagedProducts.map(productPath),
    "/institutions",
    ...institutions.map((g) => `/institutions/${g.slug}`),
    "/guides",
    ...Array.from({ length: guidesPageCount - 1 }, (_, i) => `/guides/page/${i + 2}`),
    ...guides.map((g) => `/guides/${g.slug}`),
    "/glossary",
    ...glossary.map((g) => `/glossary/${g.slug}`),
    "/authors",
    ...authors.map((a) => `/authors/${a.slug}`),
    "/payments",
    ...paymentPages.map((p) => `/payments/${p.slug}`),
    "/scenarios",
    ...getScenarioPaths(),
  ];
}
