import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { GuidesList, GuidesPagination, GuideTopics, guidesForPage, guidesPageCount, sortedGuides } from "@/components/guides-listing";
import { absoluteUrl, breadcrumbSchema, displayDate, itemListSchema, jsonLdScript, latestDate, pageSeo, webPageSchema } from "@/lib/seo";
import { PageBreadcrumb } from "@/components/page-breadcrumb";

const TITLE = "Financial Guides — Borrowing Explained | USAccountGuide";
const DESC =
  "Plain-English guides on loan payments, APR, mortgages, refinancing, debt-to-income, credit scores and debt payoff strategy.";
const KEYWORDS = [
  "financial guides",
  "loan guides",
  "borrowing explained",
  "mortgage guide",
  "debt payoff guide",
  "personal finance education",
];

const UPDATED = latestDate(sortedGuides.map((g) => g.updated));
const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "Guides", path: "/guides" },
];

export const Route = createFileRoute("/guides/")({
  loader: () => ({
    head: {
      ...pageSeo({ title: TITLE, description: DESC, path: "/guides", keywords: KEYWORDS }),
      scripts: [
        jsonLdScript([
          webPageSchema({
            path: "/guides",
            name: TITLE,
            description: DESC,
            updated: UPDATED,
            type: "CollectionPage",
            mainEntityId: `${absoluteUrl("/guides")}#list`,
          }),
          {
            ...itemListSchema(
              "Financial guides",
              guidesForPage(1).map((g) => ({ name: g.title, path: `/guides/${g.slug}` })),
            ),
            "@id": `${absoluteUrl("/guides")}#list`,
          },
          breadcrumbSchema(CRUMBS),
        ]),
      ],
    },
  }),
  head: ({ loaderData }) => loaderData?.head ?? {},
  component: GuidesIndex,
});

function GuidesIndex() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-7xl px-4 py-14">
        <PageBreadcrumb items={CRUMBS} />
        <h1 className="mt-4 text-4xl">Financial guides</h1>
        <p className="subtitle mt-3 max-w-2xl text-lg text-muted-foreground">{DESC}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          {sortedGuides.length} guides · written by the USAccountGuide Editorial Team
          {guidesPageCount > 1 ? ` · Page 1 of ${guidesPageCount}` : ""} · Updated{" "}
          <time dateTime={UPDATED}>{displayDate(UPDATED)}</time>
        </p>
        <GuideTopics />
        <GuidesList page={1} />
        <GuidesPagination page={1} />
      </div>
    </SiteShell>
  );
}
