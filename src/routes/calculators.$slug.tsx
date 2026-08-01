import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { CalculatorView } from "@/components/calculator-view";
import { calculatorBySlug } from "@/data/calculators";
import { guideBySlug } from "@/data/guides";
import { authors } from "@/data/site";

export const Route = createFileRoute("/calculators/$slug")({
  loader: ({ params }) => {
    const calc = calculatorBySlug(params.slug);
    if (!calc) throw notFound();
    return { name: calc.name, description: calc.description };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData)
      return { meta: [{ title: "Calculator not found" }, { name: "robots", content: "noindex" }] };
    const title = `${loaderData.name} — Free & Expert Reviewed | LoanWise365`;
    const calc = calculatorBySlug(params.slug);
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `/calculators/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/calculators/${params.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: loaderData.name,
              applicationCategory: "FinanceApplication",
              operatingSystem: "Web",
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
              description: loaderData.description,
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: (calc?.faqs ?? []).map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]),
        },
      ],
    };
  },
  component: Page,
});

function Page() {
  const { slug } = Route.useParams();
  const calc = calculatorBySlug(slug);
  if (!calc) return null;
  const author = authors[0]!;
  return (
    <SiteShell>
      <div className="mx-auto max-w-6xl px-4 py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span className="px-2">/</span>
          <Link to="/calculators" className="hover:text-foreground">Calculators</Link>
          <span className="px-2">/</span>
          <span className="text-foreground">{calc.name}</span>
        </nav>
        <h1 className="mt-4 text-4xl">{calc.h1}</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{calc.tagline}</p>
        <p className="mt-3 text-sm text-muted-foreground">
          Reviewed by {author.name}, {author.role} · Updated {calc.updated}
        </p>
        <div className="mt-10">
          <CalculatorView calc={calc} />
        </div>
        {calc.guides?.length ? (
          <section className="mt-10">
            <h2 className="font-display text-2xl">Related guides</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {calc.guides.map((g) => {
                const guide = guideBySlug(g);
                if (!guide) return null;
                return (
                  <li key={g}>
                    <Link to="/guides/$slug" params={{ slug: g }} className="block rounded-xl border border-border p-4 hover:bg-accent">
                      <span className="font-medium">{guide.title}</span>
                      <span className="block text-sm text-muted-foreground">{guide.excerpt}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}
      </div>
    </SiteShell>
  );
}