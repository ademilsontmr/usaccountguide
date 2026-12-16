import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { formatDate } from "@/components/editorial-byline";
import { authors, site } from "@/data/site";
import {
  absoluteUrl,
  authorPersonSchema,
  breadcrumbSchema,
  jsonLdScript,
  organizationRef,
  pageSeo,
} from "@/lib/seo";

/** Keep in sync with METHODOLOGY_DATE in scripts/generate-sitemap.mjs. */
const UPDATED = "2026-11-26";

const TITLE = "Methodology & Sources: How We Calculate | USAccountGuide";
const DESC =
  "The formulas behind every USAccountGuide calculator and table, our default assumptions, and the primary sources — CFPB, IRS, Freddie Mac, VA and more — for each.";

const team = authors[0]!;

interface Source {
  label: string;
  href?: string;
}

interface Method {
  id: string;
  title: string;
  formula?: string;
  body: string;
  usedIn: { label: string; href: string }[];
  sources: Source[];
}

const CFPB = "https://www.consumerfinance.gov";

const METHODS: Method[] = [
  {
    id: "loan-payment",
    title: "Loan payments and amortization",
    formula: "M = P × r ÷ (1 − (1 + r)^−n)",
    body: "P is the amount borrowed, r the monthly rate (annual rate ÷ 12) and n the number of monthly payments. Each month, interest is the balance × r and the rest of the payment reduces the balance. Schedules are computed month by month and rounded to the cent only for display, so totals can differ from a lender's statement by a few cents.",
    usedIn: [
      { label: "Loan calculator", href: "/calculators/loan-calculator/" },
      { label: "Amortization calculator", href: "/calculators/amortization-calculator/" },
      { label: "Payment tables", href: "/payments/" },
    ],
    sources: [
      {
        label: "CFPB — Regulation Z, Appendix J (closed-end credit calculations)",
        href: `${CFPB}/rules-policy/regulations/1026/j/`,
      },
    ],
  },
  {
    id: "heloc",
    title: "HELOC and home equity loan payments",
    formula:
      "Draw period: payment = balance × annual rate ÷ 12; repayment: M = P × r ÷ (1 − (1 + r)^−n)",
    body: "HELOC tables assume the full line is drawn on day one, interest-only payments for a 10-year draw period, then the balance amortized over 20 years at the same rate. Real HELOC rates are variable, so we also show the payment after rate changes. Home equity loans use the standard fixed-rate payment formula. The home value needed is (mortgage balance + new loan) ÷ the combined loan-to-value limit. Interest is tax deductible only when the money buys, builds or substantially improves the home that secures it.",
    usedIn: [
      { label: "HELOC calculator", href: "/calculators/heloc-calculator/" },
      { label: "HELOC payment tables", href: "/payments/heloc-payment-on-50k/" },
    ],
    sources: [
      {
        label: "IRS — Publication 936, Home Mortgage Interest Deduction",
        href: "https://www.irs.gov/publications/p936",
      },
    ],
  },
  {
    id: "credit-card-payoff",
    title: "Credit card payoff and minimum payments",
    formula:
      "Each month: interest = balance × APR ÷ 12; minimum = max($35, 1% × balance + interest); balance = balance + interest − payment",
    body: "Credit card payoff tables simulate the balance month by month with no new purchases or fees. The minimum payment uses the common 1%-plus-interest formula with a $35 floor, and we compare it with 2% and 3% of the balance. Fixed-payment rows keep the same payment until the balance is gone. Balance transfer rows add the transfer fee to the balance and spread it evenly over the 0% period; the personal loan row uses the standard fixed-rate payment formula. Card issuers charge interest daily, so a statement can differ by a few dollars a month.",
    usedIn: [
      { label: "Credit card payoff calculator", href: "/calculators/credit-card-payoff-calculator/" },
      { label: "Credit card payoff by balance", href: "/payments/how-long-to-pay-off-5000-credit-card/" },
    ],
    sources: [
      {
        label: "CFPB — Regulation Z, 12 CFR 1026 (minimum payment disclosures on statements)",
        href: "https://www.consumerfinance.gov/rules-policy/regulations/1026/",
      },
      {
        label: "Federal Reserve — G.19 Consumer Credit, credit card interest rates",
        href: "https://www.federalreserve.gov/releases/g19/current/default.htm",
      },
    ],
  },
  {
    id: "apr",
    title: "APR with fees",
    formula: "Find APR such that: amount you receive = Σ payment ÷ (1 + APR/12)^k",
    body: "Fees deducted from the loan (origination fees, prepaid finance charges) reduce the cash you receive while the payment stays the same. We solve for the rate that equates the two by bisection, which is the actuarial method Regulation Z uses for closed-end credit.",
    usedIn: [
      { label: "APR calculator", href: "/calculators/apr-calculator/" },
      { label: "APR glossary", href: "/glossary/apr/" },
    ],
    sources: [
      {
        label: "CFPB — Regulation Z, Appendix J",
        href: `${CFPB}/rules-policy/regulations/1026/j/`,
      },
    ],
  },
  {
    id: "apy",
    title: "APY and compound interest",
    formula: "APY = (1 + rate ÷ n)^n − 1;   balance = P(1 + r)^t + contributions",
    body: "n is the number of compounding periods per year. Savings examples assume no withdrawals and no taxes.",
    usedIn: [
      { label: "Compound interest calculator", href: "/calculators/compound-interest-calculator/" },
      { label: "APY glossary", href: "/glossary/apy/" },
    ],
    sources: [
      {
        label: "CFPB — Regulation DD, Appendix A (APY calculation)",
        href: `${CFPB}/rules-policy/regulations/1030/a/`,
      },
    ],
  },
  {
    id: "dti",
    title: "Debt-to-income and affordability",
    formula: "DTI = monthly debt payments ÷ gross monthly income",
    body: "We show three common benchmarks: 28% for housing costs alone, 36% for all debts as a comfortable target, and 43% as the long-standing qualified-mortgage reference. Affordability works backwards from the allowed payment to the loan amount using the payment formula above. Lenders set their own limits; some programs go higher.",
    usedIn: [
      { label: "Debt-to-income calculator", href: "/calculators/debt-to-income-calculator/" },
      { label: "Affordability calculator", href: "/calculators/affordability-calculator/" },
      {
        label: "House you can afford by salary",
        href: "/payments/how-much-house-can-i-afford-on-100k-salary/",
      },
    ],
    sources: [
      {
        label: "CFPB — What is a debt-to-income ratio?",
        href: `${CFPB}/ask-cfpb/what-is-a-debt-to-income-ratio-en-1791/`,
      },
      {
        label: "CFPB — Regulation Z § 1026.43 (ability to repay)",
        href: `${CFPB}/rules-policy/regulations/1026/43/`,
      },
    ],
  },
  {
    id: "mortgage-costs",
    title: "Full mortgage cost (PITI), PMI and closing costs",
    formula: "Monthly cost = principal & interest + property tax ÷ 12 + insurance ÷ 12 + PMI",
    body: "PMI applies to conventional loans with less than 20% down. You can ask to cancel it at 80% of the home's original value and it ends automatically at 78%. Closing costs are shown as a percentage of the loan; your Loan Estimate lists the actual figures.",
    usedIn: [
      { label: "Mortgage calculator", href: "/calculators/mortgage-calculator/" },
      { label: "PMI calculator", href: "/calculators/pmi-calculator/" },
      { label: "Mortgage by house price", href: "/payments/mortgage-on-400k-house/" },
    ],
    sources: [
      {
        label: "CFPB — When can I remove PMI from my loan?",
        href: `${CFPB}/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/`,
      },
      { label: "CFPB — Loan Estimate explainer", href: `${CFPB}/owning-a-home/loan-estimate/` },
    ],
  },
  {
    id: "property-tax",
    title: "State property tax rates",
    body: "State mortgage pages use each state's effective property tax rate on owner-occupied homes (median taxes paid ÷ median home value), from the Tax Foundation's 2026 table based on Census Bureau American Community Survey data for 2024.",
    usedIn: [{ label: "State mortgage calculators", href: "/calculators/mortgage-calculator/" }],
    sources: [
      {
        label: "Tax Foundation — Property Taxes by State and County, 2026",
        href: "https://taxfoundation.org/data/all/state/property-taxes-by-state-county/",
      },
    ],
  },
  {
    id: "government-loans",
    title: "FHA, VA and SBA loans",
    body: "FHA estimates use the 1.75% upfront mortgage insurance premium and the annual premium schedule in effect since March 2023 (HUD Mortgagee Letter 2023-05). VA estimates use the funding fee table published by the Department of Veterans Affairs. SBA examples use the program limits published by the Small Business Administration.",
    usedIn: [
      { label: "FHA loan calculator", href: "/calculators/fha-loan-calculator/" },
      { label: "VA loan calculator", href: "/calculators/va-loan-calculator/" },
      { label: "SBA loan calculator", href: "/calculators/sba-loan-calculator/" },
    ],
    sources: [
      { label: "HUD Mortgagee Letter 2023-05 (FHA annual MIP)", href: "https://www.hud.gov/sites/dfiles/OCHCO/documents/2023-05hsgml.pdf" },
      {
        label: "VA — Funding fee and closing costs",
        href: "https://www.va.gov/housing-assistance/home-loans/funding-fee-and-closing-costs/",
      },
      { label: "SBA — Loans", href: "https://www.sba.gov/loans/" },
    ],
  },
  {
    id: "car-loan-interest-deduction",
    title: "Car loan interest deduction (2025–2028)",
    formula: "Deduction = min(interest paid, $10,000) − $200 × ⌈(MAGI − $100,000) ÷ $1,000⌉",
    body: "The threshold is $200,000 for joint returns and the result is never below zero. It applies to interest on loans taken out after December 31, 2024 to buy a new, U.S.-assembled vehicle for personal use, for tax years 2025 through 2028. Tax saved is the deduction × your top federal rate; state taxes are not included.",
    usedIn: [
      {
        label: "Car loan interest deduction calculator",
        href: "/calculators/car-loan-interest-deduction-calculator/",
      },
    ],
    sources: [
      {
        label: "IRS — Guidance on the deduction for car loan interest",
        href: "https://www.irs.gov/newsroom/treasury-irs-provide-guidance-on-the-new-deduction-for-car-loan-interest-under-the-one-big-beautiful-bill",
      },
      {
        label: "Federal Register — Car loan interest deduction (proposed regulations)",
        href: "https://www.federalregister.gov/documents/2026/01/02/2025-24154/car-loan-interest-deduction",
      },
    ],
  },
  {
    id: "rates",
    title: "Example interest rates",
    body: "Pages that need a single example rate use round figures close to recent market averages — for 30-year mortgages, Freddie Mac's weekly Primary Mortgage Market Survey; for HELOCs and home equity loans, published national averages such as Bankrate's — and always show a range of rates next to it. They are illustrations, not offers; your rate depends on your credit, the lender and the day you apply.",
    usedIn: [{ label: "Mortgage payment tables", href: "/payments/" }],
    sources: [
      {
        label: "Freddie Mac — Primary Mortgage Market Survey",
        href: "https://www.freddiemac.com/pmms",
      },
      {
        label: "Bankrate — Current HELOC rates (national average)",
        href: "https://www.bankrate.com/home-equity/heloc-rates/",
      },
    ],
  },
];

