import { createFileRoute } from "@tanstack/react-router";
import { ProductDirectoryView, directoryHead } from "@/components/product-directory";

export const Route = createFileRoute("/best-loans/lenders/")({
  head: () => directoryHead("loan"),
  component: () => <ProductDirectoryView kind="loan" />,
});
