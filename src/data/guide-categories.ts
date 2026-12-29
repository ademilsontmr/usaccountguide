/**
 * Guide categories. Each one has its own page at the root of the site (/debt/, /credit/) that lists its guides.
 * prerender-paths.mjs and scripts/generate-sitemap.mjs read `slug` and `name` from this file, and
 * scripts/add-guide.py accepts only these names. A new category needs at least 3 guides.
 */
export interface GuideCategory {
  slug: string;
  /** Same text as `category` in guides.ts. */
  name: string;
  h1: string;
  title: string;
  description: string;
  intro: string[];
  tools: { href: string; label: string }[];
}

/** Date the category pages were created or last rewritten; a newer guide moves a page's date. */
export const GUIDE_CATEGORIES_UPDATED = "2026-12-29";

/** A category with more guides than this is split into /debt/page/2/ and so on. The build scripts read this number. */
export const GUIDES_PER_CATEGORY_PAGE = 24;

export const guideCategories: GuideCategory[] = [
  {
    slug: "debt",
    name: "Debt",
    h1: "Debt guides",
    title: "Debt Guides: Payoff, Consolidation & Your Rights",
    description:
      "How to pay off debt faster, when a consolidation loan helps, how student loan plans work and what a debt collector must prove to you.",
    intro: [
      "Start with the total: list each balance, its rate and its minimum payment. That list tells you which debt costs the most and whether a payoff order or a single new loan would save you money.",
      "If a collector contacts you, check the debt before you pay. Federal law gives you a limited time to dispute it in writing, and the guide on validation letters explains each step.",
    ],
    tools: [
      { href: "/calculators/debt-payoff-calculator/", label: "Debt payoff calculator" },
      {
        href: "/calculators/debt-consolidation-calculator/",
        label: "Debt consolidation calculator",
      },
      {
        href: "/calculators/credit-card-payoff-calculator/",
        label: "Credit card payoff calculator",
      },
    ],
  },
  {
    slug: "credit",
    name: "Credit",
    h1: "Credit guides",
    title: "Credit Guides: Scores, Cards & Credit Reports",
    description:
      "How credit scores work, how to build one from zero, fix report errors, avoid card interest and decide if rewards and annual fees pay off.",
    intro: [
      "Your credit history affects the rate on almost every loan and whether a landlord accepts your application. Paying on time and keeping card balances low does most of the work.",
      "New to the US? You can start without a score: the guides below cover cards that accept an ITIN and renting with no US credit. If you already have a history, check your reports for errors first.",
    ],
    tools: [
      { href: "/best-credit-cards/first-credit-card/", label: "Compare first credit cards" },
      { href: "/best-credit-cards/secured/", label: "Compare secured cards" },
      { href: "/calculators/balance-transfer-calculator/", label: "Balance transfer calculator" },
    ],
  },
  {
    slug: "mortgages",
    name: "Mortgages",
    h1: "Mortgage guides",
    title: "Mortgage Guides: Buying, Refinancing & Home Equity",
    description:
      "How much house you can afford, which loan type fits, when refinancing pays off, how to drop PMI and how HELOCs and escrow accounts work.",
    intro: [
      "Before you look at homes, work out the full monthly cost: principal, interest, property tax, insurance and, with less than 20% down, usually mortgage insurance. Lenders compare that number with your income.",
      "Already have a mortgage? The guides on extra payments, refinancing and PMI show how to lower what you pay, and the one on escrow explains why a fixed-rate payment can still go up.",
    ],
    tools: [
      { href: "/calculators/mortgage-calculator/", label: "Mortgage calculator" },
      { href: "/calculators/affordability-calculator/", label: "Home affordability calculator" },
      { href: "/best-loans/mortgage-lenders/", label: "Compare mortgage lenders" },
    ],
  },
  {
    slug: "auto-loans",
    name: "Auto loans",
    h1: "Auto loan guides",
    title: "Auto Loan Guides: Rates, Financing & Refinancing",
    description:
      "What car loan rate to expect for your credit score, whether to finance a new or used car, and how to refinance an auto loan you already have.",
    intro: [
      "The monthly payment alone can hide an expensive loan: a longer term lowers it and raises the total interest. Compare the rate, the term and the total cost together.",
      "Get at least one offer from a bank or credit union before you visit the dealer. If you already have a loan and your credit has improved, refinancing may cut the rate.",
    ],
    tools: [
      { href: "/calculators/auto-loan-calculator/", label: "Auto loan calculator" },
      { href: "/calculators/car-affordability-calculator/", label: "Car affordability calculator" },
      { href: "/best-loans/auto-loans/", label: "Compare auto loans" },
    ],
  },
  {
    slug: "banking",
    name: "Banking",
    h1: "Banking guides",
    title: "Banking Guides: Accounts, Deposits & Transfers",
    description:
      "How to open a US bank account, switch banks, keep deposits insured, build a CD ladder, send money abroad and understand check holds.",
    intro: [
      "A good everyday account has no monthly fee you cannot avoid, and savings belong where they earn a competitive rate. Both should be insured by the FDIC or, at credit unions, the NCUA.",
      "Several guides here are written for people who have just arrived in the US: which documents banks accept, what to show for a visa and how to send money home for less.",
    ],
    tools: [
      { href: "/best-banks/checking-accounts/", label: "Compare checking accounts" },
      { href: "/best-banks/high-yield-savings-accounts/", label: "Compare high-yield savings" },
      { href: "/best-banks/banks-for-foreigners/", label: "Banks for foreigners in the US" },
    ],
  },
  {
    slug: "loans",
    name: "Loans",
    h1: "Loan guides",
    title: "Loan Guides: Interest, APR & How to Get Approved",
    description:
      "How loan interest and APR work, how to calculate a payment, what lenders check for a personal loan and which options immigrants have.",
    intro: [
      "Two loans with the same interest rate can cost different amounts because of fees. The APR includes most of those fees, so use it to compare offers with the same term.",
      "New to borrowing? Read how interest works and how a payment is calculated, then move on to personal loans and lines of credit.",
    ],
    tools: [
      { href: "/calculators/loan-calculator/", label: "Loan calculator" },
      { href: "/calculators/apr-calculator/", label: "APR calculator" },
      { href: "/best-loans/personal-loans/", label: "Compare personal loans" },
    ],
  },
  {
    slug: "fundamentals",
    name: "Fundamentals",
    h1: "Money fundamentals",
    title: "Money Fundamentals: Taxes, Health Insurance & Saving",
    description:
      "Plain-English guides to the parts of US money life outside loans and banks: taxes and health insurance for immigrants, and savings for children.",
    intro: [
      "Taxes and health insurance can cost a household more than any loan, and the rules differ by immigration status. These guides explain who has to file, which coverage is open to you and where to check the official rules.",
      "They are general information. For your own case, use the official sources linked in each guide or a licensed professional.",
    ],
    tools: [
      { href: "/calculators/compound-interest-calculator/", label: "Compound interest calculator" },
      { href: "/glossary/", label: "Financial glossary" },
      { href: "/best-banks/international-students/", label: "Accounts for international students" },
    ],
  },
];

export const guideCategoryBySlug = (slug: string) => guideCategories.find((c) => c.slug === slug);
export const guideCategoryByName = (name: string) => guideCategories.find((c) => c.name === name);
