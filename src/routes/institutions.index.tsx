import { createFileRoute } from "@tanstack/react-router";
import { InstitutionsIndexView, institutionsIndexHead } from "@/components/institution-page";

export const Route = createFileRoute("/institutions/")({
  head: () => institutionsIndexHead(),
  component: InstitutionsIndexView,
});
