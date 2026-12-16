import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, MessageSquare } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { site } from "@/data/site";
import { breadcrumbSchema, jsonLdScript, ORGANIZATION_ID, organizationSchema, pageSeo, webPageSchema } from "@/lib/seo";
import { PageBreadcrumb } from "@/components/page-breadcrumb";

const TITLE = "Contact USAccountGuide — Editorial & Feedback";
const DESC =
  "Contact the USAccountGuide editorial team to report a correction, ask about a calculator formula or methodology, or send general feedback.";
const KEYWORDS = [
  "contact usaccountguide",
  "editorial feedback",
  "calculator correction",
  "financial content contact",
];

const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
];

export const Route = createFileRoute("/contact")({
  loader: () => ({
    head: {
      ...pageSeo({ title: TITLE, description: DESC, path: "/contact", keywords: KEYWORDS }),
      scripts: [
        jsonLdScript([
          webPageSchema({
            path: "/contact",
            name: TITLE,
            description: DESC,
            updated: "2026-11-26",
            type: "ContactPage",
            mainEntityId: ORGANIZATION_ID,
          }),
          organizationSchema,
          breadcrumbSchema(CRUMBS),
        ]),
      ],
    },
  }),
  head: ({ loaderData }) => loaderData?.head ?? {},
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-3xl px-4 py-14">
        <PageBreadcrumb items={CRUMBS} />
        <h1 className="mt-4 text-4xl">Contact us</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Last updated: <time dateTime="2026-11-26">November 26, 2026</time>
        </p>
        <p className="subtitle mt-3 text-lg text-muted-foreground">
          We welcome corrections, methodology questions and feedback on how we can improve {site.name}.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-border p-6">
            <Mail className="size-5 text-accent-foreground" aria-hidden="true" />
            <h2 className="mt-3 font-display text-xl">Editorial enquiries</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Calculator methodology, guide corrections, or editorial policy questions.
            </p>
            <a
              href={`mailto:${site.contactEmail}?subject=USAccountGuide%20editorial%20enquiry`}
              className="mt-4 inline-block text-sm font-medium text-accent-foreground underline underline-offset-2 hover:decoration-2"
            >
              {site.contactEmail}
            </a>
          </div>
          <div className="rounded-xl border border-border p-6">
            <MessageSquare className="size-5 text-accent-foreground" aria-hidden="true" />
            <h2 className="mt-3 font-display text-xl">General feedback</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Feature suggestions, usability issues or questions about our content.
            </p>
            <a
              href={`mailto:${site.contactEmail}?subject=USAccountGuide%20feedback`}
              className="mt-4 inline-block text-sm font-medium text-accent-foreground underline underline-offset-2 hover:decoration-2"
            >
              Send feedback
            </a>
          </div>
        </div>
        <div className="prose-content mt-10">
          <h2>Response times</h2>
          <p>
            We aim to respond to editorial corrections within two business days. General feedback is reviewed weekly.
            We do not provide personalised financial advice by email.
          </p>
          <h2>Before you write</h2>
          <ul>
            <li>For calculator discrepancies, include your inputs and the expected result</li>
            <li>For guide corrections, link to the specific page and section</li>
            <li>We do not accept paid placement or lender partnership pitches through this channel</li>
          </ul>
          <h2 id="privacy-requests">Privacy requests</h2>
          <p>
            To ask what personal data we hold, or to have it corrected or deleted, email{" "}
            <a
              href={`mailto:${site.contactEmail}?subject=USAccountGuide%20privacy%20request`}
              className="text-accent-foreground underline underline-offset-2 hover:decoration-2"
            >
              {site.contactEmail}
            </a>{" "}
            with "Privacy request" in the subject. Because calculators run in your browser, we do not hold your calculator
            inputs. See the{" "}
            <Link to="/privacy/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
              privacy policy
            </Link>{" "}
            for how to opt out of personalised ads.
          </p>
          <h2>Common questions</h2>
          <h3>Can you help with my loan application or tell me which lender to choose?</h3>
          <p>
            No — we are a publisher, not a lender or adviser, and cannot review individual applications. The{" "}
            <a href="/calculators/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
              calculators
            </a>{" "}
            and{" "}
            <a href="/guides/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
              guides
            </a>{" "}
            are designed to help you compare offers yourself.
          </p>
          <h3>Can I advertise on {site.name}?</h3>
          <p>
            Ads on the site are served by Google AdSense; we do not sell ad space, sponsored posts or rankings directly.
            See our{" "}
            <a href="/affiliate-disclosure/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
              advertising disclosure
            </a>{" "}
            and{" "}
            <a href="/terms/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
              terms of use
            </a>
            .
          </p>
          <h3>A calculator result differs from my lender's figure. Why?</h3>
          <p>
            Lenders may add fees, round differently or use a different first-payment date. Each calculator shows its
            formula and the{" "}
            <Link to="/methodology/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
              methodology page
            </Link>{" "}
            lists our assumptions; if you still think our figure is wrong, send us your inputs and we will check it.
          </p>
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          Learn more about our standards on the{" "}
          <Link to="/about/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">about page</Link>.
        </p>
      </div>
    </SiteShell>
  );
}
