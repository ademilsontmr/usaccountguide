import { calculators } from "@/data/calculators";
import { glossary } from "@/data/glossary";
import { guides } from "@/data/guides";
import type { Author } from "@/data/site";
import { authorBySlug, calculatorReviewerSlug, glossaryReviewerSlug } from "@/data/site";

const byNewest = <T extends { updated: string }>(a: T, b: T) => b.updated.localeCompare(a.updated);

export function guidesByAuthor(authorSlug: string) {
  return guides.filter((g) => g.author === authorSlug).sort(byNewest);
}

export function guidesReviewedBy(reviewerSlug: string) {
  return guides.filter((g) => g.reviewer === reviewerSlug).sort(byNewest);
}

export function calculatorsReviewedBy(reviewerSlug: string) {
  return calculators.filter((c) => calculatorReviewerSlug(c.category) === reviewerSlug);
}

export function glossaryReviewedBy(reviewerSlug: string) {
  return glossary
    .filter((t) => glossaryReviewerSlug(t.category) === reviewerSlug)
    .sort((a, b) => a.term.localeCompare(b.term, "en"));
}

/** Counts shown on the experts index and profile pages. */
export function authorContributions(authorSlug: string) {
  return {
    written: guidesByAuthor(authorSlug).length,
    reviewed: guidesReviewedBy(authorSlug).length,
    calculators: calculatorsReviewedBy(authorSlug).length,
    glossary: glossaryReviewedBy(authorSlug).length,
  };
}

export function authorProfile(authorSlug: string): Author | undefined {
  return authorBySlug(authorSlug);
}
