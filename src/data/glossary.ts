import { GLOSSARY_INSIGHT_SLUGS, GLOSSARY_INSIGHTS_UPDATED, GLOSSARY_TERM_UPDATED } from "../../glossary-insight-slugs.mjs";
import type { ChangeNote } from "@/components/editorial-byline";

export interface GlossarySection {
  id: string;
  heading: string;
  body: string[];
}

export interface GlossaryFAQ {
  q: string;
  a: string;
}

export interface GlossaryTerm {
  slug: string;
  term: string;
  short: string;
  definition: string;
  category: string;
  updated: string;
  keywords: string[];
  related: string[];
  calculators: string[];
  guides?: string[];
  sections: GlossarySection[];
  example?: string;
  keyTakeaways: string[];
  faqs: GlossaryFAQ[];
  /** Optional note describing the latest real update, shown under the byline. */
  changeNote?: ChangeNote;
}

const UPDATED = "2026-08-07";

const GLOSSARY_KEYWORDS: Record<string, string[]> = {
  apr: ["APR", "annual percentage rate", "loan APR", "borrowing cost", "APR vs interest rate"],
  apy: ["APY", "annual percentage yield", "savings APY", "compound interest savings", "deposit yield"],
  principal: ["loan principal", "principal balance", "principal vs interest", "outstanding principal"],
  interest: ["loan interest", "interest rate", "compound interest", "simple interest", "cost of borrowing"],
  pmi: ["PMI", "private mortgage insurance", "mortgage insurance", "remove PMI", "80 percent LTV"],
  "origination-fee": ["origination fee", "loan origination fee", "lender fees", "upfront loan fees"],
  debt: ["debt definition", "consumer debt", "secured debt", "unsecured debt", "debt management"],
  "credit-score": ["credit score", "FICO score", "credit rating", "creditworthiness", "loan credit score"],
  "debt-to-income": ["debt to income ratio", "DTI ratio", "DTI calculator", "mortgage DTI limit"],
  "loan-to-value": ["loan to value", "LTV ratio", "mortgage LTV", "home equity ratio"],
  refinancing: ["loan refinancing", "refinance mortgage", "refinance break even", "rate and term refinance"],
  amortization: ["loan amortization", "amortization schedule", "amortizing loan", "principal and interest"],
  collateral: ["loan collateral", "secured loan", "collateral asset", "repossession foreclosure"],
  "fixed-rate": ["fixed rate loan", "fixed interest rate", "fixed mortgage rate", "rate lock"],
  "variable-rate": ["variable rate loan", "adjustable rate", "ARM mortgage", "floating interest rate"],
  "balloon-payment": ["balloon payment", "balloon loan", "lump sum loan payment", "balloon maturity"],
  default: ["loan default", "debt default", "loan delinquency", "foreclosure repossession"],
  equity: ["home equity", "equity definition", "property equity", "home value minus mortgage"],
};

function attachKeywords(term: Omit<GlossaryTerm, "keywords">): GlossaryTerm {
  return {
    ...term,
    keywords: GLOSSARY_KEYWORDS[term.slug] ?? [term.term, term.short, `${term.term} definition`],
  };
}

