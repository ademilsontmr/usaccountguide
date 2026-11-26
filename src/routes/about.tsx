import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { authors, site, trustSignals } from "@/data/site";
import {
  absoluteUrl,
  breadcrumbSchema,
  jsonLdScript,
  organizationRef,
  organizationSchema,
  pageSeo,
} from "@/lib/seo";

const TITLE = "About LoanWise365 — Editorial Policy & Methodology";
const DESC =
  "Who we are, how our calculators are built and reviewed, and the editorial standards behind every LoanWise365 page.";
const KEYWORDS = [
  "about loanwise365",
  "editorial policy",
  "calculator methodology",
  "financial editorial standards",
  "loan calculator reviews",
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
            publisher: organizationRef,
            about: organizationRef,
            mainEntity: organizationRef,
          },
          organizationSchema,
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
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
        <h1 className="text-4xl">About {site.name}</h1>
        <div className="prose-content mt-6">
          <p>
            {site.name} publishes free financial calculators and educational guides. This page is maintained by the{" "}
            {site.name} editorial team to explain how our content is produced and reviewed.
          </p>
          <h2 id="editorial-policy">Editorial policy</h2>
          <p>
            Every calculator publishes the formula it uses on the page itself, so results can be independently verified.
            Guides are written by a named specialist and checked by a second credentialed reviewer before publication.
            Calculators and glossary definitions are reviewed by a named specialist. Every page carries its publication
            and last-updated dates, and when a page changes materially a dated note under the byline says what changed.
            Meet the team on our{" "}
            <Link to="/authors/" className="text-accent-foreground hover:underline">
              experts page
            </Link>
            .
          </p>
          <h2>How we make money</h2>
          <p>
            {site.name} is funded by display advertising served by Google AdSense. Ads are placed automatically and are
            clearly separated from our content; advertisers have no say in what we write, how calculators work or how
            options are ranked. No lender pays for placement, ranking or favourable coverage on this site. Where
            affiliate arrangements exist in future, they will be disclosed clearly on the page concerned and will never
            influence editorial ordering. See our{" "}
            <Link to="/privacy/" hash="advertising" className="text-accent-foreground hover:underline">
              privacy policy
            </Link>{" "}
            for how advertising cookies work.
          </p>
          <h2>Review methodology</h2>
          <ul>
            <li>Calculator logic is tested against published amortization standards and independent worked examples.</li>
            <li>Guides are re-reviewed at least twice a year, and sooner when rules or market conditions change.</li>
            <li>Corrections are made promptly and the updated date on the page is revised.</li>
          </ul>
          <h2>Important disclaimer</h2>
          <p>
            {site.name} provides general educational information, not financial, legal or tax advice. Calculator outputs
            are estimates based on the inputs you provide and standard assumptions; your lender's figures are definitive.
          </p>
        </div>
        <h2 className="mt-12 font-display text-2xl">Our experts</h2>
        <ul className="mt-5 grid gap-4">
          {authors.map((a) => (
            <li key={a.slug} className="rounded-xl border border-border p-5">
              <Link to="/authors/$slug" params={{ slug: a.slug }} className="flex items-center gap-3 hover:opacity-90">
                <span className="grid size-10 place-items-center rounded-full bg-primary-soft text-sm font-semibold text-accent-foreground">
                  {a.initials}
                </span>
                <div>
                  <p className="font-medium">{a.name}</p>
                  <p className="text-sm text-muted-foreground">{a.role} · {a.credentials}</p>
                </div>
              </Link>
              <p className="mt-3 text-sm text-muted-foreground">{a.bio}</p>
            </li>
          ))}
        </ul>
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
