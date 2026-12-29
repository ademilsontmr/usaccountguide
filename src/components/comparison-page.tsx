import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { CompactByline } from "@/components/editorial-byline";
import { GuideContentBlocks } from "@/components/guide-blocks";
import { RichParagraph, RichText } from "@/components/rich-text";
import {
  ComparisonTable,
  EditorialDisclosure,
  resolvePicks,
} from "@/components/product-comparison";
import { comparisonPath, comparisonsInHub, pageBy } from "@/data/comparisons";
import { COMPARISON_GUIDES } from "@/data/related-links";
import { displayName, pagedProductById, productPath } from "@/data/product-pages";
import type { ComparisonHub, ComparisonPage, FinancialProduct } from "@/data/product-types";
import { PRODUCTS_CHECKED } from "@/data/products.generated";
import { authorBySlug } from "@/data/site";
import {
  absoluteUrl,
  authorPersonSchema,
  breadcrumbSchema,
  faqPageSchema,
  fitTitle,
  jsonLdScript,
  organizationRef,
  ogImageFor,
  pageSeo,
  WEBSITE_ID,
} from "@/lib/seo";

/**
 * A comparison page's date moves only when the page itself changes: its own
 * editorial date, or later if a product it picks had its published terms change
 * (termsChanged). Re-checking a product without finding a change leaves the date.
 * scripts/sync-sitemap-dates.mjs copies this date into the sitemap after prerender.
 */
function comparisonUpdated(page: ComparisonPage, products: FinancialProduct[]): string {
  return products.reduce(
    (max, p) => (p.termsChanged && p.termsChanged > max ? p.termsChanged : max),
    page.updated,
  );
}

const HUB_LABEL = {
  "best-banks": "Best Banks",
  "best-credit-cards": "Best Credit Cards",
  "best-loans": "Best Loans",
} as const;

/** Directory of every product in a hub, and the products we surface first on the hub page. */
const HUB_DIRECTORY = {
  "best-banks": {
    path: "/best-banks/accounts/",
    label: "All bank accounts A–Z",
    popular: [
      "ally-online-savings",
      "capital-one-360-checking",
      "chase-total-checking",
      "marcus-online-savings",
      "sofi-checking-and-savings",
      "schwab-bank-investor-checking",
      "marcus-high-yield-cd",
    ],
  },
  "best-credit-cards": {
    path: "/best-credit-cards/cards/",
    label: "All credit cards A–Z",
    popular: [
      "chase-sapphire-preferred",
      "amex-gold",
      "capital-one-venture-x",
      "capital-one-quicksilver",
      "discover-it-cash-back",
      "citi-double-cash",
      "chase-freedom-unlimited",
    ],
  },
  "best-loans": { path: "/best-loans/lenders/", label: "All lenders A–Z", popular: [] as string[] },
} as const;

/** Typed link to a comparison hub or sub-page. */
export function ComparisonLink({
  hub,
  slug,
  className,
  children,
}: {
  hub: ComparisonHub;
  slug: string;
  className?: string;
  children: ReactNode;
}) {
  if (hub === "best-loans") {
    return (
      <a href={slug ? `/best-loans/${slug}/` : "/best-loans/"} className={className}>
        {children}
      </a>
    );
  }
  if (hub === "best-banks") {
    return slug ? (
      <Link to="/best-banks/$slug/" params={{ slug }} className={className}>
        {children}
      </Link>
    ) : (
      <Link to="/best-banks/" className={className}>
        {children}
      </Link>
    );
  }
  return slug ? (
    <Link to="/best-credit-cards/$slug/" params={{ slug }} className={className}>
      {children}
    </Link>
  ) : (
    <Link to="/best-credit-cards/" className={className}>
      {children}
    </Link>
  );
}

