export const site = {
  name: "LoanWise365",
  domain: "loanwise365.com",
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
  /**
   * Public profiles that verify this person (LinkedIn, CFA Institute directory,
   * licensing register…). Emitted as schema.org sameAs and shown on the profile.
   */
  sameAs?: string[];
}

export const authors: Author[] = [
  {
    slug: "elena-marsh",
    name: "Elena Marsh",
    role: "Head of Lending Research",
    credentials: "CFA, 14 years in consumer credit underwriting",
    bio: "Elena spent a decade building risk and pricing models for retail lenders before joining LoanWise365. She leads our calculator methodology and rate research.",
    initials: "EM",
    expertise: ["Consumer credit", "Loan pricing", "Credit risk", "Personal loans", "Loan calculators"],
  },
  {
    slug: "daniel-okafor",
    name: "Daniel Okafor",
    role: "Senior Mortgage Analyst",
    credentials: "Licensed mortgage adviser, 11 years in residential lending",
    bio: "Daniel advised homebuyers through two rate cycles before moving into research. He reviews all mortgage, refinance and home equity content.",
    initials: "DO",
    expertise: ["Mortgages", "Refinancing", "Home equity", "Homebuying", "Home insurance"],
  },
  {
    slug: "priya-raman",
    name: "Priya Raman",
    role: "Consumer Debt Editor",
    credentials: "Accredited financial counsellor, former debt charity caseworker",
    bio: "Priya has worked with thousands of households on payoff strategy. She edits our debt, consolidation and credit content for accuracy and practical usefulness.",
    initials: "PR",
    expertise: ["Debt repayment", "Debt consolidation", "Credit scores", "Student loans", "Household budgeting"],
  },
];

/**
 * Who reviews each calculator category (and its pre-calculated scenarios),
 * matched to the specialist's field. Unlisted categories fall back to the
 * head of lending research.
 */
const DEFAULT_REVIEWER = "elena-marsh";

export const CALCULATOR_REVIEWER_BY_CATEGORY: Record<string, string> = {
  loans: "elena-marsh",
  auto: "elena-marsh",
  business: "elena-marsh",
  interest: "elena-marsh",
  mortgage: "daniel-okafor",
  debt: "priya-raman",
  student: "priya-raman",
  insurance: "priya-raman",
};

/** Who reviews each glossary category. */
export const GLOSSARY_REVIEWER_BY_CATEGORY: Record<string, string> = {
  "Loan mechanics": "elena-marsh",
  Fundamentals: "elena-marsh",
  Rates: "elena-marsh",
  Fees: "elena-marsh",
  Mortgage: "daniel-okafor",
  Insurance: "daniel-okafor",
  Credit: "priya-raman",
  Debt: "priya-raman",
  Legal: "priya-raman",
};

export const calculatorReviewerSlug = (category: string) =>
  CALCULATOR_REVIEWER_BY_CATEGORY[category] ?? DEFAULT_REVIEWER;

export const glossaryReviewerSlug = (category: string) =>
  GLOSSARY_REVIEWER_BY_CATEGORY[category] ?? DEFAULT_REVIEWER;

export const authorBySlug = (slug: string) => authors.find((a) => a.slug === slug);

export const trustSignals = [
  { label: "Independent", detail: "No lender pays for placement or ranking." },
  { label: "Expert reviewed", detail: "Every calculator checked by a credentialed analyst." },
  { label: "Transparent maths", detail: "Every formula is published on the page." },
  { label: "No data selling", detail: "We never sell or broker your personal information." },
];