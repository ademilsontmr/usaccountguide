import { createFileRoute } from "@tanstack/react-router";
import { ProductDirectoryView, directoryHead } from "@/components/product-directory";

export const Route = createFileRoute("/best-banks/accounts/")({
  head: () => directoryHead("bank"),
  component: () => <ProductDirectoryView kind="bank" />,
});
