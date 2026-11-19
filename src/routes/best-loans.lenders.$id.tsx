import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProductPageView, productHead } from "@/components/product-page";
import { pagedProductById, productKind } from "@/data/product-pages";
import { NOT_FOUND_SEO } from "@/lib/seo";

export const Route = createFileRoute("/best-loans/lenders/$id")({
  loader: ({ params }) => {
    const product = pagedProductById(params.id);
    if (!product || productKind(product) !== "loan") throw notFound();
    return { id: product.id };
  },
  head: ({ loaderData }) => {
    const product = loaderData ? pagedProductById(loaderData.id) : undefined;
    return product ? productHead(product) : NOT_FOUND_SEO;
  },
  component: LenderRoute,
});

function LenderRoute() {
  const { id } = Route.useParams();
  const product = pagedProductById(id);
  return product ? <ProductPageView product={product} /> : null;
}
