import { createFileRoute, notFound } from "@tanstack/react-router";
import { ComparisonPageView, comparisonHead } from "@/components/comparison-page";
import { pageBy } from "@/data/comparisons";
import { NOT_FOUND_SEO } from "@/lib/seo";

export const Route = createFileRoute("/best-loans/")({
  loader: () => {
    if (!pageBy("best-loans", "")) throw notFound();
    return {};
  },
  head: () => {
    const page = pageBy("best-loans", "");
    return page ? comparisonHead(page) : NOT_FOUND_SEO;
  },
  component: LoansHub,
});

function LoansHub() {
  const page = pageBy("best-loans", "");
  return page ? <ComparisonPageView page={page} /> : null;
}
