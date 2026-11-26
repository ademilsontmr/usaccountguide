import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { GuidesList, GuidesPagination, guidesForPage, guidesPageCount, sortedGuides } from "@/components/guides-listing";
import { breadcrumbSchema, itemListSchema, jsonLdScript, pageSeo } from "@/lib/seo";

const TITLE = "Financial Guides — Borrowing Explained | LoanWise365";
const DESC =
  "Expert-reviewed guides on loan payments, APR, mortgages, refinancing, debt-to-income, credit scores and debt payoff strategy.";
const KEYWORDS = [
  "financial guides",
  "loan guides",
  "borrowing explained",
  "mortgage guide",
  "debt payoff guide",
  "personal finance education",
];

export const Route = createFileRoute("/guides/")({
  loader: () => ({
    head: {
      ...pageSeo({ title: TITLE, description: DESC, path: "/guides", keywords: KEYWORDS }),
      scripts: [
        jsonLdScript([
          itemListSchema(
            "Financial guides",
            guidesForPage(1).map((g) => ({ name: g.title, path: `/guides/${g.slug}` })),
          ),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
          ]),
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
      <div className="mx-auto max-w-5xl px-4 py-14">
        <h1 className="text-4xl">Financial guides</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{DESC}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          {sortedGuides.length} guides · written and reviewed by our credentialed specialists
          {guidesPageCount > 1 ? ` · Page 1 of ${guidesPageCount}` : ""}
        </p>
        <GuidesList page={1} />
        <GuidesPagination page={1} />
      </div>
    </SiteShell>
  );
}
