import { createFileRoute, notFound } from "@tanstack/react-router";
import { InstitutionPageView, institutionHead } from "@/components/institution-page";
import { institutionBySlug } from "@/data/product-pages";
import { NOT_FOUND_SEO } from "@/lib/seo";

export const Route = createFileRoute("/institutions/$slug")({
  loader: ({ params }) => {
    const group = institutionBySlug(params.slug);
    if (!group) throw notFound();
    return { slug: params.slug, head: institutionHead(group) };
  },
  head: ({ loaderData }) => loaderData?.head ?? NOT_FOUND_SEO,
  component: InstitutionRoute,
});

function InstitutionRoute() {
  const { slug } = Route.useParams();
  const group = institutionBySlug(slug);
  return group ? <InstitutionPageView group={group} /> : null;
}
