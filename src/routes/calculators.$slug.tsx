import { PAYMENT_KINDS, paymentSlug, shortUsd, usd, type PaymentKind } from "@/data/payment-pages";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CalculatorCategoryHub } from "@/components/calculator-category-hub";
import { SiteShell } from "@/components/site-shell";
import { CalculatorView } from "@/components/calculator-view";
import {
  calculatorBySlug,
  calculatorsByCategory,
  categoryById,
  isCategoryId,
} from "@/data/calculators";
import { authorBySlug, calculatorReviewerSlug } from "@/data/site";
import { glossarySlugsFromCalculator } from "@/lib/calculator-content";
import {
  absoluteUrl,
  authorPersonSchema,
  breadcrumbSchema,
  faqPageSchema,
  fitDescription,
  fitTitle,
  itemListSchema,
  jsonLdScript,
  latestDate,
  NOT_FOUND_SEO,
  organizationRef,
  pageSeo,
  webPageSchema,
} from "@/lib/seo";
import { pageOgImage } from "@/lib/og-image";

const PAYMENT_KIND_BY_CALCULATOR: Record<string, PaymentKind | undefined> = {
  "mortgage-calculator": "mortgage",
  "amortization-calculator": "mortgage",
  "auto-loan-calculator": "auto",
  "personal-loan-calculator": "personal",
  "loan-calculator": "personal",
};

/**
 * What each calculator answers, shown after its name in the <title> so the
 * search result says what you get (kept short: name + hook ≤ 60 characters).
 */
const TITLE_HOOKS: Record<string, string> = {
  "mortgage-calculator": "Payment With Taxes, PMI & Schedule",
  "affordability-calculator": "How Much House Can I Afford?",
  "auto-loan-calculator": "Monthly Payment & Total Cost",
  "personal-loan-calculator": "Monthly Payment & Interest",
  "loan-calculator": "Monthly Payment & Amortization",
  "amortization-calculator": "Full Schedule by Month & Year",
  "apr-calculator": "True Cost of a Loan With Fees",
  "heloc-calculator": "Credit Line & Monthly Payment",
  "refinancing-calculator": "Break-Even & Monthly Savings",
  "cash-out-refinance-calculator": "Cash, New Payment & Costs",
  "extra-payment-calculator": "Interest & Years Saved",
  "early-payoff-calculator": "Payoff Date & Interest Saved",
  "pmi-calculator": "Monthly PMI & When It Ends",
  "mortgage-points-calculator": "Break-Even on Points",
  "fha-loan-calculator": "Payment With FHA MIP",
  "va-loan-calculator": "Payment With Funding Fee",
  "debt-to-income-calculator": "Check Your DTI Ratio",
  "credit-card-payoff-calculator": "Payoff Date & Interest",
  "debt-payoff-calculator": "Debt-Free Date & Interest",
  "debt-consolidation-calculator": "Savings vs Your Debts",
  "balance-transfer-calculator": "Savings After the Fee",
  "car-affordability-calculator": "Car Price That Fits",
  "lease-vs-buy-calculator": "Total Cost Compared",
  "car-loan-interest-deduction-calculator": "Your Tax Savings",
  "student-loan-calculator": "Payment & Payoff Date",
  "business-loan-calculator": "Payment & Total Cost",
  "sba-loan-calculator": "7(a) & 504 Loan Payments",
  "loan-comparison-calculator": "Compare Two Loans",
  "compound-interest-calculator": "Growth by Year",
  "simple-interest-calculator": "Interest & Formula",
  "interest-calculator": "Interest Earned or Owed",
  "balloon-payment-calculator": "Payment & Final Balloon",
  "life-insurance-calculator": "How Much Coverage You Need",
};

export const Route = createFileRoute("/calculators/$slug")({
  loader: async ({ params }) => {
    const loaderData = loadData(params);
    return { ...loaderData, related: await loadRelated(params.slug), head: buildHead(loaderData, params) };
  },
  head: ({ loaderData }) => loaderData?.head ?? NOT_FOUND_SEO,
  component: Page,
});

function loadData(params: { slug: string }) {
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
}

/**
 * Scenarios, glossary terms, guides and states shown below the calculator. Their data
 * modules are imported dynamically: the prerendered HTML carries this summary, so a
 * first visit downloads only the calculator code, not every guide and glossary term.
 */