const ASSUMPTIONS: [string, string, string][] = [
  [
    "Example 30-year mortgage rate",
    "6.5%",
    "Round figure near the Freddie Mac PMMS average; every page also shows a range of rates.",
  ],
  [
    "Example HELOC / home equity loan rate",
    "7.5% variable / 8.25% fixed",
    "Near published national averages in November 2026; tables show 6%–11%.",
  ],
  [
    "HELOC structure",
    "10-year draw, 20-year repayment",
    "Interest-only during the draw; many lines differ, so check your agreement.",
  ],
  [
    "Example credit card APR",
    "22%",
    "Near the Federal Reserve G.19 average for accounts charged interest (22.36% in Q3 2026); tables show 15%–30%.",
  ],
  [
    "Credit card minimum payment",
    "1% of balance + interest, $35 floor",
    "A common issuer formula; your statement shows your card's own.",
  ],
  [
    "Property tax (national examples)",
    "1.0% of value a year",
    "State pages use each state's Tax Foundation rate instead.",
  ],
  ["Homeowners insurance", "0.5% of value a year", "Varies widely by state and insurer."],
  [
    "PMI (under 20% down)",
    "0.6% of the loan a year",
    "Typical quotes run about 0.3%–1.5% depending on credit score and down payment.",
  ],
  ["Closing costs", "3% of the loan", "Commonly 2%–5%; see your Loan Estimate."],
  [
    "Housing budget",
    "28% of gross income",
    "Total debts: 36% comfortable, 43% qualified-mortgage reference.",
  ],
];

