import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { site, trustSignals } from "@/data/site";
import { absoluteUrl, breadcrumbSchema, jsonLdScript, organizationRef, organizationSchema, pageSeo, WEBSITE_ID } from "@/lib/seo";
import { PageBreadcrumb } from "@/components/page-breadcrumb";

const TITLE = "About USAccountGuide — Editorial Policy & Methodology";
const DESC =
  "Who we are, how our calculators are built and reviewed, and the editorial standards behind every USAccountGuide page.";
const KEYWORDS = [
  "about usaccountguide",
  "editorial policy",
  "calculator methodology",
  "financial editorial standards",
  "loan calculator reviews",
];

const UPDATED = "2026-12-29";
const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
];

export const Route = createFileRoute("/about")({
  loader: () => ({
    head: {
      ...pageSeo({ title: TITLE, description: DESC, path: "/about", keywords: KEYWORDS }),
      scripts: [
        jsonLdScript([
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "@id": absoluteUrl("/about"),
            url: absoluteUrl("/about"),
            name: TITLE,
            description: DESC,
            inLanguage: "en-US",
            isPartOf: { "@id": WEBSITE_ID },
            dateModified: UPDATED,
            lastReviewed: UPDATED,
            publisher: organizationRef,
            about: organizationRef,
            mainEntity: organizationRef,
          },
          organizationSchema,
          breadcrumbSchema(CRUMBS),
        ]),
      ],
    },
  }),
  head: ({ loaderData }) => loaderData?.head ?? {},
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-3xl px-4 py-14">
        <PageBreadcrumb items={CRUMBS} />
        <h1 className="mt-4 text-4xl">About {site.name}</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Last updated: <time dateTime={UPDATED}>December 29, 2026</time>
        </p>
        <div className="prose-content mt-6">
          <p>
            {site.name} is an independent, free resource for people in the United States who are deciding how to
            borrow, repay or save. We turn the questions people actually ask — "what is the payment on a $300,000
            mortgage?", "how much house can I afford on $100K?", "how long will it take to pay off my card?" — into
            calculators and tables that show the answer, the formula behind it and what changes it.
          </p>
          <p>
            We have no products to sell and no lender pays us to appear. Everything on the site can be used without an
            account, and calculator inputs stay in your browser.
          </p>
          <h2 id="what-we-publish">What we publish</h2>
          <ul>
            <li>
              <a href="/calculators/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
                More than 30 calculators
              </a>{" "}
              for mortgages, car loans, personal loans, debt payoff, savings and interest — each with its formula and a worked
              example, and most with a year-by-year schedule.
            </li>
            <li>
              <a href="/payments/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
                More than 100 payment tables
              </a>{" "}
              by loan amount, home price, salary and HELOC size, covering every common rate and term on one page.
            </li>
            <li>
              <a href="/guides/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
                Guides
              </a>{" "}
              that explain borrowing decisions in plain English, from the 28/36 rule to refinancing break-even.
            </li>
            <li>
              A{" "}
              <a href="/glossary/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
                glossary of more than 80 terms
              </a>
              , each with a definition, an example with real numbers and answers to common questions.
            </li>
            <li>
              Comparisons of{" "}
              <a href="/best-banks/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
                bank accounts
              </a>
              ,{" "}
              <a href="/best-credit-cards/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
                credit cards
              </a>{" "}
              and{" "}
              <a href="/best-loans/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
                lenders
              </a>
              , built from each institution's published rates, fees and terms (see{" "}
              <Link to="/how-we-compare/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
                how we compare
              </Link>
              ).
            </li>
          </ul>
          <h2 id="editorial-policy">Editorial policy</h2>
          <p>
            Every calculator publishes the formula it uses on the page itself, so results can be independently verified.
            Pages are produced and checked by the {site.name} editorial team. Rather than ask you to trust a byline, we
            publish the formula, the assumptions and the primary source behind every figure — see our{" "}
            <Link to="/methodology/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
              methodology and sources
            </Link>
            . Every page carries its publication and last-updated dates, and when a page changes materially a dated
            note under the byline says what changed.
          </p>
          <h2 id="how-a-page-is-made">How a page is made</h2>
          <ol>
            <li>
              <strong>Start from a real question.</strong> We look at what people search for and what our readers ask,
              and build the page around the answer they need.
            </li>
            <li>
              <strong>Use the standard formula.</strong> Payments, APR, APY and affordability use the same formulas
              lenders and regulators publish, implemented once and shared by every calculator and table.
            </li>
            <li>
              <strong>Check it against a primary source.</strong> Results are compared with worked examples from the
              CFPB, the IRS, Freddie Mac and other sources listed on the{" "}
              <Link to="/methodology/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
                methodology page
              </Link>
              .
            </li>
            <li>
              <strong>Publish the working.</strong> Each page shows its formula, assumptions and the date it was last
              updated, so you can check the numbers yourself.
            </li>
            <li>
              <strong>Review and correct.</strong> Rules and rates are re-checked when they change; corrections are made
              promptly and dated on the page.
            </li>
          </ol>
          <h2 id="how-we-make-money">How we make money</h2>
          <p>
            {site.name} currently shows no advertising and earns no commissions. If we add display ads, such as
            Google AdSense, they will be labelled as advertising and kept separate from our content: advertisers will
            have no say in what we write, how calculators work or how options are ranked. No lender pays for placement, ranking or favourable
            coverage on this site, and links to banks and lenders are ordinary links, not paid or affiliate links. If
            that ever changes, it will be disclosed clearly on the page concerned and on our{" "}
            <Link to="/affiliate-disclosure/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
              affiliate disclosure
            </Link>
            . See our{" "}
            <Link to="/privacy/" hash="advertising" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
              privacy policy
            </Link>{" "}
            for how advertising cookies would work.
          </p>
          <h2 id="corrections">Corrections and feedback</h2>
          <p>
            Spotted a number that looks wrong, or a rule that has changed? Email{" "}
            <a href={`mailto:${site.contactEmail}`} className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
              {site.contactEmail}
            </a>{" "}
            with the page and the figure in question. We aim to reply to corrections within two business days and note
            material fixes on the page. More ways to reach us are on the{" "}
            <Link to="/contact/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
              contact page
            </Link>
            .
          </p>
          <h2>Important disclaimer</h2>
          <p>
            {site.name} provides general educational information, not financial, legal or tax advice. Calculator outputs
            are estimates based on the inputs you provide and standard assumptions; your lender's figures are definitive.
            Read the full{" "}
            <a href="/disclaimer/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
              disclaimer
            </a>{" "}
            and our{" "}
            <a href="/terms/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
              terms of use
            </a>
            .
          </p>
        </div>
        <h2 className="mt-12 font-display text-2xl">Our commitments</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {trustSignals.map((t) => (
            <li key={t.label} className="rounded-xl border border-border p-4">
              <p className="font-medium">{t.label}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </SiteShell>
  );
}
