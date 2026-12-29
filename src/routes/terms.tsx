import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { site } from "@/data/site";
import { breadcrumbSchema, jsonLdScript, pageSeo, webPageSchema } from "@/lib/seo";
import { PageBreadcrumb } from "@/components/page-breadcrumb";

const TITLE = "Terms of Use for Calculators & Guides | USAccountGuide";
const DESC =
  "Terms governing use of USAccountGuide calculators, guides and glossary. Educational content only — not financial advice.";
const KEYWORDS = ["terms of use", "usaccountguide terms", "website terms", "financial disclaimer terms"];

const UPDATED = "2026-12-29";
const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "Terms of Use", path: "/terms" },
];

export const Route = createFileRoute("/terms")({
  loader: () => ({
    head: {
      ...pageSeo({ title: TITLE, description: DESC, path: "/terms", keywords: KEYWORDS }),
      scripts: [
        jsonLdScript([
          webPageSchema({ path: "/terms", name: TITLE, description: DESC, updated: UPDATED, type: "WebPage" }),
          breadcrumbSchema(CRUMBS),
        ]),
      ],
    },
  }),
  head: ({ loaderData }) => loaderData?.head ?? {},
  component: TermsPage,
});

function TermsPage() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-3xl px-4 py-14">
        <PageBreadcrumb items={CRUMBS} />
        <h1 className="mt-4 text-4xl">Terms of Use</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: <time dateTime={UPDATED}>December 29, 2026</time></p>
        <div className="prose-content mt-8">
          <p>
            By using {site.name} ({site.domain}), you agree to these terms. If you do not agree, please do not use the
            site.
          </p>
          <h2>Educational purpose only</h2>
          <p>
            All calculators, guides and glossary content on {site.name} are provided for general educational purposes.
            Nothing on this site constitutes financial, legal, tax or investment advice. Consult a qualified professional
            before making borrowing or financial decisions.
          </p>
          <h2>Calculator accuracy</h2>
          <p>
            We publish the formulas behind every calculator and test outputs against independent examples. Results are
            estimates based on your inputs and standard assumptions. Your lender's figures, fees and timing are
            definitive.
          </p>
          <h2>Acceptable use</h2>
          <p>You agree not to:</p>
          <ul>
            <li>Scrape or bulk-download content in a way that impairs site performance</li>
            <li>Attempt to gain unauthorised access to our systems</li>
            <li>Republish our content without permission</li>
            <li>Misrepresent affiliation with {site.name}</li>
          </ul>
          <h2>Intellectual property</h2>
          <p>
            Text, design, calculator logic and branding on {site.name} are owned by us or our licensors. You may link to
            our pages and share excerpts with attribution; commercial reuse requires written permission.
          </p>
          <h2>Affiliate disclosure</h2>
          <p>
            We do not accept payment from lenders for placement or ranking. If affiliate relationships are introduced in
            future, they will be disclosed on the relevant page and will not influence editorial ordering.
          </p>
          <h2>Advertising and third-party sites</h2>
          <p>
            The site currently shows no ads, but it may do so in future. It links to banks, lenders, regulators and other third-party
            websites. We do not control those sites, or any ads shown here, and are not responsible for their content, products or
            privacy practices; any agreement you make with a lender or advertiser is between you and them.
          </p>
          <h2>Limitation of liability</h2>
          <p>
            {site.name} is provided "as is" without warranties. We are not liable for decisions you make based on
            calculator outputs or educational content, to the fullest extent permitted by law.
          </p>
          <h2>Governing law</h2>
          <p>
            These terms are governed by applicable law in the jurisdiction where {site.name} operates. Disputes will be
            resolved in the courts of that jurisdiction unless otherwise required by consumer protection law.
          </p>
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          See also our <Link to="/privacy/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">privacy policy</Link> and{" "}
          <Link to="/about/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">editorial policy</Link>.
        </p>
      </div>
    </SiteShell>
  );
}
