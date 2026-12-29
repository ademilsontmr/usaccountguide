import { Link } from "@tanstack/react-router";
import { Check, ExternalLink, Minus } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { CompactByline } from "@/components/editorial-byline";
import { ComparisonLink } from "@/components/comparison-page";
import { EditorialDisclosure, ProductCard } from "@/components/product-comparison";
import { InsightTableView } from "@/components/insight-table";
import { RichText } from "@/components/rich-text";
import { productInsights } from "@/data/product-insights";
import type { FinancialProduct } from "@/data/product-types";
import {
  KIND,
  asOfLabel,
  displayName,
  featuredIn,
  institutionFor,
  isCardProduct,
  productCheckedDate,
  productKind,
  ownPageUpdated,
  productPath,
  sentence,
  similarProducts,
} from "@/data/product-pages";
import { PRODUCTS_CHECKED } from "@/data/products.generated";
import { authorBySlug } from "@/data/site";
import { versusFor, versusPath } from "@/data/versus-pages";
import {
  absoluteUrl,
  authorPersonSchema,
  breadcrumbSchema,
  faqPageSchema,
  fitDescription,
  fitTitle,
  jsonLdScript,
  organizationRef,
  pageSeo,
  WEBSITE_ID,
} from "@/lib/seo";

const TEAM = {
  card: {
    author: "editorial-team",
    reviewer: "editorial-team",
    hub: "best-credit-cards",
    label: "Best Credit Cards",
  },
  bank: {
    author: "editorial-team",
    reviewer: "editorial-team",
    hub: "best-banks",
    label: "Best Banks",
  },
  loan: {
    author: "editorial-team",
    reviewer: "editorial-team",
    hub: "best-loans",
    label: "Best Loans",
  },
} as const;

/** Descriptive anchor text for an official source link, from what the URL points to. */
function sourceLabel(p: FinancialProduct, url: string): string {
  const u = url.toLowerCase();
  const pdf = u.endsWith(".pdf") ? " (PDF)" : "";
  let what = "product details";
  if (url === p.officialUrl) what = "official product page";
  else if (
    /pricing-?and-?terms|rates-?(and-)?fees|rates-fees|terms-and-conditions|cardmember|clarity/.test(
      u,
    )
  )
    what = "pricing and terms";
  else if (/agreement|disclosure/.test(u)) what = "account agreement and disclosures";
  else if (/fee|absf|schedule/.test(u)) what = "fee schedule";
  else if (/rate/.test(u)) what = "current rates";
  else if (/identification|eligib|requirement|support|faq|help/.test(u))
    what = "requirements and FAQs";
  else if (/compare/.test(u)) what = "account comparison";
  else if (/offer|bonus|promo/.test(u)) what = "new-customer offer";
  const name = displayName(p);
  // "Chime Checking Account" + "account agreement…" would read "Account account".
  if (/\baccount$/i.test(name)) what = what.replace(/^account /, "");
  return `${name} ${what}${pdf}`;
}

function productFaqs(p: FinancialProduct) {
  const card = isCardProduct(p);
  if (productKind(p) === "loan") {
    return [
      {
        q: `What APR does ${displayName(p)} charge?`,
        a: `${p.institution} lists ${p.rate.value}${p.rate.conditions ? ` (${p.rate.conditions})` : ""}, as of ${asOfLabel(p.asOf)}. Your rate depends on your credit, term and loan details — confirm on the official page.`,
      },
      {
        q: `How much can I borrow with ${displayName(p)}?`,
        a: `${sentence(`Loan amount: ${p.loanAmount ?? "not stated by the lender"}`)} ${sentence(`Terms: ${p.loanTerms ?? "not stated by the lender"}`)}`,
      },
      {
        q: `Does ${displayName(p)} charge an origination fee?`,
        a: sentence(`Origination fee: ${p.originationFee ?? "not stated by the lender"}`),
      },
      ...(p.creditRequirement
        ? [
            {
              q: `What credit do you need for ${displayName(p)}?`,
              a: sentence(`${p.institution} states: ${p.creditRequirement}`),
            },
          ]
        : []),
    ];
  }
  return [
    {
      q: card
        ? `What is the APR on the ${displayName(p)}?`
        : `What is the APY on the ${displayName(p)}?`,
      a: `${p.institution} lists ${p.rate.value}${p.rate.conditions ? ` (${p.rate.conditions})` : ""}, as of ${asOfLabel(p.asOf)}. Rates can change — confirm on the official page.`,
    },
    {
      q: card
        ? `Does the ${displayName(p)} have an annual fee?`
        : `Does the ${displayName(p)} have a monthly fee?`,
      a: card
        ? sentence(`Annual fee: ${p.annualFee ?? "not stated by the issuer"}`)
        : `${sentence(`Monthly fee: ${p.monthlyFee ?? "not stated by the bank"}`)}${p.monthlyFeeWaiver ? ` ${sentence(`Waiver: ${p.monthlyFeeWaiver}`)}` : ""}`,
    },
    ...(p.creditRequirement
      ? [
          {
            q: `What credit do you need for the ${displayName(p)}?`,
            a: sentence(`${p.institution} states: ${p.creditRequirement}`),
          },
        ]
      : []),
  ];
}

