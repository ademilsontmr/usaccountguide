import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { glossary, glossaryCategories } from "@/data/glossary";
import { breadcrumbSchema, jsonLdScript, pageSeo } from "@/lib/seo";

const TITLE = "Financial Glossary — Loan & Credit Terms Explained | LoanWise365";
const DESC =
  "In-depth definitions of borrowing terms: APR, APY, PMI, LTV, DTI, amortization and more — with examples, FAQs and calculator links.";
const KEYWORDS = [
  "financial glossary",
  "loan terms",
  "credit definitions",
  "APR definition",
  "mortgage glossary",
  "borrowing terminology",
];

export const Route = createFileRoute("/glossary/")({
  head: () => ({
    ...pageSeo({ title: TITLE, description: DESC, path: "/glossary", keywords: KEYWORDS }),
    scripts: [
      jsonLdScript(
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Glossary", path: "/glossary" },
        ]),
      ),
    ],
  }),
  component: GlossaryIndex,
});

function GlossaryIndex() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-4xl px-4 py-14">
        <h1 className="text-4xl">Financial glossary</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">{DESC}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          {glossary.length} terms · Expert-reviewed · Updated regularly
        </p>

        {glossaryCategories.map((category) => {
          const terms = glossary.filter((g) => g.category === category);
          return (
            <section key={category} className="mt-12">
              <h2 className="font-display text-2xl">{category}</h2>
              <ul className="mt-5 grid gap-4">
                {terms.map((g) => (
                  <li key={g.slug}>
                    <Link
                      to="/glossary/$slug"
                      params={{ slug: g.slug }}
                      className="block rounded-xl border border-border p-6 shadow-card transition-shadow hover:shadow-lift"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-display text-xl">{g.term}</p>
                        <p className="text-xs uppercase tracking-wide text-muted-foreground">{g.short}</p>
                      </div>
                      <p className="mt-2 text-sm text-foreground">{g.definition}</p>
                      <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
                        {g.sections[0]?.body[0]}
                      </p>
                      <p className="mt-3 text-xs text-muted-foreground">
                        {g.sections.length} sections · {g.faqs.length} FAQs · Updated {g.updated}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </SiteShell>
  );
}
