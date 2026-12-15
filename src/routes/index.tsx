import { NAV } from "@/data/nav-menu";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PRODUCT_PAGES_UPDATED, site, trustSignals } from "@/data/site";
import { itemListSchema, jsonLdScript, organizationSchema, pageSeo, webPageSchema, websiteSchema } from "@/lib/seo";

const TITLE = "USAccountGuide — Loan & Financial Calculators You Can Trust";
const DESC =
  "Free loan and financial calculators with published formulas with full amortization schedules, plain-English guides and a complete borrowing glossary.";
const KEYWORDS = [
  "loan calculator",
  "financial calculator",
  "mortgage calculator",
  "debt calculator",
  "usaccountguide",
  "free loan calculator",
];

/**
 * The homepage shows a handful of calculators, guides and glossary terms. The data
 * modules behind them are large (~140 KB gzipped together), so they are imported
 * dynamically here and reduced to the few fields the page renders. The prerendered
 * HTML carries this summary as loader data, so the first visit never downloads them;
 * they load only on a client-side navigation back to the homepage.
 */
async function homeSummary() {
  const [{ calculators, categories }, { guidesNewestFirst }, { glossary }] = await Promise.all([
    import("@/data/calculators"),
    import("@/data/guides"),
    import("@/data/glossary"),
  ]);
  const card = (c: (typeof calculators)[number]) => ({ slug: c.slug, name: c.name, tagline: c.tagline });
  return {
    categories: categories.map((c) => ({ id: c.id, name: c.name })),
    featured: calculators.filter((c) => c.featured).map(card),
    trending: calculators.filter((c) => c.trending).map(card),
    calculatorCount: calculators.length,
    guides: guidesNewestFirst.slice(0, 4).map((g) => ({
      slug: g.slug,
      title: g.title,
      excerpt: g.excerpt,
      category: g.category,
      readTime: g.readTime,
    })),
    terms: glossary.slice(0, 12).map((g) => ({ slug: g.slug, term: g.term })),
  };
}

export const Route = createFileRoute("/")({
  loader: async () => {
    const home = await homeSummary();
    return {
      home,
      head: {
        ...pageSeo({ title: TITLE, description: DESC, path: "/", keywords: KEYWORDS }),
        scripts: [
          jsonLdScript([
            websiteSchema(DESC),
            organizationSchema,
            webPageSchema({ path: "/", name: TITLE, description: DESC, updated: PRODUCT_PAGES_UPDATED }),
            itemListSchema(
              "Featured loan and financial calculators",
              home.featured.map((c) => ({ name: c.name, path: `/calculators/${c.slug}` })),
            ),
          ]),
        ],
      },
    };
  },
  head: ({ loaderData }) => loaderData?.head ?? {},
  component: Index,
});

function Index() {
  const { categories, featured, trending, calculatorCount, guides, terms } = Route.useLoaderData().home;
  return (
    <SiteShell>
      <section className="hero-surface border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
            <ShieldCheck className="size-3.5" aria-hidden="true" /> Independent · Formulas published · No lender payments
          </p>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl leading-tight sm:text-6xl">
            What would you like to calculate?
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">{site.description}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {categories.map((c) => (
              <Link
                key={c.id}
                to="/calculators/$slug/"
                params={{ slug: c.id }}
                className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
              >
                {c.name}
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Starting college in the US?{" "}
            <a href="/best-banks/international-students/" className="font-medium text-accent-foreground hover:underline">
              Banking and credit cards for international students
            </a>{" "}
            ·{" "}
            <a href="/best-credit-cards/student-credit-cards/" className="font-medium text-accent-foreground hover:underline">
              Best student credit cards
            </a>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-3xl">Featured calculators</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((c) => (
            <Link key={c.slug} to="/calculators/$slug/" params={{ slug: c.slug }}>
              <Card className="h-full p-6 shadow-card transition-shadow hover:shadow-lift">
                <h3 className="font-display text-xl">{c.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.tagline}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent-foreground">
                  Open <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </Card>
            </Link>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild variant="outline">
            <Link to="/calculators/">Browse all {calculatorCount} calculators</Link>
          </Button>
          <Button asChild variant="outline">
            <a href="/payments/">Payment tables by amount</a>
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16" aria-labelledby="compare-products">
        <h2 id="compare-products" className="font-display text-3xl">
          Compare banks, credit cards and loans
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Side-by-side comparisons built from each institution&apos;s published terms — rates, fees, requirements and who each
          product suits.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {NAV.filter((n) => n.menu).map((n) => (
            <Card key={n.to} className="p-6 shadow-card">
              <h3 className="font-display text-xl">
                <a href={`${n.to}/`} className="hover:underline">
                  {n.label}
                </a>
              </h3>
              <ul className="mt-3 grid gap-2 text-sm">
                {n.menu!.slice(1, 8).map((m) => (
                  <li key={m.href}>
                    <a href={m.href} className="text-muted-foreground hover:text-foreground hover:underline">
                      {m.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a href={`${n.to}/`} className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent-foreground">
                See all <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {trustSignals.map((t) => (
            <div key={t.label}>
              <p className="font-medium">{t.label}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl">Latest guides</h2>
          <ul className="mt-6 grid gap-4">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link to="/guides/$slug/" params={{ slug: g.slug }} className="block rounded-xl border border-border p-5 hover:bg-accent">
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">{g.category} · {g.readTime}</p>
                  <p className="mt-1 font-medium">{g.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{g.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-3xl">Trending now</h2>
          <ul className="mt-6 grid gap-3">
            {trending.map((c) => (
              <li key={c.slug}>
                <Link to="/calculators/$slug/" params={{ slug: c.slug }} className="block rounded-xl border border-border p-4 hover:bg-accent">
                  <span className="font-medium">{c.name}</span>
                  <span className="block text-sm text-muted-foreground">{c.tagline}</span>
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="mt-10 font-display text-3xl">Glossary</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {terms.map((g) => (
              <Link key={g.slug} to="/glossary/$slug/" params={{ slug: g.slug }} className="rounded-full border border-border px-3 py-1.5 text-sm hover:bg-accent">
                {g.term}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
