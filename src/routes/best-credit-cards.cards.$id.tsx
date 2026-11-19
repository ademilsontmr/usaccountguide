import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProductPageView, productHead } from "@/components/product-page";
import { isCardProduct, pagedProductById } from "@/data/product-pages";
import { NOT_FOUND_SEO } from "@/lib/seo";

const wantCard = true;

export const Route = createFileRoute("/best-credit-cards/cards/$id")({
  loader: ({ params }) => {
    const product = pagedProductById(params.id);
    if (!product || isCardProduct(product) !== wantCard) throw notFound();
    return { id: product.id };
  },
  head: ({ loaderData }) => {
    const product = loaderData ? pagedProductById(loaderData.id) : undefined;
    return product ? productHead(product) : NOT_FOUND_SEO;
  },
  component: ProductRoute,
});

function ProductRoute() {
  const { id } = Route.useParams();
  const product = pagedProductById(id);
  return product ? <ProductPageView product={product} /> : null;
}
