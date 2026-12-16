export const site = {
  name: "USAccountGuide",
  domain: "usaccountguide.com",
  tagline: "Financial intelligence for every borrowing decision",
  description:
    "Independent loan and financial calculators, plain-English guides and a complete borrowing glossary. Free, ad-light and built on transparent methodology.",
  contactEmail: "smartxdigitalx@gmail.com",
  /** Google AdSense publisher ID (must match public/ads.txt). */
  adsenseClient: "ca-pub-7369074864505211",
  /**
   * Bing Webmaster Tools verification code (the content of its
   * <meta name="msvalidate.01"> tag). Leave empty if the site was verified by
   * importing it from Google Search Console.
   */
  bingVerification: "",
};

export interface Author {
  slug: string;
  name: string;
  role: string;
  credentials: string;
  bio: string;
  initials: string;
  /** Topics for schema.org knowsAbout (subjects, not credentials). */
  expertise: string[];
  /** Public profiles that verify this author. Emitted as schema.org sameAs. */
  sameAs?: string[];
}

/**
 * Pages are signed by the editorial team rather than by named individuals:
 * every figure is computed from formulas and sources published on /methodology,
 * so readers can verify the work instead of relying on a byline.
 */
export const EDITORIAL_TEAM_SLUG = "editorial-team";

export const authors: Author[] = [
  {
    slug: EDITORIAL_TEAM_SLUG,
    name: "USAccountGuide Editorial Team",
    role: "Research & calculations",
    credentials: "Formulas and sources published on our methodology page",
    bio: "We build every calculator and table from standard amortization math and primary sources — the CFPB, IRS, Freddie Mac, the VA and the Tax Foundation — and show the formula on the page so you can check the result yourself.",
    initials: "US",
    expertise: ["Loan calculations", "Mortgages", "Auto loans", "Personal loans", "Debt repayment", "Credit"],
  },
];

/** Kept for call sites that look up a reviewer by category; everything is reviewed by the team. */
export const calculatorReviewerSlug = (_category: string) => EDITORIAL_TEAM_SLUG;
export const glossaryReviewerSlug = (_category: string) => EDITORIAL_TEAM_SLUG;

export const authorBySlug = (slug: string) => authors.find((a) => a.slug === slug);

export const trustSignals = [
  { label: "Independent", detail: "No lender pays for placement or ranking." },
  { label: "Sourced", detail: "Every formula and assumption is linked to its source on our methodology page." },
  { label: "Transparent maths", detail: "Every formula is published on the page." },
  { label: "No data selling", detail: "We never sell or broker your personal information." },
];

/** ISO date the product pages, directories and institution pages were last reviewed against official terms. */
export const PRODUCT_PAGES_UPDATED = "2026-12-15";
