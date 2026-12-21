/**
 * Header menu. Kept as a small static list (instead of importing the
 * comparison data) so product data is not pulled into every page's bundle.
 * Every href must exist as a prerendered page — the build audit checks links.
 */
import type { CategoryId } from "@/data/calculators";

export interface NavItem {
  to: string;
  label: string;
  menu?: { href: string; label: string }[];
}

export const NAV: NavItem[] = [
  { to: "/calculators", label: "Calculators" },
  {
    to: "/best-banks",
    label: "Banking",
    menu: [
      { href: "/best-banks/", label: "Best banks overall" },
      { href: "/best-banks/online-banks/", label: "Online banks" },
      { href: "/best-banks/checking-accounts/", label: "Checking accounts" },
      { href: "/best-banks/high-yield-savings-accounts/", label: "High-yield savings" },
      { href: "/best-banks/cd-rates/", label: "CD rates" },
      { href: "/best-banks/money-market-accounts/", label: "Money market accounts" },
      { href: "/best-banks/no-monthly-fee-banks/", label: "No monthly fee" },
      { href: "/best-banks/student-checking-accounts/", label: "Student checking" },
      { href: "/best-banks/teen-checking-accounts/", label: "Teen checking" },
      { href: "/best-banks/international-students/", label: "International students" },
      { href: "/best-banks/banking-apps/", label: "Banking apps" },
      { href: "/best-banks/credit-unions/", label: "Credit unions" },
      { href: "/best-banks/small-business-banks/", label: "Small business" },
      { href: "/best-banks/banks-for-foreigners/", label: "For foreigners and newcomers" },
      { href: "/best-banks/accounts/", label: "All bank accounts A–Z" },
      { href: "/institutions/", label: "Browse by bank" },
    ],
  },
  {
    to: "/best-credit-cards",
    label: "Credit Cards",
    menu: [
      { href: "/best-credit-cards/", label: "Best cards overall" },
      { href: "/best-credit-cards/cash-back/", label: "Cash back" },
      { href: "/best-credit-cards/travel/", label: "Travel" },
      { href: "/best-credit-cards/no-annual-fee/", label: "No annual fee" },
      { href: "/best-credit-cards/balance-transfer/", label: "Balance transfer and 0% APR" },
      { href: "/best-credit-cards/secured/", label: "Secured" },
      { href: "/best-credit-cards/student-credit-cards/", label: "Student cards" },
      { href: "/best-credit-cards/first-credit-card/", label: "For beginners" },
      { href: "/best-credit-cards/business/", label: "Business" },
      { href: "/best-credit-cards/airline/", label: "Airline" },
      { href: "/best-credit-cards/hotel/", label: "Hotel" },
      { href: "/best-credit-cards/everyday-spending/", label: "Groceries, gas and shopping" },
      { href: "/best-credit-cards/cards/", label: "All credit cards A–Z" },
    ],
  },
  {
    to: "/best-loans",
    label: "Loans",
    menu: [
      { href: "/best-loans/", label: "Best loans overall" },
      { href: "/best-loans/personal-loans/", label: "Personal loans" },
      {
        href: "/best-loans/personal-loans-for-bad-credit/",
        label: "Personal loans for bad credit",
      },
      { href: "/best-loans/auto-loans/", label: "Auto loan rates" },
      { href: "/best-loans/used-car-loans/", label: "Used car loans" },
      { href: "/best-loans/auto-loan-refinance/", label: "Auto loan refinance" },
      { href: "/best-loans/mortgage-lenders/", label: "Mortgage lenders" },
      { href: "/best-loans/lenders/", label: "All lenders A–Z" },
    ],
  },
  {
    to: "/guides",
    label: "Guides",
    menu: [
      { href: "/guides/", label: "All guides" },
      { href: "/guides/how-loan-interest-works/", label: "How loan interest works" },
      { href: "/guides/apr-vs-interest-rate/", label: "APR vs interest rate" },
      { href: "/guides/how-to-calculate-loan-payment/", label: "How to calculate a loan payment" },
      {
        href: "/guides/first-time-buyer-mortgage-guide/",
        label: "First-time buyer mortgage guide",
      },
      { href: "/guides/how-much-house-can-i-afford/", label: "How much house can I afford?" },
      {
        href: "/guides/credit-score-and-borrowing-costs/",
        label: "Credit score and borrowing costs",
      },
      { href: "/guides/debt-snowball-vs-avalanche/", label: "Debt snowball vs avalanche" },
    ],
  },
  { to: "/glossary", label: "Glossary" },
  { to: "/about", label: "About" },
];

