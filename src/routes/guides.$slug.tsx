import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { RichParagraph, RichText } from "@/components/rich-text";
import { GuideContentBlocks, guidePlainText } from "@/components/guide-blocks";
import { EditorialByline } from "@/components/editorial-byline";
import { authorBySlug } from "@/data/site";
import { guideCategoryByName } from "@/data/guide-categories";
import type { Guide } from "@/data/guides";
import { citationHref } from "@/data/sources";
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
} from "@/lib/seo";
import { pageOgImage } from "@/lib/og-image";

export const Route = createFileRoute("/guides/$slug")({
  // Data modules are imported dynamically: the prerendered HTML carries the result,
  // so a first visit never downloads every guide, glossary term and calculator.
  loader: async ({ params }) => {
    const data = await loadData(params);
    return { ...data, head: buildHead(data.g, params) };
  },
  head: ({ loaderData }) => loaderData?.head ?? NOT_FOUND_SEO,
  component: GuidePage,
});

async function loadData(params: { slug: string }) {
  const [{ guideBySlug, guides }, { calculatorBySlug }, { glossaryBySlug }, { relatedGuideSlugs }] = await Promise.all([
    import("@/data/guides"),
    import("@/data/calculators"),
    import("@/data/glossary"),
    import("@/data/related-links"),
  ]);
  const g = guideBySlug(params.slug);
  if (!g) throw notFound();
  return {
    g,
    terms: (g.terms ?? []).flatMap((t) => {
      const term = glossaryBySlug(t);
      return term ? [{ slug: t, term: term.term }] : [];
    }),
    calcs: g.calculators.flatMap((c) => {
      const calc = calculatorBySlug(c);
      return calc ? [{ slug: c, name: calc.name, tagline: calc.tagline }] : [];
    }),
    related: relatedGuideSlugs(g, guides).flatMap((r) => {
      const guide = guideBySlug(r);
      return guide ? [{ slug: r, title: guide.title, excerpt: guide.excerpt }] : [];
    }),
  };
}

function buildHead(guide: Guide, params: { slug: string }) {
  const loaderData = guide;
  const title = fitTitle(
    `${loaderData.seoTitle ?? loaderData.title} | USAccountGuide`,
    loaderData.seoTitle ?? loaderData.title,
  );
  const path = `/guides/${params.slug}`;
  const author = authorBySlug(loaderData.author);
  const reviewer = authorBySlug(loaderData.reviewer);
  const schemas: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: loaderData.title,
      description: loaderData.excerpt,
      url: absoluteUrl(path),
      image: pageOgImage(path),
      datePublished: loaderData.published,
      dateModified: loaderData.updated,
      ...(guide
        ? {
            articleSection: guide.category,
            keywords: guide.keywords.join(", "),
            wordCount: guidePlainText(guide.sections.flatMap((s) => s.body)).split(/\s+/).length,
            citation: guide.sources.map((s) => guide.sourceLinks?.[s] ?? citationHref(s) ?? s),
          }
        : {}),
      author: author ? authorPersonSchema(author) : undefined,
      publisher: organizationRef,
      mainEntityOfPage: absoluteUrl(path),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": absoluteUrl(path),
      url: absoluteUrl(path),
      name: loaderData.title,
      lastReviewed: loaderData.updated,
      reviewedBy: reviewer ? authorPersonSchema(reviewer) : undefined,
      publisher: organizationRef,
    },
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: loaderData.title, path },
    ]),
  ];

  if (guide?.faqs?.length) {
    schemas.push(faqPageSchema(guide.faqs));
  }

  return {
    ...pageSeo({
      title,
      description: fitDescription(
        loaderData.excerpt,
        "A plain-English guide with worked examples, FAQs and cited sources.",
        "With worked examples and cited sources.",
      ),
      path,
      keywords: guide?.keywords,
      ogType: "article",
      ogImage: pageOgImage(path),
      published: loaderData.published,
      modified: loaderData.updated,
      section: guide?.category,
    }),
    scripts: [jsonLdScript(schemas)],
  };
}