export function comparisonHead(page: ComparisonPage) {
  const path = comparisonPath(page);
  const author = authorBySlug(page.author);
  const reviewer = authorBySlug(page.reviewer);
  const picks = resolvePicks(page.picks);
  const updated = comparisonUpdated(
    page,
    picks.map(({ product }) => product),
  );
  const title = fitTitle(`${page.title} | USAccountGuide`, page.title);
  return {
    ...pageSeo({
      title,
      description: page.description,
      path,
      keywords: page.keywords,
      ogType: "article",
      published: page.published,
      modified: updated,
    }),
    scripts: [
      jsonLdScript([
        {
          "@context": "https://schema.org",
          "@type": "Article",
          "@id": `${absoluteUrl(path)}#article`,
          headline: page.h1,
          description: page.description,
          url: absoluteUrl(path),
          image: { "@type": "ImageObject", url: ogImageFor(path), width: 1200, height: 630 },
          inLanguage: "en-US",
          isPartOf: { "@id": WEBSITE_ID },
          datePublished: page.published,
          dateModified: updated,
          ...(author ? { author: authorPersonSchema(author) } : {}),
          publisher: organizationRef,
          mainEntityOfPage: absoluteUrl(path),
        },
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": absoluteUrl(path),
          url: absoluteUrl(path),
          name: title,
          description: page.description,
          inLanguage: "en-US",
          isPartOf: { "@id": WEBSITE_ID },
          publisher: organizationRef,
          dateModified: updated,
          lastReviewed: updated,
          mainEntity: { "@id": `${absoluteUrl(path)}#article` },
          ...(reviewer ? { reviewedBy: authorPersonSchema(reviewer) } : {}),
        },
        ...(picks.length
          ? [
              {
                "@context": "https://schema.org",
                "@type": "ItemList",
                name: page.h1,
                numberOfItems: picks.length,
                itemListElement: picks.map(({ product }, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  item: {
                    "@type": product.type === "credit-card" ? "CreditCard" : "BankAccount",
                    name: product.product,
                    provider: { "@type": "BankOrCreditUnion", name: product.institution },
                    url: product.officialUrl,
                  },
                })),
              },
            ]
          : []),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: HUB_LABEL[page.hub], path: `/${page.hub}` },
          ...(page.slug ? [{ name: page.h1, path }] : []),
        ]),
        ...(page.faqs.length ? [faqPageSchema(page.faqs)] : []),
      ]),
    ],
  };
}

