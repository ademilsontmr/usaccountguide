import { Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { RichParagraph, RichText } from "@/components/rich-text";
import {
  calculatorsByCategory,
  type CategoryId,
  categoryById,
} from "@/data/calculators";
import { CATEGORY_RESOURCES } from "@/data/nav-menu";
import { displayDate, latestDate } from "@/lib/seo";

export function CalculatorCategoryHub({ categoryId }: { categoryId: CategoryId }) {
  const category = categoryById(categoryId)!;
  const items = calculatorsByCategory(categoryId);
  const updated = latestDate(items.map((c) => c.updated));

  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">
          Home
        </Link>
        <span className="px-2">/</span>
        <Link to="/calculators/" className="hover:text-foreground">
          Calculators
        </Link>
        <span className="px-2">/</span>
        <span className="text-foreground">{category.name}</span>
      </nav>

      <h1 className="mt-4 text-4xl">{category.title}</h1>
      <p className="subtitle mt-3 max-w-3xl text-lg text-muted-foreground">{category.description}</p>
      <p className="mt-2 text-sm text-muted-foreground">
        {items.length} calculator{items.length === 1 ? "" : "s"} · Formulas published · Updated{" "}
        <time dateTime={updated}>{displayDate(updated)}</time>
      </p>

      <div className="prose prose-neutral mt-8 max-w-3xl dark:prose-invert">
        {category.intro.map((paragraph) => (
          <RichParagraph key={paragraph.slice(0, 40)} text={paragraph} className="text-muted-foreground" />
        ))}
      </div>

      <section className="mt-12">
        <h2 className="font-display text-2xl">
          {items.length} {category.name.toLowerCase()} calculator{items.length === 1 ? "" : "s"}
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((c) => (
            <Link key={c.slug} to="/calculators/$slug/" params={{ slug: c.slug }}>
              <Card className="h-full p-5 shadow-card transition-shadow hover:shadow-lift">
                <h3 className="font-medium">{c.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.tagline}</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {CATEGORY_RESOURCES[categoryId].length > 0 ? (
        <section className="mt-14" aria-labelledby="resources-h">
          <h2 id="resources-h" className="font-display text-2xl">
            Keep exploring {category.name.toLowerCase()}
          </h2>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
            Ready-made payment tables, plain-English guides and definitions for the same topic.
          </p>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {CATEGORY_RESOURCES[categoryId].map((r) => (
              <li key={r.href}>
                <a
                  href={r.href}
                  className="block rounded-lg border border-border px-4 py-3 text-sm hover:bg-accent"
                >
                  {r.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {category.faqs.length > 0 ? (
        <section className="mt-14">
          <h2 className="font-display text-2xl">Frequently asked questions</h2>
          <dl className="mt-6 grid gap-6">
            {category.faqs.map((faq) => (
              <div key={faq.q}>
                <dt className="font-medium">{faq.q}</dt>
                <dd className="mt-2 text-sm text-muted-foreground">
                  <RichText text={faq.a} />
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      <p className="mt-12 text-sm text-muted-foreground">
        <Link to="/calculators/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
          ← All calculators
        </Link>
      </p>
    </div>
  );
}
