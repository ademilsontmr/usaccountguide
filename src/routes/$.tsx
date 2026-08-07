import { createFileRoute } from "@tanstack/react-router";
import { NOT_FOUND_SEO } from "@/lib/seo";
import { NotFoundPage } from "@/components/not-found-page";

export const Route = createFileRoute("/$")({
  head: () => NOT_FOUND_SEO,
  component: NotFoundPage,
});
