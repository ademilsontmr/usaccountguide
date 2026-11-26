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
        <p className="mt-3 text-sm text-muted-foreground">Last updated: November 26, 2026</p>
        <div className="prose-content mt-8">
          <p>
            Transparency about how {site.name} earns revenue is part of our editorial commitment. This page explains
            our current and future affiliate practices.
          </p>
          <h2>Current status</h2>
          <p>
            As of the date above, {site.name} does not accept payment from lenders for calculator placement, search
            ranking or favourable editorial coverage. No affiliate links are active on the site at this time: links to
            banks, card issuers and lenders on our comparison pages are ordinary links to the institution's own
            website, marked <code>nofollow</code>, and we earn nothing when you click them or open an account.
          </p>
          <h2>Editorial independence</h2>
          <p>
            If affiliate relationships are introduced in future, they will never influence which calculators we build,
            how we rank content or what we recommend. Affiliate arrangements cannot purchase editorial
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
            The site is funded by display ads served by Google AdSense. Google chooses which ads appear and labels them
            as advertising; we do not sell ad space directly, and advertisers cannot influence calculator methodology,
            comparison order or guide conclusions. How advertising cookies work, and how to opt out of personalised ads,
            is explained in our{" "}
            <Link to="/privacy/" hash="advertising" className="text-accent-foreground hover:underline">
              privacy policy
            </Link>
            .
          </p>
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          Questions? <Link to="/contact" className="text-accent-foreground hover:underline">Contact our editorial team</Link>.
        </p>
      </div>
    </SiteShell>
  );
}
