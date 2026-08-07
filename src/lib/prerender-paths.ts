import { calculators } from "../data/calculators";
import { guides } from "../data/guides";
import { authors } from "../data/site";

/** Paths to prerender at build time — high-traffic static and linked content pages. */
export function getPrerenderPaths(): string[] {
  const highTrafficCalculators = calculators.filter((c) => c.featured || c.trending);

  return [
    "/",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/calculators",
    "/guides",
    "/glossary",
    ...highTrafficCalculators.map((c) => `/calculators/${c.slug}`),
    ...guides.map((g) => `/guides/${g.slug}`),
    ...authors.map((a) => `/authors/${a.slug}`),
  ];
}