async function loadRelated(slug: string) {
  const calc = calculatorBySlug(slug);
  if (!calc) return null;
  const [{ scenariosByCalculator }, { glossaryBySlug }, { guideBySlug }, { STATE_TAX_SOURCE, states }] =
    await Promise.all([
      import("@/data/scenarios"),
      import("@/data/glossary"),
      import("@/data/guides"),
      import("@/data/states"),
    ]);
  return {
    scenarios: scenariosByCalculator(slug)
      .slice(0, 6)
      .map((s) => ({ slug: s.slug, title: s.title, description: s.description })),
    terms: glossarySlugsFromCalculator(calc).flatMap((t) => {
      const term = glossaryBySlug(t);
      return term ? [{ slug: term.slug, term: term.term, short: term.short }] : [];
    }),
    guides: (calc.guides ?? []).flatMap((g) => {
      const guide = guideBySlug(g);
      return guide ? [{ slug: g, title: guide.title, excerpt: guide.excerpt }] : [];
    }),
    states:
      slug === "mortgage-calculator" ? states.map((st) => ({ slug: st.slug, name: st.name, rate: st.rate })) : [],
    stateDataYear: STATE_TAX_SOURCE.dataYear,
  };
}

function buildHead(loaderData: ReturnType<typeof loadData>, params: { slug: string }) {
  const path = `/calculators/${params.slug}`;

  if (loaderData.kind === "category") {
    const category = categoryById(params.slug)!;
    const items = calculatorsByCategory(category.id);
    const listId = `${absoluteUrl(path)}#list`;
    const schemas: Record<string, unknown>[] = [
      webPageSchema({
        path,
        name: category.title,
        description: category.description,
        updated: latestDate(items.map((c) => c.updated)),
        type: "CollectionPage",
        mainEntityId: listId,
      }),
      {
        ...itemListSchema(
          `${category.name} calculators`,
          items.map((c) => ({ name: c.name, path: `/calculators/${c.slug}` })),
        ),
        "@id": listId,
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Calculators", path: "/calculators" },
        { name: category.name, path },
      ]),
    ];

    if (category.faqs.length) {
      schemas.push(faqPageSchema(category.faqs));
    }

    return {
      ...pageSeo({
        title: fitTitle(`${category.title} | LoanWise365`, category.title),
        description: category.description,
        path,
        keywords: category.keywords,
      }),
      scripts: [jsonLdScript(schemas)],
    };
  }

  const calc = calculatorBySlug(params.slug);
  const reviewer = authorBySlug(calculatorReviewerSlug(calc?.category ?? ""))!;
  const hook = TITLE_HOOKS[params.slug];
  const title = fitTitle(
    ...(hook ? [`${loaderData.name}: ${hook} | LoanWise365`, `${loaderData.name}: ${hook}`] : []),
    `Free ${loaderData.name} | LoanWise365`,
    `${loaderData.name} | LoanWise365`,
    loaderData.name,
  );
  const appId = `${absoluteUrl(path)}#calculator`;
  const schemas: Record<string, unknown>[] = [
    webPageSchema({
      path,
      name: title,
      description: loaderData.description,
      updated: calc?.updated,
      reviewer,
      mainEntityId: appId,
    }),
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "@id": appId,
      name: loaderData.name,
      url: absoluteUrl(path),
      ...(calc?.updated ? { dateModified: calc.updated } : {}),
      isAccessibleForFree: true,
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
    schemas.push(faqPageSchema(calc.faqs));
  }

  return {
    ...pageSeo({
      title,
      description: fitDescription(
        loaderData.description,
        "Free, with a full amortization schedule and the formula published.",
        "Free, with the formula published.",
      ),
      path,
      keywords: calc.keywords,
      ogImage: pageOgImage(path),
    }),
    scripts: [jsonLdScript(schemas)],
  };
}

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

  const reviewer = authorBySlug(calculatorReviewerSlug(calc.category))!;
  const paymentKind = PAYMENT_KIND_BY_CALCULATOR[slug];
  const related = Route.useLoaderData().related;
  const relatedScenarios = related?.scenarios ?? [];
  const glossaryTerms = related?.terms ?? [];
  const relatedGuides = related?.guides ?? [];
  const states = related?.states ?? [];

  const tocItems = [
    { id: "calculator", label: "Calculator" },
    { id: "how-it-works", label: "How it works" },
    { id: "example", label: "Worked example" },
    { id: "pros-cons", label: "Pros & cons" },
    { id: "faqs", label: "FAQs" },
    { id: "related-calculators", label: "Related calculators" },
    ...(relatedScenarios.length ? [{ id: "scenarios", label: "Example scenarios" }] : []),
    ...(glossaryTerms.length ? [{ id: "key-terms", label: "Key terms" }] : []),
    ...(relatedGuides.length ? [{ id: "related-guides", label: "Related guides" }] : []),
    ...(slug === "mortgage-calculator" ? [{ id: "by-state", label: "By state" }] : []),
  ];

  return (
    <SiteShell>
      <article className="mx-auto max-w-6xl px-4 py-12">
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
        <p className="mt-3 max-w-3xl text-lg text-muted-foreground">{calc.tagline}</p>
        <p className="mt-4 max-w-3xl text-foreground">{calc.description}</p>
        <p className="mt-3 text-sm text-muted-foreground">
          By the{" "}
          <Link to="/methodology/" className="text-accent-foreground hover:underline">
            {reviewer.name}
          </Link>{" "}
          · Formula and sources published · Updated <time dateTime={calc.updated}>{calc.updated}</time>
        </p>

        <nav aria-label="Table of contents" className="mt-8 rounded-xl border border-border p-5">
          <h2 className="text-sm font-semibold">On this page</h2>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
            {tocItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="hover:text-foreground">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section id="calculator" className="mt-10 scroll-mt-24">
          <CalculatorView calc={calc} />
        </section>

        {paymentKind ? (
          <section id="payment-tables" className="mt-12 scroll-mt-24">
            <h2 className="font-display text-2xl">Payment tables by amount</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Every rate and term for a fixed {PAYMENT_KINDS[paymentKind].noun} amount, with total interest.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {PAYMENT_KINDS[paymentKind].amounts.map((amount) => (
                <li key={amount}>
                  <a
                    href={`/payments/${paymentSlug(paymentKind, amount)}/`}
                    className="inline-block rounded-full border border-border px-3 py-1.5 text-sm tabular-nums hover:bg-accent"
                    aria-label={`${usd(amount)} ${PAYMENT_KINDS[paymentKind].noun} payment`}
                  >
                    {shortUsd(amount)}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {relatedScenarios.length > 0 ? (
          <section id="scenarios" className="mt-12 scroll-mt-24">
            <h2 className="font-display text-2xl">Pre-calculated scenarios</h2>
            <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
              Real-world payment examples for common amounts and rates — each links back to this calculator with
              pre-filled inputs.
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {relatedScenarios.map((s) => (
                <li key={s.slug}>
                  <Link
                    to="/scenarios/$slug"
                    params={{ slug: s.slug }}
                    className="block h-full rounded-xl border border-border p-4 transition-colors hover:bg-accent"
                  >
                    <span className="font-medium leading-snug">{s.title}</span>
                    <span className="mt-2 block line-clamp-2 text-sm text-muted-foreground">{s.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">
              <Link to="/scenarios" className="text-accent-foreground hover:underline">
                Browse all payment scenarios →
              </Link>
            </p>
          </section>
        ) : null}

        {glossaryTerms.length > 0 ? (
          <section id="key-terms" className="mt-12 scroll-mt-24">
            <h2 className="font-display text-2xl">Key terms explained</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Definitions for the borrowing concepts referenced on this page.
            </p>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {glossaryTerms.map((term) => (
                <li key={term.slug} className="rounded-xl border border-border p-4">
                  <Link
                    to="/glossary/$slug"
                    params={{ slug: term.slug }}
                    className="font-medium text-accent-foreground hover:underline"
                  >
                    {term.term}
                  </Link>
                  <p className="mt-2 text-sm text-muted-foreground">{term.short}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {relatedGuides.length ? (
          <section id="related-guides" className="mt-12 scroll-mt-24">
            <h2 className="font-display text-2xl">Related guides</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {relatedGuides.map((guide) => {
                return (
                  <li key={guide.slug}>
                    <Link
                      to="/guides/$slug"
                      params={{ slug: guide.slug }}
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

        {slug === "mortgage-calculator" ? (
          <section id="by-state" className="mt-12 scroll-mt-24">
            <h2 className="font-display text-2xl">Mortgage calculator by state</h2>
            <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
              Property tax is often the biggest difference between states. Each page pre-fills the state&apos;s effective
              property tax rate ({related?.stateDataYear} data) and shows county-level highs and lows.
            </p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {states.map((st) => (
                <li key={st.slug}>
                  <Link
                    to="/calculators/mortgage-calculator/$state/"
                    params={{ state: st.slug }}
                    className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2 text-sm transition-colors hover:bg-accent"
                  >
                    <span className="font-medium">{st.name}</span>
                    <span className="tabular-nums text-muted-foreground">{st.rate.toFixed(2)}%</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <p className="mt-12 rounded-xl border border-border bg-surface p-5 text-sm text-muted-foreground">
          {calc.name} outputs are estimates for educational purposes only, not financial advice. Every formula is
          published on this page so results can be verified independently. See our{" "}
          <Link to="/about" className="text-accent-foreground hover:underline">
            editorial policy
          </Link>{" "}
          and{" "}
          <Link to="/disclaimer" className="text-accent-foreground hover:underline">
            disclaimer
          </Link>
          .
        </p>
      </article>
    </SiteShell>
  );
}
