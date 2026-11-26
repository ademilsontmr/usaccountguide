import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { site } from "@/data/site";
import { breadcrumbSchema, jsonLdScript, pageSeo } from "@/lib/seo";

const TITLE = "Privacy Policy | LoanWise365";
const DESC =
  "How LoanWise365 collects, uses and protects your information, including advertising cookies from Google AdSense and how to opt out.";
const KEYWORDS = ["privacy policy", "loanwise365 privacy", "data protection", "calculator privacy"];

export const Route = createFileRoute("/privacy")({
  loader: () => ({
    head: {
      ...pageSeo({ title: TITLE, description: DESC, path: "/privacy", keywords: KEYWORDS }),
      scripts: [
        jsonLdScript(
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy" },
          ]),
        ),
      ],
    },
  }),
  head: ({ loaderData }) => loaderData?.head ?? {},
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-3xl px-4 py-14">
        <h1 className="text-4xl">Privacy Policy</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: November 19, 2026</p>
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
            We use essential cookies required for the site to function. We measure aggregate traffic with Cloudflare Web
            Analytics, which does not use cookies or track individual visitors across sites.
          </p>
          <h2 id="advertising">Advertising</h2>
          <p>
            We show advertising served by Google AdSense to keep our calculators and guides free. Advertising is kept
            separate from editorial decisions: advertisers do not choose, review or influence our content, rankings or
            calculator results.
          </p>
          <ul>
            <li>
              Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website
              or other websites.
            </li>
            <li>
              Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your visits
              to this site and/or other sites on the Internet.
            </li>
            <li>
              You may opt out of personalised advertising by visiting{" "}
              <a
                href="https://adssettings.google.com"
                rel="noopener noreferrer"
                target="_blank"
                className="text-accent-foreground hover:underline"
              >
                Google Ads Settings
              </a>
              , or opt out of some third-party vendors&apos; use of cookies for personalised advertising at{" "}
              <a
                href="https://www.aboutads.info/choices"
                rel="noopener noreferrer"
                target="_blank"
                className="text-accent-foreground hover:underline"
              >
                aboutads.info
              </a>
              .
            </li>
            <li>
              Learn more in{" "}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                rel="noopener noreferrer"
                target="_blank"
                className="text-accent-foreground hover:underline"
              >
                how Google uses information from sites that use its services
              </a>
              .
            </li>
          </ul>
          <p>
            Where required by law — for example for visitors in the European Economic Area, the United Kingdom and
            Switzerland — we ask for your consent before personalised advertising cookies are used, and you can change
            your choice at any time.
          </p>
          <h2>How we use information</h2>
          <ul>
            <li>Operate, secure and improve the website</li>
            <li>Respond to editorial or support enquiries</li>
            <li>Show advertising that keeps the site free, as described above</li>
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
