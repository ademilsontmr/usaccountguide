import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RichParagraph } from "@/components/rich-text";
import { computeScenario, scenarioBySlug } from "@/data/scenarios";
import { guideBySlug } from "@/data/guides";
import { glossaryBySlug } from "@/data/glossary";
import {
  absoluteUrl,
  authorPersonSchema,
  breadcrumbSchema,
  jsonLdScript,
  NOT_FOUND_SEO,
  organizationRef,
  pageSeo,
} from "@/lib/seo";
import { authorBySlug } from "@/data/site";

export const Route = createFileRoute("/scenarios/$slug")({
  loader: ({ params }) => {
    const s = scenarioBySlug(params.slug);
    if (!s) throw notFound();
    const result = computeScenario(params.slug);
    if (!result) throw notFound();
    return {
      title: s.title,
      description: s.description,
      h1: s.h1,
      calculatorSlug: s.calculatorSlug,
      primaryMetric: result.output.metrics.find((m) => m.emphasis)?.value ?? result.output.metrics[0]?.value,
    };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return NOT_FOUND_SEO;
    const path = `/scenarios/${params.slug}`;
    const scenario = scenarioBySlug(params.slug)!;
    const reviewer = authorBySlug("elena-marsh")!;

    return {
      ...pageSeo({
        title: `${loaderData.title} | LoanWise365`,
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
          ...(scenario.faqs.length
            ? [
                {
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: scenario.faqs.map((f) => ({
                    "@type": "Question",
                    name: f.q,
                    acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\[\[[^\]]+\]\]/g, "") },
                  })),
                },
              ]
            : []),
        ]),
      ],
    };
  },
  component: ScenarioPage,
});

function ScenarioPage() {
  const { slug } = Route.useParams();
  const result = computeScenario(slug);
  if (!result) return null;

  const { scenario, calc, output } = result;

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

        {output.schedule && output.schedule.length > 0 ? (
          <section className="mt-10">
            <h2 className="font-display text-xl">Payment snapshot</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              First and final payments from the full amortization schedule ({output.schedule.length} months).
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead className="bg-muted text-left">
                  <tr>
                    <th className="p-3 font-medium">Period</th>
                    <th className="p-3 font-medium">Payment</th>
                    <th className="p-3 font-medium">Principal</th>
                    <th className="p-3 font-medium">Interest</th>
                    <th className="p-3 font-medium">Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {[output.schedule[0], output.schedule[output.schedule.length - 1]]
                    .filter(Boolean)
                    .map((row, i) => (
                      <tr key={i} className="border-t border-border">
                        <td className="p-3 text-muted-foreground">
                          {i === 0 ? `Month ${row!.period} (first)` : `Month ${row!.period} (last)`}
                        </td>
                        <td className="p-3">{row!.payment.toFixed(2)}</td>
                        <td className="p-3">{row!.principal.toFixed(2)}</td>
                        <td className="p-3">{row!.interest.toFixed(2)}</td>
                        <td className="p-3">{row!.balance.toFixed(2)}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}

        <section className="prose-content mt-10">
          <h2>Frequently asked questions</h2>
          {scenario.faqs.map((f) => (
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
