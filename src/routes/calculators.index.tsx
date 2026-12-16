import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { Card } from "@/components/ui/card";
import { calculators, categories, calculatorsByCategory } from "@/data/calculators";
import { absoluteUrl, breadcrumbSchema, displayDate, itemListSchema, jsonLdScript, latestDate, pageSeo, webPageSchema } from "@/lib/seo";
import { PageBreadcrumb } from "@/components/page-breadcrumb";

const TITLE = "All Loan & Financial Calculators — USAccountGuide";
const DESC =
  "Browse every USAccountGuide calculator: loans, mortgages, auto finance, student debt, business lending, debt payoff and interest.";
const KEYWORDS = [
  "loan calculators",
  "financial calculators",
  "free calculators",
  "mortgage calculator",
  "debt calculator",
  "borrowing tools",
];

const UPDATED = latestDate(calculators.map((c) => c.updated));
const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "Calculators", path: "/calculators" },
];

export const Route = createFileRoute("/calculators/")({
  loader: () => ({
    head: {
      ...pageSeo({ title: TITLE, description: DESC, path: "/calculators", keywords: KEYWORDS }),
      scripts: [
        jsonLdScript([
          webPageSchema({
            path: "/calculators",
            name: TITLE,
            description: DESC,
            updated: UPDATED,
            type: "CollectionPage",
            mainEntityId: `${absoluteUrl("/calculators")}#list`,
          }),
          breadcrumbSchema(CRUMBS),
          {
            ...itemListSchema(
              "USAccountGuide Calculators",
              calculators.map((c) => ({ name: c.name, path: `/calculators/${c.slug}` })),
            ),
            "@id": `${absoluteUrl("/calculators")}#list`,
          },
        ]),
      ],
    },
  }),
  head: ({ loaderData }) => loaderData?.head ?? {},
  component: Page,
});

function Page() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-7xl px-4 py-14">
        <PageBreadcrumb items={CRUMBS} />
        <h1 className="mt-4 text-4xl">All calculators</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          {calculators.length} free calculators with live results, full amortization schedules, CSV export and published
          formulas.
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Updated <time dateTime={UPDATED}>{displayDate(UPDATED)}</time>
        </p>
        {categories.map((cat) => (
          <section key={cat.id} className="mt-12">
            <h2 className="font-display text-2xl">
              <Link to="/calculators/$slug/" params={{ slug: cat.id }} className="hover:text-accent-foreground">
                {cat.name}
              </Link>
            </h2>
            <p className="text-sm text-muted-foreground">{cat.blurb}</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {calculatorsByCategory(cat.id).map((c) => (
                <Link key={c.slug} to="/calculators/$slug/" params={{ slug: c.slug }}>
                  <Card className="h-full p-5 shadow-card transition-shadow hover:shadow-lift">
                    <h3 className="font-medium">{c.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{c.tagline}</p>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </SiteShell>
  );
}
