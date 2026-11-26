import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { site } from "@/data/site";
import { breadcrumbSchema, jsonLdScript, pageSeo } from "@/lib/seo";

const TITLE = "Affiliate Disclosure | LoanWise365";
const DESC =
  "How LoanWise365 handles affiliate relationships, sponsored links and editorial independence.";
const KEYWORDS = [
  "affiliate disclosure",
  "editorial independence",
  "sponsored links disclosure",
  "loanwise365 affiliates",
];

export const Route = createFileRoute("/affiliate-disclosure")({
  loader: () => ({
    head: {
      ...pageSeo({
        title: TITLE,
        description: DESC,
        path: "/affiliate-disclosure",
        keywords: KEYWORDS,
      }),
      scripts: [
        jsonLdScript(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Affiliate Disclosure", path: "/affiliate-disclosure" },
          ]),
        ),
      ],
    },
  }),
  head: ({ loaderData }) => loaderData?.head ?? {},
  component: AffiliatePage,
});

function AffiliatePage() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-3xl px-4 py-14">
        <h1 className="text-4xl">Affiliate disclosure</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: August 7, 2026</p>
        <div className="prose-content mt-8">
          <p>
            Transparency about how {site.name} earns revenue is part of our editorial commitment. This page explains
            our current and future affiliate practices.
          </p>
          <h2>Current status</h2>
          <p>
            As of the date above, {site.name} does not accept payment from lenders for calculator placement, search
            ranking or favourable editorial coverage. No affiliate links are active on the site at this time.
          </p>
          <h2>Editorial independence</h2>
          <p>
            If affiliate relationships are introduced in future, they will never influence which calculators we build,
            how we rank content or what our experts recommend. Affiliate arrangements cannot purchase editorial
            priority.
          </p>
          <h2>Future affiliate links</h2>
          <p>Should we add affiliate links, we commit to:</p>
          <ul>
            <li>Disclosing the relationship clearly at the top of any affected page</li>
            <li>Labelling outbound affiliate links where required by law</li>
            <li>Never recommending a product solely because it pays a commission</li>
            <li>Updating this page before any affiliate programme goes live</li>
          </ul>
          <h2>Advertising</h2>
          <p>
            We aim to keep advertising minimal and clearly separated from editorial content. Any display advertising
            will be labelled and will not affect calculator methodology or guide conclusions.
          </p>
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          Questions? <Link to="/contact" className="text-accent-foreground hover:underline">Contact our editorial team</Link>.
        </p>
      </div>
    </SiteShell>
  );
}
