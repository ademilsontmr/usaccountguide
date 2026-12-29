import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { PRODUCTS_CHECKED } from "@/data/products.generated";
import { breadcrumbSchema, jsonLdScript, pageSeo, webPageSchema } from "@/lib/seo";
import { PageBreadcrumb } from "@/components/page-breadcrumb";

const TITLE = "How We Compare Banks and Credit Cards | USAccountGuide";
const DESC =
  "Our methodology for comparing bank accounts and credit cards: the data we collect, how we choose picks, how often we check terms and how we stay independent.";

const UPDATED = "2026-12-29";
const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "How we compare", path: "/how-we-compare" },
];

export const Route = createFileRoute("/how-we-compare")({
  loader: () => ({
    head: {
      ...pageSeo({
        title: TITLE,
        description: DESC,
        path: "/how-we-compare",
        keywords: ["methodology", "how we rate banks", "credit card comparison methodology"],
      }),
      scripts: [
        jsonLdScript([
          webPageSchema({ path: "/how-we-compare", name: TITLE, description: DESC, updated: UPDATED, type: "AboutPage" }),
          breadcrumbSchema(CRUMBS),
        ]),
      ],
    },
  }),
  head: ({ loaderData }) => loaderData?.head ?? {},
  component: HowWeCompare,
});

function HowWeCompare() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-3xl px-4 py-14">
        <PageBreadcrumb items={CRUMBS} />
        <h1 className="mt-4 text-4xl">How we compare banks and credit cards</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: <time dateTime={UPDATED}>December 29, 2026</time></p>
        <p className="subtitle mt-3 text-lg text-muted-foreground">{DESC}</p>
        <div className="prose-content mt-8">
          <h2 id="independence">Independence</h2>
          <p>
            No bank, credit union or card issuer pays to appear in our comparisons or to influence their order. We do not
            use affiliate links: every link goes to the institution&apos;s official page, and we earn nothing if you apply or
            open an account. The site currently shows no ads; any we add later will be kept separate from our picks. Our{" "}
            <a href="/affiliate-disclosure/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
              advertising and affiliate disclosure
            </a>{" "}
            explains this in full, and our{" "}
            <a href="/terms/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
              terms of use
            </a>{" "}
            cover how comparison data may be used.
          </p>

          <h2 id="data">The data we collect</h2>
          <p>For every product we record, from the institution&apos;s own website and official disclosures:</p>
          <ul>
            <li>Institution and product name</li>
            <li>APY (bank accounts) or APR, including intro offers (credit cards)</li>
            <li>Annual and monthly fees, and how monthly fees can be waived</li>
            <li>Minimum deposit or security deposit</li>
            <li>The credit level the issuer says it looks for, when it states one</li>
            <li>Rewards, welcome offers and their conditions</li>
            <li>Eligibility rules, other fees and restrictions</li>
            <li>A link to the official page and the date we checked it</li>
          </ul>
          <p>
            When an institution doesn&apos;t publish a figure we show &ldquo;Not stated by issuer&rdquo; rather than
            estimating it. Products we could not verify are left out.
          </p>

          <h2 id="picks">How we choose our picks</h2>
          <p>Each pick is labelled with the need it serves best. We weigh, in order:</p>
          <ol>
            <li>
              <strong>Total cost:</strong> fees and the rate you would really pay or earn after conditions.
            </li>
            <li>
              <strong>Value for the stated need:</strong> APY for savings, waivable fees and access for checking, net rewards
              for cards, deposit and reporting for credit-building cards.
            </li>
            <li>
              <strong>Accessibility:</strong> minimums, eligibility and the credit needed.
            </li>
            <li>
              <strong>Transparency:</strong> how clearly terms and conditions are disclosed.
            </li>
          </ol>
          <p>
            We never show only the lowest rate: every pick lists the conditions, extra fees, restrictions and the kind of
            customer it suits.
          </p>

          <h2 id="updates">How often we check</h2>
          <p>
            Rates and offers change frequently. Terms on our comparison pages were last checked in {PRODUCTS_CHECKED}; we
            review them regularly and update the date on each page. Always confirm current terms on the official site before
            applying.
          </p>

          <h2 id="people">Who reviews comparisons</h2>
          <p>
            Comparisons are researched and checked by the{" "}
            <Link to="/methodology/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
              USAccountGuide editorial team
            </Link>{" "}
            under our{" "}
            <Link to="/about/" hash="editorial-policy" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
              editorial policy
            </Link>
            .
          </p>

          <h2 id="limits">Limits</h2>
          <p>
            We compare a selection of widely available national products, not every account or card in the market.
            Information is general and educational, not financial advice, and approval is always at the institution&apos;s
            discretion.
          </p>
        </div>
      </div>
    </SiteShell>
  );
}
