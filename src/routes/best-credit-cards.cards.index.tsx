import { createFileRoute } from "@tanstack/react-router";
import { ProductDirectoryView, directoryHead } from "@/components/product-directory";

export const Route = createFileRoute("/best-credit-cards/cards/")({
  loader: () => ({ head: directoryHead("card") }),
  head: ({ loaderData }) => loaderData?.head ?? {},
  component: () => <ProductDirectoryView kind="card" />,
});
