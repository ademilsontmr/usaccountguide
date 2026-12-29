import { createFileRoute, notFound } from "@tanstack/react-router";
import {
  findCategoryPage,
  guideCategoryHead,
  GuideCategoryPage,
} from "@/components/guide-category-page";
import { NOT_FOUND_SEO } from "@/lib/seo";

/** Later pages of a category (/credit/page/2/). They exist only once it passes GUIDES_PER_CATEGORY_PAGE guides. */
export const Route = createFileRoute("/$category/page/$page")({
  loader: ({ params }) => {
    const found = findCategoryPage(params.category, params.page);
    if (!found) throw notFound();
    return { ...found, head: guideCategoryHead(found.slug, found.page) };
  },
  head: ({ loaderData }) => loaderData?.head ?? NOT_FOUND_SEO,
  component: CategoryRoute,
});

function CategoryRoute() {
  const { slug, page } = Route.useLoaderData();
  return <GuideCategoryPage slug={slug} page={page} />;
}
