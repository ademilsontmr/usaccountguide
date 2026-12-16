import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { site } from "@/data/site";
import { breadcrumbSchema, jsonLdScript, pageSeo, webPageSchema } from "@/lib/seo";
import { PageBreadcrumb } from "@/components/page-breadcrumb";

const TITLE = "Privacy Policy: Cookies, Ads & Your Data | USAccountGuide";
const DESC =
  "How USAccountGuide collects, uses and protects your information, including advertising cookies from Google AdSense and how to opt out.";
const KEYWORDS = ["privacy policy", "usaccountguide privacy", "data protection", "calculator privacy"];

const UPDATED = "2026-11-26";
const CRUMBS = [
  { name: "Home", path: "/" },
  { name: "Privacy Policy", path: "/privacy" },
];

export const Route = createFileRoute("/privacy")({
  loader: () => ({
    head: {
      ...pageSeo({ title: TITLE, description: DESC, path: "/privacy", keywords: KEYWORDS }),
      scripts: [
        jsonLdScript([
          webPageSchema({ path: "/privacy", name: TITLE, description: DESC, updated: UPDATED, type: "WebPage" }),
          breadcrumbSchema(CRUMBS),
        ]),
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
        <PageBreadcrumb items={CRUMBS} />
        <h1 className="mt-4 text-4xl">Privacy Policy</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: <time dateTime={UPDATED}>November 26, 2026</time></p>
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
                className="text-accent-foreground underline underline-offset-2 hover:decoration-2"
              >
                Google Ads Settings
              </a>
              , or opt out of some third-party vendors&apos; use of cookies for personalised advertising at{" "}
              <a
                href="https://optout.aboutads.info/"
                rel="noopener noreferrer"
                target="_blank"
                className="text-accent-foreground underline underline-offset-2 hover:decoration-2"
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
                className="text-accent-foreground underline underline-offset-2 hover:decoration-2"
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
          <h2 id="cookies">Cookies used on this site</h2>
          <ul>
            <li>
              <strong>Essential:</strong> small technical cookies or storage the site needs to load and stay secure. They
              do not identify you.
            </li>
            <li>
              <strong>Advertising:</strong> cookies set by Google and its partners (including the DoubleClick cookie) to
              show, limit and measure ads, and — where allowed — to personalise them.
            </li>
            <li>
              <strong>Analytics:</strong> none. Cloudflare Web Analytics counts visits without cookies.
            </li>
          </ul>
          <p>
            You can block or delete cookies in your browser settings at any time. Blocking advertising cookies does not
            stop you using any calculator; you will still see ads, but they will not be personalised.
          </p>
          <h2 id="service-providers">Service providers</h2>
          <p>
            We use a small number of providers to run the site: Cloudflare (hosting, content delivery, security and
            cookie-free analytics) and Google (advertising through AdSense). They process data on our behalf or as
            independent controllers under their own privacy policies.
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
            responsible for their practices. See the{" "}
            <a href="/terms/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
              terms of use
            </a>{" "}
            and our{" "}
            <a href="/affiliate-disclosure/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
              advertising disclosure
            </a>
            .
          </p>
          <h2>Your rights</h2>
          <p>
            Depending on your location, you may have rights to access, correct or delete personal data we hold about you.
            Contact us at{" "}
            <a href={`mailto:${site.contactEmail}`} className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
              {site.contactEmail}
            </a>{" "}
            to make a request.
          </p>
          <h2 id="us-state-rights">US state privacy rights</h2>
          <p>
            Residents of California and other states with consumer privacy laws may have the right to know what personal
            information we hold, to correct or delete it, and to opt out of its "sale" or "sharing" for cross-context
            behavioural advertising. We do not sell personal information for money. Showing personalised ads through
            Google may count as "sharing" under some of these laws; you can opt out through{" "}
            <a
              href="https://adssettings.google.com"
              rel="noopener noreferrer"
              target="_blank"
              className="text-accent-foreground underline underline-offset-2 hover:decoration-2"
            >
              Google Ads Settings
            </a>
            , your browser's cookie controls, or by emailing us. We will not treat you differently for exercising these
            rights.
          </p>
          <h2 id="children">Children's privacy</h2>
          <p>
            {site.name} is written for adults making financial decisions and is not directed to children under 13. We do
            not knowingly collect personal information from children. If you believe a child has sent us personal
            information, contact us and we will delete it.
          </p>
          <h2 id="retention">Data retention and security</h2>
          <p>
            We keep emails you send us only as long as needed to answer them and keep a record of corrections, then
            delete them. Server and security logs are kept by our hosting provider for a limited period under its own
            retention policy. The site is served only over HTTPS, and we do not store calculator inputs.
          </p>
          <h2>Changes</h2>
          <p>We may update this policy from time to time. Material changes will be noted on this page with a revised date.</p>
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          Questions? See our <Link to="/contact/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">contact page</Link> or{" "}
          <Link to="/terms/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">terms of use</Link>.
        </p>
      </div>
    </SiteShell>
  );
}
