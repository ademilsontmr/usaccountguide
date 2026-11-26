import { createFileRoute } from "@tanstack/react-router";
import { ProductDirectoryView, directoryHead } from "@/components/product-directory";

export const Route = createFileRoute("/best-banks/accounts/")({
  loader: () => ({ head: directoryHead("bank") }),
  head: ({ loaderData }) => loaderData?.head ?? {},
  component: () => <ProductDirectoryView kind="bank" />,
});