export function ComparisonPageView({ page }: { page: ComparisonPage }) {
  const picks = resolvePicks(page.picks);
  const updated = comparisonUpdated(
    page,
    picks.map(({ product }) => product),
  );
  const siblings = comparisonsInHub(page.hub).filter((p) => p.slug !== page.slug);
  const related = page.related
    .map((r) => pageBy(r.hub, r.slug))
    .filter((p): p is ComparisonPage => Boolean(p));
  const guides = COMPARISON_GUIDES[`${page.hub}/${page.slug}`] ?? [];
  const directory = HUB_DIRECTORY[page.hub];
  const popular = page.slug
    ? []
    : directory.popular
        .map((id) => pagedProductById(id))
        .filter((p): p is FinancialProduct => Boolean(p));
  const toc = [
    ...(picks.length ? [{ id: "picks", label: "Our picks" }] : []),
    ...page.sections.map((s) => ({ id: s.id, label: s.heading })),
    ...(page.faqs.length ? [{ id: "faqs", label: "FAQs" }] : []),
  ];

  return (
    <SiteShell>
      <article className="mx-auto max-w-4xl px-4 py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
          <span className="px-2">/</span>
          {page.slug ? (
            <ComparisonLink hub={page.hub} slug="" className="hover:text-foreground">
              {HUB_LABEL[page.hub]}
            </ComparisonLink>
          ) : (
            <span className="text-foreground">{HUB_LABEL[page.hub]}</span>
          )}
        </nav>

        <h1 className="mt-4 text-4xl">{page.h1}</h1>
        <p className="subtitle mt-3 text-lg text-muted-foreground">{page.description}</p>
        <CompactByline
          author={authorBySlug(page.author)}
          published={page.published}
          updated={updated}
        />

        {picks.length ? (
          <section id="picks" className="scroll-mt-24">
            <ComparisonTable picks={page.picks} />
          </section>
        ) : null}

        {page.keyTakeaways.length ? (
          <section
            aria-labelledby="key-takeaways"
            className="mt-8 rounded-2xl border border-primary/30 bg-primary-soft p-5"
          >
            <h2
              id="key-takeaways"
              className="text-sm font-semibold uppercase tracking-wide text-accent-foreground"
            >
              Key takeaways
            </h2>
            <ul className="mt-3 grid gap-2 text-sm text-foreground">
              {page.keyTakeaways.map((k) => (
                <li key={k} className="flex gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                  />
                  <span>
                    <RichText text={k} />
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <div className="prose-content mt-6">
          {page.intro.map((p) => (
            <RichParagraph key={p.slice(0, 40)} text={p} />
          ))}
        </div>

        {page.slug ? null : (
          <section aria-labelledby="browse-categories" className="mt-8">
            <h2 id="browse-categories" className="font-display text-2xl">
              Compare by category
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {siblings.map((p) => (
                <li key={comparisonPath(p)}>
                  <ComparisonLink
                    hub={p.hub}
                    slug={p.slug}
                    className="block h-full rounded-xl border border-border p-4 transition-colors hover:bg-accent"
                  >
                    <span className="font-medium">{p.h1}</span>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      {p.picks.length ? `${p.picks.length} compared` : "Guide"}
                    </span>
                  </ComparisonLink>
                </li>
              ))}
            </ul>
            {popular.length ? (
              <>
                <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                  Popular reviews
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {popular.map((p) => (
                    <li key={p.id}>
                      <a
                        href={`${productPath(p)}/`}
                        className="inline-block rounded-full border border-border px-3 py-1.5 text-sm hover:bg-accent"
                      >
                        {displayName(p)}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
            <p className="mt-4 text-sm">
              <a
                href={directory.path}
                className="font-medium text-accent-foreground underline underline-offset-2 hover:decoration-2"
              >
                {directory.label} →
              </a>
              <span className="px-2 text-muted-foreground">·</span>
              <a
                href="/institutions/"
                className="font-medium text-accent-foreground underline underline-offset-2 hover:decoration-2"
              >
                Browse by bank or issuer →
              </a>
              {page.hub !== "best-loans" ? (
                <>
                  <span className="px-2 text-muted-foreground">·</span>
                  <a
                    href={`/${page.hub}/compare/`}
                    className="font-medium text-accent-foreground underline underline-offset-2 hover:decoration-2"
                  >
                    Compare two side by side →
                  </a>
                </>
              ) : null}
            </p>
          </section>
        )}

        {toc.length > 2 ? (
          <nav aria-label="Table of contents" className="mt-6 rounded-xl border border-border p-5">
            <h2 className="text-sm font-semibold">On this page</h2>
            <ul className="mt-2 grid gap-1 text-sm text-muted-foreground">
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="hover:text-foreground">
                    {t.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        <div className="prose-content mt-12">
          {page.sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <h2>{s.heading}</h2>
              <GuideContentBlocks body={s.body} />
            </section>
          ))}

          {page.faqs.length ? (
            <section id="faqs" className="scroll-mt-24">
              <h2>Frequently asked questions</h2>
              {page.faqs.map((f) => (
                <div key={f.q}>
                  <h3>{f.q}</h3>
                  <RichParagraph text={f.a} />
                </div>
              ))}
            </section>
          ) : null}

          <p className="text-xs">
            Product terms were checked on each institution&apos;s official website in{" "}
            {PRODUCTS_CHECKED}. We list facts as published; we do not guarantee approval or that
            terms are still current.
          </p>
        </div>

        <EditorialDisclosure />

        {page.slug ? (
          <p className="mt-8 text-sm">
            <a
              href={directory.path}
              className="font-medium text-accent-foreground underline underline-offset-2 hover:decoration-2"
            >
              {directory.label} →
            </a>
          </p>
        ) : null}

        {guides.length ? (
          <section className="mt-12" aria-labelledby="helpful-guides">
            <h2 id="helpful-guides" className="font-display text-2xl">
              Helpful guides
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link
                    to="/guides/$slug/"
                    params={{ slug: g.slug }}
                    className="block h-full rounded-xl border border-border p-4 font-medium transition-colors hover:bg-accent"
                  >
                    {g.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {[...related, ...siblings].length ? (
          <section className="mt-12" aria-labelledby="more-comparisons">
            <h2 id="more-comparisons" className="font-display text-2xl">
              More comparisons
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {[...new Map([...related, ...siblings].map((p) => [comparisonPath(p), p])).values()]
                .slice(0, 14)
                .map((p) => (
                  <li key={comparisonPath(p)}>
                    <ComparisonLink
                      hub={p.hub}
                      slug={p.slug}
                      className="block h-full rounded-xl border border-border p-4 transition-colors hover:bg-accent"
                    >
                      <span className="font-medium">{p.h1}</span>
                      <span className="mt-1 block text-sm text-muted-foreground line-clamp-2">
                        {p.description}
                      </span>
                    </ComparisonLink>
                  </li>
                ))}
            </ul>
          </section>
        ) : null}
      </article>
    </SiteShell>
  );
}