/**
 * Head-to-head boxes on the home page: the index page and the most-searched
 * matchups. Static for the same reason as NAV; every slug must be listed in
 * src/data/versus-pages.ts so the page is prerendered.
 */
export const HOME_VERSUS: {
  to: string;
  label: string;
  links: { href: string; label: string }[];
}[] = [
  {
    to: "/best-credit-cards/compare",
    label: "Compare two cards",
    links: [
      ["chase-sapphire-preferred-vs-capital-one-venture", "Sapphire Preferred vs Venture"],
      ["chase-sapphire-reserve-vs-amex-platinum", "Sapphire Reserve vs Amex Platinum"],
      ["capital-one-venture-x-vs-amex-platinum", "Venture X vs Amex Platinum"],
      ["citi-double-cash-vs-wells-fargo-active-cash", "Double Cash vs Active Cash"],
      ["chase-freedom-unlimited-vs-citi-double-cash", "Freedom Unlimited vs Double Cash"],
      ["amex-blue-cash-preferred-vs-amex-blue-cash-everyday", "Blue Cash Preferred vs Everyday"],
      ["wells-fargo-reflect-card-vs-citi-simplicity-card", "Reflect vs Citi Simplicity"],
    ].map(([slug, label]) => ({ href: `/best-credit-cards/compare/${slug}/`, label: label! })),
  },
  {
    to: "/best-banks/compare",
    label: "Compare two banks",
    links: [
      ["ally-online-savings-vs-marcus-online-savings", "Ally vs Marcus savings"],
      ["synchrony-high-yield-savings-vs-marcus-online-savings", "Synchrony vs Marcus savings"],
      ["marcus-online-savings-vs-amex-high-yield-savings", "Marcus vs Amex savings"],
      ["capital-one-360-checking-vs-ally-spending-account", "Capital One 360 vs Ally checking"],
      ["sofi-checking-vs-capital-one-360-checking", "SoFi vs Capital One 360 checking"],
      ["chase-total-checking-vs-wells-fargo-everyday-checking", "Chase vs Wells Fargo checking"],
      ["chime-checking-account-vs-varo-bank-account", "Chime vs Varo"],
    ].map(([slug, label]) => ({ href: `/best-banks/compare/${slug}/`, label: label! })),
  },
];

/**
 * Footer links to the calculator category hubs. Mirrors the `id`/`name` of
 * `categories` in data/calculators.ts, kept here so the site shell (rendered
 * on every page) does not pull all calculator content into the main bundle.
 */
export const CALCULATOR_CATEGORY_LINKS: { id: CategoryId; name: string }[] = [
  { id: "loans", name: "Loans" },
  { id: "mortgage", name: "Mortgage & Home" },
  { id: "auto", name: "Auto" },
  { id: "student", name: "Student" },
  { id: "business", name: "Business" },
  { id: "debt", name: "Debt Payoff" },
  { id: "interest", name: "Interest & Rates" },
  { id: "insurance", name: "Insurance & Protection" },
];

/**
 * Footer link columns: the pages that answer the biggest searches (calculators,
 * payment tables) first, then comparisons and guides. Plain hrefs with trailing
 * slashes, the canonical form served by the host. Every href must be prerendered.
 */
export const FOOTER_COLUMNS: { heading: string; links: { href: string; label: string }[] }[] = [
  {
    heading: "Calculators",
    links: [
      { href: "/calculators/loan-calculator/", label: "Loan calculator" },
      { href: "/calculators/mortgage-calculator/", label: "Mortgage calculator" },
      { href: "/calculators/personal-loan-calculator/", label: "Personal loan calculator" },
      { href: "/calculators/auto-loan-calculator/", label: "Car loan calculator" },
      { href: "/calculators/credit-card-payoff-calculator/", label: "Credit card payoff" },
      { href: "/calculators/amortization-calculator/", label: "Amortization schedule" },
      { href: "/calculators/", label: "All calculators" },
    ],
  },
  {
    heading: "Mortgage & home",
    links: [
      { href: "/calculators/affordability-calculator/", label: "Home affordability" },
      {
        href: "/payments/how-much-house-can-i-afford-on-100k-salary/",
        label: "House on a $100K salary",
      },
      { href: "/payments/mortgage-on-400k-house/", label: "Mortgage on a $400K house" },
      { href: "/payments/300000-mortgage-payment/", label: "$300,000 mortgage payment" },
      { href: "/calculators/refinancing-calculator/", label: "Refinance calculator" },
      { href: "/calculators/heloc-calculator/", label: "HELOC calculator" },
      { href: "/guides/how-to-get-rid-of-pmi/", label: "How to get rid of PMI" },
    ],
  },
  {
    heading: "Compare",
    links: [
      { href: "/best-banks/high-yield-savings-accounts/", label: "High-yield savings" },
      { href: "/best-banks/cd-rates/", label: "CD rates" },
      { href: "/best-banks/checking-accounts/", label: "Checking accounts" },
      { href: "/best-credit-cards/cash-back/", label: "Cash back cards" },
      { href: "/best-credit-cards/balance-transfer/", label: "Balance transfer cards" },
      { href: "/best-loans/personal-loans/", label: "Personal loans" },
      { href: "/best-loans/mortgage-lenders/", label: "Mortgage lenders" },
    ],
  },
  {
    heading: "Learn",
    links: [
      { href: "/guides/", label: "All guides" },
      { href: "/guides/apr-vs-interest-rate/", label: "APR vs interest rate" },
      { href: "/guides/how-much-house-can-i-afford/", label: "The 28/36 rule" },
      { href: "/guides/debt-snowball-vs-avalanche/", label: "Snowball vs avalanche" },
      { href: "/payments/", label: "Payment tables" },
      { href: "/glossary/", label: "Glossary" },
    ],
  },
];

/** Bottom-bar links: who we are and the legal pages. */
export const FOOTER_COMPANY_LINKS: { href: string; label: string }[] = [
  { href: "/about/", label: "About" },
  { href: "/methodology/", label: "Methodology & sources" },
  { href: "/how-we-compare/", label: "How we compare" },
  { href: "/contact/", label: "Contact" },
  { href: "/privacy/", label: "Privacy" },
  { href: "/terms/", label: "Terms" },
  { href: "/disclaimer/", label: "Disclaimer" },
  { href: "/affiliate-disclosure/", label: "Affiliate disclosure" },
];

/**
 * "Keep exploring" links on each calculator category hub: payment tables,
 * guides and glossary terms for the same topic. Static (like the lists above)
 * so the hub does not import guide or glossary content.
 */
