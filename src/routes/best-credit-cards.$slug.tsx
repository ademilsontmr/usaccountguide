import { createFileRoute, notFound } from "@tanstack/react-router";
import { ComparisonPageView, comparisonHead } from "@/components/comparison-page";
import { pageBy } from "@/data/comparisons";
import { NOT_FOUND_SEO } from "@/lib/seo";

export const Route = createFileRoute("/best-credit-cards/$slug")({
  loader: ({ params }) => {
    const page = params.slug ? pageBy("best-credit-cards", params.slug) : undefined;
    if (!page) throw notFound();
    return { slug: params.slug, head: comparisonHead(page) };
  },
  head: ({ loaderData }) => loaderData?.head ?? NOT_FOUND_SEO,
  component: ComparisonRoute,
});

function ComparisonRoute() {
  const { slug } = Route.useParams();
  const page = pageBy("best-credit-cards", slug);
  return page ? <ComparisonPageView page={page} /> : null;
}
