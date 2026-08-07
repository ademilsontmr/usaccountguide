import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { authors } from "@/data/site";
import { breadcrumbSchema, jsonLdScript, pageSeo } from "@/lib/seo";

const TITLE = "Our Financial Experts — LoanWise365 Editorial Team";
const DESC =
  "Meet the credentialed analysts and editors who review every LoanWise365 calculator, guide and glossary entry.";
const KEYWORDS = [
  "financial experts",
  "loan analysts",
  "editorial team",
  "loanwise365 authors",
  "calculator reviewers",
];

export const Route = createFileRoute("/authors/")({
  head: () => ({
    ...pageSeo({ title: TITLE, description: DESC, path: "/authors", keywords: KEYWORDS }),
    scripts: [
      jsonLdScript(
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Experts", path: "/authors" },
        ]),
      ),
    ],
  }),
  component: AuthorsIndex,
});

function AuthorsIndex() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-4xl px-4 py-14">
        <h1 className="text-4xl">Our experts</h1>
        <p className="mt-3 text-muted-foreground">{DESC}</p>
        <ul className="mt-10 grid gap-6">
          {authors.map((author) => (
            <li key={author.slug}>
              <Link
                to="/authors/$slug"
                params={{ slug: author.slug }}
                className="flex gap-4 rounded-xl border border-border p-6 hover:bg-accent"
              >
                <span
                  aria-hidden="true"
                  className="grid size-14 shrink-0 place-items-center rounded-full bg-primary/10 font-display text-lg text-primary"
                >
                  {author.initials}
                </span>
                <div>
                  <h2 className="font-display text-xl">{author.name}</h2>
                  <p className="text-sm font-medium text-accent-foreground">{author.role}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{author.credentials}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{author.bio}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </SiteShell>
  );
}
