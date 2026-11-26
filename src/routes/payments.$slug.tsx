import { createFileRoute, notFound } from "@tanstack/react-router";
import { PaymentPageView, paymentHead } from "@/components/payment-page";
import { buildPaymentPage, paymentPageBySlug } from "@/data/payment-pages";
import { buildHousePage, housePageBySlug } from "@/data/house-pages";
import { buildSalaryPage, salaryPageBySlug } from "@/data/salary-pages";
import { buildHelocPage, helocPageBySlug } from "@/data/heloc-pages";
import { buildCardPage, cardPageBySlug } from "@/data/card-pages";
import { NOT_FOUND_SEO } from "@/lib/seo";

export const Route = createFileRoute("/payments/$slug")({
  loader: ({ params }) => {
    const data = pageData(params.slug);
    if (!data) throw notFound();
    return { slug: params.slug, head: paymentHead(data) };
  },
  head: ({ loaderData }) => loaderData?.head ?? NOT_FOUND_SEO,
  component: PaymentRoute,
});

function PaymentRoute() {
  const { slug } = Route.useParams();
  const data = pageData(slug);
  return data ? <PaymentPageView data={data} /> : null;
}

function pageData(slug: string) {
  const page = paymentPageBySlug(slug);
  if (page) return buildPaymentPage(page);
  const house = housePageBySlug(slug);
  if (house) return buildHousePage(house.slug, house.price);
  const salary = salaryPageBySlug(slug);
  if (salary) return buildSalaryPage(salary.slug, salary.income);
  const heloc = helocPageBySlug(slug);
  if (heloc) return buildHelocPage(heloc.slug, heloc.amount);
  const card = cardPageBySlug(slug);
  return card ? buildCardPage(card.slug, card.balance) : undefined;
}
