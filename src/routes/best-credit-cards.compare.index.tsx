import { createFileRoute } from "@tanstack/react-router";
import { VersusIndexView, versusIndexHead } from "@/components/versus-page";

export const Route = createFileRoute("/best-credit-cards/compare/")({
  loader: () => ({ head: versusIndexHead("card") }),
  head: ({ loaderData }) => loaderData?.head ?? {},
  component: () => <VersusIndexView kind="card" />,
});
