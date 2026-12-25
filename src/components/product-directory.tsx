import { formatUpdated } from "@/components/editorial-byline";
import { Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { ComparisonLink } from "@/components/comparison-page";
import { EditorialDisclosure } from "@/components/product-comparison";
import { KIND, displayName, latestProductUpdated, productPath, productsOfKind, type ProductKind } from "@/data/product-pages";
import type { FinancialProduct } from "@/data/product-types";
import { PRODUCTS_CHECKED } from "@/data/products.generated";
import {
  absoluteUrl,
  breadcrumbSchema,
  jsonLdScript,
  organizationRef,
  pageSeo,
  WEBSITE_ID,
} from "@/lib/seo";

/** Latest date any product in this directory was checked. */
const directoryUpdated = (kind: ProductKind) => latestProductUpdated(productsOfKind(kind));

const COPY = {
  card: {
    title: "All Credit Cards We Review (A–Z) | USAccountGuide",
    h1: "All credit cards we review",
    description: "Every credit card we cover, grouped by type, with APR, annual fee and a link to its full review: Chase, Amex, Capital One, Citi, Discover and more.",
  },
  bank: {
    title: "All Bank Accounts We Review (A–Z) | USAccountGuide",
    h1: "All bank accounts we review",
    description: "Every checking, savings, money market and CD account we cover, grouped by type, with APY, monthly fee and a link to its full review.",
  },
  loan: {
    title: "All Lenders We Review (A–Z) | USAccountGuide",
    h1: "All lenders and loans we review",
    description: "Every personal loan, auto loan and mortgage lender we cover, grouped by type, with APR, loan amounts and a link to its full review.",
  },
} as const;

const GROUP_LABEL: Record<string, string> = {
  "cash-back": "Cash back cards",
  travel: "Travel cards",
  airline: "Airline cards",
  hotel: "Hotel cards",
  "balance-transfer": "Balance transfer and 0% APR cards",
  business: "Business cards",
  secured: "Secured cards",
  starter: "Starter cards",
  student: "Student cards",
  store: "Store and retail cards",
  "fair-credit": "Cards for fair credit",
  checking: "Checking accounts",
  savings: "Savings accounts",
  "money-market": "Money market accounts",
  cd: "Certificates of deposit",
  "personal-loan": "Personal loans",
  "auto-loan": "Auto loans",
  mortgage: "Mortgage lenders",
};

/** Cards are grouped by category, everything else by product type. */
const groupKey = (p: FinancialProduct) => (p.type === "credit-card" ? (p.category ?? "other") : p.type);

function groups(kind: ProductKind) {
  const map = new Map<string, FinancialProduct[]>();
  for (const p of productsOfKind(kind)) map.set(groupKey(p), [...(map.get(groupKey(p)) ?? []), p]);
  const order = Object.keys(GROUP_LABEL);
  return [...map.entries()]
    .sort((a, b) => (order.indexOf(a[0]) + 1 || 99) - (order.indexOf(b[0]) + 1 || 99))
    .map(([key, items]) => ({
      key,
      label: GROUP_LABEL[key] ?? "Other",
      items: items.sort((a, b) => displayName(a).localeCompare(displayName(b))),
    }));
}

export function directoryHead(kind: ProductKind) {
  const copy = COPY[kind];
  const path = KIND[kind].base;
  const all = productsOfKind(kind);
  return {
    ...pageSeo({ title: copy.title, description: copy.description, path, keywords: [`${KIND[kind].plural} list`, `${KIND[kind].plural} reviews`, `compare ${KIND[kind].plural}`] }),
    scripts: [
      jsonLdScript([
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": absoluteUrl(path),
          url: absoluteUrl(path),
          name: copy.title,
          description: copy.description,
          inLanguage: "en-US",
          isPartOf: { "@id": WEBSITE_ID },
          dateModified: directoryUpdated(kind),
          lastReviewed: directoryUpdated(kind),
          publisher: organizationRef,
          mainEntity: {
            "@type": "ItemList",
            name: copy.h1,
            numberOfItems: all.length,
            itemListElement: all.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: displayName(p), url: absoluteUrl(productPath(p)) })),
          },
        },
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: KIND[kind].label, path: `/${KIND[kind].hub}` },
          { name: copy.h1, path },
        ]),
      ]),
    ],
  };
}

export function ProductDirectoryView({ kind }: { kind: ProductKind }) {
  const copy = COPY[kind];
  const list = groups(kind);
  const total = list.reduce((n, g) => n + g.items.length, 0);
  const cols = kind === "loan" ? ["Loan", "APR", "Loan amount"] : kind === "card" ? ["Card", "APR", "Annual fee"] : ["Account", "APY", "Monthly fee"];
  const third = (p: FinancialProduct) => (kind === "loan" ? p.loanAmount : kind === "card" ? p.annualFee : p.monthlyFee) ?? "Not stated";
  return (
    <SiteShell>
      <div className="mx-auto max-w-7xl px-4 py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
          <span className="px-2">/</span>
          <ComparisonLink hub={KIND[kind].hub} slug="" className="hover:text-foreground">
            {KIND[kind].label}
          </ComparisonLink>
          <span className="px-2">/</span>
          <span className="text-foreground">{copy.h1}</span>
        </nav>
        <h1 className="mt-4 text-4xl">{copy.h1}</h1>
        <p className="subtitle mt-3 max-w-3xl text-lg text-muted-foreground">
          {total} {KIND[kind].plural} with terms copied from each institution&apos;s official pages in {PRODUCTS_CHECKED}. Select a
          name for the full review: rates, fees, pros, cons, requirements and the official link.
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Last reviewed <time dateTime={directoryUpdated(kind)}>{formatUpdated(directoryUpdated(kind))}</time>
        </p>
        <EditorialDisclosure />

        <nav aria-label="Jump to type" className="mt-6">
          <ul className="flex flex-wrap gap-2">
            {list.map((g) => (
              <li key={g.key}>
                <a href={`#${g.key}`} className="inline-block rounded-full border border-border px-3 py-1.5 text-sm hover:bg-accent">
                  {g.label} ({g.items.length})
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {list.map((g) => (
          <section key={g.key} id={g.key} className="mt-10 scroll-mt-24" aria-labelledby={`${g.key}-h`}>
            <h2 id={`${g.key}-h`} className="font-display text-2xl">
              {g.label}
            </h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-border">
              <table className="w-full min-w-[520px] text-left text-sm">
                <caption className="sr-only">{g.label}: products compared</caption>
                <thead className="bg-muted">
                  <tr>
                    {cols.map((c) => (
                      <th key={c} scope="col" className="px-4 py-3 font-medium">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {g.items.map((p) => (
                    <tr key={p.id} className="border-t border-border align-top">
                      <th scope="row" className="px-4 py-3 font-medium text-foreground">
                        <a href={`${productPath(p)}/`} className="hover:underline">
                          {displayName(p)}
                        </a>
                        {p.editorial ? <span className="block text-xs font-normal text-muted-foreground">{p.editorial.bestFor}</span> : null}
                      </th>
                      <td className="px-4 py-3 tabular-nums text-muted-foreground">{p.rate.value}</td>
                      <td className="px-4 py-3 tabular-nums text-muted-foreground">{third(p)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}

        <p className="mt-10 text-sm text-muted-foreground">
          Prefer to browse by brand? See{" "}
          <a href="/institutions/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
            all banks, lenders and issuers
          </a>
          .
        </p>
      </div>
    </SiteShell>
  );
}