const SCHEMA_TYPE: Record<FinancialProduct["type"], string> = {
  savings: "DepositAccount",
  checking: "DepositAccount",
  "money-market": "DepositAccount",
  cd: "DepositAccount",
  "credit-card": "CreditCard",
  "personal-loan": "LoanOrCredit",
  "auto-loan": "LoanOrCredit",
  mortgage: "MortgageLoan",
};

/** First percentage in a published rate string ("4.20% APY" → 4.2). */
function firstPercent(value: string): number | undefined {
  const m = value.match(/(\d+(?:\.\d+)?)\s*%/);
  return m ? Number(m[1]) : undefined;
}

/**
 * The product itself as a schema.org FinancialProduct subtype, with the
 * published rate, fees and provider, so the page's subject is machine-readable.
 */
function productSchema(p: FinancialProduct, id: string) {
  const institution = institutionFor(p);
  const rate = firstPercent(p.rate.value);
  const fees = [
    p.annualFee && `Annual fee: ${p.annualFee}`,
    p.monthlyFee && `Monthly fee: ${p.monthlyFee}`,
    p.originationFee && `Origination fee: ${p.originationFee}`,
    p.balanceTransferFee && `Balance transfer fee: ${p.balanceTransferFee}`,
    p.foreignTransactionFee && `Foreign transaction fee: ${p.foreignTransactionFee}`,
    p.earlyWithdrawalPenalty && `Early withdrawal penalty: ${p.earlyWithdrawalPenalty}`,
    ...p.otherFees,
  ].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": SCHEMA_TYPE[p.type],
    "@id": id,
    name: p.product,
    description:
      p.highlights
        .slice(0, 3)
        .map((h) => h.trim().replace(/[.;]?$/, "."))
        .join(" ") || `${p.product} from ${p.institution}.`,
    url: p.officialUrl,
    category: p.category ?? p.type,
    provider: {
      "@type": "BankOrCreditUnion",
      name: p.institution,
      ...(institution ? { url: absoluteUrl(`/institutions/${institution.slug}`) } : {}),
    },
    ...(rate !== undefined
      ? p.rate.kind === "APR"
        ? { annualPercentageRate: rate }
        : { interestRate: { "@type": "QuantitativeValue", value: rate, unitText: "APY %" } }
      : {}),
    ...(fees.length ? { feesAndCommissionsSpecification: fees.join(". ") } : {}),
    ...(p.minimumDeposit
      ? {
          amount: {
            "@type": "MonetaryAmount",
            currency: "USD",
            description: `Minimum deposit: ${p.minimumDeposit}`,
          },
        }
      : {}),
    ...(p.loanAmount
      ? { amount: { "@type": "MonetaryAmount", currency: "USD", description: p.loanAmount } }
      : {}),
    ...(p.loanTerms
      ? { loanTerm: { "@type": "QuantitativeValue", description: p.loanTerms } }
      : {}),
  };
}

