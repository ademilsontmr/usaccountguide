import type { Calculator } from "@/data/calculators";

const GLOSSARY_LINK = /\[\[[^\]|]+\|\/glossary\/([^\]]+)\]\]/g;

export function extractGlossarySlugs(...texts: string[]): string[] {
  const seen = new Set<string>();
  const slugs: string[] = [];

  for (const text of texts) {
    for (const match of text.matchAll(GLOSSARY_LINK)) {
      const slug = match[1]!;
      if (!seen.has(slug)) {
        seen.add(slug);
        slugs.push(slug);
      }
    }
  }

  return slugs;
}

export function glossarySlugsFromCalculator(calc: Calculator): string[] {
  return extractGlossarySlugs(
    calc.formulaNote,
    calc.example,
    ...calc.howItWorks,
    ...calc.pros,
    ...calc.cons,
    ...calc.faqs.flatMap((f) => [f.q, f.a]),
  );
}
