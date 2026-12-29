import { calculators, categories } from "../data/calculators";
import { GUIDES_PER_CATEGORY_PAGE, guideCategories } from "../data/guide-categories";
import { guides } from "../data/guides";
import { glossary } from "../data/glossary";
import {
  CARD_BALANCES,
  cardSlug,
  HELOC_AMOUNTS,
  helocSlug,
  HOUSE_PRICES,
  houseSlug,
  paymentPages,
  SALARY_INCOMES,
  salarySlug,
} from "../data/payment-pages";
import { states } from "../data/states";
import { comparisonPages, comparisonPath } from "../data/comparisons";
import { institutions, pagedProducts, productKind, productPath } from "../data/product-pages";
import { guidesPageCount } from "../components/guides-listing";
import { VERSUS_BASE, versusPages, versusPath } from "../data/versus-pages";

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
    "/methodology",
    "/best-credit-cards/cards",
    ...(pagedProducts.some((p) => productKind(p) === "loan") ? ["/best-loans/lenders"] : []),
    "/best-banks/accounts",
    ...pagedProducts.map(productPath),
    ...Object.values(VERSUS_BASE),
    ...versusPages.map(versusPath),
    "/institutions",
    ...institutions.map((g) => `/institutions/${g.slug}`),
    "/guides",
    ...Array.from({ length: guidesPageCount - 1 }, (_, i) => `/guides/page/${i + 2}`),
    ...guideCategories.flatMap((c) => {
      const total = guides.filter((g) => g.category === c.name).length;
      const pages = Math.ceil(total / GUIDES_PER_CATEGORY_PAGE);
      return [
        `/${c.slug}`,
        ...Array.from({ length: Math.max(0, pages - 1) }, (_, i) => `/${c.slug}/page/${i + 2}`),
      ];
    }),
    ...guides.map((g) => `/guides/${g.slug}`),
    "/glossary",
    ...glossary.map((g) => `/glossary/${g.slug}`),
    "/payments",
    ...paymentPages.map((p) => `/payments/${p.slug}`),
    ...HOUSE_PRICES.map((p) => `/payments/${houseSlug(p)}`),
    ...SALARY_INCOMES.map((i) => `/payments/${salarySlug(i)}`),
    ...HELOC_AMOUNTS.map((a) => `/payments/${helocSlug(a)}`),
    ...CARD_BALANCES.map((b) => `/payments/${cardSlug(b)}`),
  ];
}
