import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { glossaryBySlug } from "@/data/glossary";
import { calculatorBySlug } from "@/data/calculators";
import { absoluteUrl, breadcrumbSchema, jsonLdScript, NOT_FOUND_SEO, pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/glossary/$slug")({
  loader: ({ params }) => {
    const g = glossaryBySlug(params.slug);
    if (!g) throw notFound();
    return { term: g.term, definition: g.definition };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return NOT_FOUND_SEO;
    const title = `${loaderData.term} — Definition & Meaning | LoanWise365`;
    const path = `/glossary/${params.slug}`;

    return {
      ...pageSeo({
        title,
        description: loaderData.definition,
        path,
        ogType: "article",
      }),
      scripts: [
        jsonLdScript([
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
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Glossary", path: "/glossary" },
            { name: loaderData.term, path },
          ]),
        ]),
      ],
    };
  },
  component: TermPage,
});

function TermPage() {
  const { slug } = Route.useParams();
  const g = glossaryBySlug(slug);
  if (!g) return null;
  return (
    <SiteShell>
      <article className="mx-auto max-w-3xl px-4 py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span className="px-2">/</span>
          <Link to="/glossary" className="hover:text-foreground">Glossary</Link>
        </nav>
        <h1 className="mt-4 text-4xl">{g.term}</h1>
        <p className="mt-2 text-sm uppercase tracking-wide text-muted-foreground">
          {g.short} · {g.category}
        </p>
        <div className="prose-content mt-6">
          <p className="text-lg text-foreground">{g.definition}</p>
          <p>{g.detail}</p>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div>
            <h2 className="font-display text-xl">Related terms</h2>
            <ul className="mt-3 grid gap-2 text-sm">
              {g.related.map((r) => (
                <li key={r}>
                  <Link to="/glossary/$slug" params={{ slug: r }} className="text-accent-foreground hover:underline">
                    {glossaryBySlug(r)?.term ?? r}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-xl">Put it to work</h2>
            <ul className="mt-3 grid gap-2 text-sm">
              {g.calculators.map((c) => (
                <li key={c}>
                  <Link to="/calculators/$slug" params={{ slug: c }} className="text-accent-foreground hover:underline">
                    {calculatorBySlug(c)?.name ?? c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
