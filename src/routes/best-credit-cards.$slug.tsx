import { createFileRoute, notFound } from "@tanstack/react-router";
import { ComparisonPageView, comparisonHead } from "@/components/comparison-page";
import { pageBy } from "@/data/comparisons";
import { NOT_FOUND_SEO } from "@/lib/seo";

export const Route = createFileRoute("/best-credit-cards/$slug")({
  loader: ({ params }) => {
    if (!params.slug || !pageBy("best-credit-cards", params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData }) => {
    const page = loaderData ? pageBy("best-credit-cards", loaderData.slug) : undefined;
    return page ? comparisonHead(page) : NOT_FOUND_SEO;
  },
  component: ComparisonRoute,
});

function ComparisonRoute() {
  const { slug } = Route.useParams();
  const page = pageBy("best-credit-cards", slug);
  return page ? <ComparisonPageView page={page} /> : null;
}
