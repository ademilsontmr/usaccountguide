import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { Card } from "@/components/ui/card";
import {
  SCENARIO_KIND_LABELS,
  scenarios,
  scenariosByKind,
  type ScenarioKind,
} from "@/data/scenarios";
import { absoluteUrl, breadcrumbSchema, displayDate, itemListSchema, jsonLdScript, pageSeo, webPageSchema } from "@/lib/seo";

const TITLE = "Loan Payment Scenarios & Examples | LoanWise365";
const DESC =
  "Pre-calculated loan, mortgage, auto and debt payoff scenarios for common US amounts and rates, with monthly payments, total interest and full calculators.";

const UPDATED = "2026-11-26";

export const Route = createFileRoute("/scenarios/")({
  loader: () => ({
    head: {
      ...pageSeo({
        title: TITLE,
        description: DESC,
        path: "/scenarios",
        keywords: [
          "loan payment examples",
          "mortgage payment calculator",
          "personal loan payment",
          "debt payoff timeline",
          "loan payoff examples",
        ],
      }),
      scripts: [
        jsonLdScript([
          webPageSchema({
            path: "/scenarios",
            name: TITLE,
            description: DESC,
            updated: UPDATED,
            type: "CollectionPage",
            mainEntityId: `${absoluteUrl("/scenarios")}#list`,
          }),
          {
            ...itemListSchema(
              "Loan Payment Scenarios",
              scenarios.map((s) => ({ name: s.title, path: `/scenarios/${s.slug}` })),
            ),
            "@id": `${absoluteUrl("/scenarios")}#list`,
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Scenarios", path: "/scenarios" },
          ]),
        ]),
      ],
    },
  }),
  head: ({ loaderData }) => loaderData?.head ?? {},
  component: ScenariosIndex,
});

const KIND_ORDER: ScenarioKind[] = [
  "loan",
  "mortgage",
  "auto",
  "debt",
  "affordability",
  "extra",
];

function ScenariosIndex() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-6xl px-4 py-14">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
          <span className="px-2">/</span>
          <span className="text-foreground">Scenarios</span>
        </nav>

        <h1 className="mt-4 text-4xl">Pre-calculated payment scenarios</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Updated <time dateTime={UPDATED}>{displayDate(UPDATED)}</time>
        </p>
        <p className="mt-3 max-w-3xl text-lg text-muted-foreground">
          {scenarios.length} ready-made examples for the loan amounts, mortgage prices and debt balances
          Americans search most often — each with monthly payment, total interest and a link to the full
          calculator. For every rate and term on one page, see the{" "}
          <a href="/payments/" className="text-accent-foreground hover:underline">
            payment tables by amount
          </a>
          ; for the full monthly cost of a home at a given price, see{" "}
          <a href="/payments/mortgage-on-400k-house/" className="text-accent-foreground hover:underline">
            mortgage by house price
          </a>
          ; for the home price a salary supports, see{" "}
          <a href="/payments/how-much-house-can-i-afford-on-100k-salary/" className="text-accent-foreground hover:underline">
            how much house you can afford by salary
          </a>
          .
        </p>

        {KIND_ORDER.map((kind) => {
          const items = scenariosByKind(kind);
          if (!items.length) return null;
          return (
            <section key={kind} className="mt-12">
              <h2 className="font-display text-2xl">{SCENARIO_KIND_LABELS[kind]}</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((s) => (
                  <Link key={s.slug} to="/scenarios/$slug" params={{ slug: s.slug }}>
                    <Card className="h-full p-4 shadow-card transition-shadow hover:shadow-lift">
                      <p className="font-medium leading-snug">{s.title}</p>
                      <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{s.description}</p>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}

        <p className="mt-12 text-sm text-muted-foreground">
          Need a custom combination?{" "}
          <Link to="/calculators" className="text-accent-foreground hover:underline">
            Browse all calculators
          </Link>
          {" · "}
          <Link to="/guides" className="text-accent-foreground hover:underline">
            Read our guides
          </Link>
        </p>
      </div>
    </SiteShell>
  );
}