export function productHead(p: FinancialProduct) {
  const card = isCardProduct(p);
  const kind = productKind(p);
  const loan = kind === "loan";
  const team = TEAM[kind];
  const path = productPath(p);
  const name = displayName(p);
  const title = fitTitle(
    `${name}: Rates, Fees & Details | USAccountGuide`,
    `${name}: Rates, Fees & Details`,
    `${name} | USAccountGuide`,
    name,
  );
  const base = `${displayName(p)}: ${p.rate.kind} ${p.rate.value}, ${
    loan
      ? `amounts ${p.loanAmount ?? "not stated"}`
      : card
        ? `annual fee ${p.annualFee ?? "not stated"}`
        : `monthly fee ${p.monthlyFee ?? "not stated"}`
  }.`;
  const description = fitDescription(
    base,
    "Conditions, fees, eligibility, pros, cons and who it suits, from official terms.",
    "Conditions, fees, eligibility and who it suits.",
    "Fees, pros and cons.",
  );
  const reviewer = authorBySlug(team.reviewer);
  const productId = `${absoluteUrl(path)}#product`;
  return {
    ...pageSeo({
      title,
      description,
      path,
      keywords: [
        p.product,
        `${p.product} review`,
        `${p.product} ${card ? "APR" : "APY"}`,
        p.institution,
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
          inLanguage: "en-US",
          isPartOf: { "@id": WEBSITE_ID },
          dateModified: ownPageUpdated(p),
          lastReviewed: ownPageUpdated(p),
          ...(reviewer ? { reviewedBy: authorPersonSchema(reviewer) } : {}),
          publisher: organizationRef,
          mainEntity: { "@id": productId },
        },
        productSchema(p, productId),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: team.label, path: `/${team.hub}` },
          { name: displayName(p), path },
        ]),
        faqPageSchema(productFaqs(p)),
      ]),
    ],
  };
}

