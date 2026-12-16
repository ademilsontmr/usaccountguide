import { createFileRoute } from "@tanstack/react-router";
import { VersusIndexView, versusIndexHead } from "@/components/versus-page";

export const Route = createFileRoute("/best-banks/compare/")({
  loader: () => ({ head: versusIndexHead("bank") }),
  head: ({ loaderData }) => loaderData?.head ?? {},
  component: () => <VersusIndexView kind="bank" />,
});
