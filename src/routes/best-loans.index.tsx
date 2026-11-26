import { createFileRoute, notFound } from "@tanstack/react-router";
import { ComparisonPageView, comparisonHead } from "@/components/comparison-page";
import { pageBy } from "@/data/comparisons";
import { NOT_FOUND_SEO } from "@/lib/seo";

export const Route = createFileRoute("/best-loans/")({
  loader: () => {
    const page = pageBy("best-loans", "");
    if (!page) throw notFound();
    return { head: comparisonHead(page) };
  },
  head: ({ loaderData }) => loaderData?.head ?? NOT_FOUND_SEO,
  component: LoansHub,
});

function LoansHub() {
  const page = pageBy("best-loans", "");
  return page ? <ComparisonPageView page={page} /> : null;
}
