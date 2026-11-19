import { Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { EditorialByline } from "@/components/editorial-byline";
import { RichParagraph, RichText } from "@/components/rich-text";
import { Button } from "@/components/ui/button";
import {
  KIND_HUB,
  PAYMENT_KINDS,
  paymentPages,
  paymentSlug,
  shortUsd,
  usd,
  type PaymentKind,
  type PaymentPageData,
  type PaymentTable,
} from "@/data/payment-pages";
import { authorBySlug } from "@/data/site";
import {
  absoluteUrl,
  authorPersonSchema,
  breadcrumbSchema,
  faqPageSchema,
  fitTitle,
  jsonLdScript,
  organizationRef,
  pageSeo,
} from "@/lib/seo";

const UPDATED = "2026-11-19";

export function paymentHead(data: PaymentPageData) {
  const path = `/payments/${data.slug}`;
  const title = fitTitle(`${data.title} | LoanWise365`, data.title);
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
          dateModified: UPDATED,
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
          <span className="text-foreground">{usd(data.amount)}</span>
        </nav>

        <h1 className="mt-4 text-3xl capitalize sm:text-4xl">{data.h1}</h1>

        <dl className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-primary-soft p-4 sm:col-span-1">
            <dt className="text-xs text-muted-foreground">
              Monthly payment at {data.headline.rate}, {data.headline.term}
            </dt>
            <dd className="mt-1 font-display text-3xl text-accent-foreground">{data.headline.payment}</dd>
          </div>
          <div className="rounded-xl border border-border p-4">
            <dt className="text-xs text-muted-foreground">Total interest</dt>
            <dd className="mt-1 font-display text-2xl">{data.headline.totalInterest}</dd>
          </div>
          <div className="rounded-xl border border-border p-4">
            <dt className="text-xs text-muted-foreground">Total repaid</dt>
            <dd className="mt-1 font-display text-2xl">{data.headline.totalPaid}</dd>
          </div>
        </dl>

        <div className="prose-content mt-6">
          {data.intro.map((p) => (
            <RichParagraph key={p.slice(0, 40)} text={p} />
          ))}
        </div>

        <EditorialByline author={authorBySlug(config.author)} reviewer={authorBySlug(config.reviewer)} updated={UPDATED} />

        <nav aria-label="On this page" className="mt-6 rounded-xl border border-border p-5">
          <h2 className="text-sm font-semibold">On this page</h2>
          <ul className="mt-2 grid gap-1 text-sm text-muted-foreground sm:grid-cols-2">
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

        {data.neighbors.length ? (
          <section className="mt-10" aria-labelledby="other-amounts">
            <h2 id="other-amounts" className="font-display text-2xl">
              Other amounts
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

const HUB_TITLE = "Loan Payment Tables by Amount | LoanWise365";
const HUB_DESC =
  "Monthly payment tables for mortgages, car loans and personal loans by amount — every rate and term on one page, with total interest and income needed.";

export function paymentsHubHead() {
  return {
    ...pageSeo({ title: HUB_TITLE, description: HUB_DESC, path: "/payments", keywords: ["loan payment table", "mortgage payment chart", "car payment chart", "monthly payment by loan amount"] }),
    scripts: [
      jsonLdScript([
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: HUB_TITLE,
          description: HUB_DESC,
          url: absoluteUrl("/payments"),
          publisher: organizationRef,
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: paymentPages.length,
            itemListElement: paymentPages.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/payments/${p.slug}`) })),
          },
        },
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Payment tables", path: "/payments" },
        ]),
      ]),
    ],
  };
}

export function PaymentsHubView() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-5xl px-4 py-14">
        <h1 className="text-4xl">Loan payment tables by amount</h1>
        <p className="mt-3 max-w-3xl text-lg text-muted-foreground">{HUB_DESC}</p>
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
        <p className="mt-10 text-sm text-muted-foreground">
          Need a different amount or rate? Use the{" "}
          <a href="/calculators/" className="text-accent-foreground hover:underline">
            calculators
          </a>
          .
        </p>
      </div>
    </SiteShell>
  );
}
