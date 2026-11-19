import { createFileRoute } from "@tanstack/react-router";
import { PaymentsHubView, paymentsHubHead } from "@/components/payment-page";

export const Route = createFileRoute("/payments/")({
  head: () => paymentsHubHead(),
  component: PaymentsHubView,
});
