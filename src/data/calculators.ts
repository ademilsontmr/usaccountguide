import {
  aprFromFees,
  buildSchedule,
  compound,
  currency,
  currency2,
  monthlyPayment,
  percent,
  totals,
  type AmortRow,
} from "@/lib/finance";

export type CalcKey =
  | "amortYears"
  | "amount"
  | "auto"
  | "balance"
  | "business"
  | "contribution"
  | "costs"
  | "currentPayment"
  | "currentRate"
  | "debt"
  | "debts"
  | "down"
  | "draw"
  | "dti"
  | "extra"
  | "fee"
  | "feeA"
  | "feeB"
  | "fees"
  | "grace"
  | "housing"
  | "income"
  | "insurance"
  | "interest"
  | "loans"
  | "ltv"
  | "mortgage"
  | "newRate"
  | "newYears"
  | "noi"
  | "originalYears"
  | "other"
  | "payment"
  | "perYear"
  | "price"
  | "principal"
  | "rate"
  | "rateA"
  | "rateB"
  | "remaining"
  | "repayYears"
  | "student"
  | "targetYears"
  | "tax"
  | "trade"
  | "value"
  | "years"
  | "yearsA"
  | "yearsB"
  | "minPercent"
  | "minFloor"
  | "promoMonths"
  | "postRate"
  | "pmiRate"
  | "vaUse"
  | "exempt"
  | "cash"
  | "points"
  | "perPoint"
  | "holdYears"
  | "leasePayment"
  | "leaseMonths"
  | "dueAtSigning"
  | "residualPct"
  | "incomeYears"
  | "children"
  | "education"
  | "finalExpenses"
  | "savings"
  | "coverage"
  | "loanMonths"
  | "filing"
  | "marginal"
  | "firstYear"
  | "firstMonths";

export type CalcValues = Record<CalcKey, number>;

export type FieldType = "currency" | "percent" | "number" | "years" | "months";

export interface Field {
  id: CalcKey;
  label: string;
  type: FieldType;
  min: number;
  max: number;
  step: number;
  default: number;
  help?: string;
}

export interface Metric {
  label: string;
  value: string;
  hint?: string;
  emphasis?: boolean;
}

export interface CalcOutput {
  metrics: Metric[];
  schedule?: AmortRow[];
  breakdown?: { name: string; value: number }[];
  note?: string;
}

export interface FAQ {
  q: string;
  a: string;
}

export type CategoryId =
  | "loans"
  | "mortgage"
  | "auto"
  | "student"
  | "business"
  | "debt"
  | "interest"
  | "insurance";

export interface Calculator {
  slug: string;
  name: string;
  h1: string;
  tagline: string;
  description: string;
  category: CategoryId;
  keywords: string[];
  fields: Field[];
  compute: (v: CalcValues) => CalcOutput;
  formula: string;
  formulaNote: string;
  howItWorks: string[];
  example: string;
  pros: string[];
  cons: string[];
  faqs: FAQ[];
  related: string[];
  guides?: string[];
  updated: string;
  featured?: boolean;
  trending?: boolean;
}

export const categories: {
  id: CategoryId;
  name: string;
  blurb: string;
  icon: string;
  title: string;
  description: string;
  keywords: string[];
  intro: string[];
  faqs: FAQ[];
}[] = [
  {
    id: "loans",
    name: "Loans",
    blurb: "Personal, secured and general-purpose borrowing.",
    icon: "Landmark",
    title: "Loan Calculators — Payments, Interest & Amortization",
    description:
      "Free loan calculators for personal and general-purpose borrowing. Model payments, total interest, amortization schedules and early payoff scenarios.",
    keywords: [
      "loan calculators",
      "personal loan calculator",
      "loan payment calculator",
      "amortization calculator",
      "borrowing calculator",
    ],
    intro: [
      "Whether you are comparing a personal loan, estimating a consolidation offer or checking what a fixed rate actually costs over time, the numbers matter more than the headline APR. Our loan calculators use standard [[amortization|/glossary/amortization]] maths — the same formulas lenders use — so you can see monthly payment, total interest and a full payment schedule before you apply.",
      "Every calculator in this category includes live results, CSV export, published formulas and a sourced methodology. Adjust amount, rate and term and watch how small changes in rate or term length compound into thousands of dollars over the life of the loan.",
    ],
    faqs: [
      {
        q: "What is the difference between APR and interest rate on a loan?",
        a: "The interest rate is the cost of borrowing the principal. [[APR|/glossary/apr]] includes the interest rate plus mandatory fees, giving a truer annual cost. Use our [[APR calculator|/calculators/apr-calculator]] alongside any loan calculator when fees apply.",
      },
      {
        q: "How accurate are these loan calculators?",
        a: "They model fixed-rate amortizing loans using the standard payment formula. Variable rates, fee structures and lender-specific rounding may differ slightly from your final offer.",
      },
    ],
  },
  {
    id: "mortgage",
    name: "Mortgage & Home",
    blurb: "Home buying, affordability and equity.",
    icon: "Home",
    title: "Mortgage Calculators — Affordability, Payments & Equity",
    description:
      "Mortgage payment, affordability, refinancing, HELOC and home equity calculators with amortization schedules and total interest breakdowns.",
    keywords: [
      "mortgage calculators",
      "home loan calculator",
      "mortgage payment calculator",
      "affordability calculator",
      "refinance calculator",
    ],
    intro: [
      "Buying or refinancing a home is usually the largest financial decision most people make. Mortgage calculators help you translate rate quotes and listing prices into a monthly payment you can actually sustain — and show how much of that payment builds equity versus interest over 15 or 30 years.",
      "Use these tools to stress-test down payments, compare [[refinancing|/glossary/refinancing]] break-even points, estimate [[HELOC|/calculators/heloc-calculator]] payments and check whether a home fits your [[debt-to-income ratio|/glossary/debt-to-income]] before you get pre-approved.",
    ],
    faqs: [
      {
        q: "How much house can I afford?",
        a: "A common guideline is a housing payment below 28% of gross monthly income and total debt below 36%. Our [[affordability calculator|/calculators/affordability-calculator]] and [[debt-to-income calculator|/calculators/debt-to-income-calculator]] apply these ratios to your inputs.",
      },
      {
        q: "Does the mortgage calculator include taxes and insurance?",
        a: "The core mortgage calculator models principal and interest only. Add property tax, insurance and [[PMI|/glossary/pmi]] separately when budgeting your full housing cost.",
      },
    ],
  },
  {
    id: "auto",
    name: "Auto",
    blurb: "Car financing, trade-ins and total cost.",
    icon: "Car",
    title: "Auto Loan Calculators — Car Payments & Total Cost",
    description:
      "Auto loan payment calculators with trade-in, tax and total cost of ownership estimates for new and used vehicle financing.",
    keywords: [
      "auto loan calculator",
      "car payment calculator",
      "car finance calculator",
      "vehicle loan calculator",
      "auto loan payment",
    ],
    intro: [
      "Dealer financing often focuses on the monthly payment, not the total cost. Auto loan calculators reveal what you will actually pay over the full term — including how a longer loan lowers the payment but raises total interest.",
      "Model trade-in value, sales tax and down payment together so you can compare dealer offers with credit union or bank pre-approval on equal terms.",
    ],
    faqs: [
      {
        q: "What loan term is best for a car?",
        a: "Shorter terms mean higher payments but less total interest. Many advisers recommend 36–48 months for used cars and up to 60 months for new cars, depending on the rate.",
      },
      {
        q: "Should I finance through the dealer or my bank?",
        a: "Compare the APR and total cost, not just the payment. A lower rate from your bank can save more than a dealer discount tied to captive financing.",
      },
    ],
  },
  {
    id: "student",
    name: "Student",
    blurb: "Education debt and repayment planning.",
    icon: "GraduationCap",
    title: "Student Loan Calculators — Repayment & Monthly Payments",
    description:
      "Student loan payment and repayment calculators. Estimate monthly payments, total interest and payoff timelines for education debt.",
    keywords: [
      "student loan calculator",
      "student loan repayment",
      "education debt calculator",
      "student loan payment",
      "college loan calculator",
    ],
    intro: [
      "Student loans often have long repayment windows and multiple servicers, which makes the true cost easy to underestimate. These calculators show how standard fixed-rate repayment behaves over 10, 15 or 20 years.",
      "Use them to plan extra payments, compare refinance scenarios and understand how interest accrues on your remaining balance each month.",
    ],
    faqs: [
      {
        q: "Do these calculators support income-driven repayment?",
        a: "They model level-payment amortization. Income-driven plans with changing payments require servicer-specific tools; use these calculators for fixed-rate and refinance comparisons.",
      },
      {
        q: "Is it worth paying extra on student loans?",
        a: "Extra payments reduce total interest and shorten the term. Compare your loan rate to other priorities — such as employer match or high-interest debt — before accelerating payoff.",
      },
    ],
  },
  {
    id: "business",
    name: "Business",
    blurb: "Commercial lending and cash-flow impact.",
    icon: "Briefcase",
    title: "Business Loan Calculators — Commercial Payments & Cash Flow",
    description:
      "Business loan payment calculators for term loans and commercial borrowing. Model monthly payments, total cost and cash-flow impact.",
    keywords: [
      "business loan calculator",
      "commercial loan calculator",
      "small business loan payment",
      "SBA loan calculator",
      "business financing calculator",
    ],
    intro: [
      "Commercial loans affect cash flow directly — a payment that looks manageable on paper can strain operations in a slow quarter. Business loan calculators translate rate, term and amount into a fixed monthly obligation you can compare against projected revenue.",
      "Review total interest and the amortization schedule before signing, especially when a lender offers a longer term to reduce the payment.",
    ],
    faqs: [
      {
        q: "What is a typical business loan term?",
        a: "Term loans commonly run 1–10 years depending on use — equipment, working capital or expansion. Match the term to the useful life of what you are financing.",
      },
      {
        q: "Does this include SBA loan fees?",
        a: "The calculator models principal and interest on the net amount borrowed. SBA guarantee fees and closing costs should be added separately when comparing offers.",
      },
    ],
  },
  {
    id: "debt",
    name: "Debt Payoff",
    blurb: "Consolidation, snowball and payoff strategy.",
    icon: "TrendingDown",
    title: "Debt Calculators — Snowball, Avalanche & Consolidation",
    description:
      "Debt payoff, consolidation and snowball vs avalanche calculators. Compare strategies and estimate time to become debt-free.",
    keywords: [
      "debt payoff calculator",
      "debt consolidation calculator",
      "debt snowball calculator",
      "debt avalanche calculator",
      "pay off debt calculator",
    ],
    intro: [
      "Paying off debt is as much strategy as maths. Snowball prioritizes smallest balances for motivation; avalanche targets highest rates for minimum total interest. Consolidation can simplify payments but only saves money when the new rate is genuinely lower.",
      "These calculators let you model each approach with your actual balances and rates — so you pick a plan based on numbers, not rules of thumb.",
    ],
    faqs: [
      {
        q: "Snowball or avalanche — which saves more?",
        a: "Avalanche usually minimizes total interest because it attacks the highest APR first. Snowball can be faster psychologically when small wins keep you on track.",
      },
      {
        q: "When does debt consolidation make sense?",
        a: "When the new loan APR is lower than the weighted average of your current debts and you do not run balances back up on cleared cards.",
      },
    ],
  },
  {
    id: "interest",
    name: "Interest & Rates",
    blurb: "APR, compounding and the true cost of money.",
    icon: "Percent",
    title: "Interest & APR Calculators — Simple, Compound & True Cost",
    description:
      "APR, simple interest, compound interest and rate comparison calculators. Understand the true cost of borrowing and saving.",
    keywords: [
      "interest calculator",
      "APR calculator",
      "compound interest calculator",
      "simple interest calculator",
      "annual percentage rate",
    ],
    intro: [
      "Interest is the price of money over time — but simple interest, compound interest and APR measure it differently. Confusing them leads to bad comparisons, especially on savings products versus loans.",
      "Use these calculators to convert between rate types, see compounding frequency effects and calculate APR when fees are bundled into a loan offer.",
    ],
    faqs: [
      {
        q: "What is compound interest?",
        a: "Interest calculated on both principal and previously earned interest. It accelerates growth on savings and increases total cost on debt when unpaid interest is added to the balance.",
      },
      {
        q: "Why is APR higher than the stated rate?",
        a: "APR includes mandatory finance charges spread over the loan term. Origination fees and certain closing costs raise APR above the nominal interest rate.",
      },
    ],
  },
  {
    id: "insurance",
    name: "Insurance & Protection",
    blurb: "Protect your family and your home loan.",
    icon: "Shield",
    title: "Insurance Calculators — Life Insurance Needs & Coverage",
    description:
      "Free insurance calculators to estimate how much life insurance your family needs to cover income, the mortgage, debts and education.",
    keywords: [
      "insurance calculator",
      "life insurance calculator",
      "how much life insurance do I need",
      "mortgage protection",
      "coverage calculator",
    ],
    intro: [
      "Borrowing for a home or a car creates obligations that outlive a paycheck. The right amount of life insurance lets your family keep the house and stay on track if your income stops — without paying for far more cover than you need.",
      "Our calculators use the DIME method — debts, income, mortgage and education — and subtract the savings and coverage you already have, so you can shop for a specific amount instead of a rule of thumb.",
    ],
    faqs: [
      {
        q: "How do I know how much life insurance to buy?",
        a: "Add up debts, years of income to replace, your mortgage balance and education costs, then subtract savings and existing coverage. Our [[life insurance calculator|/calculators/life-insurance-calculator]] does this for you.",
      },
      {
        q: "Does a mortgage require life insurance?",
        a: "No. Lenders require homeowners insurance, not life insurance. Life cover simply lets your family pay off or keep paying the [[mortgage|/calculators/mortgage-calculator]] if you die.",
      },
    ],
  },
];

const UPDATED = "2026-07-28";

const loanFields = (amount: number, rate: number, years: number): Field[] => [
  { id: "amount", label: "Loan amount", type: "currency", min: 1000, max: 1000000, step: 500, default: amount },
  { id: "rate", label: "Interest rate (APR)", type: "percent", min: 0, max: 36, step: 0.05, default: rate },
  { id: "years", label: "Term", type: "years", min: 1, max: 40, step: 1, default: years },
];

function amortOutput(amount: number, rate: number, months: number, extra = 0): CalcOutput {
  const schedule = buildSchedule(amount, rate, months, extra);
  const t = totals(schedule);
  const pay = monthlyPayment(amount, rate, months) + extra;
  return {
    metrics: [
      { label: "Monthly payment", value: currency2(pay), emphasis: true },
      { label: "Total interest", value: currency(t.interest) },
      { label: "Total repaid", value: currency(t.paid) },
      {
        label: "Interest as % of loan",
        value: percent(amount > 0 ? (t.interest / amount) * 100 : 0, 1),
      },
      { label: "Payoff time", value: `${schedule.length} months` },
    ],
    schedule,
    breakdown: [
      { name: "Principal", value: Math.round(amount) },
      { name: "Interest", value: Math.round(t.interest) },
    ],
  };
}

