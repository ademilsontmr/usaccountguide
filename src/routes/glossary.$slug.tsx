import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { RichListItem, RichParagraph, RichText } from "@/components/rich-text";
import { EditorialByline } from "@/components/editorial-byline";
import { authorBySlug, glossaryReviewerSlug } from "@/data/site";

const glossaryReviewer = (category: string) => authorBySlug(glossaryReviewerSlug(category))!;
import type { GlossaryTerm } from "@/data/glossary";
import { InsightTableView } from "@/components/insight-table";
import { SourcesList } from "@/components/sources-list";
import { sourcesForTerm } from "@/data/sources";
import {
  absoluteUrl,
  authorPersonSchema,
  breadcrumbSchema,
  faqPageSchema,
  fitDescription,
  fitTitle,
  jsonLdScript,
  NOT_FOUND_SEO,
  organizationRef,
  pageSeo,
  WEBSITE_ID,
} from "@/lib/seo";

export const Route = createFileRoute("/glossary/$slug")({
  // Data modules are imported dynamically: the prerendered HTML carries the result,
  // so a first visit never downloads the whole glossary, calculator and guide data.
  loader: async ({ params }) => {
    const data = await loadData(params);
    return { ...data, head: buildHead(data.g, params) };
  },
  head: ({ loaderData }) => loaderData?.head ?? NOT_FOUND_SEO,
  component: TermPage,
});

async function loadData(params: { slug: string }) {
  const [
    { glossary, glossaryBySlug },
    { glossaryInsights },
    { calculatorBySlug },
    { guideBySlug, guides },
    { guideSlugsForTerm, relatedTermSlugs },
  ] = await Promise.all([
    import("@/data/glossary"),
    import("@/data/glossary-insights"),
    import("@/data/calculators"),
    import("@/data/guides"),
    import("@/data/related-links"),
  ]);
  const g = glossaryBySlug(params.slug);
  if (!g) throw notFound();
  const calcs = g.calculators.flatMap((c) => {
    const calc = calculatorBySlug(c);
    return calc ? [{ slug: calc.slug, name: calc.name, tagline: calc.tagline, category: calc.category }] : [];
  });
  return {
    g,
    tables: glossaryInsights(g.slug),
    calcs,
    related: relatedTermSlugs(g, glossary).map((r) => ({ slug: r, term: glossaryBySlug(r)?.term ?? r })),
    guides: guideSlugsForTerm(g, guides).flatMap((slug) => {
      const guide = guideBySlug(slug);
      return guide ? [{ slug, title: guide.title, excerpt: guide.excerpt }] : [];
    }),
    sources: sourcesForTerm(g.slug, calcs),
  };
}

/**
 * Countable terms read wrong without an article ("What Is Appraisal?"), so the
 * title question adds one. Terms not listed are mass nouns or acronyms used
 * without an article ("What Is Amortization?", "What Is APR?"). Add new
 * countable glossary terms here.
 */
const TITLE_ARTICLE: Record<string, "a" | "an" | "the"> = {
  "28-36-rule": "the",
  "adjustable-rate-mortgage": "an",
  "assumable-mortgage": "an",
  appraisal: "an",
  "balance-transfer": "a",
  "balloon-payment": "a",
  "benchmark-rate": "a",
  "bridge-loan": "a",
  "charge-off": "a",
  "conventional-loan": "a",
  cosigner: "a",
  "credit-limit": "a",
  "credit-report": "a",
  "credit-score": "a",
  "debt-to-income": "a",
  "down-payment": "a",
  "fha-loan": "an",
  "fixed-rate": "a",
  "grace-period": "a",
  "hard-inquiry": "a",
  heloc: "a",
  "home-equity-investment": "a",
  "home-equity-loan": "a",
  "index-rate": "an",
  "installment-loan": "an",
  "interest-only-loan": "an",
  "jumbo-loan": "a",
  lien: "a",
  "line-of-credit": "a",
  "loan-servicer": "a",
  "loan-term": "a",
  "margin-rate": "a",
  "maturity-date": "a",
  "minimum-payment": "a",
  "origination-fee": "an",
  "personal-loan": "a",
  "prepayment-penalty": "a",
  "prime-rate": "the",
  "promissory-note": "a",
  "rate-cap": "a",
  "rate-lock": "a",
  "secured-loan": "a",
  "short-sale": "a",
  "soft-inquiry": "a",
  "unsecured-loan": "an",
  "usda-loan": "a",
  "va-loan": "a",
  "variable-rate": "a",
};

function buildHead(term: GlossaryTerm, params: { slug: string }) {
  const loaderData = term;
  // Question form matches "what is …" / "… meaning" searches; plural terms take "are".
  const verb = /[^s]s$/i.test(loaderData.term) ? "Are" : "Is";
  const article = TITLE_ARTICLE[loaderData.slug];
  const q = `What ${verb} ${article ? `${article} ` : ""}${loaderData.term}?`;
  const title = fitTitle(
    `${q} Meaning, Example & FAQs | USAccountGuide`,
    `${q} Meaning & Example | USAccountGuide`,
    `${q} Meaning, Example & FAQs`,
    `${q} Meaning & Example`,
    `${q} Meaning`,
    `${loaderData.term} Meaning`,
  );
  const path = `/glossary/${params.slug}`;
  const description = fitDescription(
    loaderData.definition,
    `What ${loaderData.term} means, a worked example and answers to common questions.`,
    "Plain-English definition with an example and FAQs.",
    "With an example and FAQs.",
  );
  const schemas: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "DefinedTerm",
      "@id": `${absoluteUrl(path)}#term`,
      name: loaderData.term,
      description: loaderData.definition,
      url: absoluteUrl(path),
      inDefinedTermSet: {
        "@type": "DefinedTermSet",
        "@id": `${absoluteUrl("/glossary")}#terms`,
        name: "USAccountGuide Financial Glossary",
        url: absoluteUrl("/glossary"),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": absoluteUrl(path),
      url: absoluteUrl(path),
      name: title,
      description,
      inLanguage: "en-US",
      isPartOf: { "@id": WEBSITE_ID },
      dateModified: loaderData.updated,
      lastReviewed: loaderData.updated,
      reviewedBy: authorPersonSchema(glossaryReviewer(term.category)),
      publisher: organizationRef,
      mainEntity: { "@id": `${absoluteUrl(path)}#term` },
    },
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Glossary", path: "/glossary" },
      { name: loaderData.term, path },
    ]),
  ];

  if (term.faqs.length) {
    schemas.push(faqPageSchema(term.faqs));
  }

  return {
    ...pageSeo({
      title,
      description,
      path,
      keywords: term.keywords,
      ogType: "article",
    }),
    scripts: [jsonLdScript(schemas)],
  };
}

function TermPage() {
  const { g, tables, calcs, related, guides, sources } = Route.useLoaderData();

  return (
    <SiteShell>
      <article className="mx-auto max-w-3xl px-4 py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
          <span className="px-2">/</span>
          <Link to="/glossary/" className="hover:text-foreground">
            Glossary
          </Link>
        </nav>

        <h1 className="mt-4 text-4xl">{g.term}</h1>
        <p className="mt-2 text-sm uppercase tracking-wide text-muted-foreground">
          {g.short} · {g.category}
        </p>
        <p className="mt-4 text-lg text-foreground">{g.definition}</p>
        <EditorialByline reviewer={glossaryReviewer(g.category)} updated={g.updated} changeNote={g.changeNote} />

        <nav aria-label="Table of contents" className="mt-8 rounded-xl border border-border p-5">
          <h2 className="text-sm font-semibold">On this page</h2>
          <ul className="mt-2 grid gap-1 text-sm text-muted-foreground">
            {g.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="hover:text-foreground">
                  {s.heading}
                </a>
              </li>
            ))}
            {g.example ? (
              <li>
                <a href="#example" className="hover:text-foreground">
                  Example
                </a>
              </li>
            ) : null}
            {tables.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="hover:text-foreground">
                  {t.title}
                </a>
              </li>
            ))}
            <li>
              <a href="#key-takeaways" className="hover:text-foreground">
                Key takeaways
              </a>
            </li>
            <li>
              <a href="#faqs" className="hover:text-foreground">
                Frequently asked questions
              </a>
            </li>
          </ul>
        </nav>

        <div className="prose-content mt-8">
          {g.sections.map((s) => (
            <section key={s.id} id={s.id}>
              <h2>{s.heading}</h2>
              {s.body.map((p) => (
                <RichParagraph key={p.slice(0, 48)} text={p} />
              ))}
            </section>
          ))}

          {g.example ? (
            <section id="example" className="mt-8 rounded-xl border border-border bg-surface p-5">
              <h2>Example</h2>
              <p className="text-muted-foreground">
                <RichText text={g.example} />
              </p>
            </section>
          ) : null}
        </div>

        {tables.map((t) => (
          <InsightTableView key={t.id} table={t} />
        ))}

        <div className="prose-content mt-8">
          <section id="key-takeaways">
            <h2>Key takeaways</h2>
            <ul>
              {g.keyTakeaways.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section id="faqs" className="mt-8">
            <h2>Frequently asked questions</h2>
            {g.faqs.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <RichParagraph text={f.a} />
              </div>
            ))}
          </section>
        </div>

        <SourcesList sources={sources} />

        {guides.length ? (
          <section className="mt-10">
            <h2 className="font-display text-xl">Related guides</h2>
            <ul className="mt-3 grid gap-3">
              {guides.map(({ slug, ...guide }) => {
                return (
                  <li key={slug}>
                    <Link
                      to="/guides/$slug/"
                      params={{ slug }}
                      className="block rounded-xl border border-border p-4 hover:bg-accent"
                    >
                      <span className="font-medium">{guide.title}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">{guide.excerpt}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}

        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          <div>
            <h2 className="font-display text-xl">Related terms</h2>
            <ul className="mt-3 grid gap-2 text-sm">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    to="/glossary/$slug/"
                    params={{ slug: r.slug }}
                    className="text-accent-foreground underline underline-offset-2 hover:decoration-2"
                  >
                    {r.term}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-xl">Related calculators</h2>
            <ul className="mt-3 grid gap-2 text-sm">
              {calcs.map((calc) => (
                <li key={calc.slug}>
                  <Link
                    to="/calculators/$slug/"
                    params={{ slug: calc.slug }}
                    className="text-accent-foreground underline underline-offset-2 hover:decoration-2"
                  >
                    {calc.name}
                  </Link>
                  <span className="mt-0.5 block text-muted-foreground">{calc.tagline}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
