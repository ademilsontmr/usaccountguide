import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { CalculatorView } from "@/components/calculator-view";
import { EditorialByline } from "@/components/editorial-byline";
import { RichText } from "@/components/rich-text";
import { calculatorBySlug } from "@/data/calculators";
import { authorBySlug, calculatorReviewerSlug } from "@/data/site";
import { MEDIAN_STATE_RATE, STATE_TAX_SOURCE, stateBySlug, states, type StateTaxData } from "@/data/states";
import { STATE_RULES_CHECKED, stateRulesBySlug, type SourcedFact } from "@/data/state-rules";
import { currency, monthlyPayment } from "@/lib/finance";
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

const EXAMPLE_PRICE = 350000;
const EXAMPLE_RATE = 6.5;

const pct = (n: number) => `${n.toFixed(2)}%`;
const lowLabel = (s: StateTaxData) => (s.lowRate === 0 ? "0% (no property tax reported)" : pct(s.lowRate));

/** Homes and taxes for the example $350,000 purchase in a given state. */
function example(s: StateTaxData) {
  const annualTax = (EXAMPLE_PRICE * s.rate) / 100;
  const typicalTax = (EXAMPLE_PRICE * MEDIAN_STATE_RATE) / 100;
  const loan = EXAMPLE_PRICE * 0.8;
  const pi = monthlyPayment(loan, EXAMPLE_RATE, 360);
  return { annualTax, monthlyTax: annualTax / 12, typicalTax, diff: annualTax - typicalTax, pi };
}

/** Two states ranked just above and two just below, for comparison links. */
function neighbours(s: StateTaxData) {
  const sorted = [...states].sort((a, b) => b.rate - a.rate || a.name.localeCompare(b.name));
  const i = sorted.findIndex((x) => x.slug === s.slug);
  return sorted.slice(Math.max(i - 2, 0), i + 3).filter((x) => x.slug !== s.slug);
}

function stateFaqs(s: StateTaxData) {
  const ex = example(s);
  const rules = stateRulesBySlug(s.slug);
  return [
    {
      q: `What is the property tax rate in ${s.name}?`,
      a: `${s.name}'s effective property tax rate on owner-occupied homes was ${pct(s.rate)} in ${STATE_TAX_SOURCE.dataYear}, ranking ${s.rank} of 51 (50 states and DC, 1 = highest). It was ${pct(s.rate2023)} the year before.`,
    },
    {
      q: `How much is property tax on a $350,000 home in ${s.name}?`,
      a: `At the statewide effective rate of ${pct(s.rate)}, about ${currency(ex.annualTax)} a year, or ${currency(ex.monthlyTax)} a month. Your actual bill depends on your county, city, school district and any exemptions.`,
    },
    ...(s.counties > 1
      ? [
          {
            q: `Which county in ${s.name} has the highest property taxes?`,
            a: `Among ${s.counties} counties, ${s.highCounty} has the highest effective rate at ${pct(s.highRate)}, while ${s.lowCounty} has the lowest at ${lowLabel(s)}.`,
          },
        ]
      : []),
    ...(rules?.transferTax
      ? [{ q: `Does ${s.name} have a real estate transfer tax?`, a: rules.transferTax.summary }]
      : []),
    ...(rules?.homestead ? [{ q: `Is there a homestead exemption in ${s.name}?`, a: rules.homestead.summary }] : []),
  ];
}

export const Route = createFileRoute("/calculators/mortgage-calculator/$state")({
  loader: ({ params }) => {
    const loaderData = loadData(params);
    return { ...loaderData, head: buildHead(loaderData, params) };
  },
  head: ({ loaderData }) => loaderData?.head ?? NOT_FOUND_SEO,
  component: StateMortgagePage,
});

function loadData(params: { state: string }) {
  const s = stateBySlug(params.state);
  if (!s) throw notFound();
  return { name: s.name, rate: s.rate };
}

function buildHead(loaderData: ReturnType<typeof loadData>, params: { state: string }) {
  const s = stateBySlug(params.state)!;
  const path = `/calculators/mortgage-calculator/${s.slug}`;
  const ex = example(s);
  const reviewer = authorBySlug(calculatorReviewerSlug("mortgage"))!;
  const title = fitTitle(
    `${s.name} Mortgage Calculator with Property Taxes | USAccountGuide`,
    `${s.name} Mortgage Calculator with Property Taxes`,
    `${s.name} Mortgage Calculator | USAccountGuide`,
    `${s.name} Mortgage Calculator`,
  );
  const description = `${s.name} mortgage calculator with the ${pct(s.rate)} state property tax rate built in: about ${currency(ex.monthlyTax)}/mo of tax on a $350,000 home.`;
  return {
    ...pageSeo({
      title,
      description,
      path,
      keywords: [
        `${s.name} mortgage calculator`,
        `mortgage calculator ${s.name}`,
        `${s.abbr} mortgage calculator`,
        `${s.name} property tax rate`,
        `${s.name} property tax calculator`,
      ],
    }),
    scripts: [
      jsonLdScript([
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": absoluteUrl(path),
          url: absoluteUrl(path),
          name: title,
          description,
          dateModified: STATE_TAX_SOURCE.updated,
          reviewedBy: authorPersonSchema(reviewer),
          publisher: organizationRef,
          about: { "@type": "State", name: s.name },
        },
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Calculators", path: "/calculators" },
          { name: "Mortgage Calculator", path: "/calculators/mortgage-calculator" },
          { name: s.name, path },
        ]),
        faqPageSchema(stateFaqs(s)),
      ]),
    ],
  };
}

function RuleCard({ title, fact }: { title: string; fact: SourcedFact }) {
  return (
    <div className="my-5 rounded-xl border border-border p-5">
      <p className="!my-0 text-xs font-semibold uppercase tracking-wide text-accent-foreground">{title}</p>
      <p className="!mb-0 !mt-2 text-foreground">{fact.summary}</p>
      {fact.details.length ? (
        <dl className="mt-3 grid gap-1 text-sm sm:grid-cols-[auto_1fr] sm:gap-x-4">
          {fact.details.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="font-medium text-foreground">{k}</dt>
              <dd className="text-muted-foreground">{v}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      <p className="!mb-0 mt-3 text-xs text-muted-foreground">
        Source:{" "}
        <a href={fact.sourceUrl} rel="noopener noreferrer" target="_blank" className="underline">
          {fact.sourceName}
        </a>
        {fact.asOf ? ` (${fact.asOf})` : ""}
      </p>
    </div>
  );
}

function StateMortgagePage() {
  const { state } = Route.useParams();
  const s = stateBySlug(state);
  const base = calculatorBySlug("mortgage-calculator");
  if (!s || !base) return null;

  const ex = example(s);
  const reviewer = authorBySlug(calculatorReviewerSlug("mortgage"));
  const defaultPrice = Math.min(Math.max(Math.round(s.medianCountyValue / 5000) * 5000, 50000), 3000000);
  const calc = {
    ...base,
    slug: `mortgage-calculator-${s.slug}`,
    fields: base.fields.map((f) =>
      f.id === "tax" ? { ...f, default: s.rate } : f.id === "price" ? { ...f, default: defaultPrice } : f,
    ),
  };
  const faqs = stateFaqs(s);
  const rules = stateRulesBySlug(s.slug);
  const higher = s.rate > MEDIAN_STATE_RATE;

  return (
    <SiteShell>
      <article className="mx-auto max-w-7xl px-4 py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
          <span className="px-2">/</span>
          <Link to="/calculators/" className="hover:text-foreground">
            Calculators
          </Link>
          <span className="px-2">/</span>
          <Link to="/calculators/$slug/" params={{ slug: "mortgage-calculator" }} className="hover:text-foreground">
            Mortgage Calculator
          </Link>
          <span className="px-2">/</span>
          <span className="text-foreground">{s.name}</span>
        </nav>

        <h1 className="mt-4 text-4xl">{s.name} Mortgage Calculator</h1>
        <p className="subtitle mt-3 max-w-3xl text-lg text-muted-foreground">
          Monthly payment with {s.name}&apos;s {pct(s.rate)} effective property tax rate built in.
        </p>
        <div className="max-w-3xl">
          <EditorialByline reviewer={reviewer} updated={STATE_TAX_SOURCE.updated} />
        </div>

        <section id="calculator" className="mt-10 scroll-mt-24">
          <CalculatorView calc={calc} />
          <p className="mt-3 text-sm text-muted-foreground">
            Defaults use {s.name}&apos;s statewide effective tax rate and a home price of {currency(defaultPrice)} — the
            median home value of the middle county in the state. Adjust both for your area.
          </p>
        </section>

        <div className="prose-content mt-12 max-w-3xl">
          <section id="property-taxes">
            <h2>Property taxes in {s.name}</h2>
            <p>
              Homeowners in {s.name} paid an effective property tax rate of <strong>{pct(s.rate)}</strong> in{" "}
              {STATE_TAX_SOURCE.dataYear}, {s.rate < s.rate2023 ? "down" : s.rate > s.rate2023 ? "up" : "unchanged"} from{" "}
              {pct(s.rate2023)} a year earlier. That ranks <strong>{s.rank} of 51</strong> (the 50 states and DC, where 1
              is the highest) and is {higher ? "above" : s.rate < MEDIAN_STATE_RATE ? "below" : "equal to"} the median
              state rate of {pct(MEDIAN_STATE_RATE)}.
            </p>
            <div className="my-6 overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-left text-sm">
                <caption className="border-b border-border bg-surface px-4 py-3 text-left font-semibold text-foreground">
                  {s.name} property tax at a glance ({STATE_TAX_SOURCE.dataYear})
                </caption>
                <tbody>
                  {[
                    ["Effective tax rate", pct(s.rate)],
                    ["Previous year", pct(s.rate2023)],
                    ["National rank (1 = highest)", `${s.rank} of 51`],
                    ...(s.counties > 1
                      ? [
                          ["Counties with data", String(s.counties)],
                          ["Highest-rate county", `${s.highCounty} — ${pct(s.highRate)}`],
                          ["Lowest-rate county", `${s.lowCounty} — ${lowLabel(s)}`],
                          ["Median home value, middle county", currency(s.medianCountyValue)],
                          ["Highest median home value", `${s.priciestCounty} — ${currency(s.priciestValue)}`],
                        ]
                      : [["Median home value", currency(s.medianCountyValue)]]),
                  ].map(([k, val]) => (
                    <tr key={k} className="border-t border-border first:border-t-0">
                      <th scope="row" className="px-4 py-3 font-medium text-foreground">
                        {k}
                      </th>
                      <td className="px-4 py-3 tabular-nums text-muted-foreground">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="state-example">
            <h2>Example: a $350,000 home in {s.name}</h2>
            <p>
              At {pct(s.rate)}, property tax on a $350,000 home is about <strong>{currency(ex.annualTax)} a year</strong>{" "}
              ({currency(ex.monthlyTax)} a month). In a state at the median rate it would be {currency(ex.typicalTax)} — so{" "}
              {s.name} homeowners pay roughly {currency(Math.abs(ex.diff))} {ex.diff >= 0 ? "more" : "less"} a year on the same
              home. With 20% down and a {EXAMPLE_RATE}% 30-year fixed rate, principal and interest add {currency(ex.pi)} a
              month before insurance.
            </p>
            {s.counties > 1 ? (
              <p>
                Location within the state matters: the same home would carry about{" "}
                {currency((EXAMPLE_PRICE * s.highRate) / 100)} a year in {s.highCounty} versus{" "}
                {currency((EXAMPLE_PRICE * s.lowRate) / 100)} in {s.lowCounty}.
              </p>
            ) : null}
          </section>

          {s.countyHighlights.length > 1 ? (
            <section id="counties">
              <h2>Property tax by county in {s.name}</h2>
              <p>
                {s.countyHighlights.length < s.counties
                  ? `The five highest- and five lowest-rate counties out of ${s.counties}, with median home values and median taxes paid.`
                  : "Every county, with median home values and median taxes paid."}
              </p>
              <div className="my-6 overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-left text-sm">
                  <caption className="border-b border-border bg-surface px-4 py-3 text-left font-semibold text-foreground">
                    {s.name} counties by effective property tax rate ({STATE_TAX_SOURCE.dataYear})
                  </caption>
                  <thead className="bg-muted">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-medium text-foreground">County</th>
                      <th scope="col" className="px-4 py-3 font-medium text-foreground">Effective rate</th>
                      <th scope="col" className="px-4 py-3 font-medium text-foreground">Median home value</th>
                      <th scope="col" className="px-4 py-3 font-medium text-foreground">Median tax paid</th>
                    </tr>
                  </thead>
                  <tbody>
                    {s.countyHighlights.map(([county, value, tax, rate]) => (
                      <tr key={county} className="border-t border-border">
                        <th scope="row" className="px-4 py-3 font-medium text-foreground">
                          {county}
                        </th>
                        <td className="px-4 py-3 tabular-nums text-muted-foreground">{pct(rate)}</td>
                        <td className="px-4 py-3 tabular-nums text-muted-foreground">{currency(value)}</td>
                        <td className="px-4 py-3 tabular-nums text-muted-foreground">{currency(tax)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ) : null}

          {rules && (rules.transferTax || rules.homestead) ? (
            <section id="state-rules">
              <h2>{s.name} transfer tax and homestead exemption</h2>
              {rules.transferTax ? <RuleCard title="Real estate transfer tax" fact={rules.transferTax} /> : null}
              {rules.homestead ? <RuleCard title="Homestead exemption" fact={rules.homestead} /> : null}
              <p className="text-xs">
                Checked against official sources in {STATE_RULES_CHECKED}. Rules change and counties or cities may add
                their own taxes or exemptions — confirm with your county assessor, recorder or closing agent.
              </p>
            </section>
          ) : null}

          <section id="next-steps">
            <h2>Planning a purchase in {s.name}</h2>
            <ul>
              <li>
                <RichText text="Check what your income supports with the [[home affordability calculator|/calculators/affordability-calculator]] and the [[28/36 rule|/guides/how-much-house-can-i-afford]]." />
              </li>
              <li>
                <RichText text="Putting down less than 20%? Estimate private mortgage insurance with the [[PMI calculator|/calculators/pmi-calculator]], or compare an [[FHA loan|/calculators/fha-loan-calculator]] and a [[VA loan|/calculators/va-loan-calculator]]." />
              </li>
              <li>
                Ask your county assessor about homestead or senior exemptions, which can lower your bill below the
                statewide effective rate.
              </li>
            </ul>
          </section>

          <section id="state-faqs">
            <h2>{s.name} mortgage and property tax FAQs</h2>
            {faqs.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </section>

          <p className="text-xs">
            Source:{" "}
            <a href={STATE_TAX_SOURCE.url} rel="noopener noreferrer" target="_blank" className="underline">
              {STATE_TAX_SOURCE.name}
            </a>
            . Effective rates are median taxes paid divided by median home value for owner-occupied housing; individual
            bills vary.
          </p>
        </div>

        <section className="mt-12" aria-labelledby="compare-states">
          <h2 id="compare-states" className="font-display text-2xl">
            States with similar property tax rates
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {neighbours(s).map((n) => (
              <li key={n.slug}>
                <Link
                  to="/calculators/mortgage-calculator/$state/"
                  params={{ state: n.slug }}
                  className="block rounded-xl border border-border p-4 transition-colors hover:bg-accent"
                >
                  <span className="font-medium">{n.name} mortgage calculator</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{pct(n.rate)} effective tax rate</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm">
            <Link to="/calculators/$slug/" params={{ slug: "mortgage-calculator" }} hash="by-state" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
              See all 50 states and DC →
            </Link>
          </p>
        </section>
      </article>
    </SiteShell>
  );
}
