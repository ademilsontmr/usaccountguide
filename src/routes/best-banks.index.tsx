import { createFileRoute } from "@tanstack/react-router";
import { ComparisonPageView, comparisonHead } from "@/components/comparison-page";
import { pageBy } from "@/data/comparisons";

const page = pageBy("best-banks", "")!;

export const Route = createFileRoute("/best-banks/")({
  head: () => comparisonHead(page),
  component: () => <ComparisonPageView page={page} />,
});
