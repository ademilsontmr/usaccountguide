import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { Card } from "@/components/ui/card";
import { calculators, categories, calculatorsByCategory } from "@/data/calculators";

const TITLE = "All Loan & Financial Calculators — LoanWise365";
const DESC =
  "Browse every LoanWise365 calculator: loans, mortgages, auto finance, student debt, business lending, debt payoff and interest.";

export const Route = createFileRoute("/calculators/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/calculators" },
    ],
    links: [{ rel: "canonical", href: "/calculators" }],
  }),
  component: Page,
});

function Page() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-6xl px-4 py-14">
        <h1 className="text-4xl">All calculators</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          {calculators.length} free calculators with live results, full amortization schedules, CSV export and published
          formulas.
        </p>
        {categories.map((cat) => (
          <section key={cat.id} className="mt-12">
            <h2 className="font-display text-2xl">{cat.name}</h2>
            <p className="text-sm text-muted-foreground">{cat.blurb}</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {calculatorsByCategory(cat.id).map((c) => (
                <Link key={c.slug} to="/calculators/$slug" params={{ slug: c.slug }}>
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