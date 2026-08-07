import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { RichParagraph } from "@/components/rich-text";
import { guideBySlug } from "@/data/guides";
import { authorBySlug } from "@/data/site";
import { calculatorBySlug } from "@/data/calculators";
import { glossaryBySlug } from "@/data/glossary";
import {
  absoluteUrl,
  breadcrumbSchema,
  jsonLdScript,
  NOT_FOUND_SEO,
  organizationSchema,
  pageSeo,
  personSchema,
} from "@/lib/seo";
import { pageOgImage } from "@/lib/og-image";

export const Route = createFileRoute("/guides/$slug")({
  loader: ({ params }) => {
    const g = guideBySlug(params.slug);
    if (!g) throw notFound();
    return {
      title: g.title,
      excerpt: g.excerpt,
      updated: g.updated,
      published: g.published,
      author: g.author,
      reviewer: g.reviewer,
    };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return NOT_FOUND_SEO;
    const title = `${loaderData.title} | LoanWise365`;
    const path = `/guides/${params.slug}`;
    const author = authorBySlug(loaderData.author);
    const reviewer = authorBySlug(loaderData.reviewer);
    const guide = guideBySlug(params.slug);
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
        author: author ? personSchema(author.name, author.role) : undefined,
        reviewedBy: reviewer ? personSchema(reviewer.name, reviewer.role) : undefined,
        publisher: organizationSchema,
        mainEntityOfPage: absoluteUrl(path),
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Guides", path: "/guides" },
        { name: loaderData.title, path },
      ]),
    ];

    if (guide?.faqs?.length) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: guide.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      });
    }

    return {
      ...pageSeo({
        title,
        description: loaderData.excerpt,
        path,
        keywords: guide?.keywords,
        ogType: "article",
        ogImage: pageOgImage(path),
      }),
      scripts: [jsonLdScript(schemas)],
    };
  },
  component: GuidePage,
});

function GuidePage() {
  const { slug } = Route.useParams();
  const g = guideBySlug(slug);
  if (!g) return null;
  const author = authorBySlug(g.author);
  const reviewer = authorBySlug(g.reviewer);
  return (
    <SiteShell>
      <article className="mx-auto max-w-3xl px-4 py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span className="px-2">/</span>
          <Link to="/guides" className="hover:text-foreground">Guides</Link>
        </nav>
        <h1 className="mt-4 text-4xl">{g.title}</h1>
        <p className="mt-3 text-lg text-muted-foreground">{g.excerpt}</p>
        <p className="mt-4 text-sm text-muted-foreground">
          By{" "}
          <Link to="/authors/$slug" params={{ slug: g.author }} className="text-accent-foreground hover:underline">
            {author?.name}
          </Link>
          {" · "}Reviewed by{" "}
          <Link to="/authors/$slug" params={{ slug: g.reviewer }} className="text-accent-foreground hover:underline">
            {reviewer?.name}
          </Link>
          {" · "}Published {g.published} · Updated {g.updated} · {g.readTime}
        </p>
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
              {s.body.map((p) => (
                <RichParagraph key={p} text={p} />
              ))}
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
            {g.sources.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        {g.terms?.length ? (
          <section className="mt-10">
            <h2 className="font-display text-2xl">Related glossary terms</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.terms.map((t) => {
                const term = glossaryBySlug(t);
                if (!term) return null;
                return (
                  <li key={t}>
                    <Link
                      to="/glossary/$slug"
                      params={{ slug: t }}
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
            {g.calculators.map((c) => {
              const calc = calculatorBySlug(c);
              if (!calc) return null;
              return (
                <li key={c}>
                  <Link to="/calculators/$slug" params={{ slug: c }} className="block rounded-xl border border-border p-4 hover:bg-accent">
                    <span className="font-medium">{calc.name}</span>
                    <span className="block text-sm text-muted-foreground">{calc.tagline}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
        {g.related.length ? (
          <section className="mt-10">
            <h2 className="font-display text-2xl">Related guides</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {g.related.map((r) => {
                const related = guideBySlug(r);
                if (!related) return null;
                return (
                  <li key={r}>
                    <Link to="/guides/$slug" params={{ slug: r }} className="block rounded-xl border border-border p-4 hover:bg-accent">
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