export function ProductPageView({ product }: { product: FinancialProduct }) {
  const card = isCardProduct(product);
  const kind = productKind(product);
  const loan = kind === "loan";
  const team = TEAM[kind];
  const checked = productCheckedDate(product);
  const pros = product.highlights.slice(0, 6);
  const cons = product.restrictions.slice(0, 5);
  const features = featuredIn(product.id);
  const primary =
    features[0]?.pick ??
    (product.editorial ? { productId: product.id, ...product.editorial } : undefined);
  const institution = institutionFor(product);
  const similar = similarProducts(product);
  const faqs = productFaqs(product);
  const matchups = versusFor(product.id);

  return (
    <SiteShell>
      <article className="mx-auto max-w-4xl px-4 py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
          <span className="px-2">/</span>
          <ComparisonLink hub={team.hub} slug="" className="hover:text-foreground">
            {team.label}
          </ComparisonLink>
          <span className="px-2">/</span>
          <a href={`${KIND[kind].base}/`} className="hover:text-foreground">
            All {KIND[kind].plural}
          </a>
          <span className="px-2">/</span>
          <span className="text-foreground">{displayName(product)}</span>
        </nav>

        <p className="mt-4 text-sm font-medium text-accent-foreground">
          {institution ? (
            <a href={`/institutions/${institution.slug}/`} className="hover:underline">
              {product.institution}
            </a>
          ) : (
            product.institution
          )}
        </p>
        <h1 className="mt-1 text-4xl">{displayName(product)}</h1>
        {primary ? (
          <p className="subtitle mt-3 text-lg text-muted-foreground">
            <RichText text={primary.why} />
          </p>
        ) : null}

        <CompactByline author={authorBySlug(team.author)} updated={ownPageUpdated(product)} />

        <dl className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            [product.rate.kind, product.rate.value],
            loan
              ? ["Loan amount", product.loanAmount ?? "Not stated"]
              : card
                ? ["Annual fee", product.annualFee ?? "Not stated"]
                : ["Monthly fee", product.monthlyFee ?? "Not stated"],
            loan
              ? ["Origination fee", product.originationFee ?? "Not stated"]
              : card
                ? ["Foreign transaction fee", product.foreignTransactionFee ?? "Not stated"]
                : ["Minimum deposit", product.minimumDeposit ?? "Not stated"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl border border-border p-4">
              <dt className="text-xs text-muted-foreground">{k}</dt>
              <dd className="mt-1 font-display text-xl">{v}</dd>
            </div>
          ))}
        </dl>
        {checked ? (
          <p className="mt-3 text-sm text-muted-foreground">
            Rates and fees checked on {product.brand}&apos;s official site on{" "}
            <time dateTime={checked}>{asOfLabel(product.asOf)}</time>.
          </p>
        ) : null}

        {primary ? (
          <div className="mt-8">
            <ProductCard pick={primary} product={product} variant="page" />
          </div>
        ) : null}

        {productInsights(product).map((table) => (
          <InsightTableView key={table.id} table={table} />
        ))}

        {pros.length || cons.length ? (
          <section className="mt-10" aria-labelledby="pros-cons">
            <h2 id="pros-cons" className="font-display text-2xl">
              Pros and cons
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-border p-5">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-accent-foreground">
                  Pros
                </h3>
                <ul className="mt-2 grid gap-2 text-sm">
                  {pros.map((x) => (
                    <li key={x} className="flex gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      <span className="min-w-0 wrap-anywhere">{x}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-border p-5">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground">
                  Cons
                </h3>
                <ul className="mt-2 grid gap-2 text-sm">
                  {(cons.length ? cons : primary ? [primary.watchOut] : []).map((x) => (
                    <li key={x} className="flex gap-2">
                      <Minus
                        className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                        aria-hidden="true"
                      />
                      <span className="min-w-0 wrap-anywhere">{x}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Based only on terms {product.institution} publishes; not a rating and not a
              recommendation to apply.
            </p>
          </section>
        ) : null}

        {features.length ? (
          <section className="mt-10" aria-labelledby="featured-in">
            <h2 id="featured-in" className="font-display text-2xl">
              Where we rank it
            </h2>
            <ul className="mt-4 grid gap-3">
              {features.map(({ page, pick }) => (
                <li key={`${page.hub}/${page.slug}`}>
                  <ComparisonLink
                    hub={page.hub}
                    slug={page.slug}
                    className="block rounded-xl border border-border p-4 transition-colors hover:bg-accent"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wide text-accent-foreground">
                      {pick.bestFor}
                    </span>
                    <span className="mt-1 block font-medium">{page.h1}</span>
                  </ComparisonLink>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {matchups.length ? (
          <section className="mt-10" aria-labelledby="head-to-head">
            <h2 id="head-to-head" className="font-display text-2xl">
              Head-to-head comparisons
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {matchups.map((v) => {
                const other = v.a.id === product.id ? v.b : v.a;
                return (
                  <li key={v.slug}>
                    <a
                      href={`${versusPath(v)}/`}
                      className="block h-full rounded-xl border border-border p-4 transition-colors hover:bg-accent"
                    >
                      <span className="font-medium">
                        {displayName(product)} vs {displayName(other)}
                      </span>
                      <span className="block text-sm text-muted-foreground">
                        Fees, rates and our verdict, side by side
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}

        <section className="prose-content mt-10" aria-labelledby="product-faqs">
          <h2 id="product-faqs">Frequently asked questions</h2>
          {faqs.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </section>

        <section className="mt-10" aria-labelledby="official-sources">
          <h2 id="official-sources" className="font-display text-2xl">
            Official {product.brand} sources
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Every rate, fee and condition on this page was copied from these {product.brand} pages
            {checked ? (
              <> and last checked on {asOfLabel(product.asOf)}</>
            ) : (
              <> in {PRODUCTS_CHECKED}</>
            )}
            . Approval and terms are at the institution&apos;s discretion and can change, so confirm
            them there before you apply.
          </p>
          <ul className="mt-3 grid gap-2 text-sm">
            {[...new Set([product.officialUrl, ...product.sourceUrls])]
              .filter((url) => /^https?:\/\//.test(url))
              .map((url) => (
                <li key={url}>
                  <a
                    href={url}
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    className="inline-flex items-start gap-1.5 text-accent-foreground underline underline-offset-2 hover:decoration-2"
                  >
                    <span className="min-w-0 wrap-anywhere">{sourceLabel(product, url)}</span>
                    <ExternalLink className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
          </ul>
        </section>

        <EditorialDisclosure />

        {similar.length ? (
          <section className="mt-10" aria-labelledby="similar">
            <h2 id="similar" className="font-display text-2xl">
              Compare with similar {KIND[kind].noun}s
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {similar.map((s) => (
                <li key={s.id}>
                  <a
                    href={`${productPath(s)}/`}
                    className="block h-full rounded-xl border border-border p-4 transition-colors hover:bg-accent"
                  >
                    <span className="font-medium">{displayName(s)}</span>
                    <span className="block text-sm text-muted-foreground">
                      {s.institution} · {s.rate.kind} {s.rate.value}
                    </span>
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
