export const site = {
  name: "LoanWise365",
  domain: "loanwise365.com",
  tagline: "Financial intelligence for every borrowing decision",
  description:
    "Independent loan and financial calculators, plain-English guides and a complete borrowing glossary. Free, ad-light and built on transparent methodology.",
  contactEmail: "editorial@loanwise365.com",
};

export interface Author {
  slug: string;
  name: string;
  role: string;
  credentials: string;
  bio: string;
  initials: string;
}

export const authors: Author[] = [
  {
    slug: "elena-marsh",
    name: "Elena Marsh",
    role: "Head of Lending Research",
    credentials: "CFA, 14 years in consumer credit underwriting",
    bio: "Elena spent a decade building risk and pricing models for retail lenders before joining LoanWise365. She leads our calculator methodology and rate research.",
    initials: "EM",
  },
  {
    slug: "daniel-okafor",
    name: "Daniel Okafor",
    role: "Senior Mortgage Analyst",
    credentials: "Licensed mortgage adviser, 11 years in residential lending",
    bio: "Daniel advised homebuyers through two rate cycles before moving into research. He reviews all mortgage, refinance and home equity content.",
    initials: "DO",
  },
  {
    slug: "priya-raman",
    name: "Priya Raman",
    role: "Consumer Debt Editor",
    credentials: "Accredited financial counsellor, former debt charity caseworker",
    bio: "Priya has worked with thousands of households on payoff strategy. She edits our debt, consolidation and credit content for accuracy and practical usefulness.",
    initials: "PR",
  },
];

export const authorBySlug = (slug: string) => authors.find((a) => a.slug === slug);

export const trustSignals = [
  { label: "Independent", detail: "No lender pays for placement or ranking." },
  { label: "Expert reviewed", detail: "Every calculator checked by a credentialed analyst." },
  { label: "Transparent maths", detail: "Every formula is published on the page." },
  { label: "No data selling", detail: "We never sell or broker your personal information." },
];