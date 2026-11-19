import { createFileRoute, notFound } from "@tanstack/react-router";
import { InstitutionPageView, institutionHead } from "@/components/institution-page";
import { institutionBySlug } from "@/data/product-pages";
import { NOT_FOUND_SEO } from "@/lib/seo";

export const Route = createFileRoute("/institutions/$slug")({
  loader: ({ params }) => {
    if (!institutionBySlug(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData }) => {
    const group = loaderData ? institutionBySlug(loaderData.slug) : undefined;
    return group ? institutionHead(group) : NOT_FOUND_SEO;
  },
  component: InstitutionRoute,
});

function InstitutionRoute() {
  const { slug } = Route.useParams();
  const group = institutionBySlug(slug);
  return group ? <InstitutionPageView group={group} /> : null;
}