export const CATEGORY_RESOURCES: Record<CategoryId, { href: string; label: string }[]> = {
  loans: [
    {
      href: "/payments/10000-personal-loan-payment/",
      label: "$10,000 personal loan payment table",
    },
    {
      href: "/payments/25000-personal-loan-payment/",
      label: "$25,000 personal loan payment table",
    },
    { href: "/guides/how-to-calculate-loan-payment/", label: "How to calculate a loan payment" },
    { href: "/guides/how-loan-interest-works/", label: "How loan interest works" },
    { href: "/guides/apr-vs-interest-rate/", label: "APR vs interest rate" },
    { href: "/glossary/amortization/", label: "What is amortization?" },
    { href: "/glossary/origination-fee/", label: "What is an origination fee?" },
    { href: "/best-loans/personal-loans/", label: "Compare personal loan lenders" },
  ],
  mortgage: [
    {
      href: "/payments/how-much-house-can-i-afford-on-100k-salary/",
      label: "How much house on a $100K salary",
    },
    { href: "/payments/mortgage-on-400k-house/", label: "Mortgage on a $400K house" },
    { href: "/payments/300000-mortgage-payment/", label: "$300,000 mortgage payment table" },
    { href: "/payments/heloc-payment-on-50k/", label: "HELOC payment on $50K" },
    { href: "/guides/how-much-house-can-i-afford/", label: "The 28/36 affordability rule" },
    { href: "/guides/15-vs-30-year-mortgage/", label: "15-year vs 30-year mortgage" },
    { href: "/guides/mortgage-refinance-break-even/", label: "Refinance break-even point" },
    { href: "/glossary/pmi/", label: "What is PMI?" },
  ],
  auto: [
    { href: "/payments/30000-car-loan-payment/", label: "$30,000 car loan payment table" },
    { href: "/payments/45000-car-loan-payment/", label: "$45,000 car loan payment table" },
    { href: "/guides/car-loan-interest-rates/", label: "Car loan rates by credit score" },
    { href: "/guides/new-vs-used-car-financing/", label: "New vs used car financing" },
    { href: "/guides/how-to-refinance-an-auto-loan/", label: "How to refinance an auto loan" },
    { href: "/glossary/repossession/", label: "What is repossession?" },
    { href: "/best-loans/auto-loans/", label: "Compare auto loan rates" },
  ],
  student: [
    { href: "/guides/how-loan-interest-works/", label: "How loan interest works" },
    { href: "/guides/debt-snowball-vs-avalanche/", label: "Debt snowball vs avalanche" },
    { href: "/guides/credit-score-and-borrowing-costs/", label: "What your credit score is worth" },
    { href: "/glossary/deferment/", label: "What is deferment?" },
    { href: "/glossary/forbearance/", label: "What is forbearance?" },
    { href: "/glossary/grace-period/", label: "What is a grace period?" },
    { href: "/glossary/loan-servicer/", label: "What is a loan servicer?" },
    { href: "/calculators/extra-payment-calculator/", label: "Extra payment calculator" },
  ],
  business: [
    { href: "/guides/how-to-calculate-loan-payment/", label: "How to calculate a loan payment" },
    { href: "/guides/apr-vs-interest-rate/", label: "APR vs interest rate" },
    { href: "/glossary/collateral/", label: "What is collateral?" },
    { href: "/glossary/balloon-payment/", label: "What is a balloon payment?" },
    { href: "/glossary/line-of-credit/", label: "What is a line of credit?" },
    { href: "/glossary/prime-rate/", label: "What is the prime rate?" },
    { href: "/best-banks/small-business-banks/", label: "Compare small business banks" },
    { href: "/best-credit-cards/business/", label: "Compare business credit cards" },
  ],
  debt: [
    { href: "/guides/debt-snowball-vs-avalanche/", label: "Debt snowball vs avalanche" },
    {
      href: "/guides/debt-consolidation-loan-guide/",
      label: "When debt consolidation saves money",
    },
    { href: "/guides/credit-card-interest-explained/", label: "How credit card interest works" },
    { href: "/guides/how-to-do-a-balance-transfer/", label: "How to do a balance transfer" },
    { href: "/guides/debt-to-income-ratio-explained/", label: "Debt-to-income ratio explained" },
    { href: "/glossary/minimum-payment/", label: "What is a minimum payment?" },
    {
      href: "/payments/how-long-to-pay-off-5000-credit-card/",
      label: "How long to pay off $5,000 of card debt",
    },
    { href: "/best-credit-cards/balance-transfer/", label: "Compare balance transfer cards" },
  ],
  interest: [
    { href: "/guides/how-loan-interest-works/", label: "How loan interest works" },
    { href: "/guides/cd-ladder-guide/", label: "CDs and CD ladders explained" },
    { href: "/guides/fdic-insurance-explained/", label: "FDIC insurance limits" },
    { href: "/glossary/apy/", label: "What is APY?" },
    { href: "/glossary/compound-interest/", label: "What is compound interest?" },
    { href: "/glossary/simple-interest/", label: "What is simple interest?" },
    { href: "/best-banks/high-yield-savings-accounts/", label: "Compare high-yield savings" },
    { href: "/best-banks/cd-rates/", label: "Compare CD rates" },
  ],
  insurance: [
    { href: "/glossary/homeowners-insurance/", label: "What is homeowners insurance?" },
    { href: "/glossary/pmi/", label: "What is PMI?" },
    { href: "/glossary/escrow/", label: "What is escrow?" },
    { href: "/glossary/piti/", label: "What is PITI?" },
    {
      href: "/guides/first-time-buyer-mortgage-guide/",
      label: "First-time buyer's mortgage guide",
    },
    { href: "/calculators/mortgage-calculator/", label: "Mortgage calculator with insurance" },
  ],
};
