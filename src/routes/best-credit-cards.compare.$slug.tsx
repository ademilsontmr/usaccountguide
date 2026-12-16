import { createFileRoute, notFound } from "@tanstack/react-router";
import { VersusPageView, versusHead } from "@/components/versus-page";
import { versusBySlug } from "@/data/versus-pages";
import { NOT_FOUND_SEO } from "@/lib/seo";

export const Route = createFileRoute("/best-credit-cards/compare/$slug")({
  loader: ({ params }) => {
    const v = versusBySlug("card", params.slug);
    if (!v) throw notFound();
    return { slug: v.slug, head: versusHead(v) };
  },
  head: ({ loaderData }) => loaderData?.head ?? NOT_FOUND_SEO,
  component: VersusRoute,
});

function VersusRoute() {
  const { slug } = Route.useParams();
  const v = versusBySlug("card", slug);
  return v ? <VersusPageView v={v} /> : null;
}
