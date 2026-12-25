import { formatUpdated } from "@/components/editorial-byline";
import { Link } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { ComparisonLink } from "@/components/comparison-page";
import { EditorialDisclosure } from "@/components/product-comparison";
import {
  displayName,
  featuredIn,
  institutions,
  latestProductUpdated,
  productPath,
  type InstitutionGroup,
} from "@/data/product-pages";
import type { FinancialProduct } from "@/data/product-types";
import { PRODUCTS_CHECKED } from "@/data/products.generated";
import {
  absoluteUrl,
  breadcrumbSchema,
  faqPageSchema,
  fitTitle,
  jsonLdScript,
  organizationRef,
  pageSeo,
  WEBSITE_ID,
} from "@/lib/seo";
import { PageBreadcrumb } from "@/components/page-breadcrumb";

/** Latest date any of an institution's products was checked. */
const groupUpdated = (g: InstitutionGroup) => latestProductUpdated([...g.accounts, ...g.cards, ...g.loans]);
const allInstitutionsUpdated = () => latestProductUpdated(institutions.flatMap((g) => [...g.accounts, ...g.cards, ...g.loans]));

const TYPE_LABEL: Record<FinancialProduct["type"], string> = {
  savings: "Savings",
  checking: "Checking",
  "money-market": "Money market",
  cd: "CD",
  "credit-card": "Credit card",
  "personal-loan": "Personal loan",
  "auto-loan": "Auto loan",
  mortgage: "Mortgage",
};

const everything = (g: InstitutionGroup) => [...g.accounts, ...g.cards, ...g.loans];

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

function summary(g: InstitutionGroup) {
  const parts = [
    g.accounts.length ? plural(g.accounts.length, "bank account") : "",
    g.cards.length ? plural(g.cards.length, "credit card") : "",
    g.loans.length ? plural(g.loans.length, "loan") : "",
  ].filter(Boolean);
  return parts.length > 2 ? `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}` : parts.join(" and ");
}

/** Home page of the institution, derived from its first official product URL. */
function officialSite(g: InstitutionGroup) {
  try {
    return new URL(everything(g)[0]!.officialUrl).origin;
  } catch {
    return null;
  }
}

function institutionFaqs(g: InstitutionGroup) {
  const all = everything(g);
  const noFee = g.accounts.filter((p) => p.monthlyFee === "$0");
  const noAnnual = g.cards.filter((p) => p.annualFee === "$0");
  return [
    {
      q: `Which ${g.brand} products does USAccountGuide compare?`,
      a: `We currently cover ${summary(g)} from ${g.brand}: ${all.map((p) => displayName(p)).join(", ")}.`,
    },
    ...(g.accounts.length
      ? [
          {
            q: `Does ${g.brand} have accounts with no monthly fee?`,
            a: noFee.length
              ? `Yes. Among the accounts we cover, these list a $0 monthly fee: ${noFee.map((p) => displayName(p)).join(", ")}.`
              : `The ${g.brand} accounts we cover list a monthly fee, usually with ways to waive it — see each account's page for the exact waiver rules.`,
          },
        ]
      : []),
    ...(g.cards.length
      ? [
          {
            q: `Does ${g.brand} have credit cards with no annual fee?`,
            a: noAnnual.length
              ? `Yes. These ${g.brand} cards list a $0 annual fee: ${noAnnual.map((p) => displayName(p)).join(", ")}.`
              : `The ${g.brand} cards we cover carry an annual fee — compare the fee with the rewards and credits on each card's page.`,
          },
        ]
      : []),
    ...(g.loans.length
      ? [
          {
            q: `What loans from ${g.brand} does USAccountGuide cover?`,
            a: `We cover ${g.loans.map((p) => `${displayName(p)} (${p.rate.value})`).join(", ")}. Your rate depends on credit, amount and term — confirm on ${g.brand}'s official page.`,
          },
        ]
      : []),
    {
      q: `How current are the ${g.brand} rates and fees on this page?`,
      a: `Every rate, fee and requirement was copied from ${g.brand}'s official pages in ${PRODUCTS_CHECKED}. Terms can change at any time, so confirm them on ${g.brand}'s site before you apply or open an account.`,
    },
  ];
}