export const calculators: Calculator[] = [
  {
    slug: "loan-calculator",
    name: "Loan Calculator",
    h1: "Loan Calculator",
    tagline: "Payment, interest and full amortization for any fixed-rate loan.",
    description:
      "Calculate the monthly payment, total interest and full amortization schedule of any fixed-rate loan. Adjust amount, rate and term and see results instantly.",
    category: "loans",
    keywords: ["loan calculator", "loan payment calculator", "amortization calculator"],
    fields: loanFields(25000, 8.5, 5),
    compute: (v) => amortOutput(v.amount, v.rate, v.years * 12),
    formula: "M = P · r / (1 − (1 + r)^−n)",
    formulaNote:
      "P is the principal, r is the periodic (monthly) interest rate — the annual rate divided by 12 — and n is the total number of payments.",
    howItWorks: [
      "Each payment is split between interest owed on the outstanding balance and [[principal|/glossary/principal]] that reduces it.",
      "Early payments are interest-heavy; the principal share grows every month as the balance falls — see [[how loan interest works|/guides/how-loan-interest-works]].",
      "Shortening the term raises the payment but can cut total interest dramatically.",
    ],
    example:
      "A $25,000 loan at 8.5% over 5 years costs about $512.86 a month. You repay roughly $30,772 in total, of which about $5,772 is interest — 23% of the amount you borrowed.",
    pros: [
      "Fixed payments make budgeting predictable.",
      "Amortizing loans are fully repaid at the end of the term with no balloon.",
      "Interest is charged on a falling balance, not the original amount.",
    ],
    cons: [
      "Front-loaded interest means early payoff saves less than people expect.",
      "Longer terms lower the payment but sharply increase lifetime cost.",
      "Advertised rates exclude fees; compare [[APR|/glossary/apr]], not the headline rate.",
    ],
    faqs: [
      {
        q: "How is a monthly loan payment calculated?",
        a: "Lenders use the standard amortization formula M = P · r / (1 − (1 + r)^−n), where r is the monthly rate and n the number of payments. It produces one level payment that clears both interest and principal by the final month.",
      },
      {
        q: "Does a longer loan term save money?",
        a: "No. A longer term lowers each monthly payment but increases the total interest paid, because the balance stays outstanding for longer. Always compare total cost, not just the payment.",
      },
      {
        q: "What is the difference between interest rate and APR?",
        a: "The interest rate prices the borrowed money only. APR adds mandatory fees such as origination charges, so it reflects the true annual cost and is the fairer basis for comparing offers.",
      },
    ],
    related: ["personal-loan-calculator", "apr-calculator", "extra-payment-calculator", "loan-comparison-calculator"],
    guides: ["how-loan-interest-works", "apr-vs-interest-rate", "how-to-calculate-loan-payment"],
    updated: UPDATED,
    featured: true,
  },
  {
    slug: "personal-loan-calculator",
    name: "Personal Loan Calculator",
    h1: "Personal Loan Calculator",
    tagline: "See the real cost of an unsecured personal loan, fees included.",
    description:
      "Estimate personal loan payments including origination fees, and see the effective APR, total interest and payoff schedule before you apply.",
    category: "loans",
    keywords: ["personal loan calculator", "unsecured loan payment"],
    fields: [
      { id: "amount", label: "Loan amount", type: "currency", min: 1000, max: 100000, step: 500, default: 15000 },
      { id: "rate", label: "Interest rate", type: "percent", min: 3, max: 36, step: 0.05, default: 11.9 },
      { id: "years", label: "Term", type: "years", min: 1, max: 7, step: 1, default: 4 },
      { id: "fee", label: "Origination fee", type: "percent", min: 0, max: 10, step: 0.1, default: 3 },
    ],
    compute: (v) => {
      const months = v.years * 12;
      const fees = (v.amount * v.fee) / 100;
      const base = amortOutput(v.amount, v.rate, months);
      const apr = aprFromFees(v.amount, fees, v.rate, months);
      return {
        ...base,
        metrics: [
          base.metrics[0]!,
          { label: "Effective APR", value: percent(apr), hint: "Rate plus fees" },
          { label: "Origination fee", value: currency(fees) },
          { label: "Cash you receive", value: currency(v.amount - fees) },
          base.metrics[1]!,
          base.metrics[2]!,
        ],
      };
    },
    formula: "APR solves: net proceeds = Σ payment / (1 + APR/12)^t",
    formulaNote:
      "Because the origination fee is deducted up front, you receive less than you repay interest on. The effective APR is the rate that equates your net cash to the payment stream.",
    howItWorks: [
      "Most personal loans are unsecured, so pricing is driven by credit score and income stability.",
      "Origination fees of 1–8% are typically deducted from the disbursed amount, not added to the balance.",
      "Borrow the net amount you actually need — gross up for the fee so you are not short.",
    ],
    example:
      "Borrowing $15,000 at 11.9% for 4 years with a 3% fee means $450 comes off the top. You receive $14,550, pay about $394 a month, and the effective APR is nearer 13.6% than the quoted 11.9%.",
    pros: [
      "No collateral is at risk if you fall behind.",
      "Fixed rates and terms make consolidation of variable-rate debt predictable.",
      "Funding is often same-week.",
    ],
    cons: [
      "Rates are higher than secured borrowing.",
      "Origination fees quietly raise the true cost.",
      "Short terms mean higher monthly commitments.",
    ],
    faqs: [
      {
        q: "Do personal loan fees count toward APR?",
        a: "Yes. Mandatory origination or administration fees must be included in the APR disclosure, which is why the APR is usually higher than the quoted interest rate.",
      },
      {
        q: "What credit score do I need for a personal loan?",
        a: "Most mainstream lenders price their best rates above roughly 720. Approvals commonly start in the 600s, but at materially higher rates and with larger fees.",
      },
      {
        q: "Is a personal loan cheaper than a credit card?",
        a: "Usually. Fixed personal loan rates are typically well below revolving credit card rates, and the fixed term forces the balance to zero instead of letting it revolve.",
      },
    ],
    related: ["loan-calculator", "debt-consolidation-calculator", "apr-calculator", "debt-to-income-calculator"],
    guides: ["how-to-get-a-personal-loan", "apr-vs-interest-rate", "credit-score-and-borrowing-costs", "how-to-calculate-loan-payment", "debt-consolidation-loan-guide"],
    updated: UPDATED,
    featured: true,
  },
  {
    slug: "mortgage-calculator",
    name: "Mortgage Calculator",
    h1: "Mortgage Calculator",
    tagline: "Full PITI payment: principal, interest, taxes, insurance and PMI.",
    description:
      "Calculate your true monthly mortgage payment including property tax, home insurance and PMI, plus the complete amortization schedule and lifetime interest.",
    category: "mortgage",
    keywords: ["mortgage calculator", "home loan calculator", "PITI calculator"],
    fields: [
      { id: "price", label: "Home price", type: "currency", min: 50000, max: 3000000, step: 5000, default: 450000 },
      { id: "down", label: "Down payment", type: "percent", min: 0, max: 60, step: 0.5, default: 15 },
      { id: "rate", label: "Interest rate", type: "percent", min: 1, max: 15, step: 0.05, default: 6.35 },
      { id: "years", label: "Term", type: "years", min: 5, max: 40, step: 5, default: 30 },
      { id: "tax", label: "Property tax (yearly)", type: "percent", min: 0, max: 5, step: 0.05, default: 1.1 },
      { id: "insurance", label: "Home insurance (yearly)", type: "currency", min: 0, max: 12000, step: 100, default: 1600 },
    ],
    compute: (v) => {
      const principal = v.price * (1 - v.down / 100);
      const months = v.years * 12;
      const pi = monthlyPayment(principal, v.rate, months);
      const taxM = (v.price * (v.tax / 100)) / 12;
      const insM = v.insurance / 12;
      const ltv = (principal / v.price) * 100;
      const pmi = ltv > 80 ? (principal * 0.006) / 12 : 0;
      const schedule = buildSchedule(principal, v.rate, months);
      const t = totals(schedule);
      return {
        metrics: [
          { label: "Total monthly payment", value: currency2(pi + taxM + insM + pmi), emphasis: true },
          { label: "Principal & interest", value: currency2(pi) },
          { label: "Taxes + insurance", value: currency2(taxM + insM) },
          { label: "PMI", value: pmi ? currency2(pmi) : "Not required", hint: `LTV ${percent(ltv, 1)}` },
          { label: "Loan amount", value: currency(principal) },
          { label: "Lifetime interest", value: currency(t.interest) },
        ],
        schedule,
        breakdown: [
          { name: "Principal & interest", value: Math.round(pi) },
          { name: "Property tax", value: Math.round(taxM) },
          { name: "Insurance", value: Math.round(insM) },
          ...(pmi ? [{ name: "PMI", value: Math.round(pmi) }] : []),
        ],
        note:
          ltv > 80
            ? "Your loan-to-value is above 80%, so private mortgage insurance is estimated at 0.6% of the balance per year."
            : "A down payment of 20% or more avoids private mortgage insurance entirely.",
      };
    },
    formula: "PITI = P·r/(1 − (1+r)^−n) + tax/12 + insurance/12 + PMI",
    formulaNote:
      "Only the first term is the loan. Escrowed taxes and insurance frequently add 20–30% on top of principal and interest.",
    howItWorks: [
      "Your down payment sets the [[loan-to-value|/glossary/loan-to-value]] ratio, which drives both your rate and whether [[PMI|/glossary/pmi]] applies.",
      "Taxes and insurance are escrowed monthly by most servicers and change over time.",
      "PMI generally falls away once the balance reaches 78–80% of the original value — see our [[first-time buyer guide|/guides/first-time-buyer-mortgage-guide]].",
    ],
    example:
      "On a $450,000 home with 15% down at 6.35% over 30 years, principal and interest come to roughly $2,381, and escrow plus PMI push the real payment past $2,900.",
    pros: [
      "Fixed-rate mortgages lock your housing cost against inflation.",
      "Equity builds automatically with every payment.",
      "Mortgage rates are among the cheapest consumer credit available.",
    ],
    cons: [
      "Interest dominates the first decade of payments.",
      "Escrow costs rise even when the loan payment does not.",
      "Under 20% down triggers PMI and usually a higher rate.",
    ],
    faqs: [
      {
        q: "What does PITI mean?",
        a: "PITI stands for principal, interest, taxes and insurance — the four components of a typical escrowed mortgage payment. Lenders qualify you on PITI, not on principal and interest alone.",
      },
      {
        q: "How much deposit do I need to avoid PMI?",
        a: "Twenty percent. Below that, loan-to-value exceeds 80% and most conventional lenders require [[PMI|/glossary/pmi]] until the balance amortizes back down.",
      },
      {
        q: "Should I choose a 15-year or 30-year mortgage?",
        a: "A 15-year term carries a lower rate and can halve lifetime interest, but the payment is far higher. Choose 30 years for cash-flow safety and overpay voluntarily if you want the 15-year outcome.",
      },
    ],
    related: ["affordability-calculator", "refinancing-calculator", "extra-payment-calculator", "heloc-calculator"],
    guides: ["first-time-buyer-mortgage-guide", "how-loan-interest-works", "15-vs-30-year-mortgage", "how-much-house-can-i-afford"],
    updated: UPDATED,
    featured: true,
    trending: true,
  },
  {
    slug: "auto-loan-calculator",
    name: "Car Loan Calculator",
    h1: "Car Loan Calculator (Auto Loan Payment)",
    tagline: "Monthly car payment with trade-in, down payment, sales tax and interest.",
    description:
      "Free car loan calculator: work out your monthly auto loan payment with sales tax, trade-in and down payment, and see how much interest the financing adds.",
    category: "auto",
    keywords: [
      "car loan calculator",
      "auto loan calculator",
      "car payment calculator",
      "car loan payment calculator",
      "car loan interest calculator",
      "car finance calculator",
    ],
    fields: [
      { id: "price", label: "Vehicle price", type: "currency", min: 3000, max: 250000, step: 500, default: 32000 },
      { id: "down", label: "Cash down payment", type: "currency", min: 0, max: 100000, step: 250, default: 4000 },
      { id: "trade", label: "Trade-in value", type: "currency", min: 0, max: 100000, step: 250, default: 3000 },
      { id: "rate", label: "Interest rate", type: "percent", min: 0, max: 25, step: 0.05, default: 7.2 },
      { id: "years", label: "Term", type: "years", min: 1, max: 8, step: 1, default: 5 },
      { id: "tax", label: "Sales tax", type: "percent", min: 0, max: 15, step: 0.1, default: 6 },
    ],
    compute: (v) => {
      const taxable = Math.max(v.price - v.trade, 0);
      const tax = (taxable * v.tax) / 100;
      const principal = Math.max(v.price + tax - v.down - v.trade, 0);
      const months = v.years * 12;
      const out = amortOutput(principal, v.rate, months);
      return {
        ...out,
        metrics: [
          out.metrics[0]!,
          { label: "Amount financed", value: currency(principal) },
          { label: "Sales tax", value: currency(tax) },
          out.metrics[1]!,
          { label: "Total cost of car", value: currency(v.down + v.trade + totals(out.schedule ?? []).paid) },
        ],
      };
    },
    formula: "Financed = price + tax − down − trade-in, then M = P·r/(1 − (1+r)^−n)",
    formulaNote:
      "In most US states, sales tax applies to the price after the trade-in credit, which is why a trade-in is worth slightly more than its cash value.",
    howItWorks: [
      "Negotiate the vehicle price first and the financing second — dealers can hide margin in the rate.",
      "Longer terms push you into negative equity, where you owe more than the car is worth.",
      "Cash down and trade-in both reduce the financed balance immediately.",
    ],
    example:
      "A $32,000 car with $4,000 down, a $3,000 trade-in and 6% sales tax finances about $26,740. At 7.2% over 5 years that is roughly $532 a month and about $5,200 of interest.",
    pros: [
      "Spreads a large purchase without draining savings.",
      "The car secures the loan, so rates beat unsecured borrowing.",
      "Manufacturer subsidised rates can be genuinely cheap.",
    ],
    cons: [
      "Vehicles depreciate faster than most loans amortize.",
      "Terms beyond 60 months almost guarantee negative equity.",
      "Dealer add-ons are often financed at the loan rate.",
    ],
    guides: ["car-loan-interest-rates", "how-to-calculate-loan-payment"],
    faqs: [
      {
        q: "What is a good interest rate for a car loan?",
        a: "It depends mostly on your credit score, the term and whether the car is new or used. Borrowers with excellent credit get the lowest rates; deep-subprime borrowers can pay several times more. See [[car loan interest rates by credit score|/guides/car-loan-interest-rates]] for how the tiers compare.",
      },
      {
        q: "How long should a car loan be?",
        a: "Sixty months or less for most buyers. Longer terms reduce the payment but keep you underwater on the vehicle's value for years, which is costly if you sell or crash the car.",
      },
      {
        q: "Does a trade-in reduce sales tax?",
        a: "In most US states, yes — tax is charged on the price net of the trade-in allowance, so the trade-in is effectively worth more than the same amount in cash.",
      },
      {
        q: "Should I take 0% financing or the cash rebate?",
        a: "Compare them numerically. Discount the rebate against the interest you would pay at your best alternative rate; on shorter terms the rebate often wins.",
      },
    ],
    related: ["car-loan-interest-deduction-calculator", "loan-calculator", "early-payoff-calculator", "balloon-payment-calculator", "apr-calculator"],
    updated: UPDATED,
    featured: true,
  },
  {
    slug: "business-loan-calculator",
    name: "Business Loan Calculator",
    h1: "Business Loan Calculator",
    tagline: "Commercial loan payments and the cash-flow cover you need.",
    description:
      "Model business loan repayments, total financing cost and the debt-service coverage ratio lenders will test before approving your application.",
    category: "business",
    keywords: ["business loan calculator", "commercial loan calculator", "DSCR calculator"],
    fields: [
      { id: "amount", label: "Loan amount", type: "currency", min: 5000, max: 5000000, step: 5000, default: 150000 },
      { id: "rate", label: "Interest rate", type: "percent", min: 2, max: 30, step: 0.05, default: 9.75 },
      { id: "years", label: "Term", type: "years", min: 1, max: 25, step: 1, default: 7 },
      { id: "fee", label: "Arrangement fee", type: "percent", min: 0, max: 8, step: 0.1, default: 2 },
      { id: "noi", label: "Monthly operating income", type: "currency", min: 0, max: 500000, step: 500, default: 12000 },
    ],
    compute: (v) => {
      const months = v.years * 12;
      const pay = monthlyPayment(v.amount, v.rate, months);
      const schedule = buildSchedule(v.amount, v.rate, months);
      const t = totals(schedule);
      const dscr = pay > 0 ? v.noi / pay : 0;
      const fee = (v.amount * v.fee) / 100;
      return {
        metrics: [
          { label: "Monthly payment", value: currency2(pay), emphasis: true },
          { label: "DSCR", value: dscr.toFixed(2), hint: dscr >= 1.25 ? "Lender-comfortable" : "Below typical 1.25 threshold" },
          { label: "Arrangement fee", value: currency(fee) },
          { label: "Total interest", value: currency(t.interest) },
          { label: "Total cost of finance", value: currency(t.interest + fee) },
        ],
        schedule,
        breakdown: [
          { name: "Principal", value: Math.round(v.amount) },
          { name: "Interest", value: Math.round(t.interest) },
          { name: "Fees", value: Math.round(fee) },
        ],
        note:
          dscr >= 1.25
            ? "Your operating income comfortably covers the debt service at the 1.25x ratio most commercial lenders require."
            : "Most commercial lenders want operating income of at least 1.25x the loan payment. Consider a longer term or smaller amount.",
      };
    },
    formula: "DSCR = net operating income ÷ debt service",
    formulaNote:
      "Lenders underwrite business loans on cash-flow cover, not just credit score. A DSCR below 1.25 is usually declined or repriced.",
    howItWorks: [
      "Commercial pricing reflects sector risk, trading history and security offered.",
      "Arrangement fees are often capitalised into the balance rather than deducted.",
      "Personal guarantees are common for small business borrowing.",
    ],
    example:
      "A $150,000 loan at 9.75% over 7 years costs about $2,465 a month. With $12,000 of monthly operating income the DSCR is 4.9x — comfortably financeable.",
    pros: [
      "Preserves equity — no ownership dilution.",
      "Interest is generally a deductible business expense.",
      "Builds a commercial credit profile for larger facilities later.",
    ],
    cons: [
      "Fixed repayments strain seasonal cash flow.",
      "Personal guarantees expose owners directly.",
      "Covenants can restrict how the business operates.",
    ],
    faqs: [
      {
        q: "What DSCR do business lenders require?",
        a: "Most commercial lenders want a debt-service coverage ratio of at least 1.25, meaning operating income is 25% higher than the loan payment. Riskier sectors are often held to 1.4 or above.",
      },
      {
        q: "Is business loan interest tax deductible?",
        a: "In most jurisdictions interest on borrowing used for business purposes is deductible, while the principal repayment is not. Confirm treatment with a qualified accountant.",
      },
      {
        q: "Do I need collateral for a business loan?",
        a: "Secured facilities price lower, but many lenders offer unsecured term loans backed by a personal guarantee for smaller amounts and shorter terms.",
      },
    ],
    related: ["loan-calculator", "loan-comparison-calculator", "apr-calculator", "interest-calculator"],
    guides: ["how-to-calculate-loan-payment", "apr-vs-interest-rate", "how-loan-interest-works"],
    updated: UPDATED,
  },
  {
    slug: "student-loan-calculator",
    name: "Student Loan Calculator",
    h1: "Student Loan Calculator",
    tagline: "Repayment cost including interest accrued while studying.",
    description:
      "Estimate student loan repayments, capitalised interest during study and the total lifetime cost of your education debt.",
    category: "student",
    keywords: ["student loan calculator", "student loan repayment calculator"],
    fields: [
      { id: "amount", label: "Amount borrowed", type: "currency", min: 1000, max: 400000, step: 1000, default: 38000 },
      { id: "rate", label: "Interest rate", type: "percent", min: 0, max: 15, step: 0.05, default: 6.53 },
      { id: "years", label: "Repayment term", type: "years", min: 5, max: 30, step: 1, default: 10 },
      { id: "grace", label: "Years until repayment starts", type: "years", min: 0, max: 8, step: 1, default: 4 },
    ],
    compute: (v) => {
      const capitalised = v.amount * Math.pow(1 + v.rate / 100 / 12, v.grace * 12);
      const months = v.years * 12;
      const out = amortOutput(capitalised, v.rate, months);
      return {
        ...out,
        metrics: [
          out.metrics[0]!,
          { label: "Balance at repayment", value: currency(capitalised), hint: "After in-study interest" },
          { label: "Interest during study", value: currency(capitalised - v.amount) },
          out.metrics[1]!,
          { label: "Total repaid", value: currency(totals(out.schedule ?? []).paid) },
        ],
      };
    },
    formula: "Balance at repayment = P · (1 + r)^g, then standard amortization",
    formulaNote:
      "On unsubsidised loans, interest accrues from disbursement and capitalises at the end of the grace period, so you amortize a larger balance than you borrowed.",
    howItWorks: [
      "Subsidised loans pause interest during study; unsubsidised loans do not.",
      "Capitalisation turns accrued interest into new principal that then earns interest itself.",
      "Income-driven plans lower payments but usually raise total cost.",
    ],
    example:
      "Borrow $38,000 at 6.53% with four years of study and the balance capitalises to about $49,300 before repayment even begins — an $11,300 head start for the lender.",
    pros: [
      "Access to education that raises lifetime earnings.",
      "Grace periods and deferment offer genuine flexibility.",
      "Federal programmes may offer forgiveness pathways.",
    ],
    cons: [
      "In-study interest capitalisation is widely underestimated.",
      "Debt is rarely dischargeable in bankruptcy.",
      "Long terms mean decades of committed cash flow.",
    ],
    faqs: [
      {
        q: "Does interest accrue while I am studying?",
        a: "On unsubsidised loans, yes — from the day funds are disbursed. That interest capitalises into the principal when repayment begins, so you repay interest on interest.",
      },
      {
        q: "Should I make payments while still in school?",
        a: "Even small interest-only payments during study prevent capitalisation and can save thousands over the life of the loan.",
      },
      {
        q: "Is refinancing student debt a good idea?",
        a: "Refinancing can cut the rate, but refinancing federal loans into private ones permanently forfeits income-driven repayment and forgiveness protections.",
      },
    ],
    related: ["debt-payoff-calculator", "refinancing-calculator", "compound-interest-calculator", "extra-payment-calculator"],
    guides: ["student-loan-repayment-plans-and-forgiveness"],
    updated: UPDATED,
  },
  {
    slug: "debt-payoff-calculator",
    name: "Debt Payoff Calculator",
    h1: "Debt Payoff Calculator",
    tagline: "How fast can you clear a balance — and what does waiting cost?",
    description:
      "See how long it takes to clear a credit card or loan balance at your chosen payment, how much interest you pay, and what overpaying saves.",
    category: "debt",
    keywords: ["debt payoff calculator", "loan payoff calculator", "how long to pay off debt"],
    fields: [
      { id: "balance", label: "Current balance", type: "currency", min: 100, max: 200000, step: 100, default: 9500 },
      { id: "rate", label: "Interest rate (APR)", type: "percent", min: 0, max: 40, step: 0.1, default: 22.9 },
      { id: "payment", label: "Monthly payment", type: "currency", min: 25, max: 10000, step: 25, default: 350 },
    ],
    compute: (v) => {
      const r = v.rate / 100 / 12;
      const minInterest = v.balance * r;
      if (v.payment <= minInterest) {
        return {
          metrics: [
            { label: "Payoff time", value: "Never", emphasis: true },
            { label: "Monthly interest alone", value: currency2(minInterest) },
            { label: "Shortfall", value: currency2(minInterest - v.payment) },
          ],
          note: "Your payment does not cover the monthly interest, so the balance will grow. Increase the payment above the interest charge.",
        };
      }
      const schedule: AmortRow[] = [];
      let bal = v.balance;
      let i = 0;
      while (bal > 0.01 && i < 720) {
        i++;
        const interest = bal * r;
        const principal = Math.min(v.payment - interest, bal);
        bal -= principal;
        schedule.push({ period: i, payment: principal + interest, principal, interest, balance: Math.max(bal, 0) });
      }
      const t = totals(schedule);
      return {
        metrics: [
          { label: "Debt-free in", value: `${Math.floor(i / 12)}y ${i % 12}m`, emphasis: true },
          { label: "Total interest", value: currency(t.interest) },
          { label: "Total repaid", value: currency(t.paid) },
          { label: "First month interest", value: currency2(minInterest) },
        ],
        schedule,
        breakdown: [
          { name: "Balance", value: Math.round(v.balance) },
          { name: "Interest", value: Math.round(t.interest) },
        ],
      };
    },
    formula: "n = −ln(1 − r·B/M) / ln(1 + r)",
    formulaNote:
      "B is the balance, M the monthly payment and r the monthly rate. If M is smaller than r·B the equation has no solution — the debt never clears.",
    howItWorks: [
      "Interest is charged on the balance before your payment is applied.",
      "Every extra dollar goes entirely to principal, compounding your savings.",
      "Minimum payments are engineered to keep balances outstanding for decades.",
    ],
    example:
      "A $9,500 balance at 22.9% paying $350 a month clears in about 3 years and costs roughly $3,300 in interest. Paying $500 clears it in 2 years and saves over $1,200.",
    pros: [
      "A fixed overpayment gives a concrete, motivating end date.",
      "Clearing high-APR debt is a guaranteed, tax-free return.",
      "Reduces credit utilisation, which lifts your credit score.",
    ],
    cons: [
      "Aggressive payoff can leave you without an emergency buffer.",
      "Balance transfers carry fees that offset some savings.",
      "Variable APRs can rise mid-plan.",
    ],
    faqs: [
      {
        q: "Snowball or avalanche — which is better?",
        a: "Avalanche (highest rate first) is mathematically cheapest. Snowball (smallest balance first) produces faster wins and better adherence. Read our [[debt snowball vs avalanche guide|/guides/debt-snowball-vs-avalanche]] to choose.",
      },
      {
        q: "Why does paying the minimum take so long?",
        a: "Minimum payments are typically set at 1–3% of the balance, barely above the interest charge, so almost nothing goes to principal in the early years.",
      },
      {
        q: "Should I pay debt or save first?",
        a: "Hold a small emergency buffer, then attack any debt priced above what savings earn. Clearing a 23% APR balance beats almost any investment on a risk-adjusted basis.",
      },
    ],
    related: ["credit-card-payoff-calculator", "debt-consolidation-calculator", "debt-to-income-calculator", "early-payoff-calculator"],
    guides: ["debt-snowball-vs-avalanche", "credit-card-interest-explained"],
    updated: UPDATED,
    featured: true,
    trending: true,
  },
  {
    slug: "credit-card-payoff-calculator",
    name: "Credit Card Payoff Calculator",
    h1: "Credit Card Payoff Calculator",
    tagline: "Minimum payments vs a fixed payment — time to debt-free and interest saved.",
    description:
      "See how long it takes to pay off a credit card on minimum payments versus a fixed monthly payment, how much interest each costs and how much you save.",
    category: "debt",
    keywords: [
      "credit card payoff calculator",
      "credit card minimum payment calculator",
      "credit card interest calculator",
      "pay off credit card calculator",
      "how long to pay off credit card",
    ],
    fields: [
      { id: "balance", label: "Card balance", type: "currency", min: 100, max: 100000, step: 100, default: 6000 },
      { id: "rate", label: "Card APR", type: "percent", min: 0, max: 40, step: 0.1, default: 24 },
      { id: "payment", label: "Your fixed monthly payment", type: "currency", min: 25, max: 10000, step: 25, default: 250 },
      {
        id: "minPercent",
        label: "Minimum payment (% of balance + interest)",
        type: "percent",
        min: 0.5,
        max: 5,
        step: 0.5,
        default: 1,
        help: "Many issuers use 1% of the balance plus that month's interest. Check your statement.",
      },
      { id: "minFloor", label: "Minimum payment floor", type: "currency", min: 0, max: 200, step: 5, default: 35 },
    ],
    compute: (v) => {
      const r = v.rate / 100 / 12;
      const firstInterest = v.balance * r;
      const firstMinimum = Math.max(firstInterest + (v.balance * v.minPercent) / 100, v.minFloor);

      // Minimum-payment path: the payment shrinks as the balance falls.
      let minBal = v.balance;
      let minMonths = 0;
      let minInterest = 0;
      while (minBal > 0.005 && minMonths < 1200) {
        const interest = minBal * r;
        const pay = Math.min(Math.max(interest + (minBal * v.minPercent) / 100, v.minFloor), minBal + interest);
        if (pay <= interest) break;
        minBal = minBal + interest - pay;
        minInterest += interest;
        minMonths++;
      }
      const minClears = minBal <= 0.005;
      const fmtTime = (m: number) => `${Math.floor(m / 12)}y ${m % 12}m`;

      if (v.payment <= firstInterest) {
        return {
          metrics: [
            { label: "Debt-free in", value: "Never", emphasis: true },
            { label: "Monthly interest charge", value: currency2(firstInterest) },
            { label: "Payment shortfall", value: currency2(firstInterest - v.payment) },
          ],
          note: "Your payment does not cover the monthly interest, so the balance will grow. Pay more than the interest charge to make progress.",
        };
      }

      const schedule: AmortRow[] = [];
      let bal = v.balance;
      let i = 0;
      while (bal > 0.005 && i < 1200) {
        i++;
        const interest = bal * r;
        const pay = Math.min(v.payment, bal + interest);
        bal = bal + interest - pay;
        schedule.push({ period: i, payment: pay, principal: pay - interest, interest, balance: Math.max(bal, 0) });
      }
      const t = totals(schedule);

      return {
        metrics: [
          { label: "Debt-free in (fixed payment)", value: fmtTime(i), emphasis: true },
          { label: "Interest with fixed payment", value: currency(t.interest) },
          {
            label: "Minimum payments only",
            value: minClears ? fmtTime(minMonths) : "Never",
            hint: `First minimum payment: ${currency2(firstMinimum)}`,
          },
          { label: "Interest on minimums only", value: minClears ? currency(minInterest) : "—" },
          {
            label: "Interest saved vs minimums",
            value: minClears ? currency(Math.max(minInterest - t.interest, 0)) : "—",
          },
        ],
        schedule,
        breakdown: [
          { name: "Balance", value: Math.round(v.balance) },
          { name: "Interest", value: Math.round(t.interest) },
        ],
        ...(v.payment < firstMinimum
          ? {
              note: `Your fixed payment is below this month's estimated minimum of ${currency2(firstMinimum)}. Card issuers require at least the minimum.`,
            }
          : {}),
      };
    },
    formula: "Interest = balance × APR ÷ 12;  minimum = max(interest + p% × balance, floor)",
    formulaNote:
      "Issuers actually charge interest daily on the average daily balance, so real statements differ by a few dollars. The minimum shrinks as the balance falls, which is why paying only the [[minimum payment|/glossary/minimum-payment]] stretches payoff over many years.",
    howItWorks: [
      "Each month interest is added to the balance, then your payment is applied.",
      "A minimum payment falls as the balance falls, so progress slows the longer you pay it.",
      "A fixed payment stays the same, so more of it goes to principal every month.",
      "For common balances, see the payoff tables for a [[$3,000|/payments/how-long-to-pay-off-3000-credit-card]], [[$5,000|/payments/how-long-to-pay-off-5000-credit-card]], [[$10,000|/payments/how-long-to-pay-off-10000-credit-card]] or [[$20,000|/payments/how-long-to-pay-off-20000-credit-card]] credit card, with minimum payments and interest at every APR.",
      "Paying the full statement balance by the due date keeps your [[grace period|/glossary/grace-period]] and avoids interest on new purchases.",
    ],
    example:
      "A $6,000 balance at 24% APR paid at the minimum (1% of the balance plus interest, at least $35) takes about 18 years 3 months and costs roughly $10,442 in interest. A fixed $250 a month clears it in 2 years 10 months with about $2,256 of interest — saving roughly $8,186.",
    pros: [
      "Shows the real cost of minimum payments next to a concrete plan.",
      "A fixed payment gives you a firm debt-free date.",
      "Lower balances reduce [[credit utilization|/glossary/credit-utilization]], which helps your credit score.",
    ],
    cons: [
      "Assumes no new purchases on the card during payoff.",
      "Variable APRs can rise, lengthening the timeline.",
      "Minimum-payment rules vary by issuer; check your card agreement.",
    ],
    faqs: [
      {
        q: "How long does it take to pay off a credit card with minimum payments?",
        a: "Often well over a decade. In our example, $6,000 at 24% takes about 18 years and costs more in interest than the original balance. Your statement's minimum payment warning shows your card's own estimate.",
      },
      {
        q: "How is credit card interest calculated?",
        a: "Most issuers divide the APR by 365 to get a daily rate and apply it to your average daily balance over the billing cycle. Our guide on [[how credit card interest works|/guides/credit-card-interest-explained]] walks through an example.",
      },
      {
        q: "Is it better to pay off one card at a time?",
        a: "Pay the minimum on every card and put extra money on one target — the highest APR (avalanche) to save the most, or the smallest balance (snowball) for quicker wins. See [[debt snowball vs avalanche|/guides/debt-snowball-vs-avalanche]].",
      },
      {
        q: "Would a balance transfer help?",
        a: "If you qualify for a 0% promotional APR and can clear most of the balance during the promo period, usually yes. Compare the fee and timeline in our [[balance transfer calculator|/calculators/balance-transfer-calculator]].",
      },
    ],
    related: ["balance-transfer-calculator", "debt-payoff-calculator", "debt-consolidation-calculator", "apr-calculator"],
    guides: ["credit-card-interest-explained", "debt-snowball-vs-avalanche"],
    updated: "2026-11-19",
    trending: true,
  },
  {
    slug: "balance-transfer-calculator",
    name: "Balance Transfer Calculator",
    h1: "Balance Transfer Calculator",
    tagline: "Is a 0% balance transfer worth the fee? Compare the cost side by side.",
    description:
      "Compare keeping your credit card balance with moving it to a 0% balance transfer card: transfer fee, interest after the promo ends, payoff time and net savings.",
    category: "debt",
    keywords: [
      "balance transfer calculator",
      "credit card balance transfer calculator",
      "0% balance transfer calculator",
      "is a balance transfer worth it",
      "balance transfer savings",
    ],
    fields: [
      { id: "balance", label: "Balance to transfer", type: "currency", min: 500, max: 100000, step: 100, default: 8000 },
      { id: "rate", label: "Current card APR", type: "percent", min: 0, max: 40, step: 0.1, default: 23 },
      { id: "fee", label: "Balance transfer fee", type: "percent", min: 0, max: 6, step: 0.5, default: 3 },
      { id: "promoMonths", label: "0% promo period", type: "months", min: 0, max: 24, step: 1, default: 18 },
      { id: "postRate", label: "APR after promo ends", type: "percent", min: 0, max: 40, step: 0.1, default: 24 },
      { id: "payment", label: "Monthly payment", type: "currency", min: 25, max: 10000, step: 25, default: 400 },
    ],
    compute: (v) => {
      const simulate = (start: number, promo: number, apr: number) => {
        const rows: AmortRow[] = [];
        let bal = start;
        let interestTotal = 0;
        let month = 0;
        let leftAtPromoEnd = promo === 0 ? start : 0;
        while (bal > 0.005 && month < 600) {
          const r = month < promo ? 0 : apr / 100 / 12;
          const interest = bal * r;
          const pay = Math.min(v.payment, bal + interest);
          if (pay <= interest) return { rows, interestTotal, months: Infinity, leftAtPromoEnd };
          bal = bal + interest - pay;
          interestTotal += interest;
          month++;
          rows.push({ period: month, payment: pay, principal: pay - interest, interest, balance: Math.max(bal, 0) });
          if (month === promo) leftAtPromoEnd = Math.max(bal, 0);
        }
        return { rows, interestTotal, months: month, leftAtPromoEnd };
      };

      const fee = (v.balance * v.fee) / 100;
      const transferred = v.balance + fee;
      const stay = simulate(v.balance, 0, v.rate);
      const move = simulate(transferred, v.promoMonths, v.postRate);
      const fmtTime = (m: number) => (Number.isFinite(m) ? `${Math.floor(m / 12)}y ${m % 12}m` : "Never");
      const transferCost = fee + move.interestTotal;
      const savings = stay.interestTotal - transferCost;
      const clearInPromo = v.promoMonths > 0 ? transferred / v.promoMonths : 0;

      return {
        metrics: [
          {
            label: Number.isFinite(stay.months) && Number.isFinite(move.months) ? (savings >= 0 ? "Net savings from transferring" : "Extra cost of transferring") : "Net savings",
            value: Number.isFinite(stay.months) && Number.isFinite(move.months) ? currency(Math.abs(savings)) : "—",
            emphasis: true,
          },
          { label: "Transfer fee", value: currency(fee) },
          { label: "Interest if you keep the card", value: Number.isFinite(stay.months) ? currency(stay.interestTotal) : "Never paid off", hint: `Debt-free in ${fmtTime(stay.months)}` },
          { label: "Interest after transferring", value: Number.isFinite(move.months) ? currency(move.interestTotal) : "Never paid off", hint: `Debt-free in ${fmtTime(move.months)}` },
          {
            label: "Payment to clear it within the promo",
            value: v.promoMonths > 0 ? currency2(clearInPromo) : "—",
            ...(v.promoMonths > 0 ? { hint: `Balance left when the promo ends: ${currency(move.leftAtPromoEnd)}` } : {}),
          },
        ],
        schedule: move.rows,
        breakdown: [
          { name: "Balance", value: Math.round(v.balance) },
          { name: "Transfer fee", value: Math.round(fee) },
          { name: "Interest", value: Math.round(move.interestTotal) },
        ],
        ...(!Number.isFinite(move.months) || !Number.isFinite(stay.months)
          ? { note: "At this payment the balance never clears once interest applies. Increase the monthly payment." }
          : {}),
      };
    },
    formula: "Transferred = balance × (1 + fee%);  0% interest for the promo months, then APR ÷ 12 per month",
    formulaNote:
      "The fee is added to the new balance on day one. Interest only starts when the promotional period ends, so the key question is how much is left by then. The schedule shows the balance-transfer path month by month.",
    howItWorks: [
      "The transfer fee (typically 3–5%) is added to the balance immediately.",
      "No interest accrues during the 0% promo period, so the whole payment reduces the balance.",
      "Whatever is left when the promo ends is charged the card's regular APR.",
      "New purchases on the transfer card may not get the 0% rate — keep it for the transferred balance only.",
    ],
    example:
      "Moving $8,000 from a 23% card to an 18-month 0% offer with a 3% fee costs $240 up front. Paying $400 a month clears it in 21 months with about $40 of interest after the promo, versus about $2,186 of interest staying put — a net saving of roughly $1,907. Paying $457.78 a month would clear it before the promo ends.",
    pros: [
      "Can eliminate interest for 12–21 months on high-APR debt.",
      "Every dollar of payment goes to principal during the promo.",
      "Combining balances simplifies repayment to one card.",
    ],
    cons: [
      "The 3–5% [[balance transfer|/glossary/balance-transfer]] fee is paid even if you clear the debt early.",
      "Remaining balances revert to a high APR when the promo ends.",
      "Requires good credit to qualify, and a new card adds a [[hard inquiry|/glossary/hard-inquiry]].",
    ],
    faqs: [
      {
        q: "Is a balance transfer worth it?",
        a: "Usually, if your current APR is high and you can repay most of the balance during the 0% period. In our example the 3% fee costs $240 but saves about $2,146 of interest.",
      },
      {
        q: "How much should I pay each month on a balance transfer?",
        a: "Divide the transferred balance (including the fee) by the promo months. $8,240 over 18 months is $457.78 a month to finish before interest starts.",
      },
      {
        q: "Does a balance transfer hurt your credit score?",
        a: "Applying for a new card causes a hard inquiry and lowers your average account age slightly. Lower overall [[credit utilization|/glossary/credit-utilization]] as you pay down the balance usually more than offsets it over time.",
      },
      {
        q: "Balance transfer or personal loan?",
        a: "A transfer is cheaper if you can clear the debt within the promo period. A fixed-rate personal loan suits larger balances that need several years — compare in our [[debt consolidation guide|/guides/debt-consolidation-loan-guide]].",
      },
    ],
    related: ["credit-card-payoff-calculator", "debt-consolidation-calculator", "debt-payoff-calculator", "apr-calculator"],
    guides: ["credit-card-interest-explained", "debt-consolidation-loan-guide"],
    updated: "2026-11-19",
  },
  {
    slug: "debt-consolidation-calculator",
    name: "Debt Consolidation Calculator",
    h1: "Debt Consolidation Calculator",
    tagline: "Compare your current debts against one consolidated loan.",
    description:
      "Compare what you pay now across multiple debts with a single consolidation loan, including fees, and see the true saving or cost.",
    category: "debt",
    keywords: ["debt consolidation calculator", "consolidation loan comparison"],
    fields: [
      { id: "balance", label: "Total debt balance", type: "currency", min: 1000, max: 300000, step: 500, default: 24000 },
      { id: "currentRate", label: "Current average APR", type: "percent", min: 0, max: 40, step: 0.1, default: 21.5 },
      { id: "currentPayment", label: "Current monthly payments", type: "currency", min: 50, max: 20000, step: 50, default: 700 },
      { id: "newRate", label: "Consolidation loan APR", type: "percent", min: 0, max: 30, step: 0.05, default: 11.5 },
      { id: "years", label: "Consolidation term", type: "years", min: 1, max: 10, step: 1, default: 5 },
      { id: "fee", label: "Consolidation fee", type: "percent", min: 0, max: 8, step: 0.1, default: 2 },
    ],
    compute: (v) => {
      const rC = v.currentRate / 100 / 12;
      let bal = v.balance;
      let curInterest = 0;
      let months = 0;
      while (bal > 0.01 && months < 720 && v.currentPayment > bal * rC) {
        months++;
        const interest = bal * rC;
        curInterest += interest;
        bal -= Math.min(v.currentPayment - interest, bal);
      }
      const newPrincipal = v.balance * (1 + v.fee / 100);
      const n = v.years * 12;
      const newSchedule = buildSchedule(newPrincipal, v.newRate, n);
      const newT = totals(newSchedule);
      const newPay = monthlyPayment(newPrincipal, v.newRate, n);
      const saving = curInterest - newT.interest;
      return {
        metrics: [
          { label: "New monthly payment", value: currency2(newPay), emphasis: true },
          { label: "Monthly change", value: `${newPay - v.currentPayment >= 0 ? "+" : "−"}${currency2(Math.abs(newPay - v.currentPayment))}` },
          { label: "Interest if you do nothing", value: months >= 720 ? "Never clears" : currency(curInterest) },
          { label: "Interest after consolidating", value: currency(newT.interest) },
          { label: saving >= 0 ? "Lifetime saving" : "Extra cost", value: currency(Math.abs(saving)) },
        ],
        schedule: newSchedule,
        breakdown: [
          { name: "Interest now", value: Math.round(curInterest) },
          { name: "Interest consolidated", value: Math.round(newT.interest) },
        ],
        note:
          saving >= 0
            ? "Consolidating lowers your lifetime interest — provided you do not re-borrow on the cleared accounts."
            : "Consolidating extends the term enough that you pay more interest overall despite the lower rate.",
      };
    },
    formula: "Saving = Σ interest (current debts) − Σ interest (consolidation loan + fees)",
    formulaNote:
      "A lower rate over a longer term can still cost more. Always compare total interest, not the monthly payment.",
    howItWorks: [
      "Consolidation replaces several balances with one fixed-term loan.",
      "The main risk is behavioural: cleared credit lines get used again.",
      "Secured consolidation converts unsecured debt into debt against your home.",
    ],
    example:
      "Consolidating $24,000 of 21.5% debt into a 5-year loan at 11.5% with a 2% fee cuts the payment and typically saves several thousand dollars in interest.",
    pros: ["One predictable payment", "Usually a materially lower rate", "A fixed, visible end date"],
    cons: [
      "Longer terms can increase total cost.",
      "Fees erode the headline saving.",
      "Secured consolidation puts your home at risk.",
    ],
    faqs: [
      {
        q: "Does debt consolidation hurt your credit score?",
        a: "There is a short-term dip from the hard search and new account, but utilisation falls and on-time payments build history, so most borrowers recover within months.",
      },
      {
        q: "When is consolidation a bad idea?",
        a: "When the new term is much longer, when fees are high relative to the saving, or when the cleared credit cards get used again — which recreates the original debt on top of the loan.",
      },
      {
        q: "Should I secure consolidation against my home?",
        a: "It lowers the rate but converts unsecured debt into debt that can cost you your house. Treat it as a last resort with professional advice.",
      },
    ],
    related: ["debt-payoff-calculator", "personal-loan-calculator", "debt-to-income-calculator", "loan-comparison-calculator"],
    guides: ["debt-snowball-vs-avalanche", "debt-consolidation-loan-guide"],
    updated: UPDATED,
  },
  {
    slug: "apr-calculator",
    name: "APR Calculator",
    h1: "APR Calculator",
    tagline: "Convert a quoted rate plus fees into the true annual cost.",
    description:
      "Calculate the effective annual percentage rate of a loan once origination and closing fees are included, so you can compare offers honestly.",
    category: "interest",
    keywords: ["apr calculator", "effective apr", "true cost of borrowing"],
    fields: [
      { id: "amount", label: "Loan amount", type: "currency", min: 1000, max: 2000000, step: 500, default: 200000 },
      { id: "rate", label: "Quoted interest rate", type: "percent", min: 0, max: 30, step: 0.05, default: 6.25 },
      { id: "years", label: "Term", type: "years", min: 1, max: 40, step: 1, default: 30 },
      { id: "fees", label: "Fees & closing costs", type: "currency", min: 0, max: 100000, step: 100, default: 4500 },
    ],
    compute: (v) => {
      const months = v.years * 12;
      const apr = aprFromFees(v.amount, v.fees, v.rate, months);
      const pay = monthlyPayment(v.amount, v.rate, months);
      const schedule = buildSchedule(v.amount, v.rate, months);
      const t = totals(schedule);
      return {
        metrics: [
          { label: "Effective APR", value: percent(apr, 3), emphasis: true },
          { label: "Quoted rate", value: percent(v.rate) },
          { label: "APR premium from fees", value: `+${percent(apr - v.rate, 3)}` },
          { label: "Monthly payment", value: currency2(pay) },
          { label: "Total cost incl. fees", value: currency(t.paid + v.fees) },
        ],
        schedule,
        breakdown: [
          { name: "Principal", value: Math.round(v.amount) },
          { name: "Interest", value: Math.round(t.interest) },
          { name: "Fees", value: Math.round(v.fees) },
        ],
      };
    },
    formula: "Net proceeds = Σ M / (1 + APR/12)^t",
    formulaNote:
      "APR is the discount rate that makes the present value of your payments equal the cash you actually received after fees. There is no closed form — it is solved iteratively.",
    howItWorks: [
      "Two loans with identical rates can have very different APRs once fees are counted — read [[APR vs interest rate|/guides/apr-vs-interest-rate]].",
      "APR assumes you keep the loan for the full term; paying off early raises your effective cost.",
      "Lenders must disclose APR, which makes it the only fair comparison metric.",
    ],
    example:
      "A $200,000 loan at 6.25% for 30 years with $4,500 of closing costs has an APR near 6.44% — the fees add roughly 0.19 percentage points.",
    pros: [
      "Standardised across lenders and legally disclosed.",
      "Captures fees the headline rate hides.",
      "Makes offers with different fee structures directly comparable.",
    ],
    cons: [
      "Assumes the loan runs to full term.",
      "Does not include optional or contingent charges.",
      "Variable-rate APRs are only projections.",
    ],
    faqs: [
      {
        q: "What is the difference between APR and interest rate?",
        a: "The interest rate prices the borrowed money. [[APR|/glossary/apr]] includes the rate plus mandatory fees expressed as an annual percentage, so it reflects the total cost of credit.",
      },
      {
        q: "Is a lower APR always better?",
        a: "Usually, but not if you plan to repay early. Fee-heavy low-rate loans amortize their cost over the full term, so a short holding period favours the lower-fee option.",
      },
      {
        q: "Does APR include insurance?",
        a: "Only if the insurance is a required condition of the credit. Optional protection products are excluded from the APR calculation.",
      },
    ],
    related: ["interest-calculator", "loan-calculator", "loan-comparison-calculator", "refinancing-calculator"],
    guides: ["apr-vs-interest-rate"],
    updated: UPDATED,
    featured: true,
  },
  {
    slug: "interest-calculator",
    name: "Interest Calculator",
    h1: "Interest Calculator",
    tagline: "Simple and compound interest side by side.",
    description:
      "Calculate how much interest a balance earns or costs, and compare simple interest with monthly, quarterly and annual compounding.",
    category: "interest",
    keywords: ["interest calculator", "simple vs compound interest"],
    fields: [
      { id: "principal", label: "Starting amount", type: "currency", min: 100, max: 1000000, step: 100, default: 20000 },
      { id: "rate", label: "Annual rate", type: "percent", min: 0, max: 30, step: 0.05, default: 6 },
      { id: "years", label: "Time", type: "years", min: 1, max: 50, step: 1, default: 10 },
      { id: "perYear", label: "Compounds per year", type: "number", min: 1, max: 365, step: 1, default: 12 },
    ],
    compute: (v) => {
      const simple = (v.principal * v.rate * v.years) / 100;
      const c = compound(v.principal, v.rate, v.years, v.perYear);
      return {
        metrics: [
          { label: "Compound interest", value: currency(c.interest), emphasis: true },
          { label: "Simple interest", value: currency(simple) },
          { label: "Compounding advantage", value: currency(c.interest - simple) },
          { label: "Final balance", value: currency(c.balance) },
          { label: "Effective annual yield", value: percent((Math.pow(1 + v.rate / 100 / v.perYear, v.perYear) - 1) * 100) },
        ],
        breakdown: [
          { name: "Principal", value: Math.round(v.principal) },
          { name: "Interest", value: Math.round(c.interest) },
        ],
      };
    },
    formula: "Simple: I = P·r·t   Compound: A = P(1 + r/n)^(n·t)",
    formulaNote:
      "Compounding frequency n matters: the same nominal rate yields more when interest is credited more often.",
    howItWorks: [
      "Simple interest is charged on the original principal only.",
      "Compound interest is charged on principal plus previously accrued interest.",
      "Over long horizons the gap between the two becomes enormous.",
    ],
    example:
      "$20,000 at 6% for 10 years earns $12,000 in simple interest but about $16,400 when compounded monthly — a $4,400 difference from frequency alone.",
    pros: [
      "Compounding works powerfully in your favour when saving.",
      "Understanding frequency reveals hidden cost in credit.",
      "Effective yield lets you compare products fairly.",
    ],
    cons: [
      "Compounding works equally hard against you on debt.",
      "Nominal rates disguise real differences in frequency.",
      "Ignores tax and inflation.",
    ],
    faqs: [
      {
        q: "What is the difference between simple and compound interest?",
        a: "Simple interest is calculated only on the original principal. Compound interest is calculated on the principal plus all interest already accrued, so the balance grows faster over time.",
      },
      {
        q: "Does compounding frequency really matter?",
        a: "Yes. At 6% nominal, annual compounding yields 6.00% but monthly compounding yields 6.17% effective. Over decades that difference is substantial.",
      },
      {
        q: "What is APY?",
        a: "APY, or annual percentage yield, expresses the effective annual return after compounding, which makes savings products with different compounding frequencies directly comparable.",
      },
    ],
    related: ["compound-interest-calculator", "simple-interest-calculator", "apr-calculator", "loan-calculator"],
    guides: ["how-loan-interest-works"],
    updated: UPDATED,
  },
  {
    slug: "compound-interest-calculator",
    name: "Compound Interest Calculator",
    h1: "Compound Interest Calculator",
    tagline: "Growth with regular contributions, visualised over time.",
    description:
      "Project how a balance grows with compound interest and regular monthly contributions, and see exactly how much of the final total is interest.",
    category: "interest",
    keywords: ["compound interest calculator", "investment growth calculator"],
    fields: [
      { id: "principal", label: "Initial deposit", type: "currency", min: 0, max: 1000000, step: 100, default: 10000 },
      { id: "contribution", label: "Monthly contribution", type: "currency", min: 0, max: 20000, step: 50, default: 400 },
      { id: "rate", label: "Annual return", type: "percent", min: 0, max: 20, step: 0.1, default: 7 },
      { id: "years", label: "Years", type: "years", min: 1, max: 50, step: 1, default: 20 },
    ],
    compute: (v) => {
      const c = compound(v.principal, v.rate, v.years, 12, v.contribution);
      return {
        metrics: [
          { label: "Final balance", value: currency(c.balance), emphasis: true },
          { label: "Total contributed", value: currency(c.contributed) },
          { label: "Interest earned", value: currency(c.interest) },
          { label: "Growth multiple", value: `${(c.contributed ? c.balance / c.contributed : 0).toFixed(2)}x` },
        ],
        breakdown: [
          { name: "Contributions", value: Math.round(c.contributed) },
          { name: "Interest", value: Math.round(c.interest) },
        ],
      };
    },
    formula: "A = P(1 + r/n)^(nt) + PMT · [((1 + r/n)^(nt) − 1) / (r/n)]",
    formulaNote: "The second term is the future value of a regular contribution stream.",
    howItWorks: [
      "Contributions compound from the moment they are made, so early deposits matter most.",
      "Time in the market beats the size of the contribution over long horizons.",
      "Returns shown are nominal; subtract inflation for real purchasing power.",
    ],
    example:
      "$10,000 plus $400 a month at 7% for 20 years grows to roughly $247,000, of which about $141,000 is interest rather than contributions.",
    pros: ["Shows the real power of consistency", "Isolates interest from contributions", "Useful for goal planning"],
    cons: ["Assumes a constant return", "Ignores tax and fees", "Real markets are volatile"],
    faqs: [
      {
        q: "How does compound interest build wealth?",
        a: "Interest earns interest. Each period's return is applied to a larger base, so growth accelerates non-linearly — the final years contribute far more than the first.",
      },
      {
        q: "Is monthly compounding better than annual?",
        a: "Yes, slightly. More frequent compounding credits interest sooner so it starts earning immediately, raising the effective annual yield.",
      },
      {
        q: "What return should I assume?",
        a: "Long-run diversified equity returns have historically averaged around 7% real, but past performance is not a guarantee. Model conservative and optimistic cases.",
      },
    ],
    related: ["interest-calculator", "simple-interest-calculator", "debt-payoff-calculator", "loan-calculator"],
    guides: ["cd-ladder-guide", "fdic-insurance-explained", "how-loan-interest-works"],
    updated: UPDATED,
    trending: true,
  },
  {
    slug: "simple-interest-calculator",
    name: "Simple Interest Calculator",
    h1: "Simple Interest Calculator",
    tagline: "Flat interest on the original principal only.",
    description:
      "Calculate simple interest on a fixed principal over any period — the standard method for short-term notes, bridging finance and some auto loans.",
    category: "interest",
    keywords: ["simple interest calculator", "flat interest calculator"],
    fields: [
      { id: "principal", label: "Principal", type: "currency", min: 100, max: 1000000, step: 100, default: 12000 },
      { id: "rate", label: "Annual rate", type: "percent", min: 0, max: 40, step: 0.05, default: 9 },
      { id: "years", label: "Time", type: "years", min: 1, max: 30, step: 1, default: 3 },
    ],
    compute: (v) => {
      const interest = (v.principal * v.rate * v.years) / 100;
      return {
        metrics: [
          { label: "Total interest", value: currency(interest), emphasis: true },
          { label: "Total repayable", value: currency(v.principal + interest) },
          { label: "Interest per year", value: currency(interest / Math.max(v.years, 1)) },
          { label: "Interest per month", value: currency2(interest / Math.max(v.years * 12, 1)) },
        ],
        breakdown: [
          { name: "Principal", value: Math.round(v.principal) },
          { name: "Interest", value: Math.round(interest) },
        ],
      };
    },
    formula: "I = P · r · t",
    formulaNote: "No compounding: interest never earns interest.",
    howItWorks: [
      "Common on short-term notes, bridging loans and some fixed-instalment credit.",
      "Flat-rate quotes look cheap but the effective APR is roughly double on an amortizing loan.",
      "Always convert flat rates to APR before comparing.",
    ],
    example: "$12,000 at 9% simple interest for 3 years costs $3,240 in interest — $90 a month, flat.",
    pros: ["Easy to compute and verify", "No compounding to erode you", "Transparent for short terms"],
    cons: ["Flat rates hide a much higher effective APR", "Rarely used for long-term credit", "Early repayment may not reduce interest"],
    faqs: [
      {
        q: "Where is simple interest used?",
        a: "Short-term notes, some auto and personal loans in certain markets, bridging finance, and many informal loans use simple interest.",
      },
      {
        q: "Why does a flat rate cost more than it looks?",
        a: "Flat interest is charged on the original amount for the whole term even though you are repaying the balance monthly. The effective APR is typically close to double the flat rate.",
      },
      {
        q: "Is simple interest better for borrowers?",
        a: "Only if the quoted rate is genuinely low. Compare on APR — a low compound rate frequently beats a flat rate that appears cheaper.",
      },
    ],
    related: ["interest-calculator", "compound-interest-calculator", "apr-calculator", "loan-calculator"],
    guides: ["how-loan-interest-works", "apr-vs-interest-rate", "how-to-calculate-loan-payment"],
    updated: UPDATED,
  },
  {
    slug: "extra-payment-calculator",
    name: "Extra Payment Calculator",
    h1: "Extra Payment Calculator",
    tagline: "What does an extra $100 a month actually save you?",
    description:
      "See how much time and interest you save by adding a fixed overpayment to your loan every month, with the revised amortization schedule.",
    category: "loans",
    keywords: ["extra payment calculator", "overpayment calculator", "mortgage overpayment"],
    fields: [
      { id: "amount", label: "Loan balance", type: "currency", min: 1000, max: 2000000, step: 1000, default: 280000 },
      { id: "rate", label: "Interest rate", type: "percent", min: 0, max: 25, step: 0.05, default: 6.25 },
      { id: "years", label: "Remaining term", type: "years", min: 1, max: 40, step: 1, default: 27 },
      { id: "extra", label: "Extra monthly payment", type: "currency", min: 0, max: 5000, step: 25, default: 250 },
    ],
    compute: (v) => {
      const months = v.years * 12;
      const base = buildSchedule(v.amount, v.rate, months);
      const withExtra = buildSchedule(v.amount, v.rate, months, v.extra);
      const bT = totals(base);
      const eT = totals(withExtra);
      const saved = months - withExtra.length;
      return {
        metrics: [
          { label: "Interest saved", value: currency(bT.interest - eT.interest), emphasis: true },
          { label: "Time saved", value: `${Math.floor(saved / 12)}y ${saved % 12}m` },
          { label: "New payoff time", value: `${Math.floor(withExtra.length / 12)}y ${withExtra.length % 12}m` },
          { label: "New monthly payment", value: currency2(monthlyPayment(v.amount, v.rate, months) + v.extra) },
          { label: "Total interest with overpayment", value: currency(eT.interest) },
        ],
        schedule: withExtra,
        breakdown: [
          { name: "Interest saved", value: Math.round(bT.interest - eT.interest) },
          { name: "Interest still paid", value: Math.round(eT.interest) },
        ],
      };
    },
    formula: "Overpayments apply 100% to principal, shortening n",
    formulaNote:
      "Because interest accrues on the remaining balance, every extra dollar removes all future interest that dollar would have generated.",
    howItWorks: [
      "Confirm your lender applies overpayments to principal, not to future instalments.",
      "Early overpayments save far more than the same amount paid later.",
      "Check for early repayment charges before committing.",
    ],
    example:
      "On a $280,000 balance at 6.25% with 27 years left, an extra $250 a month clears the loan roughly 6 years early and saves well over $80,000 in interest.",
    pros: ["Guaranteed, risk-free return equal to your rate", "Builds equity faster", "Shortens the term without refinancing"],
    cons: ["Money becomes illiquid", "Some loans charge early repayment penalties", "May beat or lose to investing depending on your rate"],
    guides: ["extra-mortgage-payments-savings"],
    faqs: [
      {
        q: "Is it better to overpay the mortgage or invest?",
        a: "Compare your loan rate to your expected after-tax investment return. Overpaying is a guaranteed return at your interest rate; investing carries risk for a potentially higher one.",
      },
      {
        q: "Do overpayments reduce my monthly payment?",
        a: "Usually they shorten the term instead. Some lenders offer recasting, which recalculates a lower payment over the original term — ask which your lender applies.",
      },
      {
        q: "When do overpayments save the most?",
        a: "As early as possible. Interest accrues on the outstanding balance, so a dollar paid in year one avoids far more interest than the same dollar in year fifteen.",
      },
    ],
    related: ["early-payoff-calculator", "mortgage-calculator", "loan-calculator", "refinancing-calculator"],
    updated: UPDATED,
    featured: true,
  },
  {
    slug: "affordability-calculator",
    name: "Home Affordability Calculator",
    h1: "Home Affordability Calculator",
    tagline: "How much house can you responsibly buy?",
    description:
      "Estimate the home price you can afford based on income, existing debts, down payment and lender debt-to-income limits.",
    category: "mortgage",
    keywords: ["affordability calculator", "how much house can I afford"],
    fields: [
      { id: "income", label: "Gross annual income", type: "currency", min: 15000, max: 1000000, step: 1000, default: 95000 },
      { id: "debts", label: "Monthly debt payments", type: "currency", min: 0, max: 20000, step: 50, default: 600 },
      { id: "down", label: "Down payment available", type: "currency", min: 0, max: 500000, step: 1000, default: 60000 },
      { id: "rate", label: "Mortgage rate", type: "percent", min: 1, max: 15, step: 0.05, default: 6.35 },
      { id: "years", label: "Term", type: "years", min: 10, max: 40, step: 5, default: 30 },
      { id: "dti", label: "Max debt-to-income", type: "percent", min: 25, max: 50, step: 1, default: 43 },
    ],
    compute: (v) => {
      const monthlyIncome = v.income / 12;
      const maxTotal = (monthlyIncome * v.dti) / 100;
      const availableForHousing = Math.max(maxTotal - v.debts, 0);
      const escrowShare = 0.78; // ~22% of PITI to taxes/insurance
      const piBudget = availableForHousing * escrowShare;
      const months = v.years * 12;
      const r = v.rate / 100 / 12;
      const maxLoan = r === 0 ? piBudget * months : (piBudget * (1 - Math.pow(1 + r, -months))) / r;
      return {
        metrics: [
          { label: "Home price you can afford", value: currency(maxLoan + v.down), emphasis: true },
          { label: "Maximum loan", value: currency(maxLoan) },
          { label: "Housing budget (PITI)", value: currency2(availableForHousing) },
          { label: "Principal & interest budget", value: currency2(piBudget) },
          { label: "Current DTI from other debts", value: percent((v.debts / monthlyIncome) * 100, 1) },
        ],
        breakdown: [
          { name: "Down payment", value: Math.round(v.down) },
          { name: "Mortgage", value: Math.round(maxLoan) },
        ],
        note: "This assumes roughly 22% of your housing payment goes to taxes and insurance. Local tax rates vary widely.",
      };
    },
    formula: "Max loan = (income × DTI − debts) × 0.78 × (1 − (1+r)^−n)/r",
    formulaNote:
      "Lenders cap total monthly obligations as a share of gross income. Existing debts reduce your housing budget dollar for dollar.",
    howItWorks: [
      "The 43% DTI ceiling is the common qualified-mortgage threshold; many lenders prefer lower.",
      "Clearing a car loan can lift your buying power by tens of thousands.",
      "What you qualify for and what is comfortable are different numbers.",
      "For ready-made figures by income, see [[how much house you can afford on a $100K salary|/payments/how-much-house-can-i-afford-on-100k-salary]] and the other salaries from $40K to $300K.",
    ],
    example:
      "On $95,000 income with $600 of monthly debts and $60,000 down at 6.35%, most lenders would support a home price in the mid-$300,000s.",
    pros: ["Grounded in real lender criteria", "Shows the cost of existing debt", "Prevents wasted house-hunting"],
    cons: ["Uses estimated escrow costs", "Ignores HOA and maintenance", "Qualifying is not the same as affording"],
    faqs: [
      {
        q: "What debt-to-income ratio do mortgage lenders accept?",
        a: "Forty-three percent is the standard qualified-mortgage ceiling in the US. Many lenders prefer 36% or lower, and stronger applicants can occasionally exceed 43% with compensating factors.",
      },
      {
        q: "Does paying off a car loan help me buy a house?",
        a: "Significantly. Every $100 of monthly debt removed frees roughly $15,000–$17,000 of mortgage borrowing capacity at typical rates.",
      },
      {
        q: "How much should I actually spend on housing?",
        a: "A common guideline caps total housing costs at 28% of gross income, well below the 43% maximum, leaving room for savings and maintenance.",
      },
      {
        q: "How much house can I afford on my salary?",
        a: "See the ready-made tables for salaries from $40,000 to $300,000 — for example [[how much house you can afford on a $100K salary|/payments/how-much-house-can-i-afford-on-100k-salary]] — with home prices by down payment, other debts and mortgage rate.",
      },
    ],
    related: ["mortgage-calculator", "debt-to-income-calculator", "loan-calculator", "heloc-calculator", "life-insurance-calculator"],
    guides: ["first-time-buyer-mortgage-guide", "how-much-house-can-i-afford", "debt-to-income-ratio-explained"],
    updated: UPDATED,
    featured: true,
  },
  {
    slug: "debt-to-income-calculator",
    name: "Debt-to-Income Calculator",
    h1: "Debt-to-Income (DTI) Calculator",
    tagline: "The single ratio that decides most lending decisions.",
    description:
      "Calculate your front-end and back-end debt-to-income ratios and see how lenders will read your application.",
    category: "debt",
    keywords: ["debt to income calculator", "DTI calculator"],
    fields: [
      { id: "income", label: "Gross monthly income", type: "currency", min: 1000, max: 100000, step: 100, default: 7900 },
      { id: "housing", label: "Housing payment", type: "currency", min: 0, max: 30000, step: 50, default: 1950 },
      { id: "other", label: "Other monthly debts", type: "currency", min: 0, max: 30000, step: 50, default: 780 },
    ],
    compute: (v) => {
      const front = (v.housing / v.income) * 100;
      const back = ((v.housing + v.other) / v.income) * 100;
      const verdict =
        back <= 36 ? "Strong — most lenders approve" : back <= 43 ? "Acceptable — within QM limits" : "High — expect declines or repricing";
      return {
        metrics: [
          { label: "Back-end DTI", value: percent(back, 1), emphasis: true, hint: verdict },
          { label: "Front-end (housing) DTI", value: percent(front, 1) },
          { label: "Total monthly debt", value: currency2(v.housing + v.other) },
          { label: "Income left after debt", value: currency2(v.income - v.housing - v.other) },
          { label: "Room to 43% ceiling", value: currency2(Math.max((v.income * 0.43) - v.housing - v.other, 0)) },
        ],
        breakdown: [
          { name: "Housing", value: Math.round(v.housing) },
          { name: "Other debt", value: Math.round(v.other) },
          { name: "Remaining income", value: Math.round(Math.max(v.income - v.housing - v.other, 0)) },
        ],
        note: verdict,
      };
    },
    formula: "DTI = total monthly debt payments ÷ gross monthly income",
    formulaNote:
      "Front-end DTI counts housing only. Back-end DTI counts all recurring debt obligations and is the figure lenders underwrite on.",
    howItWorks: [
      "Only recurring debt payments count — utilities and groceries do not.",
      "Gross income is used, not take-home pay.",
      "Reducing balances helps less than reducing required monthly payments.",
    ],
    example:
      "With $7,900 gross monthly income, a $1,950 housing payment and $780 of other debts, back-end DTI is 34.6% — comfortably within lender limits.",
    pros: ["Fast diagnostic of borrowing capacity", "Identifies which debt to clear first", "Used by virtually every lender"],
    cons: ["Ignores assets and savings", "Gross income overstates affordability", "Does not reflect cost of living differences"],
    guides: ["debt-to-income-ratio-explained", "how-much-house-can-i-afford"],
    faqs: [
      {
        q: "What is a good debt-to-income ratio?",
        a: "Below 36% is considered strong. Up to 43% is generally acceptable for qualified mortgages, and above 50% severely limits borrowing options.",
      },
      {
        q: "Does rent count in DTI?",
        a: "Yes, when you are not buying. For a mortgage application the proposed new housing payment replaces your current rent in the calculation.",
      },
      {
        q: "How can I lower my DTI quickly?",
        a: "Pay off small instalment loans entirely — removing the monthly payment matters more than reducing a large balance — or increase documented income.",
      },
    ],
    related: ["affordability-calculator", "debt-payoff-calculator", "debt-consolidation-calculator", "mortgage-calculator"],
    updated: UPDATED,
  },
  {
    slug: "loan-comparison-calculator",
    name: "Loan Comparison Calculator",
    h1: "Loan Comparison Calculator",
    tagline: "Two offers, side by side, total cost revealed.",
    description:
      "Compare two loan offers with different rates, terms and fees to find which one genuinely costs less over its lifetime.",
    category: "loans",
    keywords: ["loan comparison calculator", "compare loan offers"],
    fields: [
      { id: "amount", label: "Loan amount", type: "currency", min: 1000, max: 1000000, step: 500, default: 40000 },
      { id: "rateA", label: "Offer A rate", type: "percent", min: 0, max: 30, step: 0.05, default: 7.5 },
      { id: "yearsA", label: "Offer A term", type: "years", min: 1, max: 30, step: 1, default: 5 },
      { id: "feeA", label: "Offer A fees", type: "currency", min: 0, max: 50000, step: 100, default: 0 },
      { id: "rateB", label: "Offer B rate", type: "percent", min: 0, max: 30, step: 0.05, default: 6.4 },
      { id: "yearsB", label: "Offer B term", type: "years", min: 1, max: 30, step: 1, default: 7 },
      { id: "feeB", label: "Offer B fees", type: "currency", min: 0, max: 50000, step: 100, default: 1200 },
    ],
    compute: (v) => {
      const a = totals(buildSchedule(v.amount, v.rateA, v.yearsA * 12));
      const b = totals(buildSchedule(v.amount, v.rateB, v.yearsB * 12));
      const costA = a.interest + v.feeA;
      const costB = b.interest + v.feeB;
      const winner = costA <= costB ? "A" : "B";
      return {
        metrics: [
          { label: `Cheapest overall`, value: `Offer ${winner}`, emphasis: true, hint: `Saves ${currency(Math.abs(costA - costB))}` },
          { label: "Offer A monthly", value: currency2(monthlyPayment(v.amount, v.rateA, v.yearsA * 12)) },
          { label: "Offer B monthly", value: currency2(monthlyPayment(v.amount, v.rateB, v.yearsB * 12)) },
          { label: "Offer A total cost", value: currency(costA) },
          { label: "Offer B total cost", value: currency(costB) },
        ],
        breakdown: [
          { name: "Offer A cost", value: Math.round(costA) },
          { name: "Offer B cost", value: Math.round(costB) },
        ],
        note: "Total cost includes interest plus fees. A lower monthly payment often signals a longer, more expensive loan.",
      };
    },
    formula: "Total cost = Σ interest + fees, for each offer",
    formulaNote: "Comparing monthly payments alone is the most common and most expensive borrower mistake.",
    howItWorks: [
      "Normalise the loan amount, then compare lifetime cost rather than payment.",
      "A lower rate over a longer term frequently costs more in total.",
      "Factor in early repayment charges if you may exit early.",
    ],
    example:
      "On $40,000, Offer A at 7.5% over 5 years costs about $8,100 in interest. Offer B at 6.4% over 7 years costs about $9,900 plus $1,200 of fees — despite the lower rate.",
    pros: ["Exposes the true cost of longer terms", "Includes fees", "Simple, decision-ready output"],
    cons: ["Assumes both loans run full term", "Ignores rate variability", "Does not price optional insurance"],
    faqs: [
      {
        q: "Should I choose the loan with the lowest monthly payment?",
        a: "Not automatically. A lower payment usually means a longer term, which increases total interest. Compare lifetime cost first, then check the payment fits your budget.",
      },
      {
        q: "How do I compare loans with different terms?",
        a: "Compare total interest plus fees for each. If you intend to repay early, also compare the balance and interest paid at your expected exit date.",
      },
      {
        q: "Do multiple loan applications hurt my credit?",
        a: "Rate shopping within a short window is typically treated as a single inquiry by major scoring models, so comparing offers promptly is safe.",
      },
    ],
    related: ["apr-calculator", "loan-calculator", "refinancing-calculator", "personal-loan-calculator"],
    guides: ["apr-vs-interest-rate", "how-to-get-a-personal-loan", "credit-score-and-borrowing-costs", "15-vs-30-year-mortgage"],
    updated: UPDATED,
  },
  {
    slug: "refinancing-calculator",
    name: "Refinance Calculator",
    h1: "Refinance Calculator",
    tagline: "Break-even point, monthly saving and lifetime impact.",
    description:
      "Work out whether refinancing is worth it: monthly saving, closing costs, break-even month and total lifetime interest change.",
    category: "mortgage",
    keywords: ["refinance calculator", "mortgage refinance break even"],
    fields: [
      { id: "balance", label: "Current balance", type: "currency", min: 10000, max: 2000000, step: 1000, default: 310000 },
      { id: "currentRate", label: "Current rate", type: "percent", min: 0, max: 20, step: 0.05, default: 7.4 },
      { id: "remaining", label: "Years remaining", type: "years", min: 1, max: 40, step: 1, default: 26 },
      { id: "newRate", label: "New rate", type: "percent", min: 0, max: 20, step: 0.05, default: 6.05 },
      { id: "newYears", label: "New term", type: "years", min: 5, max: 40, step: 5, default: 30 },
      { id: "costs", label: "Closing costs", type: "currency", min: 0, max: 60000, step: 250, default: 6200 },
    ],
    compute: (v) => {
      const oldPay = monthlyPayment(v.balance, v.currentRate, v.remaining * 12);
      const newPay = monthlyPayment(v.balance + v.costs, v.newRate, v.newYears * 12);
      const saving = oldPay - newPay;
      const oldT = totals(buildSchedule(v.balance, v.currentRate, v.remaining * 12));
      const newSchedule = buildSchedule(v.balance + v.costs, v.newRate, v.newYears * 12);
      const newT = totals(newSchedule);
      const breakEven = saving > 0 ? Math.ceil(v.costs / saving) : 0;
      return {
        metrics: [
          { label: "Monthly saving", value: currency2(saving), emphasis: true },
          { label: "Break-even", value: breakEven ? `${breakEven} months` : "No monthly saving" },
          { label: "New monthly payment", value: currency2(newPay) },
          { label: "Lifetime interest change", value: `${newT.interest - oldT.interest >= 0 ? "+" : "−"}${currency(Math.abs(newT.interest - oldT.interest))}` },
          { label: "Closing costs", value: currency(v.costs) },
        ],
        schedule: newSchedule,
        breakdown: [
          { name: "Interest — keep current", value: Math.round(oldT.interest) },
          { name: "Interest — refinance", value: Math.round(newT.interest) },
        ],
        note:
          newT.interest > oldT.interest
            ? "You save monthly but pay more interest overall because the term resets. Refinance to a shorter term to avoid this."
            : "Refinancing reduces both your payment and your total lifetime interest.",
      };
    },
    formula: "Break-even months = closing costs ÷ monthly saving",
    formulaNote:
      "If you sell or refinance again before break-even, the refinance loses money regardless of the lower rate.",
    howItWorks: [
      "Resetting to a new 30-year term lowers the payment but restarts the interest-heavy phase.",
      "Rolling closing costs into the balance increases the principal you pay interest on.",
      "A rate drop of 0.75–1.00 point is a common rule of thumb for it being worthwhile.",
    ],
    example:
      "Refinancing a $310,000 balance from 7.4% to 6.05% with $6,200 of costs saves around $370 a month and breaks even in roughly 17 months.",
    pros: ["Lower payment improves cash flow", "Can shorten the term at similar cost", "Option to remove PMI as equity grows"],
    cons: ["Closing costs are real and immediate", "Term resets extend interest", "Requires re-qualifying"],
    guides: ["mortgage-refinance-break-even"],
    faqs: [
      {
        q: "When is refinancing worth it?",
        a: "When you will keep the loan well beyond the break-even month — closing costs divided by monthly saving — and the new term does not materially increase lifetime interest.",
      },
      {
        q: "Does refinancing restart my mortgage?",
        a: "Yes, unless you choose a shorter term. A new 30-year loan on year-five equity puts you back in the interest-heavy early phase of amortization.",
      },
      {
        q: "How much of a rate drop justifies refinancing?",
        a: "Traditionally 0.75 to 1.00 percentage points, but the honest test is your personal break-even period against how long you plan to stay.",
      },
    ],
    related: ["mortgage-calculator", "extra-payment-calculator", "apr-calculator", "loan-comparison-calculator"],
    updated: UPDATED,
    featured: true,
    trending: true,
  },
  {
    slug: "early-payoff-calculator",
    name: "Early Payoff Calculator",
    h1: "Early Loan Payoff Calculator",
    tagline: "Set a target payoff date and see the payment required.",
    description:
      "Choose how quickly you want to be debt free and see the monthly payment required, plus the interest you avoid by finishing early.",
    category: "loans",
    keywords: ["early payoff calculator", "pay off loan early"],
    fields: [
      { id: "balance", label: "Current balance", type: "currency", min: 500, max: 1000000, step: 500, default: 18500 },
      { id: "rate", label: "Interest rate", type: "percent", min: 0, max: 35, step: 0.05, default: 9.4 },
      { id: "originalYears", label: "Years remaining on schedule", type: "years", min: 1, max: 30, step: 1, default: 6 },
      { id: "targetYears", label: "Target payoff in", type: "years", min: 1, max: 30, step: 1, default: 3 },
    ],
    compute: (v) => {
      const target = Math.min(v.targetYears, v.originalYears) * 12;
      const origMonths = v.originalYears * 12;
      const origPay = monthlyPayment(v.balance, v.rate, origMonths);
      const newPay = monthlyPayment(v.balance, v.rate, target);
      const origT = totals(buildSchedule(v.balance, v.rate, origMonths));
      const schedule = buildSchedule(v.balance, v.rate, target);
      const newT = totals(schedule);
      return {
        metrics: [
          { label: "Required monthly payment", value: currency2(newPay), emphasis: true },
          { label: "Extra vs current payment", value: currency2(Math.max(newPay - origPay, 0)) },
          { label: "Interest saved", value: currency(origT.interest - newT.interest) },
          { label: "Months saved", value: `${origMonths - target}` },
          { label: "Total interest paid", value: currency(newT.interest) },
        ],
        schedule,
        breakdown: [
          { name: "Interest saved", value: Math.round(origT.interest - newT.interest) },
          { name: "Interest still paid", value: Math.round(newT.interest) },
        ],
      };
    },
    formula: "M = P · r / (1 − (1 + r)^−n_target)",
    formulaNote: "Solve the amortization formula for the payment given your chosen shorter term.",
    howItWorks: [
      "Shortening a term raises the payment less than proportionally, because less interest accrues.",
      "Check for prepayment penalties before committing to an aggressive plan.",
      "Keep an emergency fund — illiquidity is the main risk of fast payoff.",
    ],
    example:
      "Clearing an $18,500 balance at 9.4% in 3 years instead of 6 raises the payment from about $338 to $592 but saves roughly $2,500 in interest.",
    pros: ["Guaranteed return equal to your interest rate", "Frees future cash flow", "Improves DTI for future borrowing"],
    cons: ["Higher committed monthly outlay", "Reduces liquidity", "Possible prepayment penalties"],
    guides: ["extra-mortgage-payments-savings"],
    faqs: [
      {
        q: "Is there a penalty for paying off a loan early?",
        a: "Some mortgages and personal loans carry early repayment charges, typically in the first few years. Check your agreement's prepayment clause before overpaying.",
      },
      {
        q: "Does paying off a loan early hurt my credit score?",
        a: "It can cause a small temporary dip by closing an active account, but the improvement in utilisation and debt-to-income generally outweighs it.",
      },
      {
        q: "Which debt should I clear first?",
        a: "Mathematically, the highest interest rate. Behaviourally, the smallest balance. Either works — the avalanche method saves more money.",
      },
    ],
    related: ["extra-payment-calculator", "debt-payoff-calculator", "loan-calculator", "auto-loan-calculator"],
    updated: UPDATED,
  },
  {
    slug: "balloon-payment-calculator",
    name: "Balloon Payment Calculator",
    h1: "Balloon Payment Calculator",
    tagline: "Lower payments now, one large lump sum at the end.",
    description:
      "Calculate the monthly payment and final balloon amount on a loan that is not fully amortized over its term.",
    category: "business",
    keywords: ["balloon payment calculator", "balloon loan calculator"],
    fields: [
      { id: "amount", label: "Loan amount", type: "currency", min: 5000, max: 2000000, step: 1000, default: 120000 },
      { id: "rate", label: "Interest rate", type: "percent", min: 0, max: 25, step: 0.05, default: 8.25 },
      { id: "years", label: "Balloon term", type: "years", min: 1, max: 15, step: 1, default: 5 },
      { id: "amortYears", label: "Amortization schedule", type: "years", min: 5, max: 40, step: 1, default: 25 },
    ],
    compute: (v) => {
      const amortMonths = Math.max(v.amortYears, v.years) * 12;
      const balloonMonths = v.years * 12;
      const pay = monthlyPayment(v.amount, v.rate, amortMonths);
      const schedule = buildSchedule(v.amount, v.rate, amortMonths).slice(0, balloonMonths);
      const balloon = schedule.length ? schedule[schedule.length - 1]!.balance : v.amount;
      const t = totals(schedule);
      const fullPay = monthlyPayment(v.amount, v.rate, balloonMonths);
      return {
        metrics: [
          { label: "Monthly payment", value: currency2(pay), emphasis: true },
          { label: "Balloon due at end", value: currency(balloon) },
          { label: "Saving vs full amortization", value: currency2(fullPay - pay), hint: "Per month" },
          { label: "Interest paid before balloon", value: currency(t.interest) },
          { label: "Principal repaid", value: currency(v.amount - balloon) },
        ],
        schedule,
        breakdown: [
          { name: "Principal repaid", value: Math.round(v.amount - balloon) },
          { name: "Balloon outstanding", value: Math.round(balloon) },
        ],
        note: "You must refinance, sell the asset or repay the balloon in cash at the end of the term.",
      };
    },
    formula: "Balloon = P(1+r)^n − M[((1+r)^n − 1)/r]",
    formulaNote:
      "Payments are calculated on a long amortization schedule but the loan matures early, leaving the remaining balance due.",
    howItWorks: [
      "Common in commercial real estate and equipment finance.",
      "The refinancing risk sits entirely with the borrower at maturity.",
      "Rising rates at maturity can make refinancing unaffordable.",
    ],
    example:
      "A $120,000 loan at 8.25% amortized over 25 years but maturing in 5 leaves a balloon near $111,000 due at the end.",
    pros: ["Materially lower monthly payments", "Frees cash flow for growth", "Suits assets you plan to sell before maturity"],
    cons: ["Large lump sum risk", "Refinancing is not guaranteed", "Little principal is repaid"],
    faqs: [
      {
        q: "What happens if I cannot pay the balloon?",
        a: "You must refinance, sell the asset, or default. Lenders are not obliged to refinance, which makes balloon structures risky if credit conditions tighten.",
      },
      {
        q: "Why do lenders use balloon payments?",
        a: "They limit the lender's interest-rate exposure to a short window while still offering the borrower a low payment based on a long amortization schedule.",
      },
      {
        q: "Are balloon loans available to consumers?",
        a: "Rarely for mortgages after post-2008 regulation, but they remain common in commercial property, equipment finance and some vehicle contracts.",
      },
    ],
    related: ["business-loan-calculator", "refinancing-calculator", "loan-calculator", "heloc-calculator"],
    guides: ["how-to-calculate-loan-payment", "how-loan-interest-works", "what-is-a-heloc"],
    updated: UPDATED,
  },
  {
    slug: "heloc-calculator",
    name: "HELOC Calculator",
    h1: "HELOC Calculator",
    tagline: "How much equity can you borrow, and what does it cost?",
    description:
      "Estimate your available home equity line of credit, the interest-only draw payment and the repayment cost once the draw period ends.",
    category: "mortgage",
    keywords: ["heloc calculator", "home equity line of credit calculator"],
    fields: [
      { id: "value", label: "Home value", type: "currency", min: 50000, max: 5000000, step: 5000, default: 520000 },
      { id: "mortgage", label: "Mortgage balance", type: "currency", min: 0, max: 4000000, step: 1000, default: 295000 },
      { id: "ltv", label: "Max combined LTV", type: "percent", min: 50, max: 95, step: 1, default: 85 },
      { id: "rate", label: "HELOC rate", type: "percent", min: 1, max: 20, step: 0.05, default: 7.65 },
      { id: "draw", label: "Amount drawn", type: "currency", min: 0, max: 1000000, step: 1000, default: 60000 },
      { id: "repayYears", label: "Repayment period", type: "years", min: 5, max: 25, step: 1, default: 15 },
    ],
    compute: (v) => {
      const maxCredit = Math.max(v.value * (v.ltv / 100) - v.mortgage, 0);
      const drawn = Math.min(v.draw, maxCredit);
      const interestOnly = (drawn * v.rate) / 100 / 12;
      const months = v.repayYears * 12;
      const repay = monthlyPayment(drawn, v.rate, months);
      const schedule = buildSchedule(drawn, v.rate, months);
      const t = totals(schedule);
      return {
        metrics: [
          { label: "Available credit line", value: currency(maxCredit), emphasis: true },
          { label: "Interest-only payment (draw period)", value: currency2(interestOnly) },
          { label: "Payment after draw period", value: currency2(repay) },
          { label: "Current home equity", value: currency(Math.max(v.value - v.mortgage, 0)) },
          { label: "Interest over repayment period", value: currency(t.interest) },
        ],
        schedule,
        breakdown: [
          { name: "Mortgage", value: Math.round(v.mortgage) },
          { name: "HELOC drawn", value: Math.round(drawn) },
          { name: "Remaining equity", value: Math.round(Math.max(v.value - v.mortgage - drawn, 0)) },
        ],
        note: "Payments typically jump sharply when the interest-only draw period ends and principal repayment begins.",
      };
    },
    formula: "Available credit = (home value × max CLTV) − mortgage balance",
    formulaNote:
      "Most lenders cap combined loan-to-value at 80–90%. HELOC rates are usually variable and tied to a benchmark.",
    howItWorks: [
      "A draw period of roughly 10 years allows interest-only payments.",
      "The repayment period then amortizes the balance, often doubling the payment.",
      "Your home secures the line, so default risk is severe.",
      "For ready-made figures, see the [[HELOC payment on $50K|/payments/heloc-payment-on-50k]] or [[$100K|/payments/heloc-payment-on-100k]] tables, with home equity loan payments by term.",
    ],
    example:
      "On a $520,000 home with a $295,000 mortgage and an 85% CLTV cap, about $147,000 of credit is available. Drawing $60,000 at 7.65% costs about $383 a month interest-only.",
    pros: ["Draw only what you need", "Rates below unsecured credit", "Interest may be deductible for home improvements"],
    cons: ["Variable rates can rise sharply", "Payment shock after the draw period", "Your home is collateral"],
    faqs: [
      {
        q: "How much can I borrow with a HELOC?",
        a: "Typically up to 80–90% of your home's value minus the outstanding mortgage. Lender caps, credit score and income all affect the final line size.",
      },
      {
        q: "Is HELOC interest tax deductible?",
        a: "In the US, interest is generally deductible only when the funds are used to buy, build or substantially improve the home securing the loan. Confirm with a tax adviser.",
      },
      {
        q: "What is payment shock on a HELOC?",
        a: "When the interest-only draw period ends, the balance must amortize over the remaining term. Payments commonly double or more overnight.",
      },
    ],
    related: ["mortgage-calculator", "refinancing-calculator", "affordability-calculator", "debt-consolidation-calculator"],
    updated: UPDATED,
    guides: ["what-is-a-heloc"],
  },
  {
    slug: "amortization-calculator",
    name: "Amortization Calculator",
    h1: "Amortization Calculator & Schedule",
    tagline: "Full month-by-month amortization schedule with yearly totals and CSV export.",
    description:
      "Free amortization calculator: build a full amortization schedule for any fixed-rate loan or mortgage, with principal vs interest each month and CSV export.",
    category: "loans",
    keywords: [
      "amortization calculator",
      "amortization schedule",
      "loan amortization calculator",
      "mortgage amortization calculator",
      "amortization schedule with extra payments",
    ],
    fields: [
      { id: "amount", label: "Loan amount", type: "currency", min: 1000, max: 3000000, step: 1000, default: 250000 },
      { id: "rate", label: "Interest rate", type: "percent", min: 0, max: 30, step: 0.05, default: 6.5 },
      { id: "years", label: "Term", type: "years", min: 1, max: 40, step: 1, default: 30 },
      { id: "extra", label: "Extra monthly principal", type: "currency", min: 0, max: 10000, step: 25, default: 0 },
    ],
    compute: (v) => {
      const months = v.years * 12;
      const schedule = buildSchedule(v.amount, v.rate, months, v.extra);
      const base = v.extra > 0 ? buildSchedule(v.amount, v.rate, months) : schedule;
      const t = totals(schedule);
      const tb = totals(base);
      const firstYear = schedule.slice(0, 12);
      const crossover = schedule.findIndex((r) => r.principal > r.interest) + 1;
      const pay = monthlyPayment(v.amount, v.rate, months) + v.extra;
      return {
        metrics: [
          { label: "Monthly payment", value: currency2(pay), emphasis: true },
          { label: "Total interest", value: currency(t.interest) },
          {
            label: "Payoff time",
            value: `${Math.floor(schedule.length / 12)}y ${schedule.length % 12}m`,
            ...(v.extra > 0 ? { hint: `${months - schedule.length} months sooner than scheduled` } : {}),
          },
          {
            label: "First-year interest vs principal",
            value: `${currency(totals(firstYear).interest)} / ${currency(totals(firstYear).principal)}`,
          },
          {
            label: "Principal exceeds interest from",
            value: crossover > 0 ? `Payment ${crossover}` : "—",
          },
          ...(v.extra > 0 ? [{ label: "Interest saved by extra payments", value: currency(tb.interest - t.interest) }] : []),
        ],
        schedule,
        breakdown: [
          { name: "Principal", value: Math.round(v.amount) },
          { name: "Interest", value: Math.round(t.interest) },
        ],
      };
    },
    formula: "M = P·r / (1 − (1 + r)^−n);  interestₖ = balanceₖ₋₁ × r;  principalₖ = M − interestₖ",
    formulaNote:
      "Each row of the schedule charges one month of interest on the previous balance; the rest of the payment reduces [[principal|/glossary/principal]]. Extra principal is applied in full every month.",
    howItWorks: [
      "The payment is fixed, but its split changes every month as the balance falls.",
      "Early payments are mostly interest; the crossover point is when principal overtakes interest.",
      "Extra principal payments skip the end of the schedule, which is where the savings come from.",
      "Use the Schedule tab or export to CSV for the full month-by-month [[amortization|/glossary/amortization]] table.",
    ],
    example:
      "A $250,000 loan at 6.5% over 30 years costs $1,580.17 a month. In year one you pay $16,167.73 of interest and only $2,794.31 of principal; principal does not exceed interest until payment 233. Total interest over the full term is $318,861.",
    pros: [
      "Shows exactly how much of every payment builds equity.",
      "Reveals the effect of extra payments month by month.",
      "Exportable schedule for budgeting or tax records.",
    ],
    cons: [
      "Assumes a fixed rate; adjustable-rate loans re-amortize when the rate changes.",
      "Excludes taxes, insurance and escrow.",
      "Lenders may round each payment slightly differently.",
    ],
    faqs: [
      {
        q: "What is an amortization schedule?",
        a: "A table showing every payment over the life of a loan, split into interest and principal, with the remaining balance after each payment.",
      },
      {
        q: "Why is most of my early payment interest?",
        a: "Interest is charged on the outstanding balance, which is largest at the start. Read [[how loan interest works|/guides/how-loan-interest-works]] for the full explanation.",
      },
      {
        q: "How do extra payments change the schedule?",
        a: "Extra principal lowers the balance immediately, so every later interest charge is smaller and the loan ends sooner. See [[how extra mortgage payments shorten your loan|/guides/extra-mortgage-payments-savings]].",
      },
    ],
    related: ["loan-calculator", "mortgage-calculator", "extra-payment-calculator", "early-payoff-calculator"],
    guides: ["how-to-calculate-loan-payment", "how-loan-interest-works"],
    updated: "2026-11-19",
    trending: true,
  },
  {
    slug: "pmi-calculator",
    name: "PMI Calculator",
    h1: "PMI Calculator: Cost and When It Ends",
    tagline: "Monthly private mortgage insurance and the month it can be removed.",
    description:
      "Free PMI calculator: estimate private mortgage insurance on a conventional loan, the month you reach 80% and 78% loan-to-value, and your total PMI cost.",
    category: "mortgage",
    keywords: [
      "PMI calculator",
      "private mortgage insurance calculator",
      "how to remove PMI",
      "when does PMI go away",
      "PMI cost",
    ],
    fields: [
      { id: "price", label: "Home price", type: "currency", min: 50000, max: 3000000, step: 5000, default: 400000 },
      { id: "down", label: "Down payment", type: "percent", min: 3, max: 19.5, step: 0.5, default: 10 },
      { id: "rate", label: "Interest rate", type: "percent", min: 1, max: 15, step: 0.05, default: 6.75 },
      { id: "years", label: "Term", type: "years", min: 10, max: 30, step: 5, default: 30 },
      {
        id: "pmiRate",
        label: "PMI rate (yearly)",
        type: "percent",
        min: 0.1,
        max: 2,
        step: 0.05,
        default: 0.5,
        help: "Quoted by your lender; depends mainly on credit score and down payment.",
      },
      { id: "extra", label: "Extra monthly principal", type: "currency", min: 0, max: 5000, step: 25, default: 0 },
    ],
    compute: (v) => {
      const loan = v.price * (1 - v.down / 100);
      const months = v.years * 12;
      const schedule = buildSchedule(loan, v.rate, months, v.extra);
      const scheduled = buildSchedule(loan, v.rate, months);
      const pmiMonthly = (loan * v.pmiRate) / 100 / 12;
      const reach = (rows: AmortRow[], ltv: number) => rows.findIndex((r) => r.balance <= v.price * ltv) + 1;
      const request80 = reach(schedule, 0.8);
      const auto78 = reach(scheduled, 0.78);
      const fmt = (m: number) => `${Math.floor(m / 12)}y ${m % 12}m`;
      const pi = monthlyPayment(loan, v.rate, months);
      return {
        metrics: [
          { label: "Monthly PMI", value: currency2(pmiMonthly), emphasis: true, hint: `${percent((loan / v.price) * 100, 1)} starting loan-to-value` },
          { label: "Payment with PMI", value: currency2(pi + v.extra + pmiMonthly), hint: "Principal, interest and PMI — taxes and insurance excluded" },
          { label: "Request removal at 80% LTV", value: request80 > 0 ? `Month ${request80} (${fmt(request80)})` : "—" },
          { label: "Automatic removal at 78% LTV", value: auto78 > 0 ? `Month ${auto78} (${fmt(auto78)})` : "—", hint: "Based on the original amortization schedule" },
          { label: "PMI paid until 80% request", value: request80 > 0 ? currency(pmiMonthly * request80) : "—" },
          { label: "PMI paid until automatic removal", value: auto78 > 0 ? currency(pmiMonthly * auto78) : "—" },
        ],
        schedule,
        breakdown: [
          { name: "Principal & interest", value: Math.round(pi + v.extra) },
          { name: "PMI", value: Math.round(pmiMonthly) },
        ],
        note: "Uses the original home value. Under the Homeowners Protection Act you can ask to cancel PMI at 80% of the original value if you are current and meet lender conditions; it ends automatically at 78% on schedule. A new appraisal after appreciation may let you remove it sooner.",
      };
    },
    formula: "Monthly PMI = loan × PMI rate ÷ 12;  remove at balance ≤ 80% (request) or 78% (automatic) of original value",
    formulaNote:
      "PMI applies to conventional loans with less than 20% down. The 78% automatic termination follows the original amortization schedule, so extra payments only bring forward the 80% request date.",
    howItWorks: [
      "[[PMI|/glossary/pmi]] protects the lender, not you, when your [[down payment|/glossary/down-payment]] is under 20%.",
      "Annual PMI rates typically fall between about 0.3% and 1.5% of the loan, depending on credit score and [[loan-to-value|/glossary/loan-to-value]].",
      "Extra principal reaches the 80% threshold sooner, so you can request removal earlier.",
      "PMI rules here apply to conventional loans; FHA loans use mortgage insurance premiums with different rules.",
    ],
    example:
      "A $400,000 home with 10% down borrows $360,000. At 6.75% for 30 years and a 0.5% PMI rate, PMI costs $150 a month. The balance reaches 80% of the original value in month 98 and 78% in month 112 — about $14,700 of PMI before a request, or $16,800 until it ends automatically. Paying $200 a month extra moves the 80% date to month 66.",
    pros: [
      "Lets you buy with as little as 3–5% down instead of waiting to save 20%.",
      "Temporary: it ends once you build enough equity.",
      "Often cheaper over time than FHA mortgage insurance for strong-credit borrowers.",
    ],
    cons: [
      "Pure cost to you — it protects the lender.",
      "Removal on request needs a good payment history and may need an appraisal.",
      "Higher rates for lower credit scores and smaller down payments.",
    ],
    faqs: [
      {
        q: "When does PMI go away?",
        a: "You can request cancellation once your balance is scheduled to reach 80% of the home's original value, and it ends automatically at 78% if you are current on payments.",
      },
      {
        q: "How much is PMI per month?",
        a: "Typically about 0.3%–1.5% of the loan per year. On a $360,000 loan at 0.5%, that is $150 a month.",
      },
      {
        q: "Can I remove PMI if my home value goes up?",
        a: "Often yes. Many lenders allow removal based on a new appraisal once you reach 75–80% loan-to-value, usually after a minimum seasoning period. Ask your loan servicer for its rules.",
      },
      {
        q: "Is PMI worth it?",
        a: "It can be, if waiting to save 20% means missing out on years of equity or paying more rent. Compare total PMI against those costs and read our [[first-time buyer guide|/guides/first-time-buyer-mortgage-guide]].",
      },
    ],
    related: ["mortgage-calculator", "affordability-calculator", "fha-loan-calculator", "extra-payment-calculator"],
    guides: ["how-to-get-rid-of-pmi", "first-time-buyer-mortgage-guide", "how-much-house-can-i-afford"],
    updated: "2026-11-19",
    trending: true,
  },
  {
    slug: "fha-loan-calculator",
    name: "FHA Loan Calculator",
    h1: "FHA Loan Calculator with MIP",
    tagline: "FHA payment including upfront and annual mortgage insurance premiums.",
    description:
      "Free FHA loan calculator: estimate your FHA payment with the 1.75% upfront MIP, annual MIP, property tax and insurance, and see how long MIP lasts.",
    category: "mortgage",
    keywords: ["FHA loan calculator", "FHA mortgage calculator", "FHA MIP calculator", "FHA payment calculator", "FHA mortgage insurance"],
    fields: [
      { id: "price", label: "Home price", type: "currency", min: 50000, max: 1500000, step: 5000, default: 350000 },
      { id: "down", label: "Down payment", type: "percent", min: 3.5, max: 30, step: 0.5, default: 3.5 },
      { id: "rate", label: "Interest rate", type: "percent", min: 1, max: 15, step: 0.05, default: 6.5 },
      { id: "years", label: "Term", type: "years", min: 15, max: 30, step: 15, default: 30 },
      { id: "tax", label: "Property tax (yearly)", type: "percent", min: 0, max: 5, step: 0.05, default: 1.1 },
      { id: "insurance", label: "Home insurance (yearly)", type: "currency", min: 0, max: 12000, step: 100, default: 1600 },
    ],
    compute: (v) => {
      const base = v.price * (1 - v.down / 100);
      const ltv = (base / v.price) * 100;
      const upfront = base * 0.0175;
      const loan = base + upfront;
      const months = v.years * 12;
      const longTerm = v.years > 15;
      const annualRate = longTerm ? (ltv > 95 ? 0.55 : 0.5) : ltv > 90 ? 0.4 : 0.15;
      const mip = (base * annualRate) / 100 / 12;
      const pi = monthlyPayment(loan, v.rate, months);
      const taxM = (v.price * v.tax) / 100 / 12;
      const insM = v.insurance / 12;
      const schedule = buildSchedule(loan, v.rate, months);
      return {
        metrics: [
          { label: "Total monthly payment", value: currency2(pi + mip + taxM + insM), emphasis: true },
          { label: "Principal & interest", value: currency2(pi), hint: `Loan ${currency(loan)} incl. upfront MIP` },
          { label: "Monthly MIP", value: currency2(mip), hint: `${annualRate.toFixed(2)}% annual MIP` },
          { label: "Upfront MIP (financed)", value: currency(upfront) },
          { label: "MIP lasts", value: ltv > 90 ? "Life of the loan" : "11 years" },
          { label: "Taxes + insurance", value: currency2(taxM + insM) },
        ],
        schedule,
        breakdown: [
          { name: "Principal & interest", value: Math.round(pi) },
          { name: "MIP", value: Math.round(mip) },
          { name: "Property tax", value: Math.round(taxM) },
          { name: "Insurance", value: Math.round(insM) },
        ],
        note: "Annual MIP rates shown apply to base loans up to $726,200 under the FHA premium schedule in effect since March 2023. MIP is estimated on the starting balance; your servicer recalculates it yearly on the declining balance.",
      };
    },
    formula: "Loan = base loan × 1.0175;  monthly MIP = base loan × annual MIP rate ÷ 12",
    formulaNote:
      "The 1.75% upfront premium is usually financed into the loan. For terms over 15 years, annual MIP is 0.55% with less than 5% down and 0.50% with 5% or more; with 10% or more down, MIP ends after 11 years instead of lasting the life of the loan.",
    howItWorks: [
      "FHA loans allow 3.5% down with a credit score of 580 or higher.",
      "Two premiums apply: 1.75% upfront and an annual premium paid monthly.",
      "Putting at least 10% down limits annual MIP to 11 years.",
      "Many borrowers later [[refinance|/glossary/refinancing]] into a conventional loan to drop MIP once they reach 20% equity.",
    ],
    example:
      "A $350,000 home with 3.5% down has a base loan of $337,750. The $5,910.63 upfront MIP is financed, for a loan of $343,660.63. At 6.5% over 30 years, principal and interest is $2,172.17, plus about $154.80 a month of annual MIP at 0.55%.",
    pros: [
      "Low 3.5% down payment and flexible credit requirements.",
      "Rates are often competitive with conventional loans for lower credit scores.",
      "Upfront premium can be financed rather than paid in cash.",
    ],
    cons: [
      "With under 10% down, annual MIP lasts for the life of the loan.",
      "Loan limits cap how much you can borrow in each county.",
      "Total insurance cost can exceed conventional PMI for strong-credit borrowers.",
    ],
    faqs: [
      {
        q: "How much is FHA mortgage insurance?",
        a: "An upfront premium of 1.75% of the base loan plus an annual premium — 0.50% or 0.55% for most 30-year loans up to $726,200 — divided into monthly payments.",
      },
      {
        q: "Can you remove MIP from an FHA loan?",
        a: "If you put at least 10% down, MIP ends after 11 years. Otherwise it lasts the life of the loan, and the usual way to drop it is refinancing into a conventional loan.",
      },
      {
        q: "What credit score do you need for an FHA loan?",
        a: "FHA guidelines allow 3.5% down with a score of 580 or higher, and 10% down for scores from 500 to 579. Lenders may set higher minimums.",
      },
      {
        q: "FHA or conventional with PMI?",
        a: "Compare both. Strong-credit borrowers often pay less with conventional PMI, which can be removed; FHA can be cheaper with lower scores. Model the conventional side in our [[PMI calculator|/calculators/pmi-calculator]].",
      },
    ],
    related: ["pmi-calculator", "mortgage-calculator", "va-loan-calculator", "affordability-calculator"],
    guides: ["first-time-buyer-mortgage-guide", "how-much-house-can-i-afford"],
    updated: "2026-11-19",
  },
  {
    slug: "va-loan-calculator",
    name: "VA Loan Calculator",
    h1: "VA Loan Calculator with Funding Fee",
    tagline: "VA mortgage payment with the funding fee and no monthly mortgage insurance.",
    description:
      "Free VA loan calculator: estimate your VA mortgage payment and funding fee for first or subsequent use, with property tax and insurance and no PMI.",
    category: "mortgage",
    keywords: ["VA loan calculator", "VA mortgage calculator", "VA funding fee calculator", "VA home loan calculator", "VA loan payment"],
    fields: [
      { id: "price", label: "Home price", type: "currency", min: 50000, max: 2000000, step: 5000, default: 400000 },
      { id: "down", label: "Down payment", type: "percent", min: 0, max: 30, step: 0.5, default: 0 },
      { id: "rate", label: "Interest rate", type: "percent", min: 1, max: 15, step: 0.05, default: 6.25 },
      { id: "years", label: "Term", type: "years", min: 15, max: 30, step: 15, default: 30 },
      { id: "vaUse", label: "VA loan use (1 = first, 2 = subsequent)", type: "number", min: 1, max: 2, step: 1, default: 1 },
      { id: "exempt", label: "Funding fee exempt (1 = yes, 0 = no)", type: "number", min: 0, max: 1, step: 1, default: 0, help: "Veterans receiving VA disability compensation are generally exempt." },
      { id: "tax", label: "Property tax (yearly)", type: "percent", min: 0, max: 5, step: 0.05, default: 1.1 },
      { id: "insurance", label: "Home insurance (yearly)", type: "currency", min: 0, max: 12000, step: 100, default: 1600 },
    ],
    compute: (v) => {
      const base = v.price * (1 - v.down / 100);
      const feeRate = v.exempt >= 1 ? 0 : v.down >= 10 ? 1.25 : v.down >= 5 ? 1.5 : v.vaUse >= 2 ? 3.3 : 2.15;
      const fee = (base * feeRate) / 100;
      const loan = base + fee;
      const months = v.years * 12;
      const pi = monthlyPayment(loan, v.rate, months);
      const taxM = (v.price * v.tax) / 100 / 12;
      const insM = v.insurance / 12;
      const schedule = buildSchedule(loan, v.rate, months);
      return {
        metrics: [
          { label: "Total monthly payment", value: currency2(pi + taxM + insM), emphasis: true },
          { label: "Principal & interest", value: currency2(pi) },
          { label: "VA funding fee", value: currency(fee), hint: `${feeRate.toFixed(2)}% of the base loan, financed` },
          { label: "Total loan amount", value: currency(loan) },
          { label: "Monthly mortgage insurance", value: "None" },
          { label: "Taxes + insurance", value: currency2(taxM + insM) },
        ],
        schedule,
        breakdown: [
          { name: "Principal & interest", value: Math.round(pi) },
          { name: "Property tax", value: Math.round(taxM) },
          { name: "Insurance", value: Math.round(insM) },
        ],
        note: "Funding fee rates follow the VA purchase-loan schedule effective April 7, 2023: 2.15% (first use) or 3.3% (subsequent use) with under 5% down, 1.5% with 5–9.99% down and 1.25% with 10% or more.",
      };
    },
    formula: "Loan = base loan × (1 + funding fee %);  payment = standard amortization on the total loan",
    formulaNote:
      "VA loans have no monthly mortgage insurance. Instead, a one-time funding fee — usually financed — depends on your down payment and whether you have used the benefit before.",
    howItWorks: [
      "Eligible veterans, service members and some surviving spouses can buy with 0% down.",
      "There is no [[PMI|/glossary/pmi]]; the funding fee replaces it.",
      "Veterans receiving VA disability compensation are generally exempt from the fee.",
      "Lenders still check credit and [[residual income|/guides/debt-to-income-ratio-explained]] before approving.",
    ],
    example:
      "A $400,000 home with 0% down on first use carries a 2.15% funding fee of $8,600, for a total loan of $408,600. At 6.25% over 30 years, principal and interest is $2,515.82 a month — with no mortgage insurance on top.",
    pros: [
      "No down payment required for eligible borrowers.",
      "No monthly mortgage insurance.",
      "Competitive rates and limits on certain closing costs.",
    ],
    cons: [
      "Funding fee adds 1.25%–3.3% to the loan unless you are exempt.",
      "Only for eligible service members, veterans and qualifying spouses.",
      "The home must be your primary residence and meet VA property requirements.",
    ],
    faqs: [
      {
        q: "How much is the VA funding fee?",
        a: "For purchase loans: 2.15% on first use or 3.3% on subsequent use with less than 5% down, 1.5% with 5–9.99% down, and 1.25% with 10% or more down.",
      },
      {
        q: "Who is exempt from the VA funding fee?",
        a: "Veterans receiving VA compensation for a service-connected disability, Purple Heart recipients on active duty and certain surviving spouses, among others. Your Certificate of Eligibility shows your status.",
      },
      {
        q: "Do VA loans have PMI?",
        a: "No. VA loans do not require monthly mortgage insurance, even with 0% down.",
      },
      {
        q: "VA or FHA — which is cheaper?",
        a: "For eligible borrowers a VA loan is usually cheaper because there is no monthly mortgage insurance. Compare with our [[FHA loan calculator|/calculators/fha-loan-calculator]].",
      },
    ],
    related: ["fha-loan-calculator", "mortgage-calculator", "affordability-calculator", "pmi-calculator"],
    guides: ["first-time-buyer-mortgage-guide", "15-vs-30-year-mortgage"],
    updated: "2026-11-19",
  },
  {
    slug: "cash-out-refinance-calculator",
    name: "Cash-Out Refinance Calculator",
    h1: "Cash-Out Refinance Calculator",
    tagline: "How much cash you can take out, your new payment and new loan-to-value.",
    description:
      "Free cash-out refinance calculator: see the most cash you can take from your home equity, your new loan amount and payment versus your current mortgage.",
    category: "mortgage",
    keywords: ["cash out refinance calculator", "cash-out refi calculator", "how much cash can I get from refinance", "home equity cash out", "cash out refinance payment"],
    fields: [
      { id: "value", label: "Home value", type: "currency", min: 50000, max: 5000000, step: 5000, default: 450000 },
      { id: "balance", label: "Current mortgage balance", type: "currency", min: 0, max: 4000000, step: 1000, default: 250000 },
      { id: "currentPayment", label: "Current monthly payment (P&I)", type: "currency", min: 0, max: 30000, step: 25, default: 1800 },
      { id: "cash", label: "Cash you want", type: "currency", min: 0, max: 2000000, step: 1000, default: 50000 },
      { id: "newRate", label: "New interest rate", type: "percent", min: 1, max: 15, step: 0.05, default: 6.75 },
      { id: "newYears", label: "New term", type: "years", min: 10, max: 30, step: 5, default: 30 },
      { id: "costs", label: "Closing costs (% of new loan)", type: "percent", min: 0, max: 6, step: 0.25, default: 3 },
      { id: "ltv", label: "Maximum loan-to-value", type: "percent", min: 50, max: 100, step: 5, default: 80, help: "Conventional cash-out loans are usually capped at 80%." },
    ],
    compute: (v) => {
      const costShare = v.costs / 100;
      const newLoan = (v.balance + v.cash) / (1 - costShare);
      const closing = newLoan - v.balance - v.cash;
      const maxLoan = (v.value * v.ltv) / 100;
      const maxCash = Math.max(maxLoan * (1 - costShare) - v.balance, 0);
      const months = v.newYears * 12;
      const pay = monthlyPayment(newLoan, v.newRate, months);
      const newLtv = (newLoan / v.value) * 100;
      const schedule = buildSchedule(newLoan, v.newRate, months);
      return {
        metrics: [
          { label: "New monthly payment", value: currency2(pay), emphasis: true, hint: `${pay >= v.currentPayment ? "+" : "−"}${currency2(Math.abs(pay - v.currentPayment))} vs current` },
          { label: "New loan amount", value: currency(newLoan), hint: `Includes ${currency(closing)} of closing costs` },
          { label: "New loan-to-value", value: percent(newLtv, 1) },
          { label: "Maximum cash available", value: currency(maxCash), hint: `At ${v.ltv}% LTV after closing costs` },
          { label: "Total interest on new loan", value: currency(totals(schedule).interest) },
        ],
        schedule,
        breakdown: [
          { name: "Existing balance", value: Math.round(v.balance) },
          { name: "Cash out", value: Math.round(v.cash) },
          { name: "Closing costs", value: Math.round(closing) },
        ],
        ...(newLtv > v.ltv
          ? { note: `This request needs ${percent(newLtv, 1)} loan-to-value, above the ${v.ltv}% maximum. Reduce the cash amount to ${currency(maxCash)} or less.` }
          : {}),
      };
    },
    formula: "New loan = (balance + cash) ÷ (1 − closing cost %);  max cash = value × max LTV × (1 − cost %) − balance",
    formulaNote:
      "Closing costs are assumed to be rolled into the new loan. Lenders cap cash-out loans at a maximum [[loan-to-value|/glossary/loan-to-value]] — commonly 80% for conventional loans.",
    howItWorks: [
      "A cash-out refinance replaces your mortgage with a larger one and pays you the difference.",
      "You need enough [[equity|/glossary/equity]] to stay under the lender's LTV cap after closing costs.",
      "Your whole balance moves to the new rate — painful if your current rate is much lower.",
      "If you want to keep a low first-mortgage rate, compare a [[HELOC|/calculators/heloc-calculator]] or home equity loan instead.",
    ],
    example:
      "With a $450,000 home and a $250,000 balance, taking $50,000 cash with 3% closing costs creates a $309,278 loan at about 68.7% LTV. At 6.75% for 30 years the payment is $2,005.97 — $205.97 more than a $1,800 current payment. The most you could take at 80% LTV is about $99,200.",
    pros: [
      "Usually a lower rate than personal loans or credit cards.",
      "One loan and one payment instead of a mortgage plus a second lien.",
      "Can fund renovations that add value to the home.",
    ],
    cons: [
      "Resets your whole mortgage at today's rate and term.",
      "Closing costs of roughly 2–5% of the new loan.",
      "Your home secures the debt — missed payments risk foreclosure.",
    ],
    faqs: [
      {
        q: "How much cash can I get from a cash-out refinance?",
        a: "Typically up to 80% of your home's value minus your current balance and closing costs. On a $450,000 home with a $250,000 balance, that is about $99,200 with 3% costs.",
      },
      {
        q: "Is a cash-out refinance a good idea?",
        a: "It can be when the new rate is close to or below your current rate and the cash has a clear purpose. If your current rate is much lower, a HELOC or home equity loan usually costs less.",
      },
      {
        q: "Cash-out refinance or HELOC?",
        a: "A cash-out refi gives one fixed loan but moves your entire balance to a new rate. A HELOC keeps your first mortgage and adds a variable second loan — compare both with our [[HELOC calculator|/calculators/heloc-calculator]].",
      },
    ],
    related: ["refinancing-calculator", "heloc-calculator", "mortgage-points-calculator", "mortgage-calculator"],
    guides: ["mortgage-refinance-break-even", "debt-consolidation-loan-guide"],
    updated: "2026-11-19",
  },
  {
    slug: "mortgage-points-calculator",
    name: "Mortgage Points Calculator",
    h1: "Mortgage Points Calculator: Are Points Worth It?",
    tagline: "Cost of discount points, monthly savings and break-even month.",
    description:
      "Free mortgage points calculator: see what discount points cost, how much they cut your rate and payment, your break-even month and your net savings.",
    category: "mortgage",
    keywords: ["mortgage points calculator", "discount points calculator", "are mortgage points worth it", "buying down the rate", "points break even"],
    fields: [
      { id: "amount", label: "Loan amount", type: "currency", min: 50000, max: 3000000, step: 5000, default: 400000 },
      { id: "rate", label: "Rate with no points", type: "percent", min: 1, max: 15, step: 0.05, default: 6.75 },
      { id: "points", label: "Points to buy", type: "number", min: 0, max: 4, step: 0.25, default: 2 },
      { id: "perPoint", label: "Rate reduction per point", type: "percent", min: 0.05, max: 0.5, step: 0.05, default: 0.25, help: "Quoted by the lender; 0.25% per point is a common rule of thumb." },
      { id: "years", label: "Loan term", type: "years", min: 10, max: 30, step: 5, default: 30 },
      { id: "holdYears", label: "Years you expect to keep the loan", type: "years", min: 1, max: 30, step: 1, default: 10 },
    ],
    compute: (v) => {
      const months = v.years * 12;
      const hold = Math.min(v.holdYears * 12, months);
      const newRate = Math.max(v.rate - v.points * v.perPoint, 0);
      const cost = (v.amount * v.points) / 100;
      const p0 = monthlyPayment(v.amount, v.rate, months);
      const p1 = monthlyPayment(v.amount, newRate, months);
      const saving = p0 - p1;
      const s0 = buildSchedule(v.amount, v.rate, months);
      const s1 = buildSchedule(v.amount, newRate, months);
      const balanceGain = (s0[hold - 1]?.balance ?? 0) - (s1[hold - 1]?.balance ?? 0);
      const net = saving * hold + balanceGain - cost;
      const breakEven = saving > 0 ? Math.ceil(cost / saving) : Infinity;
      return {
        metrics: [
          { label: "Net savings over your horizon", value: `${net >= 0 ? "" : "−"}${currency(Math.abs(net))}`, emphasis: true, hint: `Over ${v.holdYears} years, incl. faster principal paydown` },
          { label: "Cost of points", value: currency(cost) },
          { label: "New rate", value: percent(newRate, 3) },
          { label: "Monthly savings", value: currency2(saving) },
          { label: "Break-even", value: Number.isFinite(breakEven) ? `${breakEven} months (${(breakEven / 12).toFixed(1)} years)` : "Never" },
        ],
        schedule: s1,
        breakdown: [
          { name: "Points cost", value: Math.round(cost) },
          { name: "Savings over horizon", value: Math.round(Math.max(saving * hold + balanceGain, 0)) },
        ],
        ...(Number.isFinite(breakEven) && breakEven > hold
          ? { note: "You expect to leave or refinance before the break-even month, so buying points would lose money." }
          : {}),
      };
    },
    formula: "Cost = loan × points %;  break-even months = cost ÷ (payment without points − payment with points)",
    formulaNote:
      "One [[discount point|/glossary/discount-points]] costs 1% of the loan. Net savings also count the slightly lower balance you owe at the end of your horizon, because a lower rate pays principal down faster.",
    howItWorks: [
      "Points are prepaid interest: you pay now to lower the rate for the life of the loan.",
      "They only pay off if you keep the loan past the break-even month.",
      "Selling or refinancing early throws away the unrecovered cost.",
      "Compare offers on [[APR|/guides/apr-vs-interest-rate]], which spreads the points over the full term.",
    ],
    example:
      "On a $400,000 loan, 2 points cost $8,000 and cut the rate from 6.75% to 6.25%. The payment falls from $2,594.39 to $2,462.87 — $131.52 a month — so break-even is month 61. Keeping the loan 10 years nets about $12,036 including the lower remaining balance.",
    pros: [
      "Permanently lower rate and payment.",
      "Strong return if you keep the loan for many years.",
      "Points on a purchase loan may be tax-deductible — ask a tax adviser.",
    ],
    cons: [
      "Large upfront cash at closing.",
      "Lost if you sell or refinance before break-even.",
      "The rate reduction per point varies by lender and market.",
    ],
    faqs: [
      {
        q: "Are mortgage points worth it?",
        a: "They are if you keep the loan longer than the break-even period — often five years or more. If you might move or refinance sooner, skipping points is usually better.",
      },
      {
        q: "How much does one point lower the rate?",
        a: "It varies by lender and market; about 0.25% per point is a common rule of thumb. Always ask for quotes with and without points.",
      },
      {
        q: "Points or a bigger down payment?",
        a: "A larger down payment reduces the balance and may remove PMI; points only lower the rate. Run both through the [[mortgage calculator|/calculators/mortgage-calculator]] and compare total cost.",
      },
    ],
    related: ["mortgage-calculator", "refinancing-calculator", "apr-calculator", "loan-comparison-calculator"],
    guides: ["apr-vs-interest-rate", "mortgage-refinance-break-even"],
    updated: "2026-11-19",
  },
  {
    slug: "sba-loan-calculator",
    name: "SBA Loan Calculator",
    h1: "SBA Loan Calculator (7(a) & 504 Payments)",
    tagline: "Monthly payment on an SBA loan, including the upfront guarantee fee.",
    description:
      "Free SBA loan calculator: estimate the monthly payment, total interest and guarantee fee on an SBA 7(a) or 504 loan for working capital, equipment or property.",
    category: "business",
    keywords: ["SBA loan calculator", "SBA 7a loan calculator", "SBA loan payment calculator", "SBA 504 loan calculator", "small business loan calculator"],
    fields: [
      { id: "amount", label: "Loan amount", type: "currency", min: 10000, max: 5000000, step: 5000, default: 250000 },
      { id: "rate", label: "Interest rate", type: "percent", min: 1, max: 20, step: 0.05, default: 10.5 },
      { id: "years", label: "Term", type: "years", min: 1, max: 25, step: 1, default: 10, help: "Typically up to 10 years for working capital and equipment, 25 years for real estate." },
      { id: "fee", label: "Upfront guarantee fee", type: "percent", min: 0, max: 4, step: 0.25, default: 2, help: "Set by the SBA each fiscal year by loan size — use your lender's quote." },
    ],
    compute: (v) => {
      const fee = (v.amount * v.fee) / 100;
      const loan = v.amount + fee;
      const out = amortOutput(loan, v.rate, v.years * 12);
      return {
        ...out,
        metrics: [
          out.metrics[0]!,
          { label: "Guarantee fee (financed)", value: currency(fee) },
          { label: "Total financed", value: currency(loan) },
          out.metrics[1]!,
          out.metrics[2]!,
        ],
        note: "Guarantee fees and maximum interest rates are set by the SBA and change by fiscal year and loan size. Many SBA loans are variable-rate, tied to the prime rate.",
      };
    },
    formula: "Financed = loan × (1 + guarantee fee %);  M = P·r / (1 − (1 + r)^−n)",
    formulaNote:
      "This assumes a fixed rate and a financed guarantee fee. Variable-rate SBA loans re-amortize when the [[prime rate|/glossary/prime-rate]] changes.",
    howItWorks: [
      "SBA loans are made by banks and partly guaranteed by the U.S. Small Business Administration.",
      "7(a) loans go up to $5 million for working capital, equipment, refinancing or real estate.",
      "504 loans finance major fixed assets such as buildings and machinery.",
      "Longer terms than most bank business loans keep payments lower.",
    ],
    example:
      "A $250,000 SBA 7(a) loan at 10.5% over 10 years with a 2% guarantee fee finances $255,000. The payment is about $3,440.84 a month and total interest about $157,901.",
    pros: [
      "Longer terms and lower down payments than many conventional business loans.",
      "Interest rates are capped by SBA rules.",
      "Usable for a wide range of business purposes.",
    ],
    cons: [
      "Paperwork-heavy with longer approval times.",
      "Personal guarantees are usually required from major owners.",
      "Guarantee fees add to the cost.",
    ],
    faqs: [
      {
        q: "How long are SBA loan terms?",
        a: "Commonly up to 10 years for working capital and equipment and up to 25 years for real estate.",
      },
      {
        q: "What is the maximum SBA 7(a) loan?",
        a: "$5 million. The SBA guarantees up to 85% of loans of $150,000 or less and up to 75% of larger loans.",
      },
      {
        q: "SBA loan or regular business loan?",
        a: "SBA loans usually offer longer terms and lower payments but take longer to close. Compare the payment on a conventional loan with our [[business loan calculator|/calculators/business-loan-calculator]].",
      },
    ],
    related: ["business-loan-calculator", "loan-comparison-calculator", "balloon-payment-calculator", "apr-calculator"],
    guides: ["apr-vs-interest-rate", "how-to-calculate-loan-payment"],
    updated: "2026-11-19",
  },
  {
    slug: "car-affordability-calculator",
    name: "Car Affordability Calculator",
    h1: "How Much Car Can I Afford? (20/4/10 Rule)",
    tagline: "Maximum car price from your income using the 20/4/10 rule.",
    description:
      "Free car affordability calculator: use the 20/4/10 rule — 20% down, a 4-year loan, car costs under 10% of income — to find the price you can afford.",
    category: "auto",
    keywords: ["how much car can I afford", "car affordability calculator", "20/4/10 rule", "car budget calculator", "how much should I spend on a car"],
    fields: [
      { id: "income", label: "Annual gross income", type: "currency", min: 15000, max: 1000000, step: 1000, default: 75000 },
      { id: "insurance", label: "Car insurance (monthly)", type: "currency", min: 0, max: 1000, step: 10, default: 150 },
      { id: "rate", label: "Interest rate", type: "percent", min: 0, max: 25, step: 0.1, default: 7 },
      { id: "years", label: "Loan term", type: "years", min: 2, max: 7, step: 1, default: 4 },
      { id: "down", label: "Down payment", type: "percent", min: 0, max: 50, step: 1, default: 20 },
    ],
    compute: (v) => {
      const budget = (v.income / 12) * 0.1;
      const maxPayment = Math.max(budget - v.insurance, 0);
      const months = v.years * 12;
      const r = v.rate / 100 / 12;
      const maxLoan = r === 0 ? maxPayment * months : (maxPayment * (1 - Math.pow(1 + r, -months))) / r;
      const price = v.down >= 100 ? 0 : maxLoan / (1 - v.down / 100);
      const downCash = price - maxLoan;
      const schedule = buildSchedule(maxLoan, v.rate, months);
      return {
        metrics: [
          { label: "Car price you can afford", value: currency(price), emphasis: true },
          { label: "Maximum monthly payment", value: currency2(maxPayment), hint: `10% of income (${currency2(budget)}) minus insurance` },
          { label: "Loan amount", value: currency(maxLoan) },
          { label: "Down payment needed", value: currency(downCash) },
          { label: "Total interest", value: currency(totals(schedule).interest) },
        ],
        schedule,
        breakdown: [
          { name: "Down payment", value: Math.round(downCash) },
          { name: "Loan", value: Math.round(maxLoan) },
        ],
        ...(v.years > 4 || v.down < 20
          ? { note: "You have moved away from the 20/4/10 guideline (20% down, 4 years). A longer term or smaller down payment raises the price you can reach but increases interest and the risk of owing more than the car is worth." }
          : {}),
      };
    },
    formula: "Max payment = gross monthly income × 10% − insurance;  max loan = payment × (1 − (1 + r)^−n) ÷ r;  price = loan ÷ (1 − down %)",
    formulaNote:
      "The 20/4/10 rule is a conservative guideline: at least 20% down, a loan of no more than 4 years, and total car costs (payment plus insurance) under 10% of gross income. Fuel and maintenance are extra.",
    howItWorks: [
      "Start from income, not from the car you want.",
      "20% down limits negative equity as the car depreciates.",
      "A 4-year term keeps total interest low.",
      "Shopping your rate matters — see [[car loan interest rates by credit score|/guides/car-loan-interest-rates]].",
    ],
    example:
      "On a $75,000 salary the 10% budget is $625 a month; minus $150 of insurance leaves a $475 payment. At 7% over 4 years that supports a $19,836 loan — a car of about $24,795 with $4,959 down.",
    pros: [
      "Keeps transport costs from crowding out savings.",
      "Limits the time you owe more than the car is worth.",
      "Easy to apply before you visit a dealer.",
    ],
    cons: [
      "Conservative — many buyers exceed it with long terms.",
      "Ignores fuel, maintenance and registration costs.",
      "Doesn't account for other debts; check your overall [[debt-to-income ratio|/guides/debt-to-income-ratio-explained]].",
    ],
    faqs: [
      {
        q: "What is the 20/4/10 rule for buying a car?",
        a: "Put at least 20% down, finance for no more than 4 years, and keep the payment plus insurance under 10% of your gross monthly income.",
      },
      {
        q: "How much car can I afford on $75,000 a year?",
        a: "Under 20/4/10, with $150 a month of insurance and a 7% rate, about $24,800 including a roughly $5,000 down payment.",
      },
      {
        q: "Is a 72-month car loan a bad idea?",
        a: "It lowers the payment but costs more interest and keeps you underwater on the car for longer. Compare terms in our [[car loan calculator|/calculators/auto-loan-calculator]].",
      },
    ],
    related: ["auto-loan-calculator", "lease-vs-buy-calculator", "debt-to-income-calculator", "car-loan-interest-deduction-calculator"],
    guides: ["car-loan-interest-rates", "debt-to-income-ratio-explained"],
    updated: "2026-11-19",
  },
  {
    slug: "lease-vs-buy-calculator",
    name: "Lease vs Buy Car Calculator",
    h1: "Lease vs Buy Car Calculator",
    tagline: "Compare the real cost of leasing and financing the same car.",
    description:
      "Free lease vs buy calculator: compare the total cost of leasing a car with financing it over the same period, counting resale value and the loan balance.",
    category: "auto",
    keywords: ["lease vs buy calculator", "lease or buy a car", "car lease vs finance", "should I lease or buy a car", "lease vs loan calculator"],
    fields: [
      { id: "price", label: "Car price", type: "currency", min: 5000, max: 250000, step: 500, default: 35000 },
      { id: "leasePayment", label: "Lease payment (monthly)", type: "currency", min: 50, max: 5000, step: 10, default: 450 },
      { id: "leaseMonths", label: "Lease term", type: "months", min: 12, max: 60, step: 6, default: 36 },
      { id: "dueAtSigning", label: "Due at lease signing", type: "currency", min: 0, max: 20000, step: 100, default: 3000 },
      { id: "down", label: "Down payment if buying", type: "currency", min: 0, max: 100000, step: 500, default: 3000 },
      { id: "rate", label: "Loan interest rate", type: "percent", min: 0, max: 25, step: 0.1, default: 7 },
      { id: "years", label: "Loan term", type: "years", min: 2, max: 8, step: 1, default: 5 },
      { id: "residualPct", label: "Car value at lease end (% of price)", type: "percent", min: 20, max: 90, step: 1, default: 58 },
    ],
    compute: (v) => {
      const months = v.years * 12;
      const financed = Math.max(v.price - v.down, 0);
      const pay = monthlyPayment(financed, v.rate, months);
      const schedule = buildSchedule(financed, v.rate, months);
      const span = Math.min(v.leaseMonths, months);
      const paidOverLease = schedule.slice(0, span).reduce((s, r) => s + r.payment, 0);
      const balance = v.leaseMonths >= months ? 0 : (schedule[v.leaseMonths - 1]?.balance ?? 0);
      const resale = (v.price * v.residualPct) / 100;
      const equity = resale - balance;
      const leaseCost = v.dueAtSigning + v.leasePayment * v.leaseMonths;
      const buyCost = v.down + paidOverLease - equity;
      const diff = leaseCost - buyCost;
      return {
        metrics: [
          { label: diff >= 0 ? "Buying saves" : "Leasing saves", value: currency(Math.abs(diff)), emphasis: true, hint: `Over ${v.leaseMonths} months` },
          { label: "Total cost to lease", value: currency(leaseCost) },
          { label: "Net cost to buy", value: currency(buyCost), hint: "Payments + down − equity you keep" },
          { label: "Loan payment", value: currency2(pay) },
          { label: "Your equity at lease end", value: currency(equity), hint: `${currency(resale)} value − ${currency(balance)} still owed` },
        ],
        schedule,
        breakdown: [
          { name: "Lease cost", value: Math.round(leaseCost) },
          { name: "Net buy cost", value: Math.round(Math.max(buyCost, 0)) },
        ],
        note: "Excludes sales tax, registration, maintenance and lease-end fees for excess mileage or wear, which can change the result.",
      };
    },
    formula: "Lease cost = due at signing + payment × months;  buy cost = down + loan payments − (car value − loan balance)",
    formulaNote:
      "Both options are measured over the lease term. Buying is credited with the equity you hold at that point — the car's value minus what you still owe on the loan.",
    howItWorks: [
      "Leasing pays for the car's depreciation during the lease, plus interest (the money factor) and fees.",
      "Buying costs more each month but builds equity you keep.",
      "The longer you keep a car after paying it off, the more buying wins.",
      "Mileage limits and wear charges make leasing expensive for high-mileage drivers.",
    ],
    example:
      "For a $35,000 car, a 36-month lease at $450 with $3,000 due at signing costs $19,200. Buying with $3,000 down at 7% over 5 years costs $633.64 a month; after 36 months you owe $14,152 on a car worth about $20,300, so the net cost of buying is about $19,663 — $463 more than leasing over that period.",
    pros: [
      "Shows the full picture, not just the monthly payment.",
      "Accounts for equity built when buying.",
      "Lets you test different resale assumptions.",
    ],
    cons: [
      "Resale value is an estimate.",
      "Ignores taxes and fees that differ by state.",
      "Doesn't model keeping the car for years after the loan ends.",
    ],
    faqs: [
      {
        q: "Is it better to lease or buy a car?",
        a: "Buying usually wins if you keep the car well beyond the loan term. Leasing can make sense if you want a new car every few years, drive within the mileage limit and value lower payments.",
      },
      {
        q: "Why is a lease payment lower than a loan payment?",
        a: "You only pay for the car's expected depreciation during the lease, plus finance charges and fees — not its full price.",
      },
      {
        q: "Can I negotiate a car lease?",
        a: "Yes. The capitalized cost (price), money factor and fees are all negotiable, and they set your payment.",
      },
    ],
    related: ["auto-loan-calculator", "car-affordability-calculator", "loan-comparison-calculator", "car-loan-interest-deduction-calculator"],
    guides: ["car-loan-interest-rates", "apr-vs-interest-rate"],
    updated: "2026-11-19",
  },
  {
    slug: "car-loan-interest-deduction-calculator",
    name: "Car Loan Interest Deduction Calculator",
    h1: "Car Loan Interest Deduction Calculator (2025–2028)",
    tagline: "How much of your new-car loan interest you can deduct, and what it saves.",
    description:
      "Estimate your deductible car loan interest under the 2025–2028 'no tax on car loan interest' rule, with the income phase-out and tax savings by year.",
    category: "auto",
    keywords: [
      "car loan interest deduction calculator",
      "is car loan interest tax deductible",
      "interest on car payments tax deductible",
      "no tax on car loan interest",
      "auto loan interest deduction 2026",
      "vehicle loan interest deduction phase out",
    ],
    fields: [
      { id: "amount", label: "Amount financed", type: "currency", min: 5000, max: 150000, step: 500, default: 45000, help: "New vehicle only, excluding any negative equity rolled in from a trade-in." },
      { id: "rate", label: "Loan APR", type: "percent", min: 0, max: 25, step: 0.1, default: 7 },
      { id: "loanMonths", label: "Loan term", type: "months", min: 24, max: 96, step: 12, default: 72 },
      { id: "income", label: "Modified adjusted gross income (MAGI)", type: "currency", min: 0, max: 500000, step: 1000, default: 90000, help: "For most people this is the AGI on Form 1040." },
      { id: "filing", label: "Filing status (1 = single or other, 2 = married filing jointly)", type: "number", min: 1, max: 2, step: 1, default: 1 },
      { id: "marginal", label: "Federal tax bracket", type: "percent", min: 10, max: 37, step: 1, default: 22, help: "Your top federal income tax rate: 10%, 12%, 22%, 24%, 32%, 35% or 37%." },
      { id: "firstYear", label: "Year of first payment", type: "number", min: 2025, max: 2028, step: 1, default: 2026 },
      { id: "firstMonths", label: "Payments made in that first year", type: "number", min: 1, max: 12, step: 1, default: 12, help: "12 if payments started in January; 3 if they started in October." },
    ],
    compute: (v) => {
      const schedule = buildSchedule(v.amount, v.rate, v.loanMonths);
      const threshold = v.filing >= 2 ? 200000 : 100000;
      const over = Math.max(v.income - threshold, 0);
      // $200 for each $1,000 (or fraction of $1,000) of MAGI over the threshold.
      const reduction = 200 * Math.ceil(over / 1000);
      const firstMonths = Math.min(Math.max(Math.round(v.firstMonths), 1), 12);
      const years: { year: number; interest: number; deduction: number; saved: number }[] = [];
      let start = 0;
      for (let year = Math.round(v.firstYear); year <= 2028 && start < schedule.length; year++) {
        const count = year === Math.round(v.firstYear) ? firstMonths : 12;
        const interest = schedule.slice(start, start + count).reduce((s, r) => s + r.interest, 0);
        const deduction = Math.max(Math.min(interest, 10000) - reduction, 0);
        years.push({ year, interest, deduction, saved: (deduction * v.marginal) / 100 });
        start += count;
      }
      const first = years[0] ?? { year: v.firstYear, interest: 0, deduction: 0, saved: 0 };
      const totalSaved = years.reduce((s, y) => s + y.saved, 0);
      const totalDeduction = years.reduce((s, y) => s + y.deduction, 0);
      const t = totals(schedule);
      // Any MAGI more than $49,000 over the threshold removes the full $10,000.
      const fullOut = threshold + 49000;
      return {
        metrics: [
          { label: `Tax saved for ${first.year}`, value: currency(first.saved), emphasis: true, hint: `${currency(first.deduction)} deduction × ${v.marginal}%` },
          { label: "Total tax saved through 2028", value: currency(totalSaved), hint: `${currency(totalDeduction)} deducted over ${years.length} tax year${years.length === 1 ? "" : "s"}` },
          { label: `Interest paid in ${first.year}`, value: currency(first.interest) },
          {
            label: "Income phase-out",
            value: reduction ? `−${currency(reduction)} a year` : "None",
            hint: reduction
              ? `MAGI is ${currency(over)} over ${currency(threshold)}; no deduction above ${currency(fullOut)}`
              : `Starts above ${currency(threshold)} of MAGI`,
          },
          ...years.slice(1).map((y) => ({ label: `${y.year} deduction`, value: currency(y.deduction), hint: `${currency(y.interest)} interest, saves ${currency(y.saved)}` })),
          { label: "Monthly payment", value: currency2(monthlyPayment(v.amount, v.rate, v.loanMonths)) },
        ],
        schedule,
        breakdown: [
          { name: "Tax saved (2025–2028)", value: Math.round(totalSaved) },
          { name: "Interest cost after tax savings", value: Math.round(Math.max(t.interest - totalSaved, 0)) },
        ],
        note: "Assumes your MAGI and tax bracket stay the same each year and the loan qualifies (new U.S.-assembled vehicle for personal use, bought with a loan taken out after December 31, 2024). State taxes are not included. This is an estimate, not tax advice.",
      };
    },
    formula: "Deduction = min(interest paid in the year, $10,000) − $200 × ⌈(MAGI − $100,000) ÷ $1,000⌉   ($200,000 for joint returns; never below $0)",
    formulaNote:
      "The 2025 tax law lets you deduct up to $10,000 a year of interest on a qualifying new-car loan for 2025 through 2028, whether you itemize or not. The allowed amount falls by $200 for every $1,000 (or part of $1,000) of modified AGI above $100,000, or $200,000 for married couples filing jointly. Tax saved is the deduction times your top federal tax rate.",
    howItWorks: [
      "Only interest counts, not principal — and interest is highest in the first years of the loan, which is when the deduction is worth most.",
      "The vehicle must be new (original use starts with you), for personal use, under 14,000 lbs and with final assembly in the United States. Cars, SUVs, vans, pickups and motorcycles qualify; leases and used cars do not.",
      "The loan must be taken out after December 31, 2024 to buy the vehicle and be secured by it. A later refinance of a qualifying loan can still count, up to the original balance.",
      "You claim it on Schedule 1-A of Form 1040 with the vehicle's VIN. For loans with $600 or more of interest, lenders report the yearly amount to you.",
      "It is a deduction, not a credit: it lowers taxable income, so the cash value depends on your tax bracket.",
    ],
    example:
      "A single filer finances $45,000 for a new U.S.-assembled SUV at 7% over 72 months, with payments starting January 2026. Interest paid in 2026 is $2,952, all deductible at $90,000 of MAGI — worth $649 in the 22% bracket. Through 2028 about $7,466 of interest is deductible, saving roughly $1,643. With $110,000 of MAGI the phase-out removes $2,000 a year, leaving a $952 deduction for 2026.",
    pros: [
      "Shows the deduction year by year until the rule ends in 2028.",
      "Applies the income phase-out the same way Schedule 1-A does.",
      "Turns the deduction into actual dollars saved at your tax rate.",
    ],
    cons: [
      "Federal income tax only — state treatment varies.",
      "Assumes income and tax bracket stay level.",
      "Cannot confirm whether a specific vehicle had final assembly in the U.S. — check the VIN.",
    ],
    faqs: [
      {
        q: "Is car loan interest tax deductible?",
        a: "For tax years 2025 through 2028, yes — up to $10,000 a year of interest on a loan used to buy a new, U.S.-assembled car, SUV, van, pickup or motorcycle for personal use. Interest on used cars, leases and business vehicles is not covered by this deduction.",
      },
      {
        q: "Do I need to itemize to deduct car loan interest?",
        a: "No. The deduction is taken on Schedule 1-A and is available whether you take the standard deduction or itemize. It reduces taxable income, not adjusted gross income.",
      },
      {
        q: "How does the income phase-out work?",
        a: "The deduction drops by $200 for every $1,000, or part of $1,000, of modified AGI above $100,000 ($200,000 for joint filers). A single filer with $120,000 of MAGI loses $4,000, so $10,000 of interest becomes a $6,000 deduction. Above $149,000 ($249,000 joint) nothing is left.",
      },
      {
        q: "How much will the car loan interest deduction save me?",
        a: "Multiply the deduction by your top federal tax rate. A $3,000 deduction saves $360 in the 12% bracket, $660 in the 22% bracket and $720 in the 24% bracket.",
      },
      {
        q: "Does a used car or a lease qualify?",
        a: "No. The vehicle's original use must begin with you, so used vehicles are excluded, and lease payments are not loan interest.",
      },
      {
        q: "How do I know if my car was assembled in the United States?",
        a: "The final assembly location is printed on the window sticker (Monroney label), and NHTSA's VIN decoder shows the plant of manufacture. A VIN beginning with 1, 4 or 5 indicates a U.S. manufacturer, but the plant is what counts.",
      },
      {
        q: "What if I refinance my car loan?",
        a: "Interest on a refinanced loan can still qualify if the original loan did and the new loan does not exceed the balance being refinanced. Cash-out amounts and rolled-in negative equity do not count.",
      },
      {
        q: "When does the deduction end?",
        a: "It applies to interest paid in tax years 2025, 2026, 2027 and 2028. Interest paid in 2029 or later is not deductible unless Congress extends the rule.",
      },
    ],
    related: ["auto-loan-calculator", "car-affordability-calculator", "lease-vs-buy-calculator", "loan-comparison-calculator"],
    guides: ["new-vs-used-car-financing", "car-loan-interest-rates", "how-to-refinance-an-auto-loan"],
    updated: "2026-11-25",
  },
  {
    slug: "life-insurance-calculator",
    name: "Life Insurance Calculator",
    h1: "Life Insurance Calculator: How Much Do I Need?",
    tagline: "Estimate how much life insurance coverage your family needs.",
    description:
      "Free life insurance calculator: estimate the coverage you need with the DIME method — debts, income, mortgage and education — minus savings and existing cover.",
    category: "insurance",
    keywords: ["life insurance calculator", "how much life insurance do I need", "life insurance needs calculator", "DIME method life insurance", "term life insurance calculator"],
    fields: [
      { id: "income", label: "Annual income to replace", type: "currency", min: 0, max: 2000000, step: 1000, default: 80000 },
      { id: "incomeYears", label: "Years of income to replace", type: "years", min: 0, max: 40, step: 1, default: 10 },
      { id: "mortgage", label: "Mortgage balance", type: "currency", min: 0, max: 5000000, step: 5000, default: 250000 },
      { id: "debt", label: "Other debts", type: "currency", min: 0, max: 1000000, step: 1000, default: 20000 },
      { id: "children", label: "Children to educate", type: "number", min: 0, max: 10, step: 1, default: 2 },
      { id: "education", label: "Education cost per child", type: "currency", min: 0, max: 500000, step: 5000, default: 50000 },
      { id: "finalExpenses", label: "Final expenses", type: "currency", min: 0, max: 100000, step: 1000, default: 15000 },
      { id: "savings", label: "Savings and investments", type: "currency", min: 0, max: 10000000, step: 5000, default: 50000 },
      { id: "coverage", label: "Existing life insurance", type: "currency", min: 0, max: 10000000, step: 10000, default: 100000 },
    ],
    compute: (v) => {
      const incomeNeed = v.income * v.incomeYears;
      const educationNeed = v.children * v.education;
      const debtNeed = v.debt + v.finalExpenses;
      const gross = incomeNeed + v.mortgage + debtNeed + educationNeed;
      const need = Math.max(gross - v.savings - v.coverage, 0);
      return {
        metrics: [
          { label: "Additional coverage needed", value: currency(need), emphasis: true },
          { label: "Total needs", value: currency(gross) },
          { label: "Income replacement", value: currency(incomeNeed) },
          { label: "Mortgage payoff", value: currency(v.mortgage) },
          { label: "Debts and final expenses", value: currency(debtNeed) },
          { label: "Education", value: currency(educationNeed) },
        ],
        breakdown: [
          { name: "Income", value: Math.round(incomeNeed) },
          { name: "Mortgage", value: Math.round(v.mortgage) },
          { name: "Debts & final expenses", value: Math.round(debtNeed) },
          { name: "Education", value: Math.round(educationNeed) },
        ],
        note: "A needs estimate for planning only, not a recommendation of a specific policy. Inflation, Social Security survivor benefits and taxes are not modeled.",
      };
    },
    formula: "Need = Debts + Income × years + Mortgage + Education − savings − existing coverage  (DIME method)",
    formulaNote:
      "The DIME method adds up what your family would have to pay or replace if you died: Debts (plus final expenses), Income for a chosen number of years, the Mortgage balance and Education costs.",
    howItWorks: [
      "Replace income for the years your dependents would rely on it.",
      "Paying off the mortgage keeps the family in the home without the payment.",
      "Subtract savings and any coverage you already have, including through work.",
      "Term life insurance usually covers these needs at a far lower cost than permanent policies.",
    ],
    example:
      "With an $80,000 income replaced for 10 years, a $250,000 mortgage, $20,000 of other debt, $15,000 of final expenses and $50,000 of education for each of two children, total needs are $1,185,000. Subtracting $50,000 of savings and $100,000 of existing cover leaves about $1,035,000 of additional coverage.",
    pros: [
      "Gives a concrete number to shop for instead of a rule of thumb.",
      "Ties coverage to your actual mortgage and debts.",
      "Easy to update as balances fall and children grow up.",
    ],
    cons: [
      "Ignores inflation and investment returns on the payout.",
      "Doesn't model Social Security survivor benefits.",
      "Not a substitute for advice from a licensed insurance professional.",
    ],
    faqs: [
      {
        q: "How much life insurance do I need?",
        a: "Add debts, years of income to replace, your mortgage balance and education costs, then subtract savings and existing coverage. A common rule of thumb is 10–15 times annual income, but your own numbers are a better guide.",
      },
      {
        q: "Term or whole life insurance?",
        a: "Term insurance covers a fixed period at low cost and suits most income-replacement needs. Permanent policies cost much more and are usually only worth it for specific estate-planning goals.",
      },
      {
        q: "Should my coverage pay off the mortgage?",
        a: "Often yes — clearing the mortgage removes the largest fixed cost for your family. See what that balance looks like over time in our [[amortization calculator|/calculators/amortization-calculator]].",
      },
    ],
    related: ["mortgage-calculator", "amortization-calculator", "debt-payoff-calculator", "affordability-calculator"],
    guides: ["how-much-house-can-i-afford", "debt-to-income-ratio-explained"],
    updated: "2026-11-19",
  },
];

export const calculatorBySlug = (slug: string) => calculators.find((c) => c.slug === slug);
export const calculatorsByCategory = (id: CategoryId) => calculators.filter((c) => c.category === id);
export const categoryById = (id: string) => categories.find((c) => c.id === id);
export const isCategoryId = (id: string): id is CategoryId => categories.some((c) => c.id === id);