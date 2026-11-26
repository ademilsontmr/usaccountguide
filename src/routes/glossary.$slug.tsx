import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { RichListItem, RichParagraph, RichText } from "@/components/rich-text";
import { EditorialByline } from "@/components/editorial-byline";
import { authorBySlug, glossaryReviewerSlug } from "@/data/site";

const glossaryReviewer = (category: string) => authorBySlug(glossaryReviewerSlug(category))!;
import { glossaryBySlug } from "@/data/glossary";
import { glossaryInsights } from "@/data/glossary-insights";
import { InsightTableView } from "@/components/insight-table";
import { calculatorBySlug } from "@/data/calculators";
import { guideBySlug } from "@/data/guides";
import { SourcesList } from "@/components/sources-list";
import { sourcesForTerm } from "@/data/sources";
import {
  absoluteUrl,
  breadcrumbSchema,
  authorPersonSchema,
  faqPageSchema,
  fitTitle,
  jsonLdScript,
  NOT_FOUND_SEO,
  organizationRef,
  pageSeo,
} from "@/lib/seo";

export const Route = createFileRoute("/glossary/$slug")({
  loader: ({ params }) => {
    const loaderData = loadData(params);
    return { ...loaderData, head: buildHead(loaderData, params) };
  },
  head: ({ loaderData }) => loaderData?.head ?? NOT_FOUND_SEO,
  component: TermPage,
});

function loadData(params: { slug: string }) {
  const g = glossaryBySlug(params.slug);
  if (!g) throw notFound();
  return { term: g.term, definition: g.definition, updated: g.updated };
}

function buildHead(loaderData: ReturnType<typeof loadData>, params: { slug: string }) {
  // Question form matches "what is …" / "… meaning" searches; plural terms take "are".
  const verb = /[^s]s$/i.test(loaderData.term) ? "Are" : "Is";
  const q = `What ${verb} ${loaderData.term}?`;
  const title = fitTitle(
    `${q} Meaning, Example & FAQs | LoanWise365`,
    `${q} Meaning & Example | LoanWise365`,
    `${q} Meaning, Example & FAQs`,
    `${q} Meaning & Example`,
    `${q} Meaning`,
    `${loaderData.term} Meaning`,
  );
  const path = `/glossary/${params.slug}`;
  const term = glossaryBySlug(params.slug)!;
  const schemas: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "DefinedTerm",
      name: loaderData.term,
      description: loaderData.definition,
      url: absoluteUrl(path),
      inDefinedTermSet: {
        "@type": "DefinedTermSet",
        name: "LoanWise365 Financial Glossary",
        url: absoluteUrl("/glossary"),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": absoluteUrl(path),
      url: absoluteUrl(path),
      name: loaderData.term,
      dateModified: loaderData.updated,
      lastReviewed: loaderData.updated,
      reviewedBy: authorPersonSchema(glossaryReviewer(term.category)),
      publisher: organizationRef,
      mainEntity: { "@type": "DefinedTerm", name: loaderData.term, url: absoluteUrl(path) },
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
      description: loaderData.definition,
      path,
      keywords: term.keywords,
      ogType: "article",
    }),
    scripts: [jsonLdScript(schemas)],
  };
}

function TermPage() {
  const { slug } = Route.useParams();
  const g = glossaryBySlug(slug);
  if (!g) return null;
  const tables = glossaryInsights(g.slug);

  return (
    <SiteShell>
      <article className="mx-auto max-w-3xl px-4 py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
          <span className="px-2">/</span>
          <Link to="/glossary" className="hover:text-foreground">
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

        <SourcesList
          sources={sourcesForTerm(
            g.slug,
            g.calculators.flatMap((c) => {
              const calc = calculatorBySlug(c);
              return calc ? [{ slug: calc.slug, category: calc.category }] : [];
            }),
          )}
        />

        {g.guides?.length ? (
          <section className="mt-10">
            <h2 className="font-display text-xl">Related guides</h2>
            <ul className="mt-3 grid gap-3">
              {g.guides.map((slug) => {
                const guide = guideBySlug(slug);
                if (!guide) return null;
                return (
                  <li key={slug}>
                    <Link
                      to="/guides/$slug"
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
              {g.related.map((r) => (
                <li key={r}>
                  <Link
                    to="/glossary/$slug"
                    params={{ slug: r }}
                    className="text-accent-foreground hover:underline"
                  >
                    {glossaryBySlug(r)?.term ?? r}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-xl">Related calculators</h2>
            <ul className="mt-3 grid gap-2 text-sm">
              {g.calculators.map((c) => {
                const calc = calculatorBySlug(c);
                return (
                  <li key={c}>
                    <Link
                      to="/calculators/$slug"
                      params={{ slug: c }}
                      className="text-accent-foreground hover:underline"
                    >
                      {calc?.name ?? c}
                    </Link>
                    {calc ? <span className="mt-0.5 block text-muted-foreground">{calc.tagline}</span> : null}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
