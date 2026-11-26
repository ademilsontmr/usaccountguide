import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RichListItem, RichParagraph } from "@/components/rich-text";
import { computeScenario, scenarioBySlug } from "@/data/scenarios";
import { scenarioInsights } from "@/data/scenario-insights";
import { InsightTableView } from "@/components/insight-table";
import { guideBySlug } from "@/data/guides";
import { glossaryBySlug } from "@/data/glossary";
import {
  absoluteUrl,
  authorPersonSchema,
  breadcrumbSchema,
  faqPageSchema,
  fitTitle,
  jsonLdScript,
  NOT_FOUND_SEO,
  organizationRef,
  pageSeo,
} from "@/lib/seo";
import { authorBySlug, calculatorReviewerSlug } from "@/data/site";
import { calculatorBySlug } from "@/data/calculators";

export const Route = createFileRoute("/scenarios/$slug")({
  loader: ({ params }) => {
    const loaderData = loadData(params);
    return { ...loaderData, head: buildHead(loaderData, params) };
  },
  head: ({ loaderData }) => loaderData?.head ?? NOT_FOUND_SEO,
  component: ScenarioPage,
});

function loadData(params: { slug: string }) {
  const s = scenarioBySlug(params.slug);
  if (!s) throw notFound();
  const result = computeScenario(params.slug);
  if (!result) throw notFound();
  return {
    title: s.title,
    description: s.description,
    h1: s.h1,
    calculatorSlug: s.calculatorSlug,
    primaryMetric:
      result.output.metrics.find((m) => m.emphasis)?.value ?? result.output.metrics[0]?.value,
  };
}

function buildHead(loaderData: ReturnType<typeof loadData>, params: { slug: string }) {
  const path = `/scenarios/${params.slug}`;
  const scenario = scenarioBySlug(params.slug)!;
  const reviewer = authorBySlug(
    calculatorReviewerSlug(calculatorBySlug(loaderData.calculatorSlug)?.category ?? ""),
  )!;

  return {
    ...pageSeo({
      title: fitTitle(`${loaderData.title} | LoanWise365`, loaderData.title),
      description: loaderData.description,
      path,
      keywords: scenario.keywords,
      ogType: "article",
    }),
    scripts: [
      jsonLdScript([
        {
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: loaderData.h1,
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
        faqPageSchema([...scenarioInsights(scenario).faqs, ...scenario.faqs]),
      ]),
    ],
  };
}

function ScenarioPage() {
  const { slug } = Route.useParams();
  const result = computeScenario(slug);
  if (!result) return null;

  const { scenario, calc, output } = result;
  const insights = scenarioInsights(scenario);
  const faqs = [...insights.faqs, ...scenario.faqs];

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

        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          <div>
            <h2 className="font-display text-lg">Related terms</h2>
            <ul className="mt-3 grid gap-2 text-sm">
              {scenario.terms.map((t) => (
                <li key={t}>
                  <Link to="/glossary/$slug" params={{ slug: t }} className="text-accent-foreground hover:underline">
                    {glossaryBySlug(t)?.term ?? t}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-lg">Related guides</h2>
            <ul className="mt-3 grid gap-2 text-sm">
              {scenario.guides.map((g) => (
                <li key={g}>
                  <Link to="/guides/$slug" params={{ slug: g }} className="text-accent-foreground hover:underline">
                    {guideBySlug(g)?.title ?? g}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {scenario.related.length ? (
          <section className="mt-10">
            <h2 className="font-display text-xl">Similar scenarios</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {scenario.related.map((r) => {
                const related = scenarioBySlug(r);
                if (!related) return null;
                return (
                  <li key={r}>
                    <Link
                      to="/scenarios/$slug"
                      params={{ slug: r }}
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

