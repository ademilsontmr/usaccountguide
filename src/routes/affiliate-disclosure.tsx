import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { site } from "@/data/site";
import { breadcrumbSchema, jsonLdScript, pageSeo, webPageSchema } from "@/lib/seo";
import { PageBreadcrumb } from "@/components/page-breadcrumb";

const TITLE = "Affiliate Disclosure | USAccountGuide";
const DESC =
  "How USAccountGuide is funded, why we use no affiliate or sponsored links, what would change if we add ads and how we keep our rankings independent.";
const KEYWORDS = [
  "affiliate disclosure",
  "editorial independence",
  "sponsored links disclosure",
  "usaccountguide affiliates",
];

const UPDATED = "2026-12-29";
const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "Affiliate Disclosure", path: "/affiliate-disclosure" },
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
        jsonLdScript([
          webPageSchema({ path: "/affiliate-disclosure", name: TITLE, description: DESC, updated: UPDATED, type: "WebPage" }),
          breadcrumbSchema(CRUMBS),
        ]),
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
        <PageBreadcrumb items={CRUMBS} />
        <h1 className="mt-4 text-4xl">Affiliate disclosure</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: <time dateTime={UPDATED}>December 29, 2026</time></p>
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
            The site currently shows no ads. If we add display ads, such as Google AdSense, they will be labelled as
            advertising, we will update this page, and advertisers will not be able to influence calculator methodology,
            comparison order or guide conclusions. How advertising cookies would work, and how to opt out of
            personalised ads,
            is explained in our{" "}
            <Link to="/privacy/" hash="advertising" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
              privacy policy
            </Link>
            .
          </p>
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          Questions? <Link to="/contact/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">Contact our editorial team</Link>.
        </p>
      </div>
    </SiteShell>
  );
}