export function institutionHead(g: InstitutionGroup) {
  const path = `/institutions/${g.slug}`;
  const title = fitTitle(
    `${g.brand} Review: Accounts, Cards & Loans | USAccountGuide`,
    `${g.brand}: Accounts & Credit Cards Compared | USAccountGuide`,
    `${g.brand}: Accounts & Cards Compared | USAccountGuide`,
    `${g.brand}: Accounts & Credit Cards Compared`,
    `${g.brand} Accounts & Cards`,
  );
  const description = `${g.brand} rates, fees and terms side by side: ${summary(g)} with APY or APR, fees, requirements, pros, cons and official links.`.slice(0, 158);
  return {
    ...pageSeo({
      title,
      description,
      path,
      keywords: [`${g.brand} accounts`, `${g.brand} credit cards`, `${g.brand} rates`, `${g.brand} fees`, `${g.brand} review`],
    }),
    scripts: [
      jsonLdScript([
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": absoluteUrl(path),
          url: absoluteUrl(path),
          name: title,
          description,
          inLanguage: "en-US",
          isPartOf: { "@id": WEBSITE_ID },
          dateModified: groupUpdated(g),
          lastReviewed: groupUpdated(g),
          publisher: organizationRef,
          about: { "@id": `${absoluteUrl(path)}#institution` },
          mainEntity: {
            "@type": "ItemList",
            name: `${g.brand} products we compare`,
            numberOfItems: everything(g).length,
            itemListElement: everything(g).map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: displayName(p),
              url: absoluteUrl(productPath(p)),
            })),
          },
        },
        {
          "@context": "https://schema.org",
          "@type": "BankOrCreditUnion",
          "@id": `${absoluteUrl(path)}#institution`,
          name: g.brand,
          ...(officialSite(g) ? { url: officialSite(g) } : {}),
          makesOffer: everything(g).map((p) => ({
            "@type": "Offer",
            itemOffered: { "@id": `${absoluteUrl(productPath(p))}#product`, name: displayName(p) },
          })),
        },
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Institutions", path: "/institutions" },
          { name: g.brand, path },
        ]),
        faqPageSchema(institutionFaqs(g)),
      ]),
    ],
  };
}

