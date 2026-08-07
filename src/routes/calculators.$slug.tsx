import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CalculatorCategoryHub } from "@/components/calculator-category-hub";
import { SiteShell } from "@/components/site-shell";
import { CalculatorView } from "@/components/calculator-view";
import {
  calculatorBySlug,
  categoryById,
  isCategoryId,
} from "@/data/calculators";
import { guideBySlug } from "@/data/guides";
import { authorBySlug } from "@/data/site";
import {
  absoluteUrl,
  authorPersonSchema,
  breadcrumbSchema,
  jsonLdScript,
  NOT_FOUND_SEO,
  organizationRef,
  pageSeo,
} from "@/lib/seo";
import { pageOgImage } from "@/lib/og-image";

export const Route = createFileRoute("/calculators/$slug")({
  loader: ({ params }) => {
    if (isCategoryId(params.slug)) {
      const category = categoryById(params.slug)!;
      return {
        kind: "category" as const,
        name: category.name,
        title: category.title,
        description: category.description,
      };
    }

    const calc = calculatorBySlug(params.slug);
    if (!calc) throw notFound();
    return {
      kind: "calculator" as const,
      name: calc.name,
      description: calc.description,
    };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return NOT_FOUND_SEO;
    const path = `/calculators/${params.slug}`;

    if (loaderData.kind === "category") {
      const category = categoryById(params.slug)!;
      const schemas: Record<string, unknown>[] = [
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: category.title,
          description: category.description,
          url: absoluteUrl(path),
          publisher: organizationRef,
        },
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Calculators", path: "/calculators" },
          { name: category.name, path },
        ]),
      ];

      if (category.faqs.length) {
        schemas.push({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: category.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        });
      }

      return {
        ...pageSeo({
          title: `${category.title} | LoanWise365`,
          description: category.description,
          path,
          keywords: category.keywords,
        }),
        scripts: [jsonLdScript(schemas)],
      };
    }

    const calc = calculatorBySlug(params.slug);
    const reviewer = authorBySlug("elena-marsh")!;
    const title = `${loaderData.name} — Free & Expert Reviewed | LoanWise365`;
    const schemas: Record<string, unknown>[] = [
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: loaderData.name,
        url: absoluteUrl(path),
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description: loaderData.description,
        publisher: organizationRef,
        author: authorPersonSchema(reviewer),
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Calculators", path: "/calculators" },
        { name: loaderData.name, path },
      ]),
    ];

    if (calc?.faqs?.length) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: calc.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      });
    }

    return {
      ...pageSeo({
        title,
        description: loaderData.description,
        path,
        keywords: calc.keywords,
        ogImage: pageOgImage(path),
      }),
      scripts: [jsonLdScript(schemas)],
    };
  },
  component: Page,
});

function Page() {
  const { slug } = Route.useParams();

  if (isCategoryId(slug)) {
    return (
      <SiteShell>
        <CalculatorCategoryHub categoryId={slug} />
      </SiteShell>
    );
  }

  const calc = calculatorBySlug(slug);
  if (!calc) return null;
  const author = authors[0]!;

  return (
    <SiteShell>
      <div className="mx-auto max-w-6xl px-4 py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
          <span className="px-2">/</span>
          <Link to="/calculators" className="hover:text-foreground">
            Calculators
          </Link>
          <span className="px-2">/</span>
          <Link to="/calculators/$slug" params={{ slug: calc.category }} className="hover:text-foreground">
            {categoryById(calc.category)?.name}
          </Link>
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
                    <Link
                      to="/guides/$slug"
                      params={{ slug: g }}
                      className="block rounded-xl border border-border p-4 hover:bg-accent"
                    >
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
