import { Link } from "@tanstack/react-router";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { RichText } from "@/components/rich-text";
import type { FinancialProduct, ProductPick } from "@/data/product-types";
import { PRODUCTS_CHECKED, productById } from "@/data/products.generated";
import { asOfLabel, displayName, productKind, productPath } from "@/data/product-pages";

const NOT_STATED = "Not stated by issuer";
const show = (v: string | null | undefined) => v ?? NOT_STATED;
const isCard = (p: FinancialProduct) => p.type === "credit-card";

/** Picks resolved to products; picks whose product is missing are skipped. */
export function resolvePicks(picks: ProductPick[]) {
  return picks
    .map((pick) => ({ pick, product: productById(pick.productId) }))
    .filter((x): x is { pick: ProductPick; product: FinancialProduct } => Boolean(x.product));
}

export function EditorialDisclosure() {
  return (
    <aside className="mt-6 flex gap-3 rounded-xl border border-border bg-surface p-4 text-sm text-muted-foreground">
      <ShieldCheck className="mt-0.5 size-5 shrink-0 text-foreground" aria-hidden="true" />
      <p className="!my-0">
        <strong className="text-foreground">Independent and unpaid.</strong> No bank, lender or card
        issuer pays for placement on this page, and we earn nothing if you open an account or take a
        loan. Rates, fees and offers were copied from each institution&apos;s official site in{" "}
        {PRODUCTS_CHECKED} and can change at any time — confirm on the official page before
        applying. See{" "}
        <Link
          to="/how-we-compare/"
          className="text-accent-foreground underline underline-offset-2 hover:decoration-2"
        >
          how we compare
        </Link>
        .
      </p>
    </aside>
  );
}

