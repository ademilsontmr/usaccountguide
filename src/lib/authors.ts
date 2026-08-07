import { guides } from "@/data/guides";
import type { Author } from "@/data/site";
import { authorBySlug } from "@/data/site";

export function guidesByAuthor(authorSlug: string) {
  return guides.filter((g) => g.author === authorSlug);
}

export function guidesReviewedBy(reviewerSlug: string) {
  return guides.filter((g) => g.reviewer === reviewerSlug);
}

export function authorProfile(authorSlug: string): Author | undefined {
  return authorBySlug(authorSlug);
}
