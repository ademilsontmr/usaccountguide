import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RichListItem, RichParagraph } from "@/components/rich-text";
import type { Scenario } from "@/data/scenarios";
import { InsightTableView } from "@/components/insight-table";
import {
  absoluteUrl,
  authorPersonSchema,
  breadcrumbSchema,
  faqPageSchema,
  fitDescription,
  fitTitle,
  jsonLdScript,
  NOT_FOUND_SEO,
  organizationRef,
  pageSeo,
  webPageSchema,
} from "@/lib/seo";
import { authorBySlug, calculatorReviewerSlug } from "@/data/site";
import { SourcesList } from "@/components/sources-list";
import { sourcesForCalculator } from "@/data/sources";
import { AUTO_AMOUNTS, MORTGAGE_AMOUNTS, PERSONAL_AMOUNTS } from "@/data/payment-pages";

export const Route = createFileRoute("/scenarios/$slug")({
  // Data modules are imported dynamically: the prerendered HTML carries the computed
  // result, so a first visit never downloads every calculator, guide and glossary term.
  loader: async ({ params }) => {
    const data = await loadData(params);
    return { ...data, head: buildHead(data, params) };
  },
  head: ({ loaderData }) => loaderData?.head ?? NOT_FOUND_SEO,
  component: ScenarioPage,
});

async function loadData(params: { slug: string }) {
  const [{ computeScenario, scenarioBySlug, scenarioSeoTitle }, { scenarioInsights }, { guideBySlug }, { glossaryBySlug }] =
    await Promise.all([
      import("@/data/scenarios"),
      import("@/data/scenario-insights"),
      import("@/data/guides"),
      import("@/data/glossary"),
    ]);
  const result = computeScenario(params.slug);
  if (!result) throw notFound();
  const { scenario, calc, output } = result;
  const primaryMetric = output.metrics.find((m) => m.emphasis)?.value ?? output.metrics[0]?.value;
  const insights = scenarioInsights(scenario);
  return {
    scenario,
    seoTitle: scenarioSeoTitle(scenario, primaryMetric),
    calc: { slug: calc.slug, name: calc.name, category: calc.category, updated: calc.updated },
    // The schedule is not shown on scenario pages; keep the serialized data small.
    output: { metrics: output.metrics, note: output.note },
    insights,
    faqs: [...insights.faqs, ...scenario.faqs],
    terms: scenario.terms.map((t) => ({ slug: t, term: glossaryBySlug(t)?.term ?? t })),
    guides: scenario.guides.map((g) => ({ slug: g, title: guideBySlug(g)?.title ?? g })),
    related: scenario.related.flatMap((r) => {
      const other = scenarioBySlug(r);
      return other ? [{ slug: r, title: other.title }] : [];
    }),
  };
}

function buildHead(
  data: {
    scenario: Scenario;
    seoTitle: string;
    calc: { category: string; updated: string };
    faqs: { q: string; a: string }[];
  },
  params: { slug: string },
) {
  const path = `/scenarios/${params.slug}`;
  const { scenario } = data;
  const loaderData = { ...scenario, seoTitle: data.seoTitle };
  const reviewer = authorBySlug(calculatorReviewerSlug(data.calc.category))!;

  return {
    ...pageSeo({
      title: fitTitle(
        `${loaderData.seoTitle} | LoanWise365`,
        loaderData.seoTitle,
        `${loaderData.title} | LoanWise365`,
        loaderData.title,
      ),
      description: fitDescription(
        loaderData.description,
        "Monthly payment, total interest and payoff figures, with the formula and assumptions shown.",
        "With total interest and the formula shown.",
        "Formula shown.",
      ),
      path,
      keywords: scenario.keywords,
      ogType: "article",
    }),
    scripts: [
      jsonLdScript([
        webPageSchema({
          path,
          name: loaderData.h1,
          description: loaderData.description,
          updated: data.calc.updated,
          reviewer,
          mainEntityId: `${absoluteUrl(path)}#calculator`,
        }),
        {
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "@id": `${absoluteUrl(path)}#calculator`,
          name: loaderData.h1,
          isAccessibleForFree: true,
          description: loaderData.description,
          url: absoluteUrl(path),
          applicationCategory: "FinanceApplication",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          publisher: organizationRef,
          author: authorPersonSchema(reviewer),
        },
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Scenarios", path: "/scenarios" },
          { name: loaderData.h1, path },
        ]),
        faqPageSchema(data.faqs),
      ]),
    ],
  };
}

