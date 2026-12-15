const UPDATED = "2026-08-07";

export type GlossarySection = {
  id: string;
  heading: string;
  body: string[];
};

export type GlossaryFAQ = { q: string; a: string };

import type { ChangeNote } from "@/components/editorial-byline";

export type TermDraft = {
  slug: string;
  term: string;
  short: string;
  definition: string;
  category: string;
  related: string[];
  calculators: string[];
  guides?: string[];
  sections: GlossarySection[];
  example: string;
  keyTakeaways: string[];
  faqs: GlossaryFAQ[];
  /** Optional note describing the latest real update, shown under the byline. */
  changeNote?: ChangeNote;
};

export type GlossaryEntry = TermDraft & { updated: string };

export function defineTerm(draft: TermDraft): GlossaryEntry {
  return { ...draft, updated: UPDATED };
}

/** Two-section template for consistent editorial depth. */
export function term(
  slug: string,
  termName: string,
  short: string,
  definition: string,
  category: string,
  related: string[],
  calculators: string[],
  h1: string,
  b1: [string, string],
  h2: string,
  b2: [string, string],
  example: string,
  takeaways: [string, string, string],
  faqs: [GlossaryFAQ, GlossaryFAQ],
  guides?: string[],
): GlossaryEntry {
  const id1 = slug.replace(/-/g, "").slice(0, 12) + "-1";
  const id2 = slug.replace(/-/g, "").slice(0, 12) + "-2";
  return defineTerm({
    slug,
    term: termName,
    short,
    definition,
    category,
    related,
    calculators,
    ...(guides ? { guides } : {}),
    sections: [
      { id: id1, heading: h1, body: b1 },
      { id: id2, heading: h2, body: b2 },
    ],
    example,
    keyTakeaways: takeaways,
    faqs,
  });
}
