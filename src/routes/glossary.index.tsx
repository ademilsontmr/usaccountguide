import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { GlossaryIndexView } from "@/components/glossary-index-view";
import { SiteShell } from "@/components/site-shell";
import { glossary } from "@/data/glossary";
import { absoluteUrl, breadcrumbSchema, displayDate, jsonLdScript, latestDate, pageSeo, webPageSchema } from "@/lib/seo";
import { PageBreadcrumb } from "@/components/page-breadcrumb";

const TITLE = "Financial Glossary: Loan & Credit Terms | USAccountGuide";
const DESC =
  "In-depth definitions of borrowing terms: APR, APY, PMI, LTV, DTI, amortization and more — with examples, FAQs and calculator links.";
const KEYWORDS = [
  "financial glossary",
  "loan terms",
  "credit definitions",
  "APR definition",
  "mortgage glossary",
  "borrowing terminology",
];

const UPDATED = latestDate(glossary.map((g) => g.updated));
const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "Glossary", path: "/glossary" },
];

const glossarySearchSchema = z.object({
  q: z.string().optional(),
});

export const Route = createFileRoute("/glossary/")({
  validateSearch: glossarySearchSchema,
  loader: () => ({
    head: {
      ...pageSeo({ title: TITLE, description: DESC, path: "/glossary", keywords: KEYWORDS }),
      scripts: [
        jsonLdScript([
          webPageSchema({
            path: "/glossary",
            name: TITLE,
            description: DESC,
            updated: UPDATED,
            type: "CollectionPage",
            mainEntityId: `${absoluteUrl("/glossary")}#terms`,
          }),
          breadcrumbSchema(CRUMBS),
          {
            "@context": "https://schema.org",
            "@type": "DefinedTermSet",
            "@id": `${absoluteUrl("/glossary")}#terms`,
            name: "USAccountGuide Financial Glossary",
            description: DESC,
            url: absoluteUrl("/glossary"),
            hasDefinedTerm: glossary.map((g) => ({
              "@type": "DefinedTerm",
              "@id": `${absoluteUrl(`/glossary/${g.slug}`)}#term`,
              name: g.term,
              description: g.definition,
              url: absoluteUrl(`/glossary/${g.slug}`),
            })),
          },
        ]),
      ],
    },
  }),
  head: ({ loaderData }) => loaderData?.head ?? {},
  component: GlossaryIndex,
});

function GlossaryIndex() {
  const { q } = Route.useSearch();

  return (
    <SiteShell>
      <div className="mx-auto max-w-6xl px-4 py-14">
        <PageBreadcrumb items={CRUMBS} />
        <h1 className="mt-4 text-4xl">Financial glossary</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">{DESC}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          {glossary.length} terms · Sourced definitions · Updated <time dateTime={UPDATED}>{displayDate(UPDATED)}</time>
        </p>

        <div className="mt-8">
          <GlossaryIndexView initialQuery={q ?? ""} />
        </div>
      </div>
    </SiteShell>
  );
}
