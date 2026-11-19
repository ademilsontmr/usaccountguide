import { createFileRoute } from "@tanstack/react-router";
import { ProductDirectoryView, directoryHead } from "@/components/product-directory";

export const Route = createFileRoute("/best-credit-cards/cards/")({
  head: () => directoryHead("card"),
  component: () => <ProductDirectoryView kind="card" />,
});