function GuidePage() {
  const { g, terms, calcs, related } = Route.useLoaderData();
  const category = guideCategoryByName(g.category);
  return (
    <SiteShell>
      <article className="mx-auto max-w-3xl px-4 py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span className="px-2">/</span>
          <Link to="/guides/" className="hover:text-foreground">Guides</Link>
        </nav>
        <p className="mt-4 text-sm text-muted-foreground">
          {category ? (
            <Link
              to="/$category/"
              params={{ category: category.slug }}
              className="font-medium text-accent-foreground underline-offset-2 hover:underline"
            >
              {category.name}
            </Link>
          ) : (
            <span className="font-medium text-accent-foreground">{g.category}</span>
          )}
          <span className="px-2">·</span>
          {g.readTime} read
        </p>
        <h1 className="mt-2 text-4xl">{g.title}</h1>
        <p className="subtitle mt-3 text-lg text-muted-foreground">{g.excerpt}</p>
        <EditorialByline
          author={authorBySlug(g.author)}
          reviewer={authorBySlug(g.reviewer)}
          published={g.published}
          updated={g.updated}
          changeNote={g.changeNote}
        />
        {g.keyTakeaways?.length ? (
          <section aria-labelledby="key-takeaways" className="mt-8 rounded-2xl border border-primary/30 bg-primary-soft p-5">
            <h2 id="key-takeaways" className="text-sm font-semibold uppercase tracking-wide text-accent-foreground">
              Key takeaways
            </h2>
            <ul className="mt-3 grid gap-2 text-sm text-foreground">
              {g.keyTakeaways.map((k) => (
                <li key={k} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  <span>
                    <RichText text={k} />
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        <nav aria-label="Table of contents" className="mt-8 rounded-xl border border-border p-5">
          <h2 className="text-sm font-semibold">On this page</h2>
          <ul className="mt-2 grid gap-1 text-sm text-muted-foreground">
            {g.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="hover:text-foreground">{s.heading}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="prose-content mt-8">
          {g.sections.map((s) => (
            <section key={s.id} id={s.id}>
              <h2>{s.heading}</h2>
              <GuideContentBlocks body={s.body} />
            </section>
          ))}
          <h2>Frequently asked questions</h2>
          {g.faqs.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <RichParagraph text={f.a} />
            </div>
          ))}
          <h2>Sources</h2>
          <ul>
            {g.sources.map((s) => {
              const href = g.sourceLinks?.[s] ?? citationHref(s);
              return (
                <li key={s}>
                  {href ? (
                    <a href={href} rel="noopener noreferrer" target="_blank" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
                      {s}
                    </a>
                  ) : (
                    s
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        {terms.length ? (
          <section className="mt-10">
            <h2 className="font-display text-2xl">Related glossary terms</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {terms.map((term) => {
                return (
                  <li key={term.slug}>
                    <Link
                      to="/glossary/$slug/"
                      params={{ slug: term.slug }}
                      className="rounded-full border border-border px-3 py-1 text-sm text-accent-foreground hover:bg-accent"
                    >
                      {term.term}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}
        <section className="mt-10">
          <h2 className="font-display text-2xl">Use the calculators</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {calcs.map((calc) => {
              return (
                <li key={calc.slug}>
                  <Link to="/calculators/$slug/" params={{ slug: calc.slug }} className="block rounded-xl border border-border p-4 hover:bg-accent">
                    <span className="font-medium">{calc.name}</span>
                    <span className="block text-sm text-muted-foreground">{calc.tagline}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
        {related.length ? (
          <section className="mt-10">
            <h2 className="font-display text-2xl">Related guides</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {related.map((related) => {
                return (
                  <li key={related.slug}>
                    <Link to="/guides/$slug/" params={{ slug: related.slug }} className="block rounded-xl border border-border p-4 hover:bg-accent">
                      <span className="font-medium">{related.title}</span>
                      <span className="block text-sm text-muted-foreground">{related.excerpt}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}
      </article>
    </SiteShell>
  );
}
