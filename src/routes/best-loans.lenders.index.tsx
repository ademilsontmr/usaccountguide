import { createFileRoute } from "@tanstack/react-router";
import { ProductDirectoryView, directoryHead } from "@/components/product-directory";

export const Route = createFileRoute("/best-loans/lenders/")({
  loader: () => ({ head: directoryHead("loan") }),
  head: ({ loaderData }) => loaderData?.head ?? {},
  component: () => <ProductDirectoryView kind="loan" />,
});
