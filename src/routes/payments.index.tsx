import { createFileRoute } from "@tanstack/react-router";
import { PaymentsHubView, paymentsHubHead } from "@/components/payment-page";

export const Route = createFileRoute("/payments/")({
  loader: () => ({ head: paymentsHubHead() }),
  head: ({ loaderData }) => loaderData?.head ?? {},
  component: PaymentsHubView,
});
