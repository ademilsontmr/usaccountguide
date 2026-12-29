import { useMemo, useState } from "react";
import { ArrowLeftRight, Check, ExternalLink, Minus, Trophy } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { CompactByline } from "@/components/editorial-byline";
import { PageBreadcrumb } from "@/components/page-breadcrumb";
import { EditorialDisclosure } from "@/components/product-comparison";
import { RichText } from "@/components/rich-text";
import type { FinancialProduct, ProductPick } from "@/data/product-types";
import {
  KIND,
  asOfLabel,
  displayName,
  featuredIn,
  latestProductUpdated,
  productPath,
  productsOfKind,
} from "@/data/product-pages";
import { PRODUCTS_CHECKED } from "@/data/products.generated";
import { authorBySlug, EDITORIAL_TEAM_SLUG } from "@/data/site";
import {
  VERSUS_BASE,
  versusOfKind,
  versusPath,
  versusSlug,
  type VersusKind,
  type VersusPage,
} from "@/data/versus-pages";
import { headToHead, type HeadToHead, type Side } from "@/lib/head-to-head";
import {
  absoluteUrl,
  authorPersonSchema,
  breadcrumbSchema,
  faqPageSchema,
  fitDescription,
  fitTitle,
  itemListSchema,
  jsonLdScript,
  organizationRef,
  pageSeo,
  WEBSITE_ID,
} from "@/lib/seo";

const HUB = {
  card: { label: "Best Credit Cards", path: "/best-credit-cards", index: "Card vs card" },
  bank: { label: "Best Banks", path: "/best-banks", index: "Account vs account" },
} as const;

/** The editorial summary we already publish for a product, if any. */
function pickFor(p: FinancialProduct): Omit<ProductPick, "productId"> | undefined {
  return featuredIn(p.id)[0]?.pick ?? p.editorial ?? undefined;
}

function sentenceList(items: string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

function versusFaqs(v: VersusPage, h: HeadToHead) {
  const na = displayName(v.a);
  const nb = displayName(v.b);
  const card = v.kind === "card";
  const fee = (p: FinancialProduct) => (card ? p.annualFee : p.monthlyFee) ?? "not stated";
  const rate = (p: FinancialProduct) =>
    `${p.rate.value}${/APR|APY/.test(p.rate.value) ? "" : ` ${p.rate.kind}`}`;
  return [
    {
      q: `Which is better, ${na} or ${nb}?`,
      a: `${h.verdict} ${
        h.chooseA.length ? `Pick ${na} if ${sentenceList(h.chooseA)}.` : ""
      } ${h.chooseB.length ? `Pick ${nb} if ${sentenceList(h.chooseB)}.` : ""}`
        .replace(/\s+/g, " ")
        .trim(),
    },
    {
      q: card
        ? `What is the annual fee on ${na} vs ${nb}?`
        : `What is the monthly fee on ${na} vs ${nb}?`,
      a: `${na}: ${fee(v.a)}. ${nb}: ${fee(v.b)}.`,
    },
    {
      q: card
        ? `Which has the lower APR, ${na} or ${nb}?`
        : `Which pays more interest, ${na} or ${nb}?`,
      a: `${na} lists ${rate(v.a)} and ${nb} lists ${rate(v.b)}, as published in ${PRODUCTS_CHECKED}. Rates change, so confirm on each official page before you apply.`,
    },
  ];
}

/** Names people search for when the official one is too long for a title. */
const SHORT_NAMES: Record<string, string> = {
  "amex-platinum": "Amex Platinum",
  "amex-blue-cash-preferred": "Amex Blue Cash Preferred",
  "amex-blue-cash-everyday": "Amex Blue Cash Everyday",
  "amex-blue-business-plus": "Amex Blue Business Plus",
  "amex-hilton-honors": "Amex Hilton Honors",
  "amex-hilton-honors-surpass": "Amex Hilton Honors Surpass",
};

const shortName = (p: VersusPage["a"]) =>
  SHORT_NAMES[p.id] ??
  displayName(p)
    .replace(/American Express/g, "Amex")
    .replace(/Bank of America/g, "BofA")
    .replace(/Certificate of Deposit/g, "CD")
    .replace(/^(Capital One .+?) (?:Cash )?Rewards(?= Credit Card$|$)/, "$1")
    .replace(/ (?:Visa )?(?:Credit )?Card$/i, "")
    .replace(/ (?:Account|Banking)$/, "");

export function versusHead(v: VersusPage) {
  const path = versusPath(v);
  const na = displayName(v.a);
  const nb = displayName(v.b);
  const h = headToHead(v.a, v.b);
  const title = fitTitle(
    `${na} vs ${nb}: Which Is Better? | USAccountGuide`,
    `${na} vs ${nb}: Which Is Better?`,
    `${na} vs ${nb} | USAccountGuide`,
    `${na} vs ${nb}`,
    `${shortName(v.a)} vs ${shortName(v.b)}: Which Is Better?`,
    `${shortName(v.a)} vs ${shortName(v.b)}`,
  );
  const description = fitDescription(
    `${na} vs ${nb}, side by side: ${v.kind === "card" ? "annual fee, bonus, APR" : "APY, fees, deposit"} and our verdict.`,
    "Every term copied from the official pages.",
    "From official terms.",
  );
  const reviewer = authorBySlug(EDITORIAL_TEAM_SLUG);
  return {
    ...pageSeo({
      title,
      description,
      path,
      keywords: [`${na} vs ${nb}`, `${nb} vs ${na}`, v.a.product, v.b.product],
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
          dateModified: latestProductUpdated([v.a, v.b]),
          lastReviewed: latestProductUpdated([v.a, v.b]),
          ...(reviewer ? { reviewedBy: authorPersonSchema(reviewer) } : {}),
          publisher: organizationRef,
          about: [v.a, v.b].map((p) => ({
            "@type": "Thing",
            name: p.product,
            url: absoluteUrl(productPath(p)),
          })),
        },
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: HUB[v.kind].label, path: HUB[v.kind].path },
          { name: HUB[v.kind].index, path: VERSUS_BASE[v.kind] },
          { name: `${na} vs ${nb}`, path },
        ]),
        faqPageSchema(versusFaqs(v, h)),
      ]),
    ],
  };
}

