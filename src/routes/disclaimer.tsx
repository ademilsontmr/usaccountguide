import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { site } from "@/data/site";
import { breadcrumbSchema, jsonLdScript, pageSeo, webPageSchema } from "@/lib/seo";
import { PageBreadcrumb } from "@/components/page-breadcrumb";

const TITLE = "Disclaimer: Educational Estimates, Not Advice | USAccountGuide";
const DESC =
  "USAccountGuide provides educational estimates only, not financial, legal or tax advice. Read how to use our calculators, rates and guides responsibly.";
const KEYWORDS = ["financial disclaimer", "not financial advice", "usaccountguide disclaimer", "calculator disclaimer"];

const UPDATED = "2026-08-07";
const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "Disclaimer", path: "/disclaimer" },
];

export const Route = createFileRoute("/disclaimer")({
  loader: () => ({
    head: {
      ...pageSeo({ title: TITLE, description: DESC, path: "/disclaimer", keywords: KEYWORDS }),
      scripts: [
        jsonLdScript([
          webPageSchema({ path: "/disclaimer", name: TITLE, description: DESC, updated: UPDATED, type: "WebPage" }),
          breadcrumbSchema(CRUMBS),
        ]),
      ],
    },
  }),
  head: ({ loaderData }) => loaderData?.head ?? {},
  component: DisclaimerPage,
});

function DisclaimerPage() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-3xl px-4 py-14">
        <PageBreadcrumb items={CRUMBS} />
        <h1 className="mt-4 text-4xl">Disclaimer</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: <time dateTime={UPDATED}>August 7, 2026</time></p>
        <div className="prose-content mt-8">
          <p>
            {site.name} publishes free financial calculators, guides and glossary definitions to help you understand
            borrowing decisions. Please read this disclaimer carefully before using any part of the site.
          </p>
          <h2>Not financial advice</h2>
          <p>
            Nothing on {site.name} constitutes financial, investment, legal or tax advice. Content is general and
            educational. Your personal circumstances, lender terms and local regulations may differ materially from
            examples on this site.
          </p>
          <h2>Calculator estimates</h2>
          <p>
            Calculator outputs are mathematical estimates based on the inputs you provide and the formulas published on
            each page. They do not account for every fee, insurance requirement, promotional rate or lender-specific
            policy. Always confirm figures with your lender before committing to a product.
          </p>
          <h2>No lender relationship</h2>
          <p>
            {site.name} is an independent publisher. We are not a lender, broker or credit provider. Using our calculators
            does not constitute a loan application and does not guarantee approval or any specific rate.
          </p>
          <h2>Market conditions</h2>
          <p>
            Interest rates, fees and regulatory rules change. Guides include publication and update dates; always verify
            current market conditions before acting on educational content.
          </p>
          <h2>Professional advice</h2>
          <p>
            For decisions involving significant debt, property purchase, business borrowing or complex tax implications,
            consult a qualified financial adviser, mortgage specialist, accountant or attorney licensed in your
            jurisdiction.
          </p>
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          See also our <Link to="/terms/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">terms of use</Link> and{" "}
          <Link to="/about/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">editorial policy</Link>.
        </p>
      </div>
    </SiteShell>
  );
}
