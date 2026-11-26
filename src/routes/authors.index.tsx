import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { authors } from "@/data/site";
import { authorContributions, guidesByAuthor } from "@/lib/authors";
import { absoluteUrl, authorPersonSchema, breadcrumbSchema, jsonLdScript, organizationRef, pageSeo } from "@/lib/seo";

const TITLE = "Our Financial Experts | LoanWise365";
const DESC =
  "Meet the credentialed analysts and editors who write and review every LoanWise365 guide, calculator and glossary definition.";
const KEYWORDS = [
  "financial experts",
  "loan analysts",
  "mortgage analyst",
  "loanwise365 authors",
  "calculator reviewers",
];

export const Route = createFileRoute("/authors/")({
  loader: () => ({
    head: {
      ...pageSeo({ title: TITLE, description: DESC, path: "/authors", keywords: KEYWORDS }),
      scripts: [
        jsonLdScript([
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: TITLE,
            description: DESC,
            url: absoluteUrl("/authors"),
            publisher: organizationRef,
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: authors.length,
              itemListElement: authors.map((a, i) => ({
                "@type": "ListItem",
                position: i + 1,
                item: authorPersonSchema(a),
              })),
            },
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Our experts", path: "/authors" },
          ]),
        ]),
      ],
    },
  }),
  head: ({ loaderData }) => loaderData?.head ?? {},
  component: AuthorsIndex,
});

function AuthorsIndex() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-5xl px-4 py-14">
        <h1 className="text-4xl">Our experts</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{DESC}</p>

        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {authors.map((author) => {
            const counts = authorContributions(author.slug);
            const latest = guidesByAuthor(author.slug)[0];
            return (
              <li key={author.slug} className="flex flex-col rounded-2xl border border-border p-6 shadow-card">
                <span
                  aria-hidden="true"
                  className="grid size-14 place-items-center rounded-full bg-primary font-display text-lg text-primary-foreground"
                >
                  {author.initials}
                </span>
                <h2 className="mt-4 font-display text-xl">
                  <Link to="/authors/$slug/" params={{ slug: author.slug }} className="hover:underline">
                    {author.name}
                  </Link>
                </h2>
                <p className="text-sm font-medium text-accent-foreground">{author.role}</p>
                <p className="mt-1 text-xs text-muted-foreground">{author.credentials}</p>
                <p className="mt-3 text-sm text-muted-foreground">{author.bio}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {author.expertise.map((topic) => (
                    <li key={topic} className="rounded-full bg-surface px-2.5 py-0.5 text-xs">
                      {topic}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-muted-foreground">
                  {counts.written} article{counts.written === 1 ? "" : "s"} written · {counts.reviewed} reviewed
                  {counts.calculators ? ` · ${counts.calculators} calculators` : ""}
                  {counts.glossary ? ` · ${counts.glossary} glossary terms` : ""}
                </p>
                {latest ? (
                  <p className="mt-3 text-sm">
                    <span className="text-muted-foreground">Latest: </span>
                    <Link
                      to="/guides/$slug/"
                      params={{ slug: latest.slug }}
                      className="text-accent-foreground hover:underline"
                    >
                      {latest.title}
                    </Link>
                  </p>
                ) : null}
                <Link
                  to="/authors/$slug/"
                  params={{ slug: author.slug }}
                  className="mt-auto pt-5 text-sm font-medium text-accent-foreground hover:underline"
                >
                  View profile & articles →
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </SiteShell>
  );
}