function ProductTable({ caption, products, cards, loans = false }: { caption: string; products: FinancialProduct[]; cards: boolean; loans?: boolean }) {
  const head = loans ? ["Loan", "APR", "Loan amount", "Terms"] : cards ? ["Card", "APR", "Annual fee", "Rewards"] : ["Account", "APY", "Monthly fee", "Min. deposit"];
  return (
    <div className="mt-4 overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[560px] text-left text-sm">
        <caption className="border-b border-border bg-surface px-4 py-3 text-left font-semibold text-foreground">
          {caption}
        </caption>
        <thead className="bg-muted">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">{head[0]}</th>
            {cards ? null : <th scope="col" className="px-4 py-3 font-medium">Type</th>}
            <th scope="col" className="px-4 py-3 font-medium">{head[1]}</th>
            <th scope="col" className="px-4 py-3 font-medium">{head[2]}</th>
            <th scope="col" className="px-4 py-3 font-medium">{head[3]}</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="border-t border-border align-top">
              <th scope="row" className="px-4 py-3 font-medium text-foreground">
                <a href={`${productPath(p)}/`} className="hover:underline">
                  {displayName(p)}
                </a>
              </th>
              {cards ? null : <td className="px-4 py-3 text-muted-foreground">{TYPE_LABEL[p.type]}</td>}
              <td className="px-4 py-3 tabular-nums text-muted-foreground">{p.rate.value}</td>
              <td className="px-4 py-3 tabular-nums text-muted-foreground">
                {(loans ? p.loanAmount : cards ? p.annualFee : p.monthlyFee) ?? "Not stated"}
              </td>
              <td className="px-4 py-3 text-muted-foreground">
                {loans ? (
                  <span className="line-clamp-2">{p.loanTerms ?? "Not stated"}</span>
                ) : cards ? (
                  <span className="line-clamp-2">{p.rewards ?? "None"}</span>
                ) : (
                  (p.minimumDeposit ?? "Not stated")
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function InstitutionPageView({ group }: { group: InstitutionGroup }) {
  const all = everything(group);
  const takes = all.filter((p) => p.editorial).slice(0, 8);
  const site = officialSite(group);
  const legalNames = [...new Set(all.map((p) => p.institution))];
  const insurance = [...new Set(group.accounts.map((p) => p.insurance).filter((x): x is string => Boolean(x)))].slice(0, 2);
  const rankings = all
    .flatMap((p) => featuredIn(p.id).map((f) => ({ product: p, ...f })))
    .slice(0, 12);
  const faqs = institutionFaqs(group);
  const others = institutions.filter((g) => g.slug !== group.slug).slice(0, 12);

  return (
    <SiteShell>
      <article className="mx-auto max-w-4xl px-4 py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
          <span className="px-2">/</span>
          <a href="/institutions/" className="hover:text-foreground">
            Institutions
          </a>
          <span className="px-2">/</span>
          <span className="text-foreground">{group.brand}</span>
        </nav>

        <h1 className="mt-4 text-4xl">{group.brand}: accounts, cards and loans compared</h1>
        <p className="subtitle mt-3 text-lg text-muted-foreground">
          Rates, fees and requirements for the {summary(group)} we cover from {group.brand}, copied from its official pages in{" "}
          {PRODUCTS_CHECKED}.
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Last reviewed <time dateTime={groupUpdated(group)}>{formatUpdated(groupUpdated(group))}</time>
        </p>

        <dl className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-border p-4">
            <dt className="text-xs text-muted-foreground">Bank accounts covered</dt>
            <dd className="mt-1 font-display text-2xl">{group.accounts.length}</dd>
          </div>
          <div className="rounded-xl border border-border p-4">
            <dt className="text-xs text-muted-foreground">Credit cards covered</dt>
            <dd className="mt-1 font-display text-2xl">{group.cards.length}</dd>
          </div>
          <div className="rounded-xl border border-border p-4">
            <dt className="text-xs text-muted-foreground">{group.loans.length ? `Loans covered: ${group.loans.length} · ` : ""}Official site</dt>
            <dd className="mt-1 text-sm">
              {site ? (
                <a href={site} target="_blank" rel="nofollow noopener noreferrer" className="inline-flex items-center gap-1 text-accent-foreground underline underline-offset-2 hover:decoration-2">
                  {new URL(site).hostname.replace(/^www\./, "")}
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              ) : (
                "—"
              )}
            </dd>
          </div>
        </dl>

        <EditorialDisclosure />

        {group.accounts.length ? (
          <section className="mt-10" aria-labelledby="accounts">
            <h2 id="accounts" className="font-display text-2xl">
              {group.brand} bank accounts
            </h2>
            <ProductTable caption={`${group.brand} accounts — rates and fees`} products={group.accounts} cards={false} />
            {insurance.length ? (
              <p className="mt-3 text-sm text-muted-foreground">Deposit insurance, as stated: {insurance.join(" · ")}</p>
            ) : null}
          </section>
        ) : null}

        {group.cards.length ? (
          <section className="mt-10" aria-labelledby="cards">
            <h2 id="cards" className="font-display text-2xl">
              {group.brand} credit cards
            </h2>
            <ProductTable caption={`${group.brand} credit cards — APR, fees and rewards`} products={group.cards} cards />
          </section>
        ) : null}

        {group.loans.length ? (
          <section className="mt-10" aria-labelledby="loans">
            <h2 id="loans" className="font-display text-2xl">
              {group.brand} loans
            </h2>
            <ProductTable caption={`${group.brand} loans — APR, amounts and terms`} products={group.loans} cards={false} loans />
          </section>
        ) : null}

        {takes.length ? (
          <section className="mt-10" aria-labelledby="our-take">
            <h2 id="our-take" className="font-display text-2xl">
              Our take on {group.brand}, product by product
            </h2>
            <ul className="mt-4 grid gap-3">
              {takes.map((p) => (
                <li key={p.id} className="rounded-xl border border-border p-4">
                  <a href={`${productPath(p)}/`} className="font-medium hover:underline">
                    {displayName(p)}
                  </a>
                  <span className="ml-2 text-xs font-semibold uppercase tracking-wide text-accent-foreground">{p.editorial!.bestFor}</span>
                  <div className="mt-2 grid gap-2 text-sm sm:grid-cols-2">
                    <p className="!my-0 text-foreground">
                      <strong>Advantage:</strong> {p.editorial!.why}
                    </p>
                    <p className="!my-0 text-muted-foreground">
                      <strong className="text-foreground">Drawback:</strong> {p.editorial!.watchOut}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {rankings.length ? (
          <section className="mt-10" aria-labelledby="rankings">
            <h2 id="rankings" className="font-display text-2xl">
              Where {group.brand} appears in our comparisons
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {rankings.map(({ product, page, pick }) => (
                <li key={`${product.id}-${page.hub}-${page.slug}`}>
                  <ComparisonLink
                    hub={page.hub}
                    slug={page.slug}
                    className="block h-full rounded-xl border border-border p-4 transition-colors hover:bg-accent"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wide text-accent-foreground">{pick.bestFor}</span>
                    <span className="mt-1 block font-medium">{displayName(product)}</span>
                    <span className="block text-sm text-muted-foreground">{page.h1}</span>
                  </ComparisonLink>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="prose-content mt-10" aria-labelledby="inst-faqs">
          <h2 id="inst-faqs">{group.brand} FAQs</h2>
          {faqs.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
          <p className="text-xs">
            Legal entities named on the product pages: {legalNames.join("; ")}. USAccountGuide is independent and not affiliated
            with {group.brand}.
          </p>
        </section>

        {others.length ? (
          <section className="mt-10" aria-labelledby="other-institutions">
            <h2 id="other-institutions" className="font-display text-2xl">
              Other institutions
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {others.map((g) => (
                <li key={g.slug}>
                  <a href={`/institutions/${g.slug}/`} className="inline-block rounded-full border border-border px-3 py-1.5 text-sm hover:bg-accent">
                    {g.brand}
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

const INDEX_TITLE = "Banks & Card Issuers We Compare | USAccountGuide";
const INDEX_DESC =
  "Browse every bank, credit union and card issuer we compare, with their accounts, credit cards, rates, fees and official links.";

const INDEX_CRUMBS = [
  { name: "Home", path: "/" },
  { name: "Institutions", path: "/institutions" },
];

export function institutionsIndexHead() {
  return {
    ...pageSeo({ title: INDEX_TITLE, description: INDEX_DESC, path: "/institutions", keywords: ["banks", "credit card issuers", "bank reviews", "credit unions"] }),
    scripts: [
      jsonLdScript([
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": absoluteUrl("/institutions"),
          name: INDEX_TITLE,
          description: INDEX_DESC,
          url: absoluteUrl("/institutions"),
          inLanguage: "en-US",
          isPartOf: { "@id": WEBSITE_ID },
          dateModified: allInstitutionsUpdated(),
          lastReviewed: allInstitutionsUpdated(),
          publisher: organizationRef,
          mainEntity: {
            "@type": "ItemList",
            name: "Banks, credit unions and card issuers we compare",
            numberOfItems: institutions.length,
            itemListElement: institutions.map((g, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: g.brand,
              url: absoluteUrl(`/institutions/${g.slug}`),
            })),
          },
        },
        breadcrumbSchema(INDEX_CRUMBS),
      ]),
    ],
  };
}

export function InstitutionsIndexView() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-7xl px-4 py-14">
        <PageBreadcrumb items={INDEX_CRUMBS} />
        <h1 className="mt-4 text-4xl">Banks and card issuers we compare</h1>
        <p className="subtitle mt-3 max-w-2xl text-lg text-muted-foreground">{INDEX_DESC}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          {institutions.length} institutions · Last reviewed{" "}
          <time dateTime={allInstitutionsUpdated()}>{formatUpdated(allInstitutionsUpdated())}</time>
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {institutions.map((g) => (
            <li key={g.slug}>
              <a href={`/institutions/${g.slug}/`} className="block h-full rounded-2xl border border-border p-5 shadow-card transition-shadow hover:shadow-lift">
                <h2 className="font-display text-xl">{g.brand}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{summary(g)}</p>
                <p className="mt-3 text-xs text-muted-foreground line-clamp-2">
                  {everything(g).map((p) => displayName(p)).join(" · ")}
                </p>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-muted-foreground">
          Looking for a ranking instead? See the{" "}
          <Link to="/best-banks/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
            best banks
          </Link>{" "}
          and{" "}
          <Link to="/best-credit-cards/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
            best credit cards
          </Link>
          .
        </p>
      </div>
    </SiteShell>
  );
}