const glossaryEntries: Omit<GlossaryTerm, "keywords">[] = [
  {
    slug: "apr",
    term: "APR",
    short: "Annual Percentage Rate",
    definition:
      "The total yearly cost of borrowing expressed as a percentage, including the interest rate plus mandatory fees.",
    category: "Rates",
    updated: UPDATED,
    related: ["apy", "interest", "origination-fee", "mortgage-points"],
    calculators: ["apr-calculator", "loan-comparison-calculator"],
    guides: ["apr-vs-interest-rate", "how-loan-interest-works"],
    sections: [
      {
        id: "what-apr-measures",
        heading: "What APR actually measures",
        body: [
          "APR is designed to answer one question: if I borrow this money and hold the loan to full term, what is my all-in annual cost? It combines the nominal interest rate with mandatory finance charges — origination fees, certain closing costs and broker charges — and expresses the result as a single percentage.",
          "That makes APR the most useful number for comparing two loan offers with different fee structures. A loan quoted at 7.0% interest with a 3% origination fee will carry a higher APR than one at 7.25% with no fees. Without APR, borrowers routinely pick the lower rate and pay more.",
        ],
      },
      {
        id: "apr-vs-rate",
        heading: "APR vs interest rate",
        body: [
          "The interest rate applies only to the cost of borrowing the principal. APR widens the lens to include fees the lender requires you to pay to get the loan. On mortgages, APR also accounts for points and some closing costs; on personal loans, it typically includes [[origination fees|/glossary/origination-fee]] deducted from proceeds.",
          "The gap between rate and APR tells you how fee-heavy the product is. A wide spread signals that a meaningful share of your cost arrives up front rather than spread across payments. Our [[APR vs interest rate guide|/guides/apr-vs-interest-rate]] walks through real examples.",
        ],
      },
      {
        id: "limitations",
        heading: "Where APR falls short",
        body: [
          "APR assumes you keep the loan until maturity and never prepay. If you refinance early or sell the home, up-front fees are amortized over fewer months, so your realized cost exceeds the disclosed APR.",
          "APR also struggles with variable-rate products and optional fees. A HELOC's APR at origination may not reflect future payment shock if the benchmark rate rises. Always pair APR comparison with term length, prepayment penalties and your expected holding period.",
        ],
      },
    ],
    example:
      "You borrow $20,000 at 8% for 5 years with a $400 origination fee deducted from proceeds. The nominal rate is 8%, but APR — which treats the fee as part of your borrowing cost — will be roughly 8.4%. You pay interest on $20,000 while only receiving $19,600.",
    keyTakeaways: [
      "Use APR, not the headline rate, when comparing loans with different fees.",
      "A lower interest rate can still mean a higher APR if fees are large.",
      "Early payoff makes your effective cost higher than the stated APR.",
    ],
    faqs: [
      {
        q: "Is APR the same as APY?",
        a: "No. APR measures borrowing cost; APY measures savings yield after compounding. They answer opposite questions.",
      },
      {
        q: "Can two loans have the same APR but different monthly payments?",
        a: "Yes, if terms or fee timing differ. Always compare payment, total interest and APR together.",
      },
      {
        q: "Does APR include optional insurance or add-ons?",
        a: "Generally not. Optional products sold at closing usually sit outside APR unless they are required to obtain the loan.",
      },
    ],
  },
  {
    slug: "apy",
    term: "APY",
    short: "Annual Percentage Yield",
    definition:
      "The effective annual return on savings once compounding is taken into account.",
    category: "Rates",
    updated: UPDATED,
    related: ["apr", "interest", "amortization", "yield"],
    calculators: ["compound-interest-calculator", "interest-calculator"],
    sections: [
      {
        id: "compounding-effect",
        heading: "Why compounding changes the number",
        body: [
          "A savings account advertised at 6.00% nominal rate does not pay exactly 6% if interest compounds more than once per year. Each compounding period earns interest on prior interest, pushing the effective return above the stated rate.",
          "APY converts that reality into one comparable figure. It answers: if I leave money in this account for a full year without withdrawals, what return do I actually receive?",
        ],
      },
      {
        id: "comparing-accounts",
        heading: "Comparing deposit products",
        body: [
          "Two high-yield savings accounts may quote identical nominal rates but compound daily vs monthly, producing different APYs. Marketing materials that highlight APY are doing you a favour — always compare on APY when choosing where to park cash.",
          "On the borrowing side, lenders quote APR; on the saving side, institutions quote APY. Confusing the two leads to bad decisions, such as keeping savings in a 4% nominal account while carrying 18% credit card debt.",
        ],
      },
      {
        id: "apy-and-inflation",
        heading: "APY and real returns",
        body: [
          "APY is a nominal figure. After inflation and taxes, your purchasing-power return may be far lower — or negative. A 4.5% APY savings rate with 3% inflation and taxable interest might barely preserve wealth.",
          "For long-term goals, APY on cash is a stability tool, not a growth engine. Match the product to the job: emergency funds belong in insured, liquid APY accounts; retirement belongs in diversified investments.",
        ],
      },
    ],
    example:
      "$10,000 at 5% compounded monthly for one year grows to about $10,512. APY is approximately 5.12%, not 5.00%, because each month's interest begins earning immediately.",
    keyTakeaways: [
      "APY includes compounding; nominal rate alone does not.",
      "Compare savings accounts on APY, not advertised rate.",
      "APR is for borrowers; APY is for savers — do not swap them.",
    ],
    faqs: [
      {
        q: "How often do banks compound savings?",
        a: "Daily compounding is common on high-yield savings; CDs may compound monthly or at maturity depending on terms.",
      },
      {
        q: "Is APY guaranteed?",
        a: "Variable savings APYs change with market rates. CDs lock a rate for the stated term.",
      },
      {
        q: "Does APY apply to loans?",
        a: "Loans use APR. APY describes what you earn, not what you pay.",
      },
    ],
  },
  {
    slug: "principal",
    term: "Principal",
    short: "The amount borrowed",
    definition: "The original sum borrowed, or the portion of the balance that is not interest.",
    category: "Loan mechanics",
    updated: UPDATED,
    related: ["interest", "amortization", "equity"],
    calculators: ["loan-calculator", "extra-payment-calculator"],
    sections: [
      {
        id: "principal-vs-interest",
        heading: "Principal vs interest in each payment",
        body: [
          "Every amortizing payment splits into two buckets: interest due on the outstanding balance, and principal that permanently reduces what you owe. Early in a loan, the interest bucket is largest; over time, more of each payment retires principal.",
          "Understanding this split explains why the first years of a mortgage feel like you are barely moving the balance, and why extra payments directed at principal have outsized impact — they eliminate all future interest that portion would have generated.",
        ],
      },
      {
        id: "original-vs-outstanding",
        heading: "Original principal vs outstanding balance",
        body: [
          "Original principal is what you borrowed on day one. Outstanding principal is what remains today. Lenders calculate interest on outstanding principal, so every dollar of principal repaid reduces the base for future interest charges.",
          "Fees deducted from proceeds create a subtle twist: you may pay interest on principal you never received. That is one reason origination fees inflate effective borrowing cost beyond the quoted rate.",
        ],
      },
      {
        id: "prepayment-power",
        heading: "Why principal prepayments matter",
        body: [
          "A $5,000 lump sum applied to principal on a 30-year mortgage does not just reduce balance by $5,000 — it removes decades of interest that $5,000 would have carried. The earlier the prepayment, the greater the savings.",
          "Some loans restrict prepayment or charge penalties. Before sending extra principal, confirm your note allows it without fee, and specify that overpayments should apply to principal, not future payments.",
        ],
      },
    ],
    example:
      "On a $300,000 mortgage at 6.5%, the first monthly payment of about $1,896 includes roughly $1,625 interest and only $271 principal. After 10 years, the same payment might split closer to $1,350 interest and $546 principal.",
    keyTakeaways: [
      "Interest is charged on outstanding principal, not the original loan amount forever.",
      "Early payments are mostly interest; later payments are mostly principal.",
      "Extra payments to principal save all future interest on that amount.",
    ],
    faqs: [
      {
        q: "Does making the minimum payment reduce principal?",
        a: "Yes, but slowly at first. The principal portion grows each month as the balance falls.",
      },
      {
        q: "Can principal increase on a loan?",
        a: "Yes, through negative amortization or capitalized interest when payments do not cover accrued interest.",
      },
      {
        q: "Is principal the same as the loan balance?",
        a: "Outstanding principal is the balance excluding unpaid interest and fees. Your statement balance may include other charges.",
      },
    ],
  },
  {
    slug: "interest",
    term: "Interest",
    short: "The price of borrowed money",
    definition: "The charge a lender makes for the use of money, expressed as a percentage rate.",
    category: "Loan mechanics",
    updated: UPDATED,
    related: ["apr", "principal", "amortization", "promissory-note"],
    calculators: ["interest-calculator", "simple-interest-calculator"],
    sections: [
      {
        id: "simple-vs-compound",
        heading: "Simple vs compound interest",
        body: [
          "Simple interest accrues only on the original principal. Compound interest accrues on principal plus accumulated interest. Most consumer loans and credit cards use compound interest, which is why balances can grow quickly when payments lag.",
          "The compounding frequency — daily on many credit cards, monthly on most mortgages — affects total cost. More frequent compounding means interest earns interest sooner.",
        ],
      },
      {
        id: "fixed-vs-variable",
        heading: "Fixed and variable interest",
        body: [
          "A fixed rate locks your borrowing cost for a defined period or the life of the loan. A variable rate moves with a benchmark such as SOFR or a bank's prime rate. Fixed rates buy predictability; variable rates often start lower but carry reset risk.",
          "When benchmarks rise, variable-rate borrowers see payment shock. When benchmarks fall, they benefit without refinancing. Your time horizon and cash-flow stability should drive the choice.",
        ],
      },
      {
        id: "total-interest",
        heading: "Total interest over the life of a loan",
        body: [
          "Total interest depends on three levers: the rate, the term and how quickly you retire principal. A lower rate helps, but extending term from 15 to 30 years can more than double lifetime interest even at the same rate.",
          "This is why comparing loans on monthly payment alone is dangerous. A longer term always lowers the payment and raises total interest. Run amortization schedules before signing.",
        ],
      },
    ],
    example:
      "$25,000 at 10% for 5 years generates about $6,870 in total interest on a standard amortizing schedule. The same balance at 10% for 7 years costs roughly $9,900 in interest — nearly 44% more — despite a lower monthly payment.",
    keyTakeaways: [
      "Consumer credit almost always uses compound interest.",
      "Rate, term and prepayment speed together determine total interest paid.",
      "A lower monthly payment from a longer term usually means more interest overall.",
    ],
    faqs: [
      {
        q: "How is daily interest calculated on a mortgage?",
        a: "Lenders typically use annual rate ÷ 365 × outstanding balance for each day, though methods vary slightly by note.",
      },
      {
        q: "Can I deduct loan interest on taxes?",
        a: "Mortgage interest may be deductible within limits; most personal loan and credit card interest is not. Consult a tax professional.",
      },
      {
        q: "Why is credit card interest so high?",
        a: "Cards are unsecured, revolving and priced for default risk and convenience. Risk-based pricing means weaker credit scores pay more.",
      },
    ],
  },
  {
    slug: "pmi",
    term: "PMI",
    short: "Private Mortgage Insurance",
    definition:
      "Insurance that protects the lender when a borrower puts down less than 20% on a home.",
    category: "Mortgage",
    updated: UPDATED,
    related: ["loan-to-value", "equity", "amortization", "usda-loan"],
    calculators: ["mortgage-calculator", "affordability-calculator"],
    guides: ["first-time-buyer-mortgage-guide", "how-to-get-rid-of-pmi"],
    sections: [
      {
        id: "why-pmi-exists",
        heading: "Why lenders require PMI",
        body: [
          "When you put down less than 20%, the lender's cushion against a price decline is thin. PMI transfers part of that default risk to an insurer, which allows the lender to approve the loan. You pay the premium; the coverage protects the lender, not you.",
          "PMI made homeownership accessible for millions of buyers who could not yet save a full 20% down payment. The trade-off is hundreds of dollars per month added to the housing payment until [[loan-to-value|/glossary/loan-to-value]] thresholds are met — see our [[first-time buyer guide|/guides/first-time-buyer-mortgage-guide]] for the full checklist.",
        ],
      },
      {
        id: "cost-and-cancellation",
        heading: "Cost and how to remove PMI",
        body: [
          "PMI typically costs 0.3% to 1.5% of the original loan amount per year, depending on credit score, LTV and loan type. On a $350,000 loan, that can mean $87 to $437 per month.",
          "You can usually request cancellation once balance reaches 80% of the original value with a good payment history. At 78% LTV, servicers must automatically terminate PMI on most conventional loans. Appraisal-based removal is possible if home value rises faster than amortization.",
        ],
      },
      {
        id: "alternatives",
        heading: "Alternatives to paying PMI long term",
        body: [
          "Some borrowers use a piggyback second mortgage (80-10-10 structure) to avoid PMI, trading PMI for a second lien at a higher rate. Others wait to buy until they reach 20% down, accepting rent in the interim.",
          "FHA loans use MIP instead of PMI, with different rules and often longer mandatory periods. Compare total cost across loan types, not just whether PMI appears on the label.",
        ],
      },
    ],
    example:
      "On a $400,000 home with 10% down ($360,000 loan), PMI at 0.8% annually adds about $240 per month until LTV reaches cancellation thresholds — roughly $8,640 over three years if removed at 80% LTV.",
    keyTakeaways: [
      "PMI protects the lender, not the borrower.",
      "Budget PMI until you reach 80% LTV or automatic removal at 78%.",
      "Rising home values can accelerate PMI removal via updated appraisal.",
    ],
    faqs: [
      {
        q: "Is PMI tax deductible?",
        a: "Deductibility has changed with tax law over time. Check current IRS rules or a tax adviser.",
      },
      {
        q: "Does PMI cover me if I lose my job?",
        a: "No. PMI pays the lender if you default. It is not unemployment or disability coverage for you.",
      },
      {
        q: "Can I avoid PMI with 15% down?",
        a: "Sometimes through lender-paid MI built into the rate, or a second loan. Standard conventional loans below 20% down usually require PMI.",
      },
    ],
  },
  {
    slug: "origination-fee",
    term: "Origination Fee",
    short: "Up-front lender charge",
    definition: "A fee charged by a lender for processing and issuing a loan, usually 1–8% of the amount.",
    category: "Fees",
    updated: UPDATED,
    related: ["apr", "principal", "default"],
    calculators: ["personal-loan-calculator", "apr-calculator"],
    sections: [
      {
        id: "how-fees-work",
        heading: "How origination fees are collected",
        body: [
          "Personal and business lenders often deduct the origination fee from disbursement rather than asking for cash at closing. Borrow $10,000 with a 5% fee and you receive $9,500 — but interest accrues on the full $10,000.",
          "This structure inflates effective cost beyond the quoted interest rate, which is exactly why APR exists. Always compare APR across offers, not just the rate and fee separately.",
        ],
      },
      {
        id: "fee-vs-rate-tradeoff",
        heading: "Fee vs rate trade-offs",
        body: [
          "Some lenders advertise low rates with high fees; others charge no fee at a slightly higher rate. The better deal depends on loan size and how long you keep the debt. Short holding periods favour lower fees; long terms favour lower rates.",
          "Run both scenarios in a loan comparison calculator with your expected payoff date. A 'no-fee' loan you refinance in 18 months may beat a low-rate, high-fee offer.",
        ],
      },
      {
        id: "negotiation",
        heading: "Can origination fees be negotiated?",
        body: [
          "On personal loans, fee percentages are often semi-fixed by credit tier but shopping multiple lenders creates leverage. On mortgages, origination components appear in Loan Estimate line items and may be offset by lender credits.",
          "Never compare offers on rate alone. Request the Loan Estimate or truth-in-lending disclosure and line up APR, total finance charges and cash to close.",
        ],
      },
    ],
    example:
      "Two $15,000 five-year loans: Offer A is 9% with no fee; Offer B is 7.5% with a 6% ($900) origination fee. Offer B's APR is closer to 9.8% — potentially worse than Offer A despite the lower rate.",
    keyTakeaways: [
      "Fees deducted from proceeds mean you pay interest on money you never received.",
      "APR captures origination fees — use it when comparing offers.",
      "Short-term borrowers should weight fees heavily; long-term borrowers should weight rate.",
    ],
    faqs: [
      {
        q: "Are origination fees refundable if I cancel?",
        a: "Often not once processing is underway. Read cancellation terms before applying.",
      },
      {
        q: "Do all lenders charge origination fees?",
        a: "No. Many online personal lenders compete on zero-fee products with slightly higher rates.",
      },
      {
        q: "Is an origination fee the same as points on a mortgage?",
        a: "Related but not identical. Points are prepaid interest; origination covers underwriting and processing. Both affect APR.",
      },
    ],
  },
  {
    slug: "debt",
    term: "Debt",
    short: "Money owed",
    definition: "An obligation to repay borrowed money, usually with interest, under agreed terms.",
    category: "Fundamentals",
    updated: UPDATED,
    related: ["debt-to-income", "default", "collateral"],
    calculators: ["debt-payoff-calculator", "debt-to-income-calculator"],
    sections: [
      {
        id: "productive-vs-consumptive",
        heading: "Productive vs consumptive debt",
        body: [
          "Debt is a tool, not a moral category. Productive debt funds assets or skills that generate return above the borrowing cost — a reasonably priced mortgage on a home, or a business loan that expands revenue. Consumptive debt funds depreciating purchases or lifestyle at high rates.",
          "The question is not whether debt is bad, but whether the after-tax cost of the debt is justified by what it buys and whether cash flow can sustain repayment through stress scenarios.",
        ],
      },
      {
        id: "secured-vs-unsecured",
        heading: "Secured vs unsecured debt",
        body: [
          "Secured debt is backed by collateral — a house, car or cash deposit. Default can mean losing the asset. Unsecured debt — most credit cards and personal loans — relies on creditworthiness alone and therefore prices higher default risk into the rate.",
          "Consolidating unsecured card balances into a secured home equity line lowers rate but converts risk: missed payments can now threaten housing.",
        ],
      },
      {
        id: "managing-debt-load",
        heading: "Managing total debt load",
        body: [
          "Healthy borrowing keeps required payments within income capacity and aligns term with asset life. Financing a vacation over five years violates that rule; financing a reliable work vehicle over four may not.",
          "Track both balance totals and required monthly payments. DTI ratios and stress-tested budgets reveal whether you have room for new obligations before you apply.",
        ],
      },
    ],
    example:
      "A borrower with $8,000 on a 22% card ($240 minimum) and a $320 car payment on $4,500 take-home pay dedicates over 12% of gross income to those two debts alone — before housing, student loans or savings.",
    keyTakeaways: [
      "Judge debt by rate, term, purpose and cash-flow impact — not labels.",
      "Secured debt is cheaper because collateral reduces lender risk.",
      "Required monthly payments matter as much as total balances for affordability.",
    ],
    faqs: [
      {
        q: "What is 'good debt'?",
        a: "Debt is 'good' when the asset or income it funds exceeds its cost and fits your budget. There is no universal list — context matters.",
      },
      {
        q: "Should I pay debt or invest extra cash?",
        a: "Compare guaranteed 'return' of debt payoff (the interest rate) to expected investment returns and liquidity needs. High-rate unsecured debt usually comes first.",
      },
      {
        q: "How much debt is too much?",
        a: "Common guidelines: housing under 28% of gross income, total debt under 36–43% DTI. Personal comfort below those ceilings is wise.",
      },
    ],
  },
  {
    slug: "credit-score",
    term: "Credit Score",
    short: "Numeric creditworthiness rating",
    definition:
      "A statistical score, typically 300–850, predicting how likely you are to repay borrowed money on time.",
    category: "Credit",
    updated: UPDATED,
    related: ["debt-to-income", "default", "debt", "cosigner"],
    calculators: ["personal-loan-calculator", "loan-comparison-calculator"],
    guides: ["credit-score-and-borrowing-costs", "apr-vs-interest-rate"],
    sections: [
      {
        id: "what-scores-predict",
        heading: "What scores predict",
        body: [
          "Credit scores distill years of payment behaviour into a single number lenders use for instant triage. They predict probability of serious delinquency, not wealth, income or character. High income with missed payments can score lower than moderate income with perfect history.",
          "Most US mortgage and auto underwriting uses FICO or VantageScore models. Scores you see in banking apps may differ slightly from the version a lender pulls.",
        ],
      },
      {
        id: "score-factors",
        heading: "What moves your score",
        body: [
          "Payment history is the largest factor — on-time payments build score; 30-day lates hurt quickly. Credit utilisation (balances vs limits) is second: keeping revolving utilisation under 30%, and ideally under 10%, supports higher scores.",
          "Length of history, credit mix (cards, instalment loans, mortgage) and recent hard inquiries matter less but still count. Our [[credit score guide|/guides/credit-score-and-borrowing-costs]] translates score bands into real dollar costs on a mortgage.",
        ],
      },
      {
        id: "score-and-pricing",
        heading: "How scores translate to money",
        body: [
          "Rate tiers are often stepped by 20-point bands. Moving from 660 to 740 on a $350,000 mortgage can save tens of thousands in interest over 30 years. On personal loans, subprime tiers may pay double-digit rates prime borrowers avoid.",
          "Improving score before applying — paying down balances, disputing errors, avoiding new inquiries — is often the highest-return preparation you can do.",
        ],
      },
    ],
    example:
      "On a $30,000 auto loan for 60 months, a borrower at 720 might qualify near 6% ($580/mo, ~$4,800 interest) while a 620 score might see 14% ($698/mo, ~$11,880 interest) — a $7,000+ difference for the same car.",
    keyTakeaways: [
      "Payment history and utilisation drive most score movement.",
      "Small score improvements can unlock materially better loan pricing.",
      "Check reports for errors before major applications.",
    ],
    faqs: [
      {
        q: "How often should I check my credit score?",
        a: "Monitoring monthly is reasonable when preparing to borrow. Free tools and annual credit reports complement each other.",
      },
      {
        q: "Do soft inquiries hurt my score?",
        a: "No. Soft pulls (pre-qualification, your own checks) do not affect FICO scores. Hard inquiries from applications do, briefly.",
      },
      {
        q: "How long do negative marks stay?",
        a: "Most late payments and collections age off reports after seven years. Bankruptcies can remain up to ten.",
      },
    ],
  },
  {
    slug: "debt-to-income",
    term: "Debt-to-Income Ratio",
    short: "DTI",
    definition:
      "Total monthly debt payments divided by gross monthly income, expressed as a percentage.",
    category: "Credit",
    updated: UPDATED,
    related: ["credit-score", "debt", "loan-to-value", "hoa-fees"],
    calculators: ["debt-to-income-calculator", "affordability-calculator"],
    guides: ["first-time-buyer-mortgage-guide", "credit-score-and-borrowing-costs"],
    sections: [
      {
        id: "how-dti-is-calculated",
        heading: "How DTI is calculated",
        body: [
          "Front-end DTI includes housing costs only — mortgage, taxes, insurance, HOA. Back-end DTI adds all recurring debt obligations: car loans, student loans, minimum credit card payments, personal loans and child support.",
          "Lenders use gross income (before taxes), not take-home pay. That means the payments take a bigger share of the money you actually receive than the ratio suggests, so check your budget against net income too.",
        ],
      },
      {
        id: "underwriting-limits",
        heading: "Typical underwriting limits",
        body: [
          "For conventional loans, Fannie Mae allows up to 36% when a person underwrites the loan by hand, or up to 45% with a strong enough [[credit score|/glossary/credit-score]] and cash reserves. Loans approved through its automated system can go up to 50%. Lenders can be stricter, and FHA, VA, auto and personal loans follow their own rules.",
          "You will often read that 43% is the legal ceiling for a qualified mortgage. That was the older rule: the general definition now compares the loan's APR with the market average instead of using a fixed DTI. Many lenders still treat 43% as a caution line.",
          "Below 36% is generally considered comfortable. Above 43%, new credit gets harder to find and a job loss or medical bill leaves little margin. Model yours with the [[debt-to-income calculator|/calculators/debt-to-income-calculator]].",
        ],
      },
      {
        id: "improving-dti",
        heading: "Improving DTI quickly",
        body: [
          "Because DTI uses required payments, not balances, paying off a small installment loan completely can lower the ratio more than putting the same money toward a large card balance.",
          "Increasing income also lowers DTI, but lenders prefer stable, documented earnings. Side income may count if history and tax records support it.",
        ],
      },
    ],
    example:
      "Gross income $6,000/mo; mortgage $1,600; car $400; student loan $250; card minimums $150. Back-end DTI = ($1,600+$400+$250+$150) / $6,000 = 40%.",
    keyTakeaways: [
      "DTI uses required monthly payments, not total debt balances.",
      "Back-end DTI includes all recurring obligations plus housing.",
      "Paying off small fixed loans can improve DTI faster than partial paydowns.",
    ],
    faqs: [
      {
        q: "What is a good debt-to-income ratio?",
        a: "36% or less for all debts, with 28% or less going to housing, is the usual target. On $6,000 of gross monthly income that is $2,160 for all debts and $1,680 for housing.",
      },
      {
        q: "Does rent count in DTI?",
        a: "Your current rent usually does not count when you apply for a mortgage on the home you will live in, because the new housing payment replaces it. It does matter for other loans, where lenders look at what you already pay for housing.",
      },
      {
        q: "Do utilities or groceries count in DTI?",
        a: "No. DTI includes debt obligations and housing costs, not living expenses.",
      },
      {
        q: "Will a balance transfer help DTI?",
        a: "Only if it lowers your required minimum payment. Zero-percent transfers may help temporarily; rising minimums after promo expiry can hurt.",
      },
      {
        q: "What DTI do lenders prefer for mortgages?",
        a: "Many aim for housing under 28% and total under 36%, but approvals go higher: up to 45% or 50% on conventional loans, depending on how the loan is underwritten.",
      },
    ],
  },
  {
    slug: "loan-to-value",
    term: "Loan-to-Value",
    short: "LTV",
    definition: "The loan amount as a percentage of the value of the asset securing it.",
    category: "Mortgage",
    updated: UPDATED,
    related: ["pmi", "equity", "collateral", "jumbo-loan"],
    calculators: ["mortgage-calculator", "heloc-calculator"],
    sections: [
      {
        id: "ltv-formula",
        heading: "How LTV is calculated",
        body: [
          "LTV = loan amount ÷ appraised value (or purchase price, whichever is lower on many programs). A $360,000 loan on a $400,000 home is 90% LTV. The remaining 10% is your equity cushion.",
          "On refinances, LTV uses current appraised value. Rising markets can drop LTV without extra paydown, unlocking better rates or PMI removal.",
        ],
      },
      {
        id: "ltv-and-pricing",
        heading: "LTV bands and pricing",
        body: [
          "Lenders price risk in steps. Crossing below 80% LTV often removes PMI on conventional loans. Below 60% may unlock best available rate tiers. Small down-payment increases can save more than equivalent rate negotiation.",
          "High LTV loans survived the underwriting stress of 2008-era reforms but still carry tighter scrutiny — reserves, credit score and DTI must compensate.",
        ],
      },
      {
        id: "combined-ltv",
        heading: "Combined LTV (CLTV)",
        body: [
          "When a second lien exists — HELOC, piggyback loan — lenders track combined LTV: total secured debt ÷ property value. A 80% first mortgage plus 10% HELOC equals 90% CLTV.",
          "CLTV limits how much equity you can access and affects refinance options. Cash-out refinances cap LTV below purchase money limits.",
        ],
      },
    ],
    example:
      "Home worth $500,000 with $380,000 first mortgage: LTV = 76%. A $50,000 HELOC raises CLTV to 86%, which may trigger PMI retention or block certain refinance products.",
    keyTakeaways: [
      "Lower LTV means lower lender risk and usually better pricing.",
      "The 80% LTV threshold is critical for PMI on conventional mortgages.",
      "CLTV includes all liens on the property, not just the first mortgage.",
    ],
    faqs: [
      {
        q: "Does LTV use purchase price or appraisal?",
        a: "Lenders typically use the lower of purchase price or appraised value at purchase. Refinances use current appraisal.",
      },
      {
        q: "Can LTV be over 100%?",
        a: "Yes, if property value falls below balance ('underwater'). Refinance options become limited until value or balance improves.",
      },
      {
        q: "How does a larger down payment affect LTV?",
        a: "More down payment lowers LTV, which can eliminate PMI, improve rate tier and reduce monthly payment.",
      },
    ],
  },
  {
    slug: "refinancing",
    term: "Refinancing",
    short: "Replacing a loan with a new one",
    definition:
      "Taking out a new loan to repay an existing one, usually to secure a lower rate or different term.",
    category: "Loan mechanics",
    updated: UPDATED,
    related: ["apr", "amortization", "balloon-payment"],
    calculators: ["refinancing-calculator", "loan-comparison-calculator"],
    sections: [
      {
        id: "when-it-works",
        heading: "When refinancing makes sense",
        body: [
          "Refinancing pays off when monthly savings accumulate faster than closing costs. Divide total closing costs by monthly payment reduction to find break-even months. If you will sell or pay off before break-even, refinancing loses money.",
          "Rate-and-term refinances lower cost or shorten maturity. Cash-out refinances tap equity but increase balance and often rate — useful for defined purposes with a repayment plan, risky for open-ended spending.",
        ],
      },
      {
        id: "term-reset-trap",
        heading: "The term-reset trap",
        body: [
          "Replacing a loan five years into a 30-year term with a new 30-year loan lowers payment but restarts the amortization clock. You may pay more lifetime interest despite a lower rate.",
          "Compare total interest remaining on the old loan vs total interest on the new loan over your expected holding period, not just monthly payment.",
        ],
      },
      {
        id: "credit-and-equity",
        heading: "Credit, equity and timing",
        body: [
          "Refinance approval requires credit, income, appraisal and LTV similar to purchase underwriting. Falling home values or job changes can block otherwise attractive rate drops.",
          "No-closing-cost refinances roll fees into rate or balance — convenient but not free. Evaluate implicit cost the same way as out-of-pocket fees.",
        ],
      },
    ],
    example:
      "Closing costs $4,800; monthly payment drops $160. Break-even ≈ 30 months. If you plan to move in two years, refinancing likely loses unless non-payment benefits (removing PMI) apply.",
    keyTakeaways: [
      "Always calculate break-even months before refinancing.",
      "Restarting term can increase lifetime interest even at a lower rate.",
      "Cash-out refi increases debt secured on your home — use with a clear plan.",
    ],
    faqs: [
      {
        q: "How often can I refinance?",
        a: "No legal limit, but each refinance costs money and resets underwriting. Lenders may require seasoning on recent loans.",
      },
      {
        q: "Does refinancing hurt my credit score?",
        a: "Hard inquiry and new account temporarily lower score. Long-term on-time payment on lower balance helps.",
      },
      {
        q: "Can I refinance with bad credit?",
        a: "Options narrow and rates rise. FHA streamline and certain programs exist but still require eligibility.",
      },
    ],
  },
  {
    slug: "amortization",
    term: "Amortization",
    short: "Scheduled repayment of principal and interest",
    definition:
      "The process of repaying a loan through regular level payments that cover interest and gradually retire the principal.",
    category: "Loan mechanics",
    updated: UPDATED,
    related: ["principal", "interest", "balloon-payment", "negative-amortization"],
    calculators: ["loan-calculator", "mortgage-calculator", "extra-payment-calculator"],
    guides: ["how-loan-interest-works"],
    sections: [
      {
        id: "level-payments",
        heading: "Why payments stay level while split changes",
        body: [
          "Fully amortizing loans use equal payments over the term. Each payment satisfies current interest due; the remainder reduces [[principal|/glossary/principal]]. As principal falls, interest portion shrinks, so principal portion grows even though total payment is fixed.",
          "This mathematics produce the characteristic front-loaded interest curve on long mortgages — a feature of the formula, not lender trickery. Read [[How Loan Interest Actually Works|/guides/how-loan-interest-works]] for why early payments feel like they barely move the balance.",
        ],
      },
      {
        id: "reading-schedule",
        heading: "Reading an amortization schedule",
        body: [
          "A schedule lists payment number, payment amount, interest, principal and remaining balance for every period. Export from our calculators to CSV for budgeting or tax planning.",
          "Schedules assume no prepayment and fixed rate. Extra payments, rate changes or missed payments require revised projections.",
        ],
      },
      {
        id: "negative-amortization",
        heading: "Negative amortization",
        body: [
          "If payment is insufficient to cover interest, unpaid interest may capitalize — add to balance. Balance grows even while paying. Some historical ARM products allowed this temporarily; most today do not.",
          "Always confirm your loan fully amortizes over the stated term unless you explicitly chose a balloon or interest-only structure.",
        ],
      },
    ],
    example:
      "Year 1 on a $250,000 30-year mortgage at 7%: about $20,700 goes to interest vs $4,200 to principal. By year 25, those figures roughly reverse.",
    keyTakeaways: [
      "Amortization spreads principal repayment across the full term.",
      "Early payments are interest-heavy; prepayments change the schedule dramatically.",
      "Review the full schedule, not just the first payment, before borrowing.",
    ],
    faqs: [
      {
        q: "What is an amortization period vs mortgage term?",
        a: "They are often the same on fixed loans. Some products amortize over 30 years but balloon at 10 — payment based on 30, balance due at 10.",
      },
      {
        q: "Do all loans amortize?",
        a: "Interest-only and balloon loans do not fully amortize unless extra principal payments are made.",
      },
      {
        q: "How do extra payments affect amortization?",
        a: "They reduce balance immediately, shortening term and reducing total interest. Specify principal application.",
      },
    ],
  },
  {
    slug: "collateral",
    term: "Collateral",
    short: "Security pledged against a loan",
    definition: "An asset a borrower pledges that the lender can seize if the loan defaults.",
    category: "Fundamentals",
    updated: UPDATED,
    related: ["default", "equity", "loan-to-value", "short-sale"],
    calculators: ["heloc-calculator", "auto-loan-calculator"],
    sections: [
      {
        id: "why-collateral-lowers-rates",
        heading: "Why secured loans cost less",
        body: [
          "Collateral gives the lender a recovery path if you stop paying. Repossession or foreclosure is costly, but better than unsecured collection on a defaulted card balance. Lower expected loss translates to lower rates.",
          "Auto loans and mortgages are classic secured products. Credit cards are unsecured — no asset to seize — which partly explains double-digit APRs.",
        ],
      },
      {
        id: "risk-to-borrower",
        heading: "Risk shifted to the borrower",
        body: [
          "Pledging collateral means default is not abstract. You can lose transportation or housing. Consolidating card debt into a home equity loan cuts rate but puts the roof over your head in the chain of obligation.",
          "Borrow only what secured structure requires and maintain insurance on pledged assets as the note requires.",
        ],
      },
      {
        id: "valuation-and-ltv",
        heading: "Valuation and loan-to-value",
        body: [
          "Lenders lend against appraised or market value, not your emotional attachment. Collateral value can fall — underwater mortgages occur when balance exceeds value.",
          "LTV measures lender cushion. More equity means more collateral protection for the lender and more safety margin for you.",
        ],
      },
    ],
    example:
      "Default on a $15,000 unsecured card damages credit and triggers collections. Default on a $15,000 auto loan may add repossession and deficiency balance if the car sells for less than owed.",
    keyTakeaways: [
      "Collateral reduces rate by giving lenders an asset to recover.",
      "Secured debt puts specific property at risk — weigh that before consolidating.",
      "Insurance and maintenance protect collateral value for both parties.",
    ],
    faqs: [
      {
        q: "Can lenders take collateral without court approval?",
        a: "Auto repossession often follows contract terms after default. Mortgages require foreclosure process varying by state.",
      },
      {
        q: "What assets can be collateral?",
        a: "Real estate, vehicles, cash deposits, securities and business equipment are common. Lenders specify acceptable collateral.",
      },
      {
        q: "Is a personal guarantee collateral?",
        a: "A guarantee is a promise to repay, not an asset pledge. Business owners often sign both.",
      },
    ],
  },
  {
    slug: "fixed-rate",
    term: "Fixed Rate",
    short: "Rate locked for the term",
    definition: "An interest rate that does not change for a defined period or the life of the loan.",
    category: "Rates",
    updated: UPDATED,
    related: ["variable-rate", "apr", "refinancing", "rate-lock"],
    calculators: ["mortgage-calculator", "loan-calculator"],
    sections: [
      {
        id: "certainty-premium",
        heading: "The certainty premium",
        body: [
          "Fixed rates embed the lender's forecast of future interest rates plus a margin for rate risk they absorb on your behalf. You pay slightly more at origination than the starting variable rate in exchange for payment stability.",
          "For households on tight budgets or fixed incomes, predictable payments outweigh the chance of benefiting from rate declines.",
        ],
      },
      {
        id: "fixed-period-products",
        heading: "Fixed for life vs fixed period",
        body: [
          "US fixed-rate mortgages typically fix for 15 or 30 years. UK and other markets offer shorter fixed periods then revert to variable. Read whether 'fixed' means life-of-loan or promotional window.",
          "Personal and auto loans are commonly fixed for full term. Credit cards are variable unless a promotional 0% APR temporarily fixes purchase APR.",
        ],
      },
      {
        id: "when-fixed-wins",
        heading: "When fixed rate wins",
        body: [
          "Rising-rate environments favour locking fixed. Falling-rate environments reward variable or frequent refinancing — if closing costs allow.",
          "If you plan to hold debt 5+ years and rates are historically low, fixed rate removes regret risk. Short bridges — fix-and-flip, brief auto note — may suit variable or short fixed terms.",
        ],
      },
    ],
    example:
      "Choosing 30-year fixed at 6.5% vs ARM starting at 5.5% saves money only if variable rates stay low long enough. A 2-point rate rise on the ARM after year five can erase early savings.",
    keyTakeaways: [
      "Fixed rates trade a small premium for payment predictability.",
      "Confirm whether 'fixed' covers the full term or a teaser period.",
      "Long holding periods in uncertain rate climates favour fixing.",
    ],
    faqs: [
      {
        q: "Can I switch from variable to fixed?",
        a: "Some loans allow conversion; most require refinance to lock a new fixed rate.",
      },
      {
        q: "Do fixed-rate loans allow prepayment?",
        a: "Most consumer fixed loans permit prepayment without penalty; some commercial notes do not.",
      },
      {
        q: "Why are 15-year fixed rates lower than 30-year?",
        a: "Shorter lender exposure and faster principal return justify lower pricing.",
      },
    ],
  },
  {
    slug: "variable-rate",
    term: "Variable Rate",
    short: "Rate that moves with a benchmark",
    definition:
      "An interest rate that changes over time, tracking a reference rate set by a central bank or market index.",
    category: "Rates",
    updated: UPDATED,
    related: ["fixed-rate", "apr", "collateral", "rate-cap"],
    calculators: ["heloc-calculator", "refinancing-calculator"],
    sections: [
      {
        id: "benchmarks-and-margins",
        heading: "Benchmarks and margins",
        body: [
          "Variable products quote as index + margin — e.g. prime + 2%. When prime rises, your rate rises by the same amount unless caps apply. HELOCs, ARMs and many credit cards work this way.",
          "Loan documents specify index, margin, adjustment frequency and caps on how much rate can change per period and over life of loan.",
        ],
      },
      {
        id: "payment-shock",
        heading: "Payment shock risk",
        body: [
          "Rising rates increase required payment on revolving and amortizing variable debt. Borrowers who qualified at the initial low payment may struggle after resets if income did not grow.",
          "Stress-test payments at rate caps shown in disclosures — not just today's index level — before choosing variable.",
        ],
      },
      {
        id: "when-variable-fits",
        heading: "When variable rate fits",
        body: [
          "Short expected holding period, falling-rate outlook, or ability to absorb higher payments favour variable. HELOCs for temporary bridge financing are classic use cases.",
          "Long-term core housing debt often favours fixed rate unless ARM caps and initial fixed period align with known move date.",
        ],
      },
    ],
    example:
      "A $50,000 HELOC at prime (8%) + 1% starts at 9%. If prime rises 2 points, rate becomes 11% and interest-only payment on full draw rises by about $83/month per $50,000 balance.",
    keyTakeaways: [
      "Variable rates move with benchmarks — your payment is not guaranteed.",
      "Read adjustment caps and stress-test worst-case scenarios.",
      "Best for short horizons or when you can absorb rate increases.",
    ],
    faqs: [
      {
        q: "What is a rate cap on an ARM?",
        a: "Limits how much rate can increase per adjustment and over the loan life. Caps vary by product.",
      },
      {
        q: "Are credit cards fixed or variable?",
        a: "Most are variable tied to prime or similar index. Promotional 0% rates are temporary.",
      },
      {
        q: "Can variable rates go down?",
        a: "Yes, when the benchmark falls. Some loans have floors preventing rates below a minimum.",
      },
    ],
  },
  {
    slug: "balloon-payment",
    term: "Balloon Payment",
    short: "Large lump sum at maturity",
    definition:
      "A single large payment due at the end of a loan that was not fully amortized over its term.",
    category: "Loan mechanics",
    updated: UPDATED,
    related: ["amortization", "refinancing", "default"],
    calculators: ["balloon-payment-calculator", "business-loan-calculator"],
    sections: [
      {
        id: "structure",
        heading: "How balloon structures work",
        body: [
          "Payments may be calculated as if the loan amortizes over 30 years but the note matures in 5 — leaving a large remaining balance due at maturity. Monthly cost is low; final obligation is not.",
          "Business and commercial real estate loans use balloons frequently. Some auto leases are structurally similar with residual value due at end.",
        ],
      },
      {
        id: "refinance-risk",
        heading: "Refinance and rollover risk",
        body: [
          "Balloon maturity assumes you refinance, sell the asset or pay cash. If credit markets tighten or asset value falls, rollover may fail — forcing sale or default.",
          "Plan the exit before entering: confirm refinance eligibility, asset liquidity and timeline alignment.",
        ],
      },
      {
        id: "vs-fully-amortizing",
        heading: "Balloon vs fully amortizing",
        body: [
          "Fully amortizing loans have zero balance at maturity if all payments made. Balloons trade lower interim payment for concentration of risk at end.",
          "Compare total interest and terminal obligation, not just monthly payment, when evaluating balloon offers.",
        ],
      },
    ],
    example:
      "A $200,000 loan with payments amortized over 30 years but 7-year balloon may show ~$1,330/month — then require ~$175,000 lump sum at year 7 if no extra principal paid.",
    keyTakeaways: [
      "Balloons lower monthly payment but concentrate repayment at maturity.",
      "Have a credible plan to refinance, sell or pay before the balloon date.",
      "Credit and collateral conditions at maturity may differ from today.",
    ],
    faqs: [
      {
        q: "Can I pay a balloon early?",
        a: "Often yes, subject to prepayment terms. Some commercial notes include yield maintenance penalties.",
      },
      {
        q: "Are balloon loans common for homes?",
        a: "Rare for owner-occupied mortgages after reforms. More common in business and investment property.",
      },
      {
        q: "What happens if I cannot pay the balloon?",
        a: "Default, foreclosure or repossession depending on collateral. Negotiate extension before maturity if possible.",
      },
    ],
  },
  {
    slug: "default",
    term: "Default",
    short: "Failure to meet loan terms",
    definition:
      "The failure to make required payments or otherwise comply with the terms of a credit agreement.",
    category: "Fundamentals",
    updated: UPDATED,
    related: ["collateral", "credit-score", "debt", "charge-off"],
    calculators: ["debt-payoff-calculator", "debt-consolidation-calculator"],
    sections: [
      {
        id: "stages-of-delinquency",
        heading: "Stages before default",
        body: [
          "Delinquency usually starts at 30 days late, escalating through 60 and 90 days with increasing credit damage and fees. Default is the point where the lender treats the loan as seriously breached — often after 90–120 days on instalment debt, sooner on some products.",
          "Early contact with the lender opens hardship programmes, forbearance or modified terms. Silence accelerates collections and legal action.",
        ],
      },
      {
        id: "consequences",
        heading: "Consequences of default",
        body: [
          "Credit score drops sharply; negative marks persist years. Collections, lawsuits and wage garnishment may follow unsecured debt. Secured debt adds repossession or foreclosure.",
          "Deficiency balances can remain after repossession if asset sale does not cover debt plus fees. Bankruptcy may be last resort with long-lasting credit impact.",
        ],
      },
      {
        id: "recovery",
        heading: "Recovery and prevention",
        body: [
          "Rebuild with secured card or credit-builder loan, on-time payments and reduced utilisation. Time and consistent behaviour restore score faster than ignoring the problem.",
          "Prevention: emergency fund, insurance, realistic DTI at origination and proactive contact at first sign of payment trouble.",
        ],
      },
    ],
    example:
      "90 days late on a mortgage triggers default proceedings varying by state. Credit score may fall 100+ points; foreclosure timeline begins if not cured.",
    keyTakeaways: [
      "Contact lenders early — options shrink as delinquency ages.",
      "Secured default can mean losing collateral, not just credit damage.",
      "Recovery is possible but requires sustained on-time behaviour afterward.",
    ],
    faqs: [
      {
        q: "Does one late payment count as default?",
        a: "Usually not. Default follows extended delinquency or covenant breach per contract terms.",
      },
      {
        q: "Can defaulted debt be settled for less?",
        a: "Sometimes, via negotiation or collections settlement. Tax and credit consequences may apply.",
      },
      {
        q: "How long does default stay on credit reports?",
        a: "Typically seven years from first delinquency date for most negative items.",
      },
    ],
  },
  {
    slug: "equity",
    term: "Equity",
    short: "Value owned outright",
    definition:
      "The difference between an asset's market value and the debt secured against it.",
    category: "Mortgage",
    updated: UPDATED,
    related: ["loan-to-value", "principal", "collateral", "bridge-loan"],
    calculators: ["heloc-calculator", "mortgage-calculator"],
    sections: [
      {
        id: "building-equity",
        heading: "How equity builds",
        body: [
          "Equity grows when you pay down principal and when market value rises. Paydown is predictable; appreciation is not. Both contributed to homeowner wealth in many markets over the past decade.",
          "Equity is paper wealth until accessed via sale or borrowing. Transaction costs on sale — agent fees, taxes — reduce cash realized.",
        ],
      },
      {
        id: "accessing-equity",
        heading: "Ways to access home equity",
        body: [
          "Cash-out refinance replaces first mortgage with larger loan, pocketing difference. HELOC provides revolving credit with variable rate. Home equity loan gives fixed lump sum and fixed payment.",
          "Each converts equity back into debt secured on your home. Use for value-adding projects or high-ROI debt payoff, not discretionary spending without repayment plan.",
        ],
      },
      {
        id: "equity-risk",
        heading: "Equity risk in downturns",
        body: [
          "Falling prices shrink or erase equity quickly. High-LTV owners may become unable to sell without bringing cash to closing. Negative equity limits mobility and refinance options.",
          "Maintaining equity cushion — through down payment, paydown or conservative LTV borrowing — preserves flexibility.",
        ],
      },
    ],
    example:
      "Home worth $450,000 with $320,000 mortgage has $130,000 equity (29%). A 10% price drop removes $45,000 of that equity instantly without any change in loan balance.",
    keyTakeaways: [
      "Equity = value minus secured debt; it builds via paydown and appreciation.",
      "Tapping equity re-leverages your home — treat it as serious debt.",
      "Price declines can wipe equity faster than paydown builds it.",
    ],
    faqs: [
      {
        q: "How much equity can I borrow?",
        a: "Most lenders cap combined LTV at 80–90% including existing mortgage and new borrowing.",
      },
      {
        q: "Is home equity guaranteed?",
        a: "No. Markets fluctuate. Equity is an estimate until you sell or borrow against appraised value.",
      },
      {
        q: "Does equity affect PMI removal?",
        a: "Yes. Reaching 80% LTV through paydown or appreciation can eliminate PMI on conventional loans.",
      },
    ],
  },
];

import { glossaryAdditions } from "./glossary-additions";

const enriched = new Set<string>(GLOSSARY_INSIGHT_SLUGS);

const termDates: Record<string, string> = GLOSSARY_TERM_UPDATED;

/** Terms that gained computed tables, or were added or rewritten later, carry the date of that change. */
const withInsightDate = (g: GlossaryTerm): GlossaryTerm => {
  const dates = [g.updated, enriched.has(g.slug) ? GLOSSARY_INSIGHTS_UPDATED : "", termDates[g.slug] ?? ""].filter(Boolean).sort();
  return { ...g, updated: dates.at(-1)! };
};

export const glossary: GlossaryTerm[] = [...glossaryEntries, ...glossaryAdditions]
  .map(attachKeywords)
  .map(withInsightDate);

export const glossaryBySlug = (slug: string) => glossary.find((g) => g.slug === slug);

export const glossaryCategories = [...new Set(glossary.map((g) => g.category))].sort();
