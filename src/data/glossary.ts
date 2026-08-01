export interface GlossaryTerm {
  slug: string;
  term: string;
  short: string;
  definition: string;
  detail: string;
  category: string;
  related: string[];
  calculators: string[];
}

export const glossary: GlossaryTerm[] = [
  {
    slug: "apr",
    term: "APR",
    short: "Annual Percentage Rate",
    definition:
      "The total yearly cost of borrowing expressed as a percentage, including the interest rate plus mandatory fees.",
    detail:
      "APR exists so borrowers can compare credit products on a single number. Two loans quoted at the same interest rate can carry very different APRs once origination, arrangement and closing fees are included. Lenders in most regulated markets are legally required to disclose APR. Its main limitation is that it assumes you hold the loan to full term — repay early and your effective cost is higher, because the up-front fees are spread over fewer months.",
    category: "Rates",
    related: ["apy", "interest", "origination-fee"],
    calculators: ["apr-calculator", "loan-comparison-calculator"],
  },
  {
    slug: "apy",
    term: "APY",
    short: "Annual Percentage Yield",
    definition:
      "The effective annual return on savings once compounding is taken into account.",
    detail:
      "APY is the savings-side mirror of APR. A nominal 6% rate compounded monthly produces an APY of 6.17%, because each month's interest starts earning immediately. Comparing deposit accounts on APY rather than nominal rate is the only way to account for differing compounding frequencies.",
    category: "Rates",
    related: ["apr", "interest", "amortization"],
    calculators: ["compound-interest-calculator", "interest-calculator"],
  },
  {
    slug: "principal",
    term: "Principal",
    short: "The amount borrowed",
    definition: "The original sum borrowed, or the portion of the balance that is not interest.",
    detail:
      "Every amortizing payment splits into interest on the outstanding balance and principal that permanently reduces it. Early in a loan the interest share dominates; late in the loan the principal share does. Overpayments applied to principal remove all future interest that portion would have generated, which is why early overpayments are so powerful.",
    category: "Loan mechanics",
    related: ["interest", "amortization", "equity"],
    calculators: ["loan-calculator", "extra-payment-calculator"],
  },
  {
    slug: "interest",
    term: "Interest",
    short: "The price of borrowed money",
    definition: "The charge a lender makes for the use of money, expressed as a percentage rate.",
    detail:
      "Interest can be simple (charged on the original principal only) or compound (charged on principal plus accrued interest). Consumer credit is almost always compound. Because interest accrues on the outstanding balance, the speed at which you repay principal is the single biggest lever on lifetime cost.",
    category: "Loan mechanics",
    related: ["apr", "principal", "amortization"],
    calculators: ["interest-calculator", "simple-interest-calculator"],
  },
  {
    slug: "pmi",
    term: "PMI",
    short: "Private Mortgage Insurance",
    definition:
      "Insurance that protects the lender when a borrower puts down less than 20% on a home.",
    detail:
      "PMI typically costs between 0.3% and 1.5% of the loan balance each year and is added to the monthly payment. It protects the lender, not you. Once the balance falls to 80% of the original value you can usually request cancellation, and at 78% most servicers must remove it automatically.",
    category: "Mortgage",
    related: ["loan-to-value", "equity", "amortization"],
    calculators: ["mortgage-calculator", "affordability-calculator"],
  },
  {
    slug: "origination-fee",
    term: "Origination Fee",
    short: "Up-front lender charge",
    definition: "A fee charged by a lender for processing and issuing a loan, usually 1–8% of the amount.",
    detail:
      "Origination fees are commonly deducted from the disbursed amount rather than added to the balance, so you receive less than you borrow while paying interest on the full sum. This is why the effective APR exceeds the quoted rate. Always gross up your request to allow for the fee.",
    category: "Fees",
    related: ["apr", "principal", "default"],
    calculators: ["personal-loan-calculator", "apr-calculator"],
  },
  {
    slug: "debt",
    term: "Debt",
    short: "Money owed",
    definition: "An obligation to repay borrowed money, usually with interest, under agreed terms.",
    detail:
      "Debt is neither good nor bad in itself — it is a tool priced by risk. Productive debt funds appreciating assets or income-producing capacity at rates below the return generated. Consumptive debt funds depreciating purchases at high rates. The rate, the term and what the money buys determine which one you hold.",
    category: "Fundamentals",
    related: ["debt-to-income", "default", "collateral"],
    calculators: ["debt-payoff-calculator", "debt-to-income-calculator"],
  },
  {
    slug: "credit-score",
    term: "Credit Score",
    short: "Numeric creditworthiness rating",
    definition:
      "A statistical score, typically 300–850, predicting how likely you are to repay borrowed money on time.",
    detail:
      "Payment history and credit utilisation dominate most scoring models, followed by length of history, credit mix and recent inquiries. Score moves translate directly into money: the gap between a 620 and a 760 score can be several percentage points of rate on the same loan, worth tens of thousands over a mortgage term.",
    category: "Credit",
    related: ["debt-to-income", "default", "debt"],
    calculators: ["personal-loan-calculator", "loan-calculator"],
  },
  {
    slug: "debt-to-income",
    term: "Debt-to-Income Ratio",
    short: "DTI",
    definition:
      "Total monthly debt payments divided by gross monthly income, expressed as a percentage.",
    detail:
      "DTI is the ratio most lenders underwrite on. Below 36% is strong; 43% is the standard qualified-mortgage ceiling in the US. Because it counts required monthly payments rather than balances, clearing a small instalment loan entirely can improve DTI more than paying down a large one.",
    category: "Credit",
    related: ["credit-score", "debt", "loan-to-value"],
    calculators: ["debt-to-income-calculator", "affordability-calculator"],
  },
  {
    slug: "loan-to-value",
    term: "Loan-to-Value",
    short: "LTV",
    definition: "The loan amount as a percentage of the value of the asset securing it.",
    detail:
      "LTV measures the lender's cushion. Lower LTV means lower risk and therefore better pricing, and crossing thresholds — commonly 90%, 80% and 60% — usually unlocks a better rate band. On mortgages, LTV above 80% typically triggers PMI.",
    category: "Mortgage",
    related: ["pmi", "equity", "collateral"],
    calculators: ["mortgage-calculator", "heloc-calculator"],
  },
  {
    slug: "refinancing",
    term: "Refinancing",
    short: "Replacing a loan with a new one",
    definition:
      "Taking out a new loan to repay an existing one, usually to secure a lower rate or different term.",
    detail:
      "Refinancing is worthwhile when you will keep the new loan beyond its break-even point — closing costs divided by monthly saving. The hidden cost is term reset: moving a loan five years into its life onto a fresh 30-year schedule can raise lifetime interest even at a lower rate.",
    category: "Loan mechanics",
    related: ["apr", "amortization", "balloon-payment"],
    calculators: ["refinancing-calculator", "loan-comparison-calculator"],
  },
  {
    slug: "amortization",
    term: "Amortization",
    short: "Scheduled repayment of principal and interest",
    definition:
      "The process of repaying a loan through regular level payments that cover interest and gradually retire the principal.",
    detail:
      "An amortization schedule shows exactly how each payment splits. The defining feature is front-loading: on a 30-year mortgage, well over half the first year's payments go to interest. Understanding this explains why early overpayments and shorter terms have such disproportionate effects.",
    category: "Loan mechanics",
    related: ["principal", "interest", "balloon-payment"],
    calculators: ["loan-calculator", "mortgage-calculator"],
  },
  {
    slug: "collateral",
    term: "Collateral",
    short: "Security pledged against a loan",
    definition: "An asset a borrower pledges that the lender can seize if the loan defaults.",
    detail:
      "Collateral reduces lender risk and therefore price, which is why mortgages and auto loans cost far less than credit cards. The trade-off is severe: converting unsecured debt into secured debt lowers the rate but puts a real asset — often your home — at risk.",
    category: "Fundamentals",
    related: ["default", "equity", "loan-to-value"],
    calculators: ["heloc-calculator", "auto-loan-calculator"],
  },
  {
    slug: "fixed-rate",
    term: "Fixed Rate",
    short: "Rate locked for the term",
    definition: "An interest rate that does not change for a defined period or the life of the loan.",
    detail:
      "Fixed rates buy certainty. You pay a small premium over the equivalent variable rate for that protection, and you forgo the benefit if rates fall. For long-dated commitments like mortgages, the budgeting stability is usually worth the premium.",
    category: "Rates",
    related: ["variable-rate", "apr", "refinancing"],
    calculators: ["mortgage-calculator", "loan-calculator"],
  },
  {
    slug: "variable-rate",
    term: "Variable Rate",
    short: "Rate that moves with a benchmark",
    definition:
      "An interest rate that changes over time, tracking a reference rate set by a central bank or market index.",
    detail:
      "Variable rates usually start lower than fixed equivalents because the borrower carries the rate risk. They suit short holding periods or falling-rate environments. HELOCs and many credit cards are variable, which is why payment shock is a real risk when benchmarks rise.",
    category: "Rates",
    related: ["fixed-rate", "apr", "collateral"],
    calculators: ["heloc-calculator", "refinancing-calculator"],
  },
  {
    slug: "balloon-payment",
    term: "Balloon Payment",
    short: "Large lump sum at maturity",
    definition:
      "A single large payment due at the end of a loan that was not fully amortized over its term.",
    detail:
      "Balloon structures compute payments on a long amortization schedule but mature early, leaving most of the principal outstanding. They lower monthly cost and shift refinancing risk to the borrower. If credit conditions tighten at maturity, refinancing may be unavailable.",
    category: "Loan mechanics",
    related: ["amortization", "refinancing", "default"],
    calculators: ["balloon-payment-calculator", "business-loan-calculator"],
  },
  {
    slug: "default",
    term: "Default",
    short: "Failure to meet loan terms",
    definition:
      "The failure to make required payments or otherwise comply with the terms of a credit agreement.",
    detail:
      "Default triggers penalty interest, collections activity, severe credit damage lasting years, and — on secured debt — repossession or foreclosure. Most lenders prefer restructuring to enforcement, so contacting them early materially improves outcomes.",
    category: "Fundamentals",
    related: ["collateral", "credit-score", "debt"],
    calculators: ["debt-payoff-calculator", "debt-consolidation-calculator"],
  },
  {
    slug: "equity",
    term: "Equity",
    short: "Value owned outright",
    definition:
      "The difference between an asset's market value and the debt secured against it.",
    detail:
      "Home equity grows two ways: by paying down the mortgage and by the property appreciating. It can be accessed through a HELOC, a home equity loan or a cash-out refinance — each of which converts owned value back into debt secured on your home.",
    category: "Mortgage",
    related: ["loan-to-value", "principal", "collateral"],
    calculators: ["heloc-calculator", "mortgage-calculator"],
  },
];

export const glossaryBySlug = (slug: string) => glossary.find((g) => g.slug === slug);