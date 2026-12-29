import { Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { EditorialByline } from "@/components/editorial-byline";
import { RichParagraph, RichText } from "@/components/rich-text";
import { Button } from "@/components/ui/button";
import {
  CARD_BALANCES,
  cardSlug,
  HELOC_AMOUNTS,
  helocSlug,
  HOUSE_PRICES,
  houseSlug,
  KIND_HUB,
  PAYMENT_KINDS,
  PAYMENT_PAGES_UPDATED,
  paymentPages,
  paymentSlug,
  SALARY_INCOMES,
  salarySlug,
  shortUsd,
  usd,
  type PaymentKind,
  type PaymentPageData,
  type PaymentTable,
} from "@/data/payment-pages";
import { authorBySlug } from "@/data/site";
import { SourcesList } from "@/components/sources-list";
import { sourcesForCalculator } from "@/data/sources";
import {
  absoluteUrl,
  authorPersonSchema,
  breadcrumbSchema,
  displayDate,
  faqPageSchema,
  fitTitle,
  jsonLdScript,
  organizationRef,
  pageSeo,
  WEBSITE_ID,
} from "@/lib/seo";
import { InsightTableView } from "@/components/insight-table";
import { amort, duration, pct as ratePct, usd2, type InsightTable } from "@/lib/insights";
import { PageBreadcrumb } from "@/components/page-breadcrumb";

const UPDATED = PAYMENT_PAGES_UPDATED;
/** The /payments/ hub itself. Mirrored as PAYMENTS_HUB_DATE in scripts/generate-sitemap.mjs. */
const HUB_UPDATED = "2026-12-29";
/** First publication of the payment tables. Fixed: do not move it with updates. */
const PUBLISHED = "2026-11-19";

export function paymentHead(data: PaymentPageData) {
  const path = `/payments/${data.slug}`;
  const title = fitTitle(`${data.title} | USAccountGuide`, data.title);
  const reviewer = authorBySlug(data.config.reviewer);
  return {
    ...pageSeo({ title, description: data.description, path, keywords: data.keywords, ogType: "article" }),
    scripts: [
      jsonLdScript([
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": absoluteUrl(path),
          url: absoluteUrl(path),
          name: title,
          description: data.description,
          datePublished: data.published ?? PUBLISHED,
          dateModified: data.updated ?? UPDATED,
          publisher: organizationRef,
          ...(reviewer ? { reviewedBy: authorPersonSchema(reviewer) } : {}),
        },
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Payment tables", path: "/payments" },
          { name: data.h1, path },
        ]),
        faqPageSchema(data.faqs),
      ]),
    ],
  };
}

function DataTable({ table }: { table: PaymentTable }) {
  return (
    <section id={table.id} className="mt-10 scroll-mt-24" aria-labelledby={`${table.id}-h`}>
      <h2 id={`${table.id}-h`} className="font-display text-2xl">
        {table.heading}
      </h2>
      <div className="mt-4 overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-left text-sm">
          <caption className="border-b border-border bg-surface px-4 py-3 text-left font-medium text-foreground">
            {table.caption}
          </caption>
          <thead className="bg-muted">
            <tr>
              {table.columns.map((c) => (
                <th key={c} scope="col" className="whitespace-nowrap px-4 py-3 font-medium">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row.cells[0]} id={row.id} className="scroll-mt-24 border-t border-border">
                <th scope="row" className="whitespace-nowrap px-4 py-2.5 font-medium text-foreground">
                  {row.cells[0]}
                </th>
                {row.cells.slice(1).map((cell, i) => (
                  <td key={`${row.cells[0]}-${table.columns[i + 1]}`} className="whitespace-nowrap px-4 py-2.5 tabular-nums text-muted-foreground">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note ? <p className="mt-2 text-xs text-muted-foreground">{table.note}</p> : null}
    </section>
  );
}

const KIND_CATEGORY = { mortgage: "mortgage", auto: "auto", personal: "loans" } as const;

const pct = (n: number | undefined) => `${n}%`;

export function PaymentPageView({ data }: { data: PaymentPageData }) {
  const { config } = data;
  return (
    <SiteShell>
      <article className="mx-auto max-w-4xl px-4 py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
          <span className="px-2">/</span>
          <a href="/payments/" className="hover:text-foreground">
            Payment tables
          </a>
          <span className="px-2">/</span>
          <span className="text-foreground">{data.crumb ?? usd(data.amount)}</span>
        </nav>

        <h1 className={`mt-4 text-3xl sm:text-4xl ${data.crumb ? "" : "capitalize"}`}>{data.h1}</h1>

        <dl className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-primary-soft p-4 sm:col-span-1">
            <dt className="text-xs text-muted-foreground">
              {data.headline.labels?.[0] ?? `Monthly payment at ${data.headline.rate}, ${data.headline.term}`}
            </dt>
            <dd className="mt-1 font-display text-3xl text-accent-foreground">{data.headline.payment}</dd>
          </div>
          <div className="rounded-xl border border-border p-4">
            <dt className="text-xs text-muted-foreground">{data.headline.labels?.[1] ?? "Total interest"}</dt>
            <dd className="mt-1 font-display text-2xl">{data.headline.totalInterest}</dd>
          </div>
          <div className="rounded-xl border border-border p-4">
            <dt className="text-xs text-muted-foreground">{data.headline.labels?.[2] ?? "Total repaid"}</dt>
            <dd className="mt-1 font-display text-2xl">{data.headline.totalPaid}</dd>
          </div>
        </dl>

        <div className="prose-content mt-6">
          {data.intro.map((p) => (
            <RichParagraph key={p.slice(0, 40)} text={p} />
          ))}
        </div>

        <EditorialByline author={authorBySlug(config.author)} reviewer={authorBySlug(config.reviewer)} published={data.published ?? PUBLISHED} updated={data.updated ?? UPDATED} />

        {data.insights ? (
          <section className="prose-content mt-8" aria-labelledby="specific">
            <h2 id="specific">{data.insights.heading}</h2>
            <ul>
              {data.insights.items.map((item) => (
                <li key={item.slice(0, 40)}>
                  <RichText text={item} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <nav aria-label="On this page" className="mt-6 rounded-xl border border-border p-5">
          <h2 className="text-sm font-semibold">On this page</h2>
          <ul className="mt-2 grid gap-1 text-sm text-muted-foreground sm:grid-cols-2">
            {data.insights ? (
              <li>
                <a href="#specific" className="hover:text-foreground">
                  {data.insights.heading}
                </a>
              </li>
            ) : null}
            {data.tables.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="hover:text-foreground">
                  {t.heading}
                </a>
              </li>
            ))}
            <li>
              <a href="#faqs" className="hover:text-foreground">
                FAQs
              </a>
            </li>
          </ul>
        </nav>

        {data.tables.map((t) => (
          <DataTable key={t.id} table={t} />
        ))}

        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <a href={`/calculators/${config.calculator}/`}>Run your own numbers</a>
          </Button>
          <Button asChild variant="outline">
            <a href="/payments/">All payment tables</a>
          </Button>
        </div>

        <section className="prose-content mt-10" aria-labelledby="notes">
          <h2 id="notes">{data.notes.heading}</h2>
          <ul>
            {data.notes.items.map((item) => (
              <li key={item.slice(0, 40)}>
                <RichText text={item} />
              </li>
            ))}
          </ul>
        </section>

        <section id="faqs" className="prose-content mt-10 scroll-mt-24">
          <h2>Frequently asked questions</h2>
          {data.faqs.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
          <p className="text-xs">
            Figures are standard amortization calculations for fixed-rate loans, rounded to the cent. Rates shown are
            illustrative, not offers; your rate depends on your credit, the lender and the day you apply.
          </p>
        </section>

        <SourcesList sources={sourcesForCalculator(config.calculator, KIND_CATEGORY[data.kind])} />

        {data.neighbors.length ? (
          <section className="mt-10" aria-labelledby="other-amounts">
            <h2 id="other-amounts" className="font-display text-2xl">
              {data.neighborsHeading ?? "Other amounts"}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {data.neighbors.map((n) => (
                <li key={n.slug}>
                  <a href={`/payments/${n.slug}/`} className="inline-block rounded-full border border-border px-3 py-1.5 text-sm capitalize hover:bg-accent">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </SiteShell>
  );
}

const HUB_TITLE = "Loan Payment Tables by Amount | USAccountGuide";
const HUB_DESC =
  "Monthly payment tables for mortgages, car and personal loans by amount — every rate and term, total interest, income needed and home price by salary.";

const HUB_CRUMBS = [
  { name: "Home", path: "/" },
  { name: "Payment tables", path: "/payments" },
];

export function paymentsHubHead() {
  return {
    ...pageSeo({ title: HUB_TITLE, description: HUB_DESC, path: "/payments", keywords: ["loan payment table", "mortgage payment chart", "car payment chart", "monthly payment by loan amount"] }),
    scripts: [
      jsonLdScript([
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": absoluteUrl("/payments"),
          name: HUB_TITLE,
          description: HUB_DESC,
          url: absoluteUrl("/payments"),
          inLanguage: "en-US",
          isPartOf: { "@id": WEBSITE_ID },
          datePublished: PUBLISHED,
          dateModified: HUB_UPDATED,
          lastReviewed: HUB_UPDATED,
          publisher: organizationRef,
          mainEntity: {
            "@type": "ItemList",
            name: "Loan payment tables by amount",
            numberOfItems:
              paymentPages.length + HOUSE_PRICES.length + SALARY_INCOMES.length + HELOC_AMOUNTS.length + CARD_BALANCES.length,
            itemListElement: [
              ...SALARY_INCOMES.map(salarySlug),
              ...HOUSE_PRICES.map(houseSlug),
              ...paymentPages.map((p) => p.slug),
              ...HELOC_AMOUNTS.map(helocSlug),
              ...CARD_BALANCES.map(cardSlug),
            ].map((slug, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: absoluteUrl(`/payments/${slug}`),
            })),
          },
        },
        breadcrumbSchema(HUB_CRUMBS),
      ]),
    ],
  };
}

/** Common amounts answered on the hub itself; same formula and rates as the pages they summarise. */
const HUB_TABLE: InsightTable = {
  id: "common-amounts",
  title: "Monthly payment on common loan amounts",
  intro:
    "Principal and interest at an example rate for each loan type. Open the page for an amount below to see every rate and term, or use the [[loan calculator|/calculators/loan-calculator]] for your own numbers.",
  columns: ["Loan", "Example rate", "Term", "Monthly payment", "Total interest"],
  rows: (
    [
      ["mortgage", 200_000, 6.5, 360],
      ["mortgage", 300_000, 6.5, 360],
      ["mortgage", 400_000, 6.5, 360],
      ["car loan", 20_000, 7, 60],
      ["car loan", 30_000, 7, 60],
      ["car loan", 40_000, 7, 60],
      ["personal loan", 10_000, 12, 36],
      ["personal loan", 20_000, 12, 60],
    ] as const
  ).map(([noun, amount, rate, months]) => {
    const a = amort(amount, rate, months);
    return [`${usd(amount)} ${noun}`, ratePct(rate, 1), duration(months), usd2(a.payment), usd(a.interest)];
  }),
  note: "Taxes, insurance and fees not included. Example rates are for comparison only; yours depends on credit, term and lender.",
};

export function PaymentsHubView() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-7xl px-4 py-14">
        <PageBreadcrumb items={HUB_CRUMBS} />
        <h1 className="mt-4 text-4xl">Loan payment tables by amount</h1>
        <p className="subtitle mt-3 max-w-3xl text-lg text-muted-foreground">{HUB_DESC}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Updated <time dateTime={HUB_UPDATED}>{displayDate(HUB_UPDATED)}</time>
        </p>
        <InsightTableView table={HUB_TABLE} />
        <section className="mt-10" aria-labelledby="salary-h">
          <h2 id="salary-h" className="font-display text-2xl">
            How much house you can afford by salary
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Home price at the 28%, 36% and 43% debt-to-income guidelines, by down payment, other debts and rate.
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {SALARY_INCOMES.map((income) => (
              <li key={income}>
                <a
                  href={`/payments/${salarySlug(income)}/`}
                  className="inline-block rounded-full border border-border px-3 py-1.5 text-sm tabular-nums hover:bg-accent"
                  aria-label={`How much house can I afford on a ${shortUsd(income)} salary`}
                >
                  {shortUsd(income)} salary
                </a>
              </li>
            ))}
          </ul>
        </section>
        <section className="mt-10" aria-labelledby="house-h">
          <h2 id="house-h" className="font-display text-2xl">
            Mortgage on a house by price
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Full monthly cost by down payment — with property tax, insurance and PMI — plus income needed and cash to close.
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {HOUSE_PRICES.map((price) => (
              <li key={price}>
                <a
                  href={`/payments/${houseSlug(price)}/`}
                  className="inline-block rounded-full border border-border px-3 py-1.5 text-sm tabular-nums hover:bg-accent"
                  aria-label={`Mortgage on a ${shortUsd(price)} house`}
                >
                  {shortUsd(price)} house
                </a>
              </li>
            ))}
          </ul>
        </section>
        {(Object.keys(PAYMENT_KINDS) as PaymentKind[]).map((kind) => (
          <section key={kind} className="mt-10" aria-labelledby={`${kind}-h`}>
            <h2 id={`${kind}-h`} className="font-display text-2xl">
              {KIND_HUB[kind].heading}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{KIND_HUB[kind].blurb}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {PAYMENT_KINDS[kind].amounts.map((amount) => (
                <li key={amount}>
                  <a
                    href={`/payments/${paymentSlug(kind, amount)}/`}
                    className="inline-block rounded-full border border-border px-3 py-1.5 text-sm tabular-nums hover:bg-accent"
                    aria-label={`${usd(amount)} ${PAYMENT_KINDS[kind].noun} payment`}
                  >
                    {shortUsd(amount)}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <section className="mt-10" aria-labelledby="heloc-h">
          <h2 id="heloc-h" className="font-display text-2xl">
            HELOC and home equity loan payments by amount
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Interest-only and repayment payments from 6% to 11%, fixed home equity loans over 5 to 30 years, and the home
            value you need.
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {HELOC_AMOUNTS.map((amount) => (
              <li key={amount}>
                <a
                  href={`/payments/${helocSlug(amount)}/`}
                  className="inline-block rounded-full border border-border px-3 py-1.5 text-sm tabular-nums hover:bg-accent"
                  aria-label={`HELOC payment on ${shortUsd(amount)}`}
                >
                  {shortUsd(amount)}
                </a>
              </li>
            ))}
          </ul>
        </section>
        <section className="mt-10" aria-labelledby="card-h">
          <h2 id="card-h" className="font-display text-2xl">
            How long to pay off a credit card, by balance
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Minimum payment, payoff time and interest with minimums or a fixed payment, at every APR from 15% to 30%.
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {CARD_BALANCES.map((b) => (
              <li key={b}>
                <a
                  href={`/payments/${cardSlug(b)}/`}
                  className="inline-block rounded-full border border-border px-3 py-1.5 text-sm tabular-nums hover:bg-accent"
                  aria-label={`How long to pay off a ${usd(b)} credit card`}
                >
                  {usd(b)}
                </a>
              </li>
            ))}
          </ul>
        </section>
        <p className="mt-10 text-sm text-muted-foreground">
          Need a different amount or rate? Use the{" "}
          <a href="/calculators/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
            calculators
          </a>
          .
        </p>
      </div>
    </SiteShell>
  );
}
