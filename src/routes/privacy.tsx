import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { site } from "@/data/site";
import { breadcrumbSchema, jsonLdScript, pageSeo } from "@/lib/seo";

const TITLE = "Privacy Policy | LoanWise365";
const DESC =
  "How LoanWise365 collects, uses and protects your information. We do not sell personal data or require accounts to use our calculators.";
const KEYWORDS = ["privacy policy", "loanwise365 privacy", "data protection", "calculator privacy"];

export const Route = createFileRoute("/privacy")({
  head: () => ({
    ...pageSeo({ title: TITLE, description: DESC, path: "/privacy", keywords: KEYWORDS }),
    scripts: [
      jsonLdScript(
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ]),
      ),
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-3xl px-4 py-14">
        <h1 className="text-4xl">Privacy Policy</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: August 7, 2026</p>
        <div className="prose-content mt-8">
          <p>
            {site.name} ("we", "us") operates {site.domain}. This policy explains what information we collect when you
            visit our site and how we use it.
          </p>
          <h2>Information we collect</h2>
          <p>
            Our calculators run in your browser. Inputs you enter (loan amounts, rates, terms) are processed locally to
            produce results — we do not store calculator inputs on our servers unless you explicitly submit a contact
            form or email us.
          </p>
          <p>We may collect standard server logs (IP address, browser type, pages visited, timestamps) for security and analytics.</p>
          <h2>Cookies and analytics</h2>
          <p>
            We use essential cookies required for the site to function. If we enable analytics in future, we will use
            privacy-respecting tools and update this policy before doing so.
          </p>
          <h2>How we use information</h2>
          <ul>
            <li>Operate, secure and improve the website</li>
            <li>Respond to editorial or support enquiries</li>
            <li>Comply with legal obligations</li>
          </ul>
          <h2>What we do not do</h2>
          <ul>
            <li>We do not sell or broker your personal information to lenders or third parties</li>
            <li>We do not require an account to use our calculators</li>
            <li>We do not share data for unrelated marketing without consent</li>
          </ul>
          <h2>Third-party links</h2>
          <p>
            Our guides may reference external sources. Those sites have their own privacy policies; we are not
            responsible for their practices.
          </p>
          <h2>Your rights</h2>
          <p>
            Depending on your location, you may have rights to access, correct or delete personal data we hold about you.
            Contact us at{" "}
            <a href={`mailto:${site.contactEmail}`} className="text-accent-foreground hover:underline">
              {site.contactEmail}
            </a>{" "}
            to make a request.
          </p>
          <h2>Changes</h2>
          <p>We may update this policy from time to time. Material changes will be noted on this page with a revised date.</p>
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          Questions? See our <Link to="/contact" className="text-accent-foreground hover:underline">contact page</Link> or{" "}
          <Link to="/terms" className="text-accent-foreground hover:underline">terms of use</Link>.
        </p>
      </div>
    </SiteShell>
  );
}
