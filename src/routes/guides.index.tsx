import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { guides } from "@/data/guides";
import { breadcrumbSchema, jsonLdScript, pageSeo } from "@/lib/seo";

const TITLE = "Financial Guides — Borrowing Explained | LoanWise365";
const DESC = "Expert-reviewed guides on loan interest, APR, mortgages, credit scores and debt payoff strategy.";
const KEYWORDS = [
  "financial guides",
  "loan guides",
  "borrowing explained",
  "mortgage guide",
  "debt payoff guide",
  "personal finance education",
];

export const Route = createFileRoute("/guides/")({
  head: () => ({
    ...pageSeo({ title: TITLE, description: DESC, path: "/guides", keywords: KEYWORDS }),
    scripts: [
      jsonLdScript(
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
        ]),
      ),
    ],
  }),
  component: GuidesIndex,
});

function GuidesIndex() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-4xl px-4 py-14">
        <h1 className="text-4xl">Financial guides</h1>
        <p className="mt-3 text-muted-foreground">{DESC}</p>
        <ul className="mt-8 grid gap-4">
          {guides.map((g) => (
            <li key={g.slug}>
              <Link to="/guides/$slug" params={{ slug: g.slug }} className="block rounded-xl border border-border p-6 hover:bg-accent">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                  {g.category} · {g.readTime} · Updated {g.updated}
                </p>
                <h2 className="mt-2 font-display text-xl">{g.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{g.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </SiteShell>
  );
}