function ScenarioPage() {
  const { scenario, calc, output, insights, faqs, terms, guides, related } = Route.useLoaderData();

  return (
    <SiteShell>
      <article className="mx-auto max-w-4xl px-4 py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
          <span className="px-2">/</span>
          <Link to="/scenarios" className="hover:text-foreground">
            Scenarios
          </Link>
        </nav>

        <h1 className="mt-4 text-3xl sm:text-4xl">{scenario.h1}</h1>
        <p className="mt-3 text-lg text-muted-foreground">{scenario.description}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Formula and sources published · Updated <time dateTime={calc.updated}>{calc.updated}</time>
        </p>

        <div className="prose-content mt-6">
          {scenario.intro.map((p) => (
            <RichParagraph key={p.slice(0, 48)} text={p} />
          ))}
        </div>

        <Card className="mt-8 p-6 shadow-lift">
          <h2 className="font-display text-xl">Results for this scenario</h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            {output.metrics.map((m) => (
              <div
                key={m.label}
                className={m.emphasis ? "sm:col-span-2 rounded-xl bg-primary-soft p-4" : "p-1"}
              >
                <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {m.label}
                </dt>
                <dd className={m.emphasis ? "font-display text-3xl text-accent-foreground" : "font-display text-xl"}>
                  {m.value}
                </dd>
                {m.hint ? <p className="mt-1 text-xs text-muted-foreground">{m.hint}</p> : null}
              </div>
            ))}
          </dl>
          {output.note ? (
            <p className="mt-4 rounded-lg bg-muted p-3 text-sm text-muted-foreground">{output.note}</p>
          ) : null}
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/calculators/$slug" params={{ slug: calc.slug }}>
                Open {calc.name}
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/scenarios">All scenarios</Link>
            </Button>
          </div>
        </Card>

        <section className="mt-10" aria-labelledby="takeaways">
          <h2 id="takeaways" className="font-display text-xl">
            Key takeaways
          </h2>
          <ul className="prose-content mt-4 list-disc space-y-2 pl-5">
            {insights.takeaways.map((t) => (
              <RichListItem key={t.slice(0, 48)} text={t} />
            ))}
          </ul>
        </section>

        {insights.tables.map((t) => (
          <InsightTableView key={t.id} table={t} />
        ))}

        <section className="mt-10 rounded-xl border border-border bg-muted/40 p-5" aria-labelledby="assumptions">
          <h2 id="assumptions" className="font-display text-lg">
            Assumptions behind these numbers
          </h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            {insights.assumptions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted-foreground">
            Figures use the same formulas as our{" "}
            <Link to="/calculators/$slug" params={{ slug: calc.slug }} className="text-accent-foreground hover:underline">
              {calc.name}
            </Link>
            . They are estimates for comparison, not a loan offer.
          </p>
        </section>

        <section className="prose-content mt-10">
          <h2>Frequently asked questions</h2>
          {faqs.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <RichParagraph text={f.a} />
            </div>
          ))}
        </section>

        <SourcesList sources={sourcesForCalculator(calc.slug, calc.category)} />

        {tableLink(scenario.kind, scenario.values) ? (
          <p className="mt-6 text-sm">
            <a href={tableLink(scenario.kind, scenario.values)!.href} className="font-medium text-accent-foreground hover:underline">
              {tableLink(scenario.kind, scenario.values)!.label} →
            </a>
          </p>
        ) : null}

        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          <div>
            <h2 className="font-display text-lg">Related terms</h2>
            <ul className="mt-3 grid gap-2 text-sm">
              {terms.map((t) => (
                <li key={t.slug}>
                  <Link to="/glossary/$slug" params={{ slug: t.slug }} className="text-accent-foreground hover:underline">
                    {t.term}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-lg">Related guides</h2>
            <ul className="mt-3 grid gap-2 text-sm">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link to="/guides/$slug" params={{ slug: g.slug }} className="text-accent-foreground hover:underline">
                    {g.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {related.length ? (
          <section className="mt-10">
            <h2 className="font-display text-xl">Similar scenarios</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {related.map((related) => {
                return (
                  <li key={related.slug}>
                    <Link
                      to="/scenarios/$slug"
                      params={{ slug: related.slug }}
                      className="block rounded-xl border border-border p-4 hover:bg-accent"
                    >
                      <span className="font-medium">{related.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}
      </article>
    </SiteShell>
  );
}

/** The payment table for the same amount, when one exists, so readers can compare every rate and term. */
function tableLink(kind: string, v: Record<string, number | undefined>): { href: string; label: string } | null {
  const fmt = (n: number) => `$${n.toLocaleString("en-US")}`;
  const { amount = 0, price = 0 } = v;
  if (kind === "loan" && PERSONAL_AMOUNTS.includes(amount))
    return { href: `/payments/${amount}-personal-loan-payment/`, label: `${fmt(amount)} personal loan payments at every rate and term` };
  if (kind === "auto" && AUTO_AMOUNTS.includes(price))
    return { href: `/payments/${price}-car-loan-payment/`, label: `${fmt(price)} car loan payments at every rate and term` };
  if (kind === "extra" && MORTGAGE_AMOUNTS.includes(amount))
    return { href: `/payments/${amount}-mortgage-payment/`, label: `${fmt(amount)} mortgage payments at every rate and term` };
  if (kind === "debt") return { href: "/calculators/credit-card-payoff-calculator/", label: "Try your own balance in the credit card payoff calculator" };
  return null;
}
