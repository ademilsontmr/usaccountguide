import { createFileRoute } from "@tanstack/react-router";
import { ComparisonPageView, comparisonHead } from "@/components/comparison-page";
import { pageBy } from "@/data/comparisons";

const page = pageBy("best-credit-cards", "")!;

export const Route = createFileRoute("/best-credit-cards/")({
  head: () => comparisonHead(page),
  component: () => <ComparisonPageView page={page} />,
});
