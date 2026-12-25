import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, ExternalLink, ShieldCheck } from "lucide-react";
import { RichText } from "@/components/rich-text";
import type { FinancialProduct, ProductPick } from "@/data/product-types";
import { PRODUCTS_CHECKED, productById } from "@/data/products.generated";
import { asOfLabel, displayName, productKind, productPath } from "@/data/product-pages";
import { feeDollars, percent } from "@/lib/head-to-head";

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

/**
 * Split a published value into its headline and its conditions, so
 * "$0 (Standard); Plus $30/month" reads as "$0" with the rest underneath.
 */
function splitTerm(text: string): { main: string; note: string } {
  const i = text.search(/\s*[;(]/);
  if (i <= 0) return { main: text, note: "" };
  const rest = text
    .slice(i)
    .replace(/^[\s;]+/, "")
    .trim();
  const wrapped = /^\(([^()]*)\)$/.exec(rest);
  return { main: text.slice(0, i), note: wrapped ? wrapped[1]! : rest };
}

type PickRow = ReturnType<typeof resolvePicks>[number];
interface SortOption {
  id: string;
  label: string;
  /** Lower sorts first; undefined (not published as a number) goes last. */
  key: (p: FinancialProduct) => number | undefined;
}

/** Loans have no sort: their headline APRs are for different terms and loan types. */
const SORTS: Record<"card" | "bank", SortOption[]> = {
  card: [
    { id: "fee", label: "Lowest annual fee", key: (p) => feeDollars(p.annualFee) },
    { id: "rate", label: "Lowest starting APR", key: (p) => percent(p.rate.value) },
  ],
  bank: [
    {
      id: "rate",
      label: "Highest listed APY",
      key: (p) => {
        const apy = percent(p.rate.value);
        return apy === undefined ? undefined : -apy;
      },
    },
    { id: "fee", label: "Lowest monthly fee", key: (p) => feeDollars(p.monthlyFee) },
  ],
};

function sortRows(rows: PickRow[], sort: SortOption | undefined) {
  if (!sort) return rows;
  const key = (r: PickRow) => sort.key(r.product) ?? Infinity;
  return [...rows].sort((x, y) => (key(x) === key(y) ? 0 : key(x) - key(y)));
}

function TermCell({
  label,
  value,
  strong = false,
  clamp = false,
}: {
  label: string;
  value: string | null | undefined;
  strong?: boolean;
  clamp?: boolean;
}) {
  const { main, note } = clamp ? { main: show(value), note: "" } : splitTerm(show(value));
  return (
    <td
      role="cell"
      className="max-sm:grid max-sm:grid-cols-[6.5rem_1fr] max-sm:gap-3 max-sm:border-t max-sm:border-border max-sm:py-2.5 sm:px-3 sm:pt-4"
    >
      <span className="text-muted-foreground sm:hidden" aria-hidden="true">
        {label}
      </span>
      <span className="min-w-0">
        <span
          className={`tabular-nums first-letter:uppercase ${strong ? "text-base font-semibold text-foreground" : "text-foreground"} ${clamp ? "line-clamp-3" : "block"}`}
        >
          {main}
        </span>
        {note ? <span className="mt-0.5 block text-xs text-muted-foreground">{note}</span> : null}
      </span>
    </td>
  );
}

/**
 * Overview of a comparison page's picks. One table for every screen: on phones
 * each product becomes a card, so rates and fees are never scrolled out of
 * view. Roles are explicit because changing `display` drops table semantics.
 */
export function ComparisonTable({ picks }: { picks: ProductPick[] }) {
  const [sortId, setSortId] = useState("");
  const rows = resolvePicks(picks);
  if (!rows.length) return null;
  const cards = isCard(rows[0]!.product);
  const loans = productKind(rows[0]!.product) === "loan";
  const head = loans
    ? ["Lender", "APR", "Loan amount", "Terms"]
    : cards
      ? ["Card", "APR", "Annual fee", "Rewards"]
      : ["Account", "APY", "Monthly fee", "Min. deposit"];
  const sorts =
    loans || rows.length < 3
      ? []
      : SORTS[cards ? "card" : "bank"].filter(
          (s) => new Set(rows.map((r) => s.key(r.product))).size > 1,
        );
  const sort = sorts.find((s) => s.id === sortId);
  return (
    <figure className="mt-6">
      <h2 className="font-display text-2xl">Our picks at a glance</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        {rows.length} compared · Terms checked {PRODUCTS_CHECKED} · No paid placement
      </p>
      {sorts.length ? (
        <div role="group" aria-label="Sort picks" className="chip-row mt-3 flex gap-2 sm:flex-wrap">
          {[{ id: "", label: "Our order" }, ...sorts].map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={sortId === s.id}
              onClick={() => setSortId(s.id)}
              className={`min-h-11 whitespace-nowrap rounded-full border px-4 text-sm transition-colors sm:min-h-9 ${
                sortId === s.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:bg-accent"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      ) : null}
      <div className="mt-4 sm:overflow-clip sm:rounded-xl sm:border sm:border-border">
        <table role="table" className="w-full text-left text-sm max-sm:block sm:table-fixed">
          <caption className="sr-only">Our picks at a glance</caption>
          <colgroup className="max-sm:hidden">
            <col className="w-[32%]" />
            <col className="w-[22%]" />
            <col className="w-[20%]" />
            <col />
          </colgroup>
          <thead role="rowgroup" className="bg-muted max-sm:sr-only">
            <tr role="row">
              {head.map((label) => (
                <th
                  key={label}
                  role="columnheader"
                  scope="col"
                  className="px-3 py-3 font-medium first:pl-4"
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          {sortRows(rows, sort).map(({ pick, product }) => {
            const name = displayName(product);
            return (
              <tbody
                key={product.id}
                role="rowgroup"
                className="align-top max-sm:mb-3 max-sm:block max-sm:rounded-2xl max-sm:border max-sm:border-border max-sm:bg-background max-sm:p-4 sm:border-t sm:border-border"
              >
                <tr role="row" className="max-sm:block">
                  <th
                    role="rowheader"
                    scope="row"
                    className="font-normal max-sm:block max-sm:pb-3 sm:py-4 sm:pl-4 sm:pr-3 sm:pb-2"
                  >
                    <span className="inline-block rounded-md bg-primary-soft px-2 py-1 text-xs font-semibold leading-snug text-accent-foreground">
                      {pick.bestFor}
                    </span>
                    <a
                      href={`${productPath(product)}/`}
                      className="mt-2 block font-display text-lg font-semibold leading-snug text-foreground hover:underline sm:text-base"
                    >
                      {name}
                    </a>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {product.institution}
                    </span>
                  </th>
                  <TermCell label={head[1]!} value={product.rate.value} strong />
                  <TermCell
                    label={head[2]!}
                    value={
                      loans ? product.loanAmount : cards ? product.annualFee : product.monthlyFee
                    }
                    strong={!loans}
                  />
                  <TermCell
                    label={head[3]!}
                    value={
                      loans ? product.loanTerms : cards ? product.rewards : product.minimumDeposit
                    }
                    clamp={loans || cards}
                  />
                </tr>
                <tr role="row" className="max-sm:block">
                  <td role="cell" colSpan={4} className="max-sm:block sm:px-4 sm:pb-3">
                    <div className="flex flex-wrap items-start justify-between gap-x-4 max-sm:border-t max-sm:border-border max-sm:pt-1">
                      <details className="group/why open:basis-full sm:open:order-last">
                        <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 font-medium text-foreground sm:min-h-9 [&::-webkit-details-marker]:hidden">
                          Why we picked it
                          <span className="sr-only">: {name}</span>
                          <ChevronDown
                            className="size-4 transition-transform group-open/why:rotate-180"
                            aria-hidden="true"
                          />
                        </summary>
                        <div className="grid gap-3 pb-3 leading-relaxed text-muted-foreground">
                          <p>
                            <RichText text={pick.why} />
                          </p>
                          <p>
                            <strong className="text-foreground">Good for: </strong>
                            <RichText text={pick.goodFor} />
                          </p>
                          <p className="rounded-lg border border-amber-600/40 bg-amber-50 p-3 text-foreground dark:bg-amber-950/30">
                            <strong>Watch out for: </strong>
                            <RichText text={pick.watchOut} />
                          </p>
                        </div>
                      </details>
                      <a
                        href={`${productPath(product)}/`}
                        className="ml-auto inline-flex min-h-11 items-center gap-1 font-semibold text-accent-foreground hover:underline sm:min-h-9"
                      >
                        Full details
                        <span className="sr-only">: {name}</span>
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </a>
                    </div>
                  </td>
                </tr>
              </tbody>
            );
          })}
        </table>
      </div>
      <figcaption className="mt-2 text-xs text-muted-foreground">
        {sort
          ? "Sorted by the headline figure each institution publishes. Some require conditions, such as direct deposit, a minimum balance or a credit tier. "
          : ""}
        Terms as published by each institution in {PRODUCTS_CHECKED}. Open the full details for
        conditions and fees.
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
            <a
              href={href}
              className="text-sm font-medium text-accent-foreground underline underline-offset-2 hover:decoration-2"
            >
              Full details →
            </a>
          ) : null}
          <p className="text-xs text-muted-foreground">Terms as of {asOfLabel(product.asOf)}</p>
        </div>
      </div>
    </section>
  );
}
