import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { guideBySlug } from "@/data/guides";
import { authorBySlug } from "@/data/site";
import { calculatorBySlug } from "@/data/calculators";

export const Route = createFileRoute("/guides/$slug")({
  loader: ({ params }) => {
    const g = guideBySlug(params.slug);
    if (!g) throw notFound();
    return { title: g.title, excerpt: g.excerpt, updated: g.updated, published: g.published };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Guide not found" }, { name: "robots", content: "noindex" }] };
    return {
      meta: [
        { title: `${loaderData.title} | LoanWise365` },
        { name: "description", content: loaderData.excerpt },
        { property: "og:title", content: loaderData.title },
        { property: "og:description", content: loaderData.excerpt },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/guides/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/guides/${params.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: loaderData.title,
            description: loaderData.excerpt,
            datePublished: loaderData.published,
            dateModified: loaderData.updated,
          }),
        },
      ],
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
          By {author?.name} · Reviewed by {reviewer?.name} · Published {g.published} · Updated {g.updated} · {g.readTime}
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
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}
          <h2>Frequently asked questions</h2>
          {g.faqs.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
          <h2>Sources</h2>
          <ul>
            {g.sources.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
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
      </article>
    </SiteShell>
  );
}