import { createFileRoute, notFound } from "@tanstack/react-router";
import {
  findCategoryPage,
  guideCategoryHead,
  GuideCategoryPage,
} from "@/components/guide-category-page";
import { NOT_FOUND_SEO } from "@/lib/seo";

/** Guide category pages: /debt/, /credit/, /mortgages/. Any other single word stays a 404. */
export const Route = createFileRoute("/$category/")({
  loader: ({ params }) => {
    const found = findCategoryPage(params.category);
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
