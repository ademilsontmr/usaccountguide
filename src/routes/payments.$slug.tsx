import { createFileRoute, notFound } from "@tanstack/react-router";
import { PaymentPageView, paymentHead } from "@/components/payment-page";
import { buildPaymentPage, paymentPageBySlug } from "@/data/payment-pages";
import { NOT_FOUND_SEO } from "@/lib/seo";

export const Route = createFileRoute("/payments/$slug")({
  loader: ({ params }) => {
    if (!paymentPageBySlug(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData }) => {
    const page = loaderData ? paymentPageBySlug(loaderData.slug) : undefined;
    return page ? paymentHead(buildPaymentPage(page)) : NOT_FOUND_SEO;
  },
  component: PaymentRoute,
});

function PaymentRoute() {
  const { slug } = Route.useParams();
  const page = paymentPageBySlug(slug);
  return page ? <PaymentPageView data={buildPaymentPage(page)} /> : null;
}
