import { createFileRoute, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { GuidesList, GuidesPagination, guidesForPage, guidesPageCount, sortedGuides } from "@/components/guides-listing";
import { breadcrumbSchema, itemListSchema, jsonLdScript, NOT_FOUND_SEO, pageSeo } from "@/lib/seo";

/** Paginated guide archive: /guides/page/2/ onwards. Page 1 lives at /guides/. */
export const Route = createFileRoute("/guides/page/$page")({
  loader: ({ params }) => {
    const loaderData = loadData(params);
    return { ...loaderData, head: buildHead(loaderData, params) };
  },
  head: ({ loaderData }) => loaderData?.head ?? NOT_FOUND_SEO,
  component: GuidesPage,
});

function loadData(params: { page: string }) {
  const page = Number(params.page);
  if (
    !Number.isInteger(page) ||
    page < 2 ||
    page > guidesPageCount ||
    String(page) !== params.page
  ) {
    throw notFound();
  }
  return { page };
}

function buildHead(loaderData: ReturnType<typeof loadData>, params: { page: string }) {
  const { page } = loaderData;
  const path = `/guides/page/${page}`;
  return {
    ...pageSeo({
      title: `Financial Guides — Page ${page} of ${guidesPageCount} | LoanWise365`,
      description: `Page ${page} of our expert-reviewed borrowing guides: mortgages, refinancing, loan payments, debt-to-income and debt payoff strategy.`,
      path,
    }),
    scripts: [
      jsonLdScript([
        itemListSchema(
          `Financial guides — page ${page}`,
          guidesForPage(page).map((g) => ({ name: g.title, path: `/guides/${g.slug}` })),
        ),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: `Page ${page}`, path },
        ]),
      ]),
    ],
  };
}

function GuidesPage() {
  const { page } = Route.useLoaderData();
  return (
    <SiteShell>
      <div className="mx-auto max-w-5xl px-4 py-14">
        <h1 className="text-4xl">Financial guides — page {page}</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {sortedGuides.length} guides · Page {page} of {guidesPageCount}
        </p>
        <GuidesList page={page} />
        <GuidesPagination page={page} />
      </div>
    </SiteShell>
  );
}