export const Route = createFileRoute("/methodology")({
  loader: () => ({
    head: {
      ...pageSeo({
        title: TITLE,
        description: DESC,
        path: "/methodology",
        keywords: [
          "usaccountguide methodology",
          "loan calculator formula",
          "amortization formula",
          "how loan payments are calculated",
          "calculator sources",
        ],
      }),
      scripts: [
        jsonLdScript([
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": absoluteUrl("/methodology"),
            url: absoluteUrl("/methodology"),
            name: TITLE,
            description: DESC,
            dateModified: UPDATED,
            publisher: organizationRef,
            author: authorPersonSchema(team),
            citation: METHODS.flatMap((m) => m.sources.filter((s) => s.href).map((s) => s.href)),
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Methodology", path: "/methodology" },
          ]),
        ]),
      ],
    },
  }),
  head: ({ loaderData }) => loaderData?.head ?? {},
  component: MethodologyPage,
});

function MethodologyPage() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-3xl px-4 py-14">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
          <span className="px-2">/</span>
          <span className="text-foreground">Methodology</span>
        </nav>
        <h1 className="mt-4 text-4xl">Methodology & sources</h1>
        <p className="subtitle mt-3 text-lg text-muted-foreground">{DESC}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Updated <time dateTime={UPDATED}>{formatDate(UPDATED)}</time>
        </p>

        <div className="prose-content mt-8">
          <h2 id="who">Who produces this site</h2>
          <p>
            Every page is produced and checked by the <strong>{team.name}</strong>. We don&apos;t
            ask you to trust a name: each calculator shows its formula, each table states its
            assumptions, and this page links the primary source behind each method so the numbers
            can be checked independently.
          </p>
          <h2 id="process">How a page is checked</h2>
          <ul>
            <li>
              Formulas are implemented once in shared code and reused by every calculator, table and
              example.
            </li>
            <li>
              Results are compared with worked examples from the cited sources and with independent
              calculators.
            </li>
            <li>
              Rules that change (tax law, program fees, rates) are dated on the page and re-checked
              when the source changes.
            </li>
            <li>
              Pages show their last substantive update; material changes get a dated note. Found an
              error? Tell us on the <Link to="/contact/">contact page</Link> and we correct it.
            </li>
          </ul>
          <h2 id="not-advice">What our numbers are not</h2>
          <p>
            {site.name} provides general education, not financial, tax or legal advice. Rates are
            illustrations, not offers, and your lender&apos;s Loan Estimate or disclosures are
            definitive. For product comparisons, see{" "}
            <Link to="/how-we-compare/">how we compare banks and cards</Link>.
          </p>
        </div>

        <section className="mt-10" aria-labelledby="assumptions">
          <h2 id="assumptions" className="font-display text-2xl">
            Default assumptions
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Used wherever a page needs a single example figure. You can change all of them in the
            calculators.
          </p>
          <div className="mt-4 overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Default assumptions</caption>
              <thead className="bg-muted">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Assumption
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Default
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody>
                {ASSUMPTIONS.map(([label, value, note]) => (
                  <tr key={label} className="border-t border-border">
                    <th scope="row" className="px-4 py-2.5 font-medium">
                      {label}
                    </th>
                    <td className="whitespace-nowrap px-4 py-2.5 tabular-nums">{value}</td>
                    <td className="px-4 py-2.5 text-muted-foreground">{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <nav aria-label="Methods" className="mt-10 rounded-xl border border-border p-5">
          <h2 className="text-sm font-semibold">Formulas and sources</h2>
          <ul className="mt-2 grid gap-1 text-sm text-muted-foreground sm:grid-cols-2">
            {METHODS.map((m) => (
              <li key={m.id}>
                <a href={`#${m.id}`} className="hover:text-foreground">
                  {m.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {METHODS.map((m) => (
          <section
            key={m.id}
            id={m.id}
            className="mt-10 scroll-mt-24"
            aria-labelledby={`${m.id}-h`}
          >
            <h2 id={`${m.id}-h`} className="font-display text-2xl">
              {m.title}
            </h2>
            {m.formula ? (
              <p className="mt-3 overflow-x-auto rounded-lg bg-muted px-4 py-3 font-mono text-sm">
                {m.formula}
              </p>
            ) : null}
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.body}</p>
            <p className="mt-3 text-sm">
              <span className="font-medium">Used in: </span>
              {m.usedIn.map((u, i) => (
                <span key={u.href}>
                  {i ? " · " : ""}
                  <a href={u.href} className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
                    {u.label}
                  </a>
                </span>
              ))}
            </p>
            <ul className="mt-2 list-disc pl-5 text-sm text-muted-foreground">
              {m.sources.map((s) => (
                <li key={s.label}>
                  {s.href ? (
                    <a
                      href={s.href}
                      rel="noopener"
                      target="_blank"
                      className="text-accent-foreground underline underline-offset-2 hover:decoration-2"
                    >
                      {s.label}
                    </a>
                  ) : (
                    s.label
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </SiteShell>
  );
}
