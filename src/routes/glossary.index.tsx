import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { glossary } from "@/data/glossary";

const TITLE = "Financial Glossary — Loan & Credit Terms Explained | LoanWise365";
const DESC =
  "Plain-English definitions of the borrowing terms that matter: APR, APY, PMI, LTV, DTI, amortization and more.";

export const Route = createFileRoute("/glossary/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/glossary" },
    ],
    links: [{ rel: "canonical", href: "/glossary" }],
  }),
  component: GlossaryIndex,
});

function GlossaryIndex() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-4xl px-4 py-14">
        <h1 className="text-4xl">Financial glossary</h1>
        <p className="mt-3 text-muted-foreground">{DESC}</p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {glossary.map((g) => (
            <li key={g.slug}>
              <Link to="/glossary/$slug" params={{ slug: g.slug }} className="block rounded-xl border border-border p-5 hover:bg-accent">
                <p className="font-medium">{g.term}</p>
                <p className="mt-1 text-sm text-muted-foreground">{g.definition}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </SiteShell>
  );
}