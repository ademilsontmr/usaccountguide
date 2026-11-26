import { createFileRoute } from "@tanstack/react-router";
import { ComparisonPageView, comparisonHead } from "@/components/comparison-page";
import { pageBy } from "@/data/comparisons";

const page = pageBy("best-credit-cards", "")!;

export const Route = createFileRoute("/best-credit-cards/")({
  loader: () => ({ head: comparisonHead(page) }),
  head: ({ loaderData }) => loaderData?.head ?? {},
  component: () => <ComparisonPageView page={page} />,
});