function WinnerMark({ side, winner }: { side: "a" | "b"; winner: Side }) {
  if (winner === side)
    return (
      <span className="mt-1.5 flex w-fit items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground">
        <Check className="size-3" aria-hidden="true" />
        Better
      </span>
    );
  if (winner === "tie")
    return (
      <span className="mt-1.5 block w-fit rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
        Tie
      </span>
    );
  return null;
}

/**
 * Side-by-side table of every compared term, with the winner of each row. On
 * phones the term name sits above the two values, so both products stay in
 * view without sideways scrolling; the product names stick below the header.
 * Roles are explicit because changing `display` drops table semantics.
 */
export function HeadToHeadTable({
  a,
  b,
  h,
}: {
  a: FinancialProduct;
  b: FinancialProduct;
  h: HeadToHead;
}) {
  const [onlyDifferent, setOnlyDifferent] = useState(false);
  const different = h.rows.filter((r) => r.winner !== "tie" && r.a !== r.b);
  const canFilter = different.length > 0 && different.length < h.rows.length;
  const rows = canFilter && onlyDifferent ? different : h.rows;
  return (
    <figure className="mt-4">
      {canFilter ? (
        <label className="mb-2 inline-flex min-h-11 cursor-pointer items-center gap-2.5 text-sm font-medium">
          <input
            type="checkbox"
            checked={onlyDifferent}
            onChange={(e) => setOnlyDifferent(e.target.checked)}
            className="size-5 accent-[#1E63C6]"
          />
          Show only the differences
        </label>
      ) : null}
      <div className="overflow-clip rounded-xl border border-border">
        <table role="table" className="w-full text-left text-sm max-sm:block sm:table-fixed">
          <caption className="sr-only">
            {displayName(a)} vs {displayName(b)}, term by term
          </caption>
          <colgroup className="max-sm:hidden">
            <col className="w-44" />
            <col />
            <col />
          </colgroup>
          <thead
            role="rowgroup"
            className="sticky top-[69px] z-10 bg-[#0B2D5B] text-white max-sm:block xl:top-20"
          >
            <tr role="row" className="max-sm:grid max-sm:grid-cols-2">
              <th role="columnheader" scope="col" className="px-4 py-3 font-medium max-sm:sr-only">
                Term
              </th>
              {[a, b].map((p) => (
                <th
                  key={p.id}
                  role="columnheader"
                  scope="col"
                  className="px-3 py-2.5 font-semibold leading-snug sm:px-4 sm:py-3"
                >
                  {displayName(p)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup" className="max-sm:block">
            {rows.map((r) => (
              <tr
                key={r.id}
                role="row"
                className="border-t border-border align-top max-sm:grid max-sm:grid-cols-2"
              >
                <th
                  role="rowheader"
                  scope="row"
                  className="px-3 font-semibold text-foreground max-sm:col-span-2 max-sm:bg-muted max-sm:py-2 sm:px-4 sm:py-3"
                >
                  {r.label}
                </th>
                {(["a", "b"] as const).map((side) => (
                  <td
                    key={side}
                    role="cell"
                    className={`min-w-0 break-words px-3 py-3 sm:px-4 ${side === "b" ? "max-sm:border-l max-sm:border-border" : ""} ${
                      r.winner === side ? "bg-primary-soft/60 font-medium" : ""
                    }`}
                  >
                    <span className="block first-letter:uppercase">{r[side]}</span>
                    <WinnerMark side={side} winner={r.winner} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-2 text-xs text-muted-foreground">
        Terms copied from each institution&apos;s official pages ({asOfLabel(a.asOf)} and{" "}
        {asOfLabel(b.asOf)}). &ldquo;Better&rdquo; marks the stronger published term on that row
        only; rows without a mark can&apos;t be compared on one scale.
      </figcaption>
    </figure>
  );
}

/** Verdict box: who comes out ahead and who each product suits. */
export function VerdictPanel({
  a,
  b,
  h,
}: {
  a: FinancialProduct;
  b: FinancialProduct;
  h: HeadToHead;
}) {
  const winner = h.overall === "a" ? a : h.overall === "b" ? b : undefined;
  return (
    <section
      aria-labelledby="verdict"
      className="mt-5 rounded-2xl border border-primary/30 bg-primary-soft p-4 sm:mt-8 sm:p-6"
    >
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-accent-foreground">
        <Trophy className="size-4" aria-hidden="true" />
        Our verdict
      </p>
      <h2 id="verdict" className="mt-2 font-display text-2xl">
        {winner ? `${displayName(winner)} comes out ahead` : "No clear winner"}
      </h2>
      <p className="mt-2 text-foreground">{h.verdict}</p>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {(
          [
            [a, h.chooseA],
            [b, h.chooseB],
          ] as const
        ).map(([p, reasons]) => {
          const pick = pickFor(p);
          return (
            <div key={p.id} className="rounded-xl border border-border bg-background p-4">
              <h3 className="font-medium">Choose {displayName(p)} if…</h3>
              <ul className="mt-2 grid gap-1.5 text-sm">
                {reasons.map((r) => (
                  <li key={r} className="flex gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{r}</span>
                  </li>
                ))}
                {pick ? (
                  <li className="flex gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>
                      <RichText text={pick.goodFor} />
                    </span>
                  </li>
                ) : null}
                {!reasons.length && !pick ? (
                  <li className="text-muted-foreground">
                    It doesn&apos;t win any term we can compare directly; check the rewards and
                    perks below.
                  </li>
                ) : null}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/** One side of the face-off. Subgrid keeps the rows of both sides aligned. */
function FaceOffSide({ p, winner }: { p: FinancialProduct; winner: boolean }) {
  const card = p.type === "credit-card";
  const fee = (card ? p.annualFee : p.monthlyFee)?.split(/[;(]/)[0]?.trim() || "Not stated";
  return (
    <div
      className={`row-span-5 grid min-w-0 grid-rows-subgrid gap-y-0 p-4 sm:p-6 ${winner ? "bg-primary-soft/60" : ""}`}
    >
      <p className="min-h-9 pb-2">
        {winner ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
            <Trophy className="size-3" aria-hidden="true" />
            Ahead
          </span>
        ) : null}
      </p>
      <div>
        <h2 className="font-display text-lg leading-snug sm:text-2xl">
          <a href={`${productPath(p)}/`} className="hover:underline">
            {displayName(p)}
          </a>
        </h2>
        <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{p.institution}</p>
      </div>
      <p className="mt-4 text-sm">
        <span className="block text-xs text-muted-foreground">{p.rate.kind}</span>
        <span className="block font-semibold first-letter:uppercase sm:text-lg">
          {p.rate.value}
        </span>
      </p>
      <p className="mt-3 text-sm">
        <span className="block text-xs text-muted-foreground">
          {card ? "Annual fee" : "Monthly fee"}
        </span>
        <span className="block font-semibold first-letter:uppercase sm:text-lg">{fee}</span>
      </p>
      <a
        href={p.officialUrl}
        target="_blank"
        rel="nofollow noopener noreferrer"
        className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent-foreground underline underline-offset-2 hover:decoration-2"
      >
        Official page
        <span className="sr-only"> for {displayName(p)} (opens in a new tab)</span>
        <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
      </a>
    </div>
  );
}

/** Both products next to each other, with how many terms each one wins. */
function FaceOff({ v, h }: { v: VersusPage; h: HeadToHead }) {
  const ties = h.rows.filter((r) => r.winner === "tie").length;
  const total = h.winsA + h.winsB + ties;
  return (
    <div className="mt-5 overflow-hidden rounded-2xl border border-border bg-background shadow-card sm:mt-8">
      <div className="relative grid grid-cols-2 divide-x divide-border">
        <FaceOffSide p={v.a} winner={h.overall === "a"} />
        <FaceOffSide p={v.b} winner={h.overall === "b"} />
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-3 grid size-8 -translate-x-1/2 place-items-center rounded-full bg-cta font-display text-xs font-bold text-cta-foreground sm:top-5 sm:size-10 sm:text-sm"
        >
          VS
        </span>
      </div>
      {total ? (
        <div className="border-t border-border px-4 py-3 sm:px-6">
          <div className="flex h-2 gap-0.5 overflow-hidden rounded-full" aria-hidden="true">
            <span className="bg-[#0B2D5B]" style={{ flexGrow: h.winsA }} />
            <span className="bg-[#CBD5E1]" style={{ flexGrow: ties }} />
            <span className="bg-[#1E63C6]" style={{ flexGrow: h.winsB }} />
          </div>
          <p className="mt-2 flex justify-between gap-3 text-xs font-medium sm:text-sm">
            <span>
              <span className="sr-only">{displayName(v.a)}: </span>
              {h.winsA} better
            </span>
            <span className="text-muted-foreground">{ties} tied</span>
            <span>
              <span className="sr-only">{displayName(v.b)}: </span>
              {h.winsB} better
            </span>
          </p>
        </div>
      ) : null}
    </div>
  );
}

function ProsCons({ p }: { p: FinancialProduct }) {
  const pros = p.highlights.slice(0, 4);
  const cons = p.restrictions.slice(0, 4);
  return (
    <div className="rounded-xl border border-border p-5 wrap-anywhere">
      <h3 className="font-medium">{displayName(p)}</h3>
      {pros.length ? (
        <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-accent-foreground">
          Pros
        </p>
      ) : null}
      {pros.length ? (
        <ul className="mt-2 grid gap-1.5 text-sm">
          {pros.map((x) => (
            <li key={x} className="flex gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{x}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {cons.length ? (
        <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Cons and limits
        </p>
      ) : null}
      {cons.length ? (
        <ul className="mt-2 grid gap-1.5 text-sm">
          {cons.map((x) => (
            <li key={x} className="flex gap-2">
              <Minus className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <span>{x}</span>
            </li>
          ))}
        </ul>
      ) : null}
      <a
        href={`${productPath(p)}/`}
        className="mt-4 inline-block text-sm font-medium text-accent-foreground underline underline-offset-2 hover:decoration-2"
      >
        Full {displayName(p)} details →
      </a>
    </div>
  );
}

export function VersusPageView({ v }: { v: VersusPage }) {
  const h = headToHead(v.a, v.b);
  const na = displayName(v.a);
  const nb = displayName(v.b);
  const faqs = versusFaqs(v, h);
  const team = authorBySlug(EDITORIAL_TEAM_SLUG);
  const related = versusOfKind(v.kind)
    .filter(
      (o) => o.slug !== v.slug && [o.a.id, o.b.id].some((id) => id === v.a.id || id === v.b.id),
    )
    .slice(0, 6);

  return (
    <SiteShell>
      <article className="mx-auto max-w-5xl px-4 py-12">
        <PageBreadcrumb
          items={[
            { name: "Home", path: "/" },
            { name: HUB[v.kind].label, path: HUB[v.kind].path },
            { name: HUB[v.kind].index, path: VERSUS_BASE[v.kind] },
            { name: `${na} vs ${nb}`, path: versusPath(v) },
          ]}
        />
        <h1 className="mt-4 text-4xl">
          {na} vs {nb}
        </h1>
        <p className="subtitle mt-3 text-lg text-muted-foreground">
          {v.kind === "card"
            ? "Annual fee, welcome bonus, intro APR and foreign transaction fees, side by side, with the stronger term marked on each row."
            : "Rates, fees, minimum deposit and overdraft costs, side by side, with the stronger term marked on each row."}
        </p>

        <CompactByline author={team} updated={latestProductUpdated([v.a, v.b])} />

        <FaceOff v={v} h={h} />

        <VerdictPanel a={v.a} b={v.b} h={h} />

        <section className="mt-10" aria-labelledby="side-by-side">
          <h2 id="side-by-side" className="font-display text-2xl">
            Side by side
          </h2>
          <HeadToHeadTable a={v.a} b={v.b} h={h} />
          <details className="mt-3 text-sm text-muted-foreground">
            <summary className="cursor-pointer font-medium text-foreground">
              How each row is decided
            </summary>
            <ul className="mt-2 grid gap-1">
              {h.rows.map((r) => (
                <li key={r.id}>
                  <strong className="text-foreground">{r.label}:</strong> {r.rule}
                </li>
              ))}
            </ul>
          </details>
        </section>

        <section className="mt-10" aria-labelledby="pros-cons">
          <h2 id="pros-cons" className="font-display text-2xl">
            Pros and cons
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <ProsCons p={v.a} />
            <ProsCons p={v.b} />
          </div>
        </section>

        <section className="prose-content mt-10" aria-labelledby="versus-faqs">
          <h2 id="versus-faqs">Frequently asked questions</h2>
          {faqs.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </section>

        {related.length ? (
          <section className="mt-10" aria-labelledby="more-matchups">
            <h2 id="more-matchups" className="font-display text-2xl">
              More head-to-head comparisons
            </h2>
            <VersusList pages={related} />
          </section>
        ) : null}
        <p className="mt-6 text-sm">
          <a
            href={`${VERSUS_BASE[v.kind]}/`}
            className="font-medium text-accent-foreground underline underline-offset-2 hover:decoration-2"
          >
            Compare any two {KIND[v.kind].plural} →
          </a>
        </p>
        <EditorialDisclosure />
      </article>
    </SiteShell>
  );
}

export function VersusList({ pages }: { pages: VersusPage[] }) {
  return (
    <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {pages.map((o) => (
        <li key={o.slug}>
          <a
            href={`${versusPath(o)}/`}
            className="block h-full rounded-xl border border-border p-4 transition-colors hover:bg-accent"
          >
            <span className="font-medium">
              {displayName(o.a)} <span className="text-muted-foreground">vs</span>{" "}
              {displayName(o.b)}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/* --------------------------------- Index --------------------------------- */

const INDEX_COPY = {
  card: {
    h1: "Compare credit cards side by side",
    title: "Credit Card vs Credit Card: Side-by-Side Comparisons",
    intro:
      "Pick any two cards to see annual fees, welcome bonuses, intro APRs and foreign transaction fees next to each other, with the stronger term marked. Or start from a popular matchup below.",
  },
  bank: {
    h1: "Compare bank accounts side by side",
    title: "Bank Account vs Bank Account: Side-by-Side Comparisons",
    intro:
      "Pick any two accounts of the same type to see APY, monthly fees, minimum deposits and overdraft costs next to each other, with the stronger term marked. Or start from a popular matchup below.",
  },
} as const;

export function versusIndexHead(kind: VersusKind) {
  const path = VERSUS_BASE[kind];
  const copy = INDEX_COPY[kind];
  const pages = versusOfKind(kind);
  return {
    ...pageSeo({
      title: fitTitle(`${copy.title} | USAccountGuide`, copy.title),
      description: fitDescription(copy.intro),
      path,
    }),
    scripts: [
      jsonLdScript([
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: HUB[kind].label, path: HUB[kind].path },
          { name: HUB[kind].index, path },
        ]),
        itemListSchema(
          copy.h1,
          pages.map((v) => ({
            name: `${displayName(v.a)} vs ${displayName(v.b)}`,
            path: versusPath(v),
          })),
        ),
      ]),
    ],
  };
}

const TYPE_LABEL: Record<FinancialProduct["type"], string> = {
  savings: "Savings",
  checking: "Checking",
  "money-market": "Money market",
  cd: "CDs",
  "credit-card": "Credit cards",
  "personal-loan": "Personal loans",
  "auto-loan": "Auto loans",
  mortgage: "Mortgages",
};

/**
 * The most-searched products of each kind, most popular first: listed at the
 * top of both menus, and the picker opens on the first matchup.
 */
const POPULAR: Record<VersusKind, string[]> = {
  card: [
    "chase-sapphire-preferred",
    "capital-one-venture",
    "capital-one-venture-x",
    "chase-sapphire-reserve",
    "amex-gold",
    "amex-platinum",
    "citi-double-cash",
    "chase-freedom-unlimited",
    "wells-fargo-active-cash",
    "capital-one-quicksilver",
    "discover-it-cash-back",
    "amex-blue-cash-preferred",
  ],
  bank: [
    "ally-online-savings",
    "marcus-online-savings",
    "capital-one-360-performance-savings",
    "amex-high-yield-savings",
    "synchrony-high-yield-savings",
    "sofi-checking-and-savings",
    "chase-total-checking",
    "capital-one-360-checking",
    "wells-fargo-everyday-checking",
    "sofi-checking",
    "chime-checking-account",
    "ally-spending-account",
  ],
};

/** `options` ordered by popularity: the popular ones first, in POPULAR order. */
function byPopularity(kind: VersusKind, options: FinancialProduct[]) {
  const rank = (p: FinancialProduct) => {
    const i = POPULAR[kind].indexOf(p.id);
    return i === -1 ? Infinity : i;
  };
  return options.filter((p) => rank(p) !== Infinity).sort((x, y) => rank(x) - rank(y));
}

function ProductSelect({
  id,
  label,
  value,
  options,
  popular,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  options: FinancialProduct[];
  /** Shown first, in this order, under "Most popular". */
  popular: FinancialProduct[];
  onChange: (id: string) => void;
}) {
  const groups = useMemo(() => {
    const byType = new Map<string, FinancialProduct[]>();
    for (const p of options) {
      if (popular.includes(p)) continue;
      const key = p.type === "credit-card" ? (p.category ?? "other") : TYPE_LABEL[p.type];
      byType.set(key, [...(byType.get(key) ?? []), p]);
    }
    return [...byType.entries()].sort(([x], [y]) => x.localeCompare(y));
  }, [options, popular]);
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 block min-h-12 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-base sm:text-sm"
      >
        {popular.length ? (
          <optgroup label="Most popular">
            {popular.map((p) => (
              <option key={p.id} value={p.id}>
                {displayName(p)}
              </option>
            ))}
          </optgroup>
        ) : null}
        {groups.map(([group, items]) => (
          <optgroup
            key={group}
            label={group.replace(/^./, (c) => c.toUpperCase()).replace(/-/g, " ")}
          >
            {items
              .slice()
              .sort((x, y) => displayName(x).localeCompare(displayName(y)))
              .map((p) => (
                <option key={p.id} value={p.id}>
                  {displayName(p)}
                </option>
              ))}
          </optgroup>
        ))}
      </select>
    </div>
  );
}

/** Pick any two products of a kind and compare them on the spot. */
function VersusPicker({ kind }: { kind: VersusKind }) {
  const all = useMemo(() => productsOfKind(kind), [kind]);
  const [ida, setA] = useState(POPULAR[kind][0] ?? "");
  const [idb, setB] = useState(POPULAR[kind][1] ?? "");
  const a = all.find((p) => p.id === ida);
  // Banks: only accounts of the same type can be compared on one scale.
  const optionsB = (kind === "bank" && a ? all.filter((p) => p.type === a.type) : all).filter(
    (p) => p.id !== ida,
  );
  const popularB = byPopularity(kind, optionsB);
  // When the first choice changes type, fall back to the most popular match.
  const b = optionsB.find((p) => p.id === idb) ?? popularB[0] ?? optionsB[0];
  const page =
    a && b
      ? versusOfKind(kind).find((v) => v.slug === versusSlug(a, b) || v.slug === versusSlug(b, a))
      : undefined;
  const h = a && b ? headToHead(a, b) : undefined;
  const winner = h?.overall === "a" ? a : h?.overall === "b" ? b : undefined;

  return (
    <section
      aria-labelledby="picker"
      className="mt-6 rounded-2xl border border-border bg-background p-4 shadow-card sm:p-6"
    >
      <h2 id="picker" className="font-display text-2xl">
        Pick two {KIND[kind].plural}
      </h2>
      <div className="mt-4 grid items-end gap-2 sm:grid-cols-[1fr_auto_1fr] sm:gap-4">
        <ProductSelect
          id="pick-a"
          label={`First ${KIND[kind].noun}`}
          value={ida}
          options={all}
          popular={byPopularity(kind, all)}
          onChange={setA}
        />
        <button
          type="button"
          onClick={() => {
            if (!b) return;
            setA(b.id);
            setB(ida);
          }}
          className="mx-auto grid size-11 place-items-center rounded-full border border-border text-accent-foreground hover:bg-accent"
          aria-label="Swap the two choices"
        >
          <ArrowLeftRight className="size-4 max-sm:rotate-90" aria-hidden="true" />
        </button>
        <ProductSelect
          id="pick-b"
          label={`Second ${KIND[kind].noun}`}
          value={b?.id ?? ""}
          options={optionsB}
          popular={popularB}
          onChange={setB}
        />
      </div>
      {a && b && h ? (
        <div aria-live="polite">
          <p className="mt-6 rounded-xl bg-primary-soft p-4 text-sm text-foreground">
            <Trophy className="mr-1.5 inline size-4 text-accent-foreground" aria-hidden="true" />
            <strong>{winner ? `${displayName(winner)} comes out ahead. ` : ""}</strong>
            {h.verdict}
          </p>
          <HeadToHeadTable a={a} b={b} h={h} />
          <p className="mt-3 text-sm">
            {page ? (
              <a
                href={`${versusPath(page)}/`}
                className="font-medium text-accent-foreground underline underline-offset-2 hover:decoration-2"
              >
                Full {displayName(page.a)} vs {displayName(page.b)} comparison →
              </a>
            ) : (
              <>
                <a
                  href={`${productPath(a)}/`}
                  className="font-medium text-accent-foreground underline underline-offset-2 hover:decoration-2"
                >
                  {displayName(a)} details
                </a>
                <span className="px-2 text-muted-foreground">·</span>
                <a
                  href={`${productPath(b)}/`}
                  className="font-medium text-accent-foreground underline underline-offset-2 hover:decoration-2"
                >
                  {displayName(b)} details
                </a>
              </>
            )}
          </p>
        </div>
      ) : (
        <p className="mt-4 text-sm text-muted-foreground">Choose two to see them side by side.</p>
      )}
    </section>
  );
}

export function VersusIndexView({ kind }: { kind: VersusKind }) {
  const copy = INDEX_COPY[kind];
  const pages = versusOfKind(kind);
  const team = authorBySlug(EDITORIAL_TEAM_SLUG);
  return (
    <SiteShell>
      <article className="mx-auto max-w-5xl px-4 py-12">
        <PageBreadcrumb
          items={[
            { name: "Home", path: "/" },
            { name: HUB[kind].label, path: HUB[kind].path },
            { name: HUB[kind].index, path: VERSUS_BASE[kind] },
          ]}
        />
        <h1 className="mt-4 text-4xl">{copy.h1}</h1>
        <p className="subtitle mt-3 text-lg text-muted-foreground">{copy.intro}</p>
        <CompactByline
          author={team}
          updated={latestProductUpdated(pages.flatMap((pg) => [pg.a, pg.b]))}
        />
        <VersusPicker kind={kind} />
        <section className="mt-10" aria-labelledby="popular-matchups">
          <h2 id="popular-matchups" className="font-display text-2xl">
            Popular matchups
          </h2>
          <VersusList pages={pages} />
        </section>
        <EditorialDisclosure />
      </article>
    </SiteShell>
  );
}