/** Compact overview table at the top of a comparison page. */
export function ComparisonTable({ picks }: { picks: ProductPick[] }) {
  const rows = resolvePicks(picks);
  if (!rows.length) return null;
  const cards = isCard(rows[0]!.product);
  const loans = productKind(rows[0]!.product) === "loan";
  const head = loans
    ? ["Lender", "APR", "Loan amount", "Terms"]
    : cards
      ? ["Card", "APR", "Annual fee", "Rewards"]
      : ["Account", "APY", "Monthly fee", "Min. deposit"];
  return (
    <figure className="mt-8">
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[640px] text-left text-sm">
          <caption className="border-b border-border bg-surface px-4 py-3 text-left font-semibold text-foreground">
            Our picks at a glance
          </caption>
          <thead className="bg-muted">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">
                {head[0]}
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Best for
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                {head[1]}
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                {head[2]}
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                {head[3]}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ pick, product }) => (
              <tr key={product.id} className="border-t border-border align-top">
                <th scope="row" className="px-4 py-3 font-medium text-foreground">
                  <a href={`${productPath(product)}/`} className="hover:underline">
                    {displayName(product)}
                  </a>
                  <span className="block text-xs font-normal text-muted-foreground">
                    {product.institution}
                  </span>
                </th>
                <td className="px-4 py-3 text-muted-foreground">{pick.bestFor}</td>
                <td className="px-4 py-3 tabular-nums text-muted-foreground">
                  {product.rate.value}
                </td>
                <td className="px-4 py-3 tabular-nums text-muted-foreground">
                  {show(
                    loans ? product.loanAmount : cards ? product.annualFee : product.monthlyFee,
                  )}
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {loans ? (
                    <span className="line-clamp-3">{show(product.loanTerms)}</span>
                  ) : cards ? (
                    <span className="line-clamp-3">{show(product.rewards)}</span>
                  ) : (
                    show(product.minimumDeposit)
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-2 text-xs text-muted-foreground">
        Terms as published by each institution in {PRODUCTS_CHECKED}. Select a name for full
        details, conditions and fees.
      </figcaption>
    </figure>
  );
}

function Fact({ label, value }: { label: string; value: string | null | undefined }) {
  return (
    <div className="border-b border-border/70 py-2 sm:grid sm:grid-cols-[11rem_1fr] sm:gap-4">
      <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-0.5 text-sm text-foreground sm:mt-0">{show(value)}</dd>
    </div>
  );
}

/** Full breakdown of one product: every required field, conditions and fit. */
export function ProductCard({
  pick,
  product,
  index,
  variant = "list",
}: {
  pick: ProductPick;
  product: FinancialProduct;
  index?: number;
  /** "list" inside a comparison page (links to the product page); "page" on the product page itself. */
  variant?: "list" | "page";
}) {
  const href = `${productPath(product)}/`;
  const cards = isCard(product);
  const loan = productKind(product) === "loan";
  const rateLabel = product.rate.kind;
  const extraFees = [
    ...(cards && product.foreignTransactionFee
      ? [`Foreign transaction fee: ${product.foreignTransactionFee}`]
      : []),
    ...(cards && product.balanceTransferFee
      ? [`Balance transfer fee: ${product.balanceTransferFee}`]
      : []),
    ...(!cards && product.overdraft ? [`Overdraft: ${product.overdraft}`] : []),
    ...product.otherFees,
  ];
  return (
    <section
      id={product.id}
      aria-labelledby={`${product.id}-name`}
      className="scroll-mt-24 rounded-2xl border border-border p-6 shadow-card"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-accent-foreground">
        {index !== undefined ? `#${index + 1} · ` : ""}
        {pick.bestFor}
      </p>
      {variant === "list" ? (
        <h3 id={`${product.id}-name`} className="mt-1 font-display text-2xl">
          <a href={href} className="hover:underline">
            {displayName(product)}
          </a>
        </h3>
      ) : (
        <h2 id={`${product.id}-name`} className="mt-1 font-display text-2xl">
          Key facts
        </h2>
      )}
      <p className="text-sm text-muted-foreground">{product.institution}</p>

      <p className="mt-4 text-foreground">
        <RichText text={pick.why} />
      </p>

      <dl className="mt-5">
        <Fact label="Institution" value={product.institution} />
        <Fact label="Product" value={product.product} />
        <Fact
          label={rateLabel}
          value={
            product.rate.conditions
              ? `${product.rate.value} — ${product.rate.conditions}`
              : product.rate.value
          }
        />
        {product.rateTable.length ? (
          <div className="border-b border-border/70 py-2 sm:grid sm:grid-cols-[11rem_1fr] sm:gap-4">
            <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {product.type === "cd" ? "Terms and APYs" : loan ? "Published rates" : "Rate tiers"}
            </dt>
            <dd className="mt-1 sm:mt-0">
              <table className="w-full text-sm">
                <caption className="sr-only">
                  {product.product}{" "}
                  {product.type === "cd"
                    ? "terms and APYs"
                    : loan
                      ? "published rates"
                      : "rate tiers"}
                </caption>
                <tbody>
                  {product.rateTable.map((row) => (
                    <tr key={row.label} className="border-b border-border/50 last:border-0">
                      <th
                        scope="row"
                        className="py-1 pr-4 text-left font-normal text-muted-foreground"
                      >
                        {row.label}
                      </th>
                      <td className="py-1 text-right tabular-nums text-foreground">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </dd>
          </div>
        ) : null}
        {product.earlyWithdrawalPenalty ? (
          <Fact label="Early withdrawal penalty" value={product.earlyWithdrawalPenalty} />
        ) : null}
        {cards && product.introApr ? <Fact label="Intro APR" value={product.introApr} /> : null}
        {loan ? (
          <>
            <Fact label="Loan amount" value={product.loanAmount} />
            <Fact
              label={product.type === "mortgage" ? "Loan types" : "Terms"}
              value={product.loanTerms}
            />
            <Fact label="Origination fee" value={product.originationFee} />
            <Fact label="Funding time" value={product.fundingTime} />
          </>
        ) : (
          <>
            <Fact label="Annual fee" value={product.annualFee ?? (cards ? null : "None")} />
            <Fact
              label="Monthly fee"
              value={
                product.monthlyFee
                  ? product.monthlyFeeWaiver
                    ? `${product.monthlyFee} (${product.monthlyFeeWaiver})`
                    : product.monthlyFee
                  : cards
                    ? "None"
                    : null
              }
            />
            <Fact
              label={
                cards && product.category === "secured" ? "Security deposit" : "Minimum deposit"
              }
              value={product.minimumDeposit ?? (cards ? "None" : null)}
            />
          </>
        )}
        <Fact
          label="Credit requirement"
          value={product.creditRequirement ?? (cards || loan ? null : "No credit check stated")}
        />
        {loan ? null : (
          <Fact
            label="Rewards"
            value={
              [
                product.rewards,
                product.welcomeBonus ? `Welcome offer: ${product.welcomeBonus}` : null,
              ]
                .filter(Boolean)
                .join(" · ") || null
            }
          />
        )}
        <Fact label="Eligibility" value={product.eligibility} />
        {!cards && product.insurance ? (
          <Fact label="Deposit insurance" value={product.insurance} />
        ) : null}
      </dl>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl bg-primary-soft p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-accent-foreground">
            Good for
          </p>
          <p className="mt-1 text-sm text-foreground">
            <RichText text={pick.goodFor} />
          </p>
        </div>
        <div className="rounded-xl border border-amber-600/40 bg-amber-50 p-4 dark:bg-amber-950/30">
          <p className="text-xs font-semibold uppercase tracking-wide text-foreground">
            Watch out for
          </p>
          <p className="mt-1 text-sm text-foreground">
            <RichText text={pick.watchOut} />
          </p>
        </div>
      </div>

      {extraFees.length || product.restrictions.length || product.perks.length ? (
        <details className="mt-4 rounded-xl border border-border p-4 text-sm">
          <summary className="cursor-pointer font-medium text-foreground">
            Fees, conditions and restrictions
          </summary>
          {product.perks.length ? (
            <>
              <p className="mt-3 font-medium text-foreground">Perks and credits</p>
              <ul className="mt-1 list-disc pl-5 text-muted-foreground">
                {product.perks.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </>
          ) : null}
          {extraFees.length ? (
            <>
              <p className="mt-3 font-medium text-foreground">Other fees</p>
              <ul className="mt-1 list-disc pl-5 text-muted-foreground">
                {extraFees.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </>
          ) : null}
          {product.restrictions.length ? (
            <>
              <p className="mt-3 font-medium text-foreground">Conditions and restrictions</p>
              <ul className="mt-1 list-disc pl-5 text-muted-foreground">
                {product.restrictions.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </>
          ) : null}
          {product.graduation ? (
            <p className="mt-3 text-muted-foreground">Upgrading: {product.graduation}</p>
          ) : null}
          {product.reportsToBureaus ? (
            <p className="mt-1 text-muted-foreground">
              Credit reporting: {product.reportsToBureaus}
            </p>
          ) : null}
        </details>
      ) : null}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <a
          href={product.officialUrl}
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 btn rounded-md bg-cta px-4 py-2 text-sm text-cta-foreground hover:bg-cta/90"
        >
          Official {displayName(product)} page
          <ExternalLink className="size-4" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <div className="flex flex-wrap items-center gap-4">
          {variant === "list" ? (
            <a href={href} className="text-sm font-medium text-accent-foreground underline underline-offset-2 hover:decoration-2">
              Full details →
            </a>
          ) : null}
          <p className="text-xs text-muted-foreground">Terms as of {asOfLabel(product.asOf)}</p>
        </div>
      </div>
    </section>
  );
}
