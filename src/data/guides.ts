import type { ChangeNote } from "@/components/editorial-byline";

/** Rich content blocks a guide section can mix with plain paragraphs. Strings support [[label|/path]] links. */
export type GuideBlock =
  | { type: "subheading"; text: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "table"; caption: string; columns: string[]; rows: string[][]; note?: string }
  | { type: "callout"; tone: "tip" | "warning" | "info"; title: string; text: string }
  | { type: "steps"; items: { title: string; text: string }[] }
  | { type: "formula"; expression: string; legend: { symbol: string; meaning: string }[] }
  | { type: "example"; title: string; rows: { label: string; value: string }[]; text?: string };

export type GuideContent = string | GuideBlock;

export interface Guide {
  slug: string;
  title: string;
  /** Shorter <title> for search results, when the H1 is too long for one. */
  seoTitle?: string;
  excerpt: string;
  category: string;
  keywords: string[];
  readTime: string;
  author: string;
  /** Empty when nobody reviewed the guide after it was written; the page then does not claim a check. */
  reviewer: string;
  published: string;
  updated: string;
  /** Optional note describing the latest real update, shown under the byline. */
  changeNote?: ChangeNote;
  /** Three to five one-line answers shown in a box above the article body. */
  keyTakeaways?: string[];
  sections: { id: string; heading: string; body: GuideContent[] }[];
  faqs: { q: string; a: string }[];
  sources: string[];
  /** Addresses of sources that have no rule in sources.ts, by source text (added by scripts/add-guide.py). */
  sourceLinks?: Record<string, string>;
  calculators: string[];
  related: string[];
  terms?: string[];
}

export const guides: Guide[] = [
  {
    slug: "how-loan-interest-works",
    title: "How Loan Interest Actually Works",
    excerpt:
      "Why your first payment is mostly interest, how amortization front-loads lender profit, and what that means for overpayments.",
    category: "Loans",
    keywords: [
      "how loan interest works",
      "loan interest explained",
      "amortization interest",
      "why payments are mostly interest",
      "loan overpayment",
    ],
    readTime: "7 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-02-11",
    updated: "2026-07-28",
    sections: [
      {
        id: "the-balance-rule",
        heading: "Interest is charged on the balance, not the loan",
        body: [
          "The single most useful fact about borrowing is that interest accrues on what you currently owe, not on what you originally borrowed. Each month the lender multiplies your outstanding [[principal|/glossary/principal]] by one-twelfth of the annual rate, and that figure is deducted from your payment before anything reduces the debt.",
          "This is why the same rate can feel wildly different on two loans. A short term drives the balance down fast, so little interest accumulates. A long term keeps the balance high for years, and the interest compounds accordingly.",
        ],
      },
      {
        id: "front-loading",
        heading: "Why early payments are mostly interest",
        body: [
          "[[Amortization|/glossary/amortization]] produces one level payment for the whole term. Because the balance is highest at the start, the interest portion is also highest at the start — on a typical 30-year mortgage, roughly three quarters of the first year's payments go to the lender rather than to your equity.",
          "The split flips slowly. Most borrowers do not cross the point where more than half of each payment reduces principal until well past the loan's midpoint. Use our [[extra payment calculator|/calculators/extra-payment-calculator]] to see how overpayments change this curve.",
        ],
      },
      {
        id: "overpayments",
        heading: "The overpayment multiplier",
        body: [
          "Because an extra payment goes entirely to principal, it removes every future interest charge that portion of the balance would have generated. A single $1,000 overpayment in year one of a 30-year loan at 6.25% avoids roughly $5,300 of interest.",
          "The same $1,000 paid in year twenty avoids only a few hundred dollars. Timing, not size, is the dominant variable — see [[How Loan Interest Actually Works|/guides/how-loan-interest-works]] for the full breakdown.",
        ],
      },
      {
        id: "what-to-do",
        heading: "What this means in practice",
        body: [
          "Compare loans on total cost rather than monthly payment. Prefer the shortest term your cash flow safely supports. Confirm that overpayments are applied to principal immediately rather than held against future instalments, and check for early repayment charges before you commit.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why is most of my payment going to interest?",
        a: "Interest is calculated on the outstanding balance, which is at its highest at the start of the loan. As the balance falls, the interest portion shrinks and the principal portion grows.",
      },
      {
        q: "Does making one extra payment a year help?",
        a: "Substantially. One extra monthly payment per year typically shortens a 30-year mortgage by four to six years and saves tens of thousands in interest.",
      },
    ],
    sources: [
      "Consumer Financial Protection Bureau — Understand the different kinds of loans available",
      "Federal Reserve — Consumer Credit Statistical Release G.19",
    ],
    calculators: ["loan-calculator", "extra-payment-calculator", "mortgage-calculator"],
    related: ["apr-vs-interest-rate", "debt-snowball-vs-avalanche", "how-to-calculate-loan-payment"],
    terms: ["amortization", "principal", "interest"],
  },
  {
    slug: "apr-vs-interest-rate",
    title: "APR vs Interest Rate: What's the Difference? (With Examples)",
    excerpt:
      "The interest rate prices the money you borrow; the APR adds the fees. Worked personal loan and mortgage examples show when each number matters.",
    category: "Loans",
    keywords: [
      "APR vs interest rate",
      "difference between APR and interest rate",
      "is APR the same as interest rate",
      "APR vs interest rate personal loan",
      "APR vs interest rate example",
      "APR explained",
      "true cost of borrowing",
    ],
    readTime: "11 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-03-04",
    updated: "2026-12-15",
    changeNote: {
      date: "2026-12-15",
      text: "Expanded with worked personal loan and mortgage examples, the fees Regulation Z includes in the APR, credit card APR, and how to compare Loan Estimates.",
    },
    keyTakeaways: [
      "The interest rate is the yearly cost of the money you borrow. The APR is the interest rate plus required fees, spread over the loan's term.",
      "With no fees the two are equal; with fees the APR is higher. A $20,000 loan at 12% with a 5% origination fee has an APR of 14.28%.",
      "Compare offers on APR when you will keep the loan for most of its term — a lower APR then means a lower total cost.",
      "If you might repay, refinance or sell early, compare total cost to your expected exit date: up-front fees weigh far more over a short hold.",
      "On credit cards the APR is just the interest rate; annual and other fees are disclosed separately.",
    ],
    sections: [
      {
        id: "short-answer",
        heading: "The short answer",
        body: [
          "The [[interest rate|/glossary/interest]] is the price of the money itself: the percentage of the balance you pay each year to borrow it. Your monthly payment is calculated from it.",
          "The [[APR|/glossary/apr]] (annual percentage rate) is the price of the whole loan. It starts from the interest rate and adds the fees you must pay to get the loan — such as an [[origination fee|/glossary/origination-fee]] or [[mortgage points|/glossary/mortgage-points]] — then expresses that total cost as one yearly rate. The federal Truth in Lending Act requires lenders to disclose it so borrowers can compare offers on the same basis.",
          {
            type: "table",
            caption: "Interest rate vs APR at a glance",
            columns: ["", "Interest rate", "APR"],
            rows: [
              ["What it measures", "Cost of borrowing the principal", "Cost of the loan, including required fees"],
              ["Used to calculate", "Your monthly payment", "Nothing — it is a comparison figure"],
              ["Includes fees?", "No", "Yes: origination fees, points and other finance charges"],
              ["When the loan has no fees", "Same as the APR", "Same as the interest rate"],
              ["Best for", "Budgeting the payment", "Comparing offers you will keep for most of the term"],
            ],
          },
          "So the APR is never lower than the interest rate. When the two match, the loan has no fees that count toward the APR; the wider the gap, the more you are paying up front.",
        ],
      },
      {
        id: "personal-loan-example",
        heading: "Example: a personal loan with an origination fee",
        body: [
          "Personal loan fees are usually deducted from the loan before you receive it. You repay the full amount, but you only get to use part of it — and the APR captures that.",
          {
            type: "example",
            title: "$20,000 personal loan at 12% for 5 years, 5% origination fee",
            rows: [
              { label: "Origination fee (deducted up front)", value: "$1,000" },
              { label: "Cash you receive", value: "$19,000" },
              { label: "Monthly payment (on $20,000 at 12%)", value: "$444.89" },
              { label: "Total interest over 60 months", value: "$6,693.40" },
              { label: "Total cost: interest + fee", value: "$7,693.40" },
              { label: "APR", value: "14.28%" },
            ],
            text: "The APR is the rate at which 60 payments of $444.89 repay $19,000 — the money you actually received. Check any offer with the [[APR calculator|/calculators/apr-calculator]].",
          },
          "The same 12% rate produces a very different APR depending on the fee, so the headline rate alone tells you little about the cost:",
          {
            type: "table",
            caption: "$20,000 at 12% for 5 years — APR by origination fee",
            columns: ["Origination fee", "Fee in dollars", "You receive", "APR"],
            rows: [
              ["None", "$0", "$20,000", "12.00%"],
              ["1%", "$200", "$19,800", "12.44%"],
              ["3%", "$600", "$19,400", "13.35%"],
              ["5%", "$1,000", "$19,000", "14.28%"],
              ["8%", "$1,600", "$18,400", "15.74%"],
            ],
            note: "Monthly payment is $444.89 in every row, because it is calculated on the full $20,000 at the 12% interest rate.",
          },
          {
            type: "callout",
            tone: "tip",
            title: "A higher rate can be the cheaper loan",
            text: "A second lender offers 13% with no fee. Its payment is $455.06 and total interest is $7,303.60 — $389.80 less than the 12% loan's $7,693.40 of interest plus fees. Its 13% APR is lower than 14.28%, which is exactly what the APR is for. See the [[$20,000 personal loan payment table|/payments/20000-personal-loan-payment/]] for other rates and terms.",
          },
          "A shorter term raises the APR for the same fee, because the fee is spread over fewer months: the same 12% loan with a 5% fee has an APR of 15.61% over 3 years.",
        ],
      },
      {
        id: "mortgage-example",
        heading: "Example: two mortgage offers",
        body: [
          "Mortgages show the trade-off most clearly, because you can often pay points and fees to buy a lower rate. Take a $300,000, 30-year fixed loan:",
          {
            type: "table",
            caption: "$300,000 30-year fixed mortgage — two offers",
            columns: ["", "Offer A", "Offer B"],
            rows: [
              ["Interest rate", "6.00%", "6.35%"],
              ["Points and lender fees", "$6,000", "$0"],
              ["Monthly principal and interest", "$1,798.65", "$1,866.71"],
              ["APR", "6.19%", "6.35%"],
            ],
            note: "APR computed on the $294,000 financed after fees. Taxes, insurance and fees excluded from the APR (see below) are left out of both offers.",
          },
          "Offer A has the lower APR, and over the full 30 years it is cheaper. But it starts $6,000 behind and catches up only $68.06 a month, so who wins depends on how long you keep the loan:",
          {
            type: "table",
            caption: "Interest plus fees paid by the time you sell or refinance",
            columns: ["Keep the loan for", "Offer A (6.00% + $6,000)", "Offer B (6.35%, no fees)", "Cheaper"],
            rows: [
              ["3 years", "$59,004", "$56,161", "B by $2,843"],
              ["5 years", "$93,082", "$92,346", "B by $736"],
              ["7 years", "$126,005", "$127,368", "A by $1,363"],
              ["10 years", "$172,895", "$177,369", "A by $4,474"],
              ["30 years", "$353,514", "$372,016", "A by $18,502"],
            ],
            note: "Break-even is month 69, about 5 years and 9 months. Each figure is total interest paid plus up-front fees; principal repaid is excluded because you would owe it either way.",
          },
          "The APR assumes you keep the loan to the end. Many borrowers sell or [[refinance|/glossary/refinancing]] well before then, which is why the break-even point matters as much as the APR. Run your own numbers with the [[mortgage points calculator|/calculators/mortgage-points-calculator]] or the [[loan comparison calculator|/calculators/loan-comparison-calculator]].",
        ],
      },
      {
        id: "how-apr-is-calculated",
        heading: "How APR is calculated",
        body: [
          "Under the Truth in Lending Act's Regulation Z, the APR is the yearly rate that makes the present value of your scheduled payments equal the amount financed — the loan amount minus the prepaid finance charges.",
          {
            type: "formula",
            expression: "Amount financed = Σ Payment ÷ (1 + APR/12)^k, for k = 1 … n",
            legend: [
              { symbol: "Amount financed", meaning: "Loan amount minus prepaid finance charges (fees paid at closing or deducted from the loan)" },
              { symbol: "Payment", meaning: "The scheduled monthly payment, calculated from the interest rate" },
              { symbol: "n", meaning: "Number of monthly payments" },
              { symbol: "APR", meaning: "The annual rate that makes both sides equal" },
            ],
          },
          "There is no shortcut formula: the APR is found by trial and error, which is how calculators and lenders' software solve it.",
          {
            type: "steps",
            items: [
              { title: "Calculate the payment", text: "Use the interest rate and the full loan amount. $20,000 at 12% for 60 months gives $444.89. Our guide on [[how to calculate a loan payment|/guides/how-to-calculate-loan-payment]] shows the formula." },
              { title: "Find the amount financed", text: "Subtract prepaid finance charges: $20,000 − $1,000 fee = $19,000." },
              { title: "Solve for the rate", text: "Find the rate at which 60 payments of $444.89 are worth exactly $19,000 today. That rate, 14.28%, is the APR." },
            ],
          },
          "Lenders must disclose an APR within one-eighth of a percentage point of the true figure on regular loans, and within one-quarter of a point on irregular ones, such as loans with uneven payments.",
        ],
      },
      {
        id: "whats-included",
        heading: "Which fees are in the APR — and which are not",
        body: [
          "The APR includes only the finance charge as Regulation Z defines it: costs you pay because you are borrowing. Costs you would pay in a cash purchase, and certain real estate fees, stay out.",
          {
            type: "table",
            caption: "Common loan costs and the APR",
            columns: ["Cost", "In the APR?"],
            rows: [
              ["Interest", "Yes"],
              ["Origination, underwriting and processing fees charged by the lender", "Yes"],
              ["Discount points paid to lower the rate", "Yes"],
              ["Mortgage broker fees", "Yes"],
              ["Mortgage insurance premiums, including [[PMI|/glossary/pmi]]", "Yes"],
              ["Prepaid interest charged at closing", "Yes"],
              ["Appraisal, credit report and flood determination fees (mortgages)", "No, if bona fide and reasonable"],
              ["Title insurance and title examination (mortgages)", "No"],
              ["Recording fees paid to government offices", "No, if itemized and disclosed"],
              ["Property taxes and homeowners insurance paid into [[escrow|/glossary/escrow]]", "No"],
              ["Late fees and [[prepayment penalties|/glossary/prepayment-penalty]]", "No — they depend on what you do later"],
            ],
            note: "Based on 12 CFR 1026.4. The exclusions for appraisal, title and similar fees apply to loans secured by real estate.",
          },
          "This is why two mortgages with the same APR can still need different amounts of cash at closing. Look at the full [[closing costs|/glossary/closing-costs]], not just the APR.",
        ],
      },
      {
        id: "credit-cards",
        heading: "APR on credit cards",
        body: [
          "On a credit card, the APR and the interest rate are the same thing. Annual fees, balance transfer fees and cash advance fees are disclosed separately and do not change the APR.",
          "A card can carry several APRs at once — for purchases, balance transfers, cash advances and a penalty APR after a late payment. Interest is usually charged daily: the issuer divides the APR by 365 to get a daily periodic rate. A 24% APR is about 0.0658% a day, and because unpaid interest is added to the balance, the effective yearly cost of carrying a balance is about 27.1%. Paying the statement balance in full by the due date avoids interest on purchases entirely. Our guide to [[how credit card interest works|/guides/credit-card-interest-explained]] goes through a full billing cycle.",
        ],
      },
      {
        id: "apr-vs-apy",
        heading: "APR vs APY",
        body: [
          "APR is a borrowing figure and does not include compounding. [[APY|/glossary/apy]] (annual percentage yield) is a savings figure that does: it shows what a deposit earns in a year once interest earns interest, under the Truth in Savings Act. For the same rate, APY is higher than APR whenever interest compounds more than once a year.",
          "If you want to compare a loan's cost on a compounded basis, convert the rate yourself: 12% compounded monthly is an effective annual rate of 12.68%. Our guide on [[how loan interest works|/guides/how-loan-interest-works]] explains [[compound interest|/glossary/compound-interest]] in more detail.",
        ],
      },
      {
        id: "limits",
        heading: "When the APR can mislead you",
        body: [
          {
            type: "list",
            items: [
              "**You will not keep the loan to term.** The APR spreads fees over the full term. Sell, refinance or pay off early and your effective cost is higher than the disclosed APR, as the mortgage table shows. Compare total cost to your expected exit date instead — our [[refinance break-even guide|/guides/mortgage-refinance-break-even]] shows how.",
              "**The rate can change.** For [[variable-rate|/glossary/variable-rate]] loans and [[adjustable-rate mortgages|/glossary/adjustable-rate-mortgage]], the APR assumes the index stays at today's value for the life of the loan. If rates rise, your real cost will be higher.",
              "**Some costs are left out.** Title, appraisal and other excluded fees can add thousands to a mortgage without moving the APR.",
              "**The loan amounts differ.** APR compares cost per dollar borrowed. A slightly lower APR on a larger loan can still mean more interest in total.",
              "**Optional add-ons.** Credit insurance and similar products are usually excluded when they are truly optional — but they still cost money if you accept them.",
            ],
          },
        ],
      },
      {
        id: "how-to-compare",
        heading: "How to compare loan offers",
        body: [
          {
            type: "steps",
            items: [
              { title: "Get offers for the same loan", text: "Same amount, same term and the same type of rate. APRs for a 3-year and a 5-year loan are not comparable." },
              { title: "Compare the APRs", text: "If you expect to keep the loan for most of its term, the lower APR is the cheaper loan." },
              { title: "Check your time horizon", text: "If you may repay, refinance or sell within a few years, add up payments and fees to that date for each offer, or find the break-even month as in the mortgage example." },
              { title: "Read the fee list", text: "For a mortgage, page 3 of the Loan Estimate shows the APR, the Total Interest Percentage and what you will have paid \"In 5 Years\" — a ready-made short-horizon comparison." },
              { title: "Confirm the payment fits", text: "Budget with the monthly payment, which comes from the interest rate. Our [[personal loan calculator|/calculators/personal-loan-calculator]] and [[mortgage calculator|/calculators/mortgage-calculator]] show it alongside the total cost." },
            ],
          },
          "Your [[credit score|/glossary/credit-score]] drives both numbers. See how much a better score is worth in [[credit score and borrowing costs|/guides/credit-score-and-borrowing-costs]], and compare current lender APR ranges in our [[best personal loans|/best-loans/personal-loans/]] review.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is APR the same as the interest rate?",
        a: "Only when the loan has no fees that count as finance charges. Otherwise the APR is higher, because it adds those fees to the interest rate. On credit cards the two are the same: the APR is the interest rate.",
      },
      {
        q: "Is APR always higher than the interest rate?",
        a: "It is equal when there are no qualifying fees and higher when there are. It is never lower than the interest rate.",
      },
      {
        q: "Is a lower APR always better?",
        a: "For loans of the same amount and term that you keep for most of the term, yes. If you plan to repay or refinance early, a loan with a higher rate and no fees can be cheaper, as the mortgage example shows.",
      },
      {
        q: "Should I compare personal loans on APR or interest rate?",
        a: "APR. Personal loan origination fees range from none to around 10% of the loan, so two loans with the same rate can have very different costs. The APR puts the fee into the comparison.",
      },
      {
        q: "Is my monthly payment based on the APR?",
        a: "No. The payment is calculated from the interest rate and the loan amount. The APR is a comparison figure that adds fees to that cost.",
      },
      {
        q: "What is a good APR?",
        a: "It depends on the loan type, your credit and current rates. Mortgage APRs usually sit close to the interest rate, while personal loan and credit card APRs vary widely with credit. Compare offers for the same loan rather than against a single benchmark.",
      },
      {
        q: "What is the difference between APR and APY?",
        a: "APR is used for borrowing and ignores compounding. APY is used for savings and includes compounding, so it shows what a deposit actually earns in a year.",
      },
    ],
    sources: [
      "Truth in Lending Act — Regulation Z, 12 CFR 1026.4 (finance charge)",
      "Regulation Z, 12 CFR 1026.22 (determination of annual percentage rate)",
      "Regulation Z, 12 CFR 1026.37(l) (Loan Estimate comparisons: APR, TIP and In 5 Years)",
      "Consumer Financial Protection Bureau — What is the difference between a mortgage interest rate and an APR?",
      "Truth in Savings Act — Regulation DD, 12 CFR 1030 (annual percentage yield)",
    ],
    calculators: ["apr-calculator", "loan-comparison-calculator", "personal-loan-calculator", "mortgage-points-calculator"],
    related: ["how-loan-interest-works", "credit-score-and-borrowing-costs", "mortgage-refinance-break-even"],
    terms: ["apr", "interest", "origination-fee", "mortgage-points", "apy"],
  },
  {
    slug: "debt-snowball-vs-avalanche",
    title: "Debt Snowball vs Avalanche: Which Clears Debt Faster?",
    excerpt:
      "One method is mathematically cheaper. The other is finished more often. Here is how to choose between them honestly.",
    category: "Debt",
    keywords: [
      "debt snowball vs avalanche",
      "debt payoff strategy",
      "snowball method",
      "avalanche method",
      "pay off debt faster",
    ],
    readTime: "8 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-01-22",
    updated: "2026-07-28",
    sections: [
      {
        id: "methods",
        heading: "The two methods",
        body: [
          "Both methods pay minimums on everything and direct all spare cash at one target debt. The avalanche targets the highest [[interest|/glossary/interest]] rate first. The snowball targets the smallest balance first.",
          "When a debt clears, its payment rolls into the next target, which is why both accelerate over time. Model either strategy with our [[debt payoff calculator|/calculators/debt-payoff-calculator]].",
        ],
      },
      {
        id: "maths",
        heading: "What the maths says",
        body: [
          "Avalanche always wins on paper. Attacking the highest rate removes the most expensive interest first, and on a typical mixed portfolio it saves several hundred to a few thousand dollars relative to snowball.",
          "The gap is usually smaller than people expect — often under 5% of total interest — because the highest-rate debt is frequently also the smallest.",
        ],
      },
      {
        id: "behaviour",
        heading: "What the behaviour says",
        body: [
          "Completion rates matter more than optimality. Clearing a small balance in six weeks produces a visible win that sustains momentum, and research on goal pursuit consistently finds early wins improve adherence.",
          "A snowball plan you finish beats an avalanche plan you abandon in month four.",
        ],
      },
      {
        id: "hybrid",
        heading: "A practical hybrid",
        body: [
          "Clear one small balance for momentum, then switch to strict avalanche ordering. You capture most of the behavioural benefit and almost all of the mathematical one.",
          "Whichever you choose, automate the payment on the target debt so the decision is made once rather than monthly.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which debt payoff method saves the most money?",
        a: "The avalanche method, which targets the highest interest rate first, always produces the lowest total interest cost.",
      },
      {
        q: "Why do advisers recommend the snowball?",
        a: "Because completion rates are higher. Early visible wins keep people engaged, and a finished plan outperforms an optimal plan that is abandoned.",
      },
    ],
    sources: [
      "Kettle, Trudel, Blanchard and Häubl — Repayment Concentration and Consumer Motivation to Get Out of Debt (Journal of Consumer Research, 2016)",
    ],
    calculators: ["debt-payoff-calculator", "debt-consolidation-calculator", "debt-to-income-calculator"],
    related: ["how-loan-interest-works", "credit-score-and-borrowing-costs", "debt-consolidation-loan-guide", "credit-card-interest-explained"],
    terms: ["debt", "interest", "charge-off"],
  },
  {
    slug: "first-time-buyer-mortgage-guide",
    title: "The First-Time Buyer's Mortgage Guide",
    excerpt:
      "Deposit, DTI, PITI and PMI explained in order, with the numbers lenders actually test you against.",
    category: "Mortgages",
    keywords: [
      "first time home buyer guide",
      "first mortgage guide",
      "home buying checklist",
      "DTI mortgage",
      "PMI down payment",
    ],
    readTime: "10 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-04-16",
    updated: "2026-12-21",
    sections: [
      {
        id: "budget",
        heading: "Start with the payment, not the price",
        body: [
          "Lenders qualify you on the total monthly obligation — principal, interest, taxes and insurance — as a share of gross income. Work backwards from a payment you can sustain rather than forwards from a house price you like.",
          "A useful discipline: cap total housing costs at 28% of gross income even if the lender permits more. Check your ratio with our [[affordability calculator|/calculators/affordability-calculator]] and [[debt-to-income calculator|/calculators/debt-to-income-calculator]].",
        ],
      },
      {
        id: "deposit",
        heading: "How much deposit you really need",
        body: [
          "Twenty percent avoids [[PMI|/glossary/pmi]] and usually unlocks better rate bands. Below that, PMI adds roughly 0.3–1.5% of the balance annually until you amortize back to 80% [[loan-to-value|/glossary/loan-to-value]].",
          "Do not drain your emergency fund to reach 20%. Owning a home creates new unavoidable costs, and being illiquid on completion day is a worse position than paying PMI for two years.",
          "The minimum depends on the loan type: 3% on some conventional loans, 3.5% on FHA with a 580+ score, and nothing on VA and USDA loans. Compare them in [[conventional, FHA, VA, USDA and jumbo loans|/guides/types-of-mortgage-loans]].",
        ],
      },
      {
        id: "dti",
        heading: "Clear consumer debt before you apply",
        body: [
          "Every $100 of monthly debt payment removed frees roughly $15,000–$17,000 of mortgage borrowing capacity at current rates. Paying off a small car loan entirely can matter more than a larger deposit — see [[debt-to-income ratio|/glossary/debt-to-income]] for how lenders measure this.",
        ],
      },
      {
        id: "term",
        heading: "Choosing the term",
        body: [
          "Thirty years is the cash-flow-safe default; fifteen years carries a lower rate and can halve lifetime interest. A pragmatic middle path is a 30-year loan with a standing voluntary overpayment, which gives you the shorter-term outcome with the option to stop.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much deposit do first-time buyers need?",
        a: "Programmes exist from 3–5% down, but 20% avoids private mortgage insurance and typically secures a better interest rate.",
      },
      {
        q: "What credit score do I need for a mortgage?",
        a: "Conventional loans generally start around 620, with the best pricing above roughly 740. Government-backed programmes may accept lower scores.",
      },
    ],
    sources: ["Consumer Financial Protection Bureau — Buying a house", "Qualified Mortgage rule, 12 CFR 1026.43"],
    calculators: ["mortgage-calculator", "affordability-calculator", "debt-to-income-calculator"],
    related: ["how-loan-interest-works", "apr-vs-interest-rate", "how-much-house-can-i-afford"],
    terms: ["pmi", "debt-to-income", "loan-to-value", "amortization", "usda-loan", "jumbo-loan"],
  },
  {
    slug: "credit-score-and-borrowing-costs",
    title: "What Your Credit Score Is Really Worth in Dollars",
    excerpt:
      "The gap between a 640 and a 760 score, translated into monthly payments and lifetime interest.",
    category: "Credit",
    keywords: [
      "credit score borrowing costs",
      "credit score loan rates",
      "FICO score mortgage",
      "credit score interest rate",
      "improve credit before loan",
    ],
    readTime: "6 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-05-09",
    updated: "2026-07-28",
    sections: [
      {
        id: "pricing",
        heading: "Scores are priced in rate bands",
        body: [
          "Lenders do not read your score as a continuous number; they slot it into bands. Crossing a band boundary — commonly at 620, 660, 700, 740 and 780 — changes your rate in a step, which is why a twelve-point improvement can be worth more than a sixty-point one. Read our [[credit score|/glossary/credit-score]] definition for the full picture.",
        ],
      },
      {
        id: "cost",
        heading: "Translating points into money",
        body: [
          "On a $350,000 30-year mortgage, moving from a 640 to a 760 score has historically been worth well over a percentage point of rate — roughly $250 a month and comfortably six figures over the full term. Compare scenarios with our [[loan comparison calculator|/calculators/loan-comparison-calculator]].",
        ],
      },
      {
        id: "levers",
        heading: "The levers that move fastest",
        body: [
          "Utilisation responds within a single statement cycle: paying balances down below 30%, and ideally below 10%, of limits often produces a rapid gain. Correcting reporting errors is the other fast lever.",
          "Payment history and account age recover slowly. Avoid closing old accounts, and stop applying for new credit in the months before a major application.",
        ],
      },
    ],
    faqs: [
      {
        q: "How quickly can I improve my credit score?",
        a: "Utilisation changes can show within one statement cycle. Payment history damage takes months to years to fade, so start well before any major application.",
      },
      {
        q: "Does checking my own score hurt it?",
        a: "No. Checking your own credit is a soft inquiry and has no effect. Only lender-initiated hard inquiries can reduce your score, and only slightly.",
      },
    ],
    sources: ["FICO score factor weightings", "Consumer Financial Protection Bureau — Credit reports and scores"],
    calculators: ["personal-loan-calculator", "loan-comparison-calculator", "debt-to-income-calculator"],
    related: ["apr-vs-interest-rate", "debt-snowball-vs-avalanche", "debt-to-income-ratio-explained", "car-loan-interest-rates"],
    terms: ["credit-score", "apr", "cosigner"],
  },
  {
    slug: "how-to-calculate-loan-payment",
    title: "How to Calculate a Monthly Loan Payment (Formula + Examples)",
    excerpt:
      "The exact amortization formula lenders use, worked step by step on a $20,000 loan — plus how term length changes what you pay.",
    category: "Loans",
    keywords: [
      "how to calculate loan payment",
      "monthly payment formula",
      "loan payment formula",
      "amortization formula",
      "calculate monthly loan payment",
      "loan payment calculation example",
    ],
    readTime: "8 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-11-19",
    updated: "2026-11-19",
    keyTakeaways: [
      "A fixed-rate loan payment is M = P × r(1 + r)^n ÷ [(1 + r)^n − 1], where r is the monthly rate and n the number of payments.",
      "A $20,000 loan at 7.5% for 5 years costs $400.76 a month and $4,045.54 in total interest.",
      "Stretching the same loan to 7 years cuts the payment by $94 but adds $1,723 of interest.",
      "Always convert the annual rate to a monthly rate and the term to months before using the formula.",
    ],
    sections: [
      {
        id: "formula",
        heading: "The loan payment formula",
        body: [
          "Almost every fixed-rate installment loan — personal loans, auto loans and fixed-rate mortgages — uses the same [[amortization|/glossary/amortization]] formula. It finds the single payment that, made every month, pays the loan off to exactly zero by the final month while covering the interest that accrues along the way.",
          {
            type: "formula",
            expression: "M = P × r(1 + r)^n ÷ [(1 + r)^n − 1]",
            legend: [
              { symbol: "M", meaning: "Monthly payment (principal + interest)" },
              { symbol: "P", meaning: "Principal — the amount you borrow" },
              { symbol: "r", meaning: "Monthly interest rate = annual rate ÷ 12 (as a decimal)" },
              { symbol: "n", meaning: "Number of monthly payments = years × 12" },
            ],
          },
          "The formula gives principal and interest only. On a mortgage, property tax, insurance and [[PMI|/glossary/pmi]] are added on top — together they make up [[PITI|/glossary/piti]].",
        ],
      },
      {
        id: "step-by-step",
        heading: "Step-by-step: a $20,000 loan at 7.5% for 5 years",
        body: [
          {
            type: "steps",
            items: [
              { title: "Convert the rate", text: "7.5% ÷ 100 = 0.075 per year. Divide by 12: r = 0.00625 per month." },
              { title: "Convert the term", text: "5 years × 12 = 60 monthly payments, so n = 60." },
              { title: "Compute the growth factor", text: "(1 + r)^n = 1.00625^60 ≈ 1.45329." },
              {
                title: "Plug into the formula",
                text: "M = 20,000 × 0.00625 × 1.45329 ÷ (1.45329 − 1) = 181.66 ÷ 0.45329 ≈ $400.76.",
              },
              { title: "Find the total cost", text: "$400.76 × 60 = $24,045.54 repaid, so total interest is $4,045.54." },
            ],
          },
          {
            type: "example",
            title: "$20,000 personal loan at 7.5% APR, 5-year term",
            rows: [
              { label: "Monthly payment", value: "$400.76" },
              { label: "Number of payments", value: "60" },
              { label: "Total repaid", value: "$24,045.54" },
              { label: "Total interest", value: "$4,045.54" },
            ],
            text: "Check it instantly with our [[loan calculator|/calculators/loan-calculator]], which also builds the full month-by-month schedule.",
          },
        ],
      },
      {
        id: "term-length",
        heading: "How the loan term changes the payment",
        body: [
          "A longer [[loan term|/glossary/loan-term]] spreads the principal over more months, so each payment falls — but interest accrues for longer, so the total cost rises. The table shows the same $20,000 at 7.5% over three common terms.",
          {
            type: "table",
            caption: "$20,000 at 7.5% APR — effect of the term",
            columns: ["Term", "Monthly payment", "Total interest", "Total repaid"],
            rows: [
              ["3 years (36 payments)", "$622.12", "$2,396.48", "$22,396.48"],
              ["5 years (60 payments)", "$400.76", "$4,045.54", "$24,045.54"],
              ["7 years (84 payments)", "$306.77", "$5,768.30", "$25,768.30"],
            ],
            note: "Figures assume a fixed rate, no fees and on-time payments. Rounded to the cent.",
          },
          {
            type: "callout",
            tone: "tip",
            title: "Pick the shortest term you can comfortably afford",
            text: "Going from 7 years to 5 years here raises the payment by $94 a month but saves $1,722.76 in interest. If the higher payment is tight, take the longer term and make voluntary [[extra payments|/calculators/extra-payment-calculator]] when you can — most personal loans have no [[prepayment penalty|/glossary/prepayment-penalty]].",
          },
        ],
      },
      {
        id: "where-payment-goes",
        heading: "Where each payment goes",
        body: [
          "The payment stays the same, but its split changes every month. Interest is charged on the outstanding balance, so early payments are interest-heavy and later payments are mostly [[principal|/glossary/principal]].",
          "In the example, the first payment includes $125.00 of interest (20,000 × 0.00625) and $275.76 of principal. By the final payment, interest is under $2.50 and almost the entire $400.76 reduces the balance. Our guide on [[how loan interest works|/guides/how-loan-interest-works]] explains why this front-loading matters for overpayments.",
        ],
      },
      {
        id: "mistakes",
        heading: "Common calculation mistakes",
        body: [
          {
            type: "list",
            items: [
              "Using the annual rate as r. Always divide by 12 first — using 0.075 instead of 0.00625 inflates the payment roughly tenfold.",
              "Forgetting the percent-to-decimal step. 7.5% is 0.075, not 7.5.",
              "Using years for n. A 5-year loan has 60 payments, not 5.",
              "Comparing on the interest rate alone. Fees change the true cost — compare offers on [[APR|/guides/apr-vs-interest-rate]].",
              "Ignoring escrow on a mortgage. The formula's result excludes taxes and insurance.",
            ],
          },
        ],
      },
      {
        id: "excel",
        heading: "Doing it in Excel or Google Sheets",
        body: [
          "Spreadsheets have the formula built in. Enter =PMT(7.5%/12, 60, -20000) and the cell returns 400.76. The minus sign on the principal tells the function that the loan is money received and the payments are money paid out.",
          "For the interest portion of a specific payment, use =IPMT(rate, period, nper, -pv); for the principal portion, =PPMT with the same arguments.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the formula for a monthly loan payment?",
        a: "M = P × r(1 + r)^n ÷ [(1 + r)^n − 1], where P is the principal, r the monthly interest rate (annual rate ÷ 12) and n the number of monthly payments.",
      },
      {
        q: "How much is a $20,000 loan payment for 5 years?",
        a: "At 7.5% APR the payment is $400.76 a month, with $4,045.54 of total interest. At other rates, use our [[loan calculator|/calculators/loan-calculator]].",
      },
      {
        q: "Does the formula work for mortgages?",
        a: "Yes for principal and interest on a fixed-rate mortgage. Add property tax, homeowners insurance and any PMI to get the full monthly housing payment.",
      },
      {
        q: "Why is my first payment mostly interest?",
        a: "Interest is charged on the outstanding balance, which is highest at the start. As the balance falls, the interest share shrinks and more of each payment goes to principal.",
      },
    ],
    sources: [
      "Consumer Financial Protection Bureau — What is amortization and how could it affect my auto loan?",
      "Truth in Lending Act (Regulation Z) — payment schedule and finance charge disclosures",
      "Microsoft Support — PMT function",
    ],
    calculators: ["loan-calculator", "personal-loan-calculator", "auto-loan-calculator"],
    related: ["how-loan-interest-works", "apr-vs-interest-rate"],
    terms: ["amortization", "principal", "loan-term", "installment-loan"],
  },
  {
    slug: "15-vs-30-year-mortgage",
    title: "15-Year vs 30-Year Mortgage: Which Saves You More?",
    excerpt:
      "A side-by-side comparison on a $350,000 loan: payment, total interest, equity after five years — and the hybrid strategy most buyers overlook.",
    category: "Mortgages",
    keywords: [
      "15 year vs 30 year mortgage",
      "15 or 30 year mortgage",
      "15 year mortgage savings",
      "30 year mortgage interest",
      "mortgage term comparison",
      "should I get a 15 year mortgage",
    ],
    readTime: "8 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-11-19",
    updated: "2026-11-19",
    keyTakeaways: [
      "On a $350,000 loan, a 15-year mortgage at 6.00% costs $683 more a month than a 30-year at 6.75% — but saves $285,604 in interest.",
      "15-year loans usually carry a lower rate, so you win twice: faster payoff and cheaper money.",
      "After five years the 15-year borrower owes $62,533 less, which matters if you sell or refinance.",
      "A 30-year loan prepaid at the 15-year payment finishes in about 16.3 years and keeps the option to pay less in a tight month.",
    ],
    sections: [
      {
        id: "comparison",
        heading: "The numbers side by side",
        body: [
          "Lenders typically price 15-year [[fixed-rate|/glossary/fixed-rate]] mortgages below 30-year loans because the lender's money is at risk for half the time. The example below uses an illustrative 0.75-point spread on a $350,000 loan; plug in today's quotes with our [[mortgage calculator|/calculators/mortgage-calculator]].",
          {
            type: "table",
            caption: "$350,000 mortgage — 15-year vs 30-year (principal & interest only)",
            columns: ["", "15-year at 6.00%", "30-year at 6.75%"],
            rows: [
              ["Monthly payment", "$2,953.50", "$2,270.09"],
              ["Number of payments", "180", "360"],
              ["Total interest", "$181,629.80", "$467,233.60"],
              ["Balance after 5 years", "$266,031.85", "$328,564.98"],
              ["Equity built from payments in 5 years", "$83,968.15", "$21,435.02"],
            ],
            note: "Illustrative rates, not a quote. Excludes property tax, insurance and PMI. Rates and terms vary by lender and credit profile.",
          },
          "The 15-year payment is $683.41 higher each month, yet the borrower pays $285,603.80 less interest over the life of the loan — more than 80% of the original amount borrowed.",
        ],
      },
      {
        id: "when-15",
        heading: "When a 15-year mortgage makes sense",
        body: [
          {
            type: "list",
            items: [
              "The higher payment fits comfortably inside the [[28/36 guideline|/guides/how-much-house-can-i-afford]] with room left for savings.",
              "You already hold three to six months of expenses in an emergency fund.",
              "You are maximizing retirement contributions and want to own the home outright before retiring.",
              "You value guaranteed, risk-free savings — every dollar of interest avoided is a certain return equal to the mortgage rate.",
            ],
          },
        ],
      },
      {
        id: "when-30",
        heading: "When a 30-year mortgage is the better tool",
        body: [
          "A 30-year loan is not simply the expensive option — it buys flexibility. The lower required payment makes it easier to qualify, keeps your [[debt-to-income ratio|/guides/debt-to-income-ratio-explained]] lower and leaves cash for emergencies, retirement accounts or higher-interest debt.",
          {
            type: "callout",
            tone: "info",
            title: "The hybrid strategy",
            text: "Take the 30-year loan and voluntarily pay the 15-year amount. Paying $2,953.50 on the 30-year loan at 6.75% clears it in 196 months (about 16.3 years) with $228,333 of interest — far closer to the 15-year outcome, while keeping the right to drop back to $2,270 if money gets tight. Confirm your loan has no [[prepayment penalty|/glossary/prepayment-penalty]] first.",
          },
          "The trade-off: the 30-year rate is higher, so the hybrid still costs about $46,700 more interest than a true 15-year loan. You are paying for optionality.",
        ],
      },
      {
        id: "decision",
        heading: "A quick way to decide",
        body: [
          {
            type: "steps",
            items: [
              { title: "Get both quotes", text: "Ask lenders for 15- and 30-year rates on the same day, with the same points and fees." },
              { title: "Stress-test the 15-year payment", text: "Would it still be affordable if one income dropped or a large repair came up?" },
              { title: "Check your other goals", text: "Emergency fund, retirement match and high-interest debt should come first." },
              { title: "Choose, or go hybrid", text: "If the 15-year payment is comfortable, take it. If it is merely possible, take the 30-year and prepay." },
            ],
          },
          "Model the prepayment path with our [[extra payment calculator|/calculators/extra-payment-calculator]], and read [[how extra payments shorten your loan|/guides/extra-mortgage-payments-savings]] for the full effect.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much do you save with a 15-year mortgage?",
        a: "On a $350,000 loan at 6.00% (15-year) versus 6.75% (30-year), the 15-year saves $285,603.80 in interest, while costing $683.41 more per month.",
      },
      {
        q: "Are 15-year mortgage rates lower?",
        a: "Usually, yes. Shorter terms reduce the lender's interest-rate and default risk, so 15-year fixed rates are typically priced below 30-year fixed rates.",
      },
      {
        q: "Can I pay off a 30-year mortgage in 15 years?",
        a: "Almost. Paying the 15-year payment on a 30-year loan pays it off in roughly 16 years — slightly longer because the 30-year rate is higher. Check that your loan allows prepayment without penalty.",
      },
      {
        q: "Is it harder to qualify for a 15-year mortgage?",
        a: "The higher payment raises your debt-to-income ratio, so the same income qualifies for a smaller 15-year loan than a 30-year loan.",
      },
    ],
    sources: [
      "Freddie Mac — Primary Mortgage Market Survey (15- and 30-year fixed rate series)",
      "Consumer Financial Protection Bureau — Explore interest rates",
      "Fannie Mae Selling Guide — B2-1.4-01, Fixed-Rate Loans (eligible loan terms)",
    ],
    calculators: ["mortgage-calculator", "extra-payment-calculator", "loan-comparison-calculator"],
    related: ["first-time-buyer-mortgage-guide", "extra-mortgage-payments-savings"],
    terms: ["fixed-rate", "amortization", "equity", "loan-term"],
  },
  {
    slug: "how-much-house-can-i-afford",
    title: "How Much House Can I Afford? The 28/36 Rule Explained",
    excerpt:
      "Turn your income and debts into a realistic price range using the 28/36 rule, with worked examples from $60,000 to $150,000 a year.",
    category: "Mortgages",
    keywords: [
      "how much house can I afford",
      "28/36 rule",
      "home affordability",
      "how much mortgage can I afford",
      "house affordability by income",
      "mortgage affordability rule",
    ],
    readTime: "8 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-11-18",
    updated: "2026-12-21",
    keyTakeaways: [
      "The 28/36 rule caps housing at 28% of gross monthly income and all debt payments at 36%.",
      "On a $90,000 salary with $400 of other debts, the housing budget is $2,100 a month.",
      "At 6.75% over 30 years, that supports a loan of about $254,000 after $450 a month of tax, insurance and PMI.",
      "Lenders may approve more than the rule allows — the rule is a comfort limit, not a qualification limit.",
    ],
    sections: [
      {
        id: "rule",
        heading: "What the 28/36 rule says",
        body: [
          "The 28/36 rule is a long-standing underwriting guideline that splits affordability into two tests, both measured against gross (pre-tax) monthly income:",
          {
            type: "list",
            items: [
              "**Front-end ratio — 28%:** total housing cost ([[PITI|/glossary/piti]]: principal, interest, property tax, insurance, plus HOA dues and PMI) should not exceed 28% of gross monthly income.",
              "**Back-end ratio — 36%:** housing plus all other monthly debt payments — car, student loans, card minimums, personal loans — should not exceed 36%. This is your [[debt-to-income ratio|/glossary/debt-to-income]].",
            ],
          },
          "Your housing budget is the **lower** of the two results. Existing debt can shrink it well below 28%.",
        ],
      },
      {
        id: "calculate",
        heading: "Calculate your budget in four steps",
        body: [
          {
            type: "steps",
            items: [
              { title: "Find gross monthly income", text: "Annual salary ÷ 12. Example: $90,000 ÷ 12 = $7,500." },
              { title: "Apply the 28% front-end cap", text: "$7,500 × 0.28 = $2,100 for all housing costs." },
              {
                title: "Apply the 36% back-end cap",
                text: "$7,500 × 0.36 = $2,700 for all debts. Subtract $400 of existing payments: $2,300 left for housing.",
              },
              {
                title: "Take the lower figure",
                text: "min($2,100, $2,300) = $2,100. That is the monthly housing budget the rule supports.",
              },
            ],
          },
          {
            type: "example",
            title: "From a $2,100 budget to a loan amount",
            rows: [
              { label: "Housing budget (PITI)", value: "$2,100" },
              { label: "Less tax, insurance & PMI (estimate)", value: "− $450" },
              { label: "Available for principal & interest", value: "$1,650" },
              { label: "Loan supported at 6.75%, 30 years", value: "$254,395" },
              { label: "Price with 10% down", value: "≈ $282,660" },
            ],
            text: "Rework the last step with your own rate in our [[home affordability calculator|/calculators/affordability-calculator]].",
          },
        ],
      },
      {
        id: "by-income",
        heading: "Affordability by income",
        body: [
          {
            type: "table",
            caption: "28/36 budgets at 6.75% fixed over 30 years",
            columns: ["Annual income", "Other debts / mo", "Housing budget", "Loan supported", "Price at 10% down"],
            rows: [
              ["$60,000", "$300", "$1,400", "$146,470", "$162,744"],
              ["$90,000", "$400", "$2,100", "$254,395", "$282,661"],
              ["$120,000", "$600", "$2,800", "$339,193", "$376,881"],
              ["$150,000", "$800", "$3,500", "$447,118", "$496,798"],
            ],
            note: "Assumes $450/mo for tax, insurance and PMI up to $90,000 of income and $600/mo above. Illustrative — local taxes and insurance vary widely.",
          },
          "Notice the $60,000 row: the back-end test leaves $1,500, but the front-end cap of $1,400 binds first. At higher incomes the front-end cap usually binds unless other debts are large.",
          "For a specific salary — with every down payment, debt level and rate — see [[how much house you can afford on a $100K salary|/payments/how-much-house-can-i-afford-on-100k-salary]] and the other [[salaries from $40K to $300K|/payments]].",
        ],
      },
      {
        id: "beyond-the-rule",
        heading: "What the rule leaves out",
        body: [
          {
            type: "callout",
            tone: "warning",
            title: "Approval is not affordability",
            text: "Conventional loans underwritten through Fannie Mae's automated system can allow total DTI up to 50%, and FHA loans often go above 43% with compensating factors. Being approved for that much does not mean the payment leaves room for savings, repairs and childcare.",
          },
          {
            type: "list",
            items: [
              "**Down payment and cash reserves.** Less than 20% down usually means [[PMI|/glossary/pmi]]; you also need [[closing costs|/glossary/closing-costs]] of roughly 2–5% of the price.",
              "**Maintenance.** Budget around 1% of the home's value a year for repairs.",
              "**Take-home pay.** The rule uses gross income; if you have high taxes or large retirement contributions, aim lower.",
              "**Rate changes.** A one-point higher rate (7.75% instead of 6.75%) cuts the loan the same $1,650 supports from $254,395 to about $230,314 — roughly 9.5% less.",
              "**Buying before you sell.** Until your current home is under contract, lenders usually count both housing payments, and any bridge loan, in your DTI. See [[what a bridge loan is and how lenders count it|/guides/what-is-a-bridge-loan]].",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How much house can I afford on a $90,000 salary?",
        a: "With $400 of other monthly debts, the 28/36 rule supports $2,100 a month for housing — about a $254,000 loan at 6.75% for 30 years, or a home near $283,000 with 10% down.",
      },
      {
        q: "Is the 28/36 rule based on gross or net income?",
        a: "Gross (pre-tax) monthly income. If your take-home pay is unusually low relative to gross, use a more conservative target.",
      },
      {
        q: "Can I get approved for more than the 28/36 rule?",
        a: "Often, yes. Many loan programs allow higher debt-to-income ratios. The rule is a guide to a comfortable payment, not the maximum a lender may approve.",
      },
      {
        q: "Does the 28% include property taxes and insurance?",
        a: "Yes. The 28% covers the full housing payment: principal, interest, property tax, homeowners insurance, mortgage insurance and HOA dues.",
      },
    ],
    sources: [
      "Consumer Financial Protection Bureau — Debt-to-income ratio and homebuying guidance",
      "Fannie Mae Selling Guide — B3-6-02, Debt-to-Income Ratios",
      "HUD Handbook 4000.1 — FHA debt-to-income guidance",
    ],
    calculators: ["affordability-calculator", "mortgage-calculator", "debt-to-income-calculator"],
    related: ["debt-to-income-ratio-explained", "first-time-buyer-mortgage-guide"],
    terms: ["debt-to-income", "piti", "down-payment", "pmi", "pre-approval", "usda-loan", "bridge-loan"],
  },
  {
    slug: "debt-to-income-ratio-explained",
    title: "Debt-to-Income Ratio Explained: What Lenders Want to See",
    excerpt:
      "How to calculate front-end and back-end DTI, the limits for conventional, FHA and VA loans, and the fastest ways to bring your ratio down.",
    category: "Credit",
    keywords: [
      "debt to income ratio",
      "how to calculate DTI",
      "good debt to income ratio",
      "DTI for mortgage",
      "front end vs back end DTI",
      "lower debt to income ratio",
    ],
    readTime: "7 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-11-17",
    updated: "2026-12-21",
    keyTakeaways: [
      "DTI = total monthly debt payments ÷ gross monthly income × 100.",
      "36% or less is comfortable; many mortgage programs approve up to 43–50% with strong credit or reserves.",
      "Lenders count minimum required payments, not balances — and not living costs like groceries or utilities.",
      "Paying off a small installment loan can drop DTI faster than paying down a large balance.",
    ],
    sections: [
      {
        id: "definition",
        heading: "What debt-to-income measures",
        body: [
          "Your [[debt-to-income ratio|/glossary/debt-to-income]] (DTI) is the share of gross monthly income already committed to debt payments. Lenders use it alongside your [[credit score|/glossary/credit-score]] to judge whether a new payment is sustainable.",
          {
            type: "formula",
            expression: "DTI = (total monthly debt payments ÷ gross monthly income) × 100",
            legend: [
              { symbol: "Debt payments", meaning: "Housing payment plus minimum required payments on every loan and card" },
              { symbol: "Gross income", meaning: "Monthly income before tax and deductions" },
            ],
          },
          "Mortgage lenders look at two versions: **front-end DTI** (housing payment only) and **back-end DTI** (housing plus every other debt). When people say \"DTI\" without qualification, they almost always mean back-end.",
        ],
      },
      {
        id: "what-counts",
        heading: "What counts — and what doesn't",
        body: [
          {
            type: "table",
            caption: "Items included in a DTI calculation",
            columns: ["Counted", "Not counted"],
            rows: [
              ["Mortgage or rent payment (for a new mortgage, the proposed PITI)", "Groceries, utilities, phone"],
              ["Auto loan and lease payments", "Health and car insurance premiums"],
              ["Student loan payments (or a calculated amount if deferred)", "Income taxes and payroll deductions"],
              ["Credit card minimum payments", "Subscriptions and memberships"],
              ["Personal loans, child support and alimony", "Retirement contributions"],
            ],
          },
          "Student loans are the item most often counted at a different amount than you pay: a $0 or deferred payment is usually replaced by 0.5% or 1% of the balance. See [[how student loans affect getting a mortgage|/guides/student-loans-and-mortgage-approval]] for each program's rule.",
        ],
      },
      {
        id: "example",
        heading: "Worked example",
        body: [
          {
            type: "example",
            title: "Gross income $6,500 a month",
            rows: [
              { label: "Proposed housing payment (PITI)", value: "$1,800" },
              { label: "Car loan", value: "$420" },
              { label: "Student loan", value: "$280" },
              { label: "Credit card minimums", value: "$120" },
              { label: "Front-end DTI (1,800 ÷ 6,500)", value: "27.7%" },
              { label: "Back-end DTI (2,620 ÷ 6,500)", value: "40.3%" },
            ],
            text: "The front-end ratio is comfortable, but the back-end ratio is above 36%. Paying off the car loan alone would drop it to 33.8%. Try your own numbers in our [[DTI calculator|/calculators/debt-to-income-calculator]].",
          },
        ],
      },
      {
        id: "limits",
        heading: "DTI limits by loan type",
        body: [
          {
            type: "table",
            caption: "Typical back-end DTI guidelines",
            columns: ["Loan type", "Typical guideline", "Can go higher?"],
            rows: [
              ["[[Conventional|/glossary/conventional-loan]] (manual underwriting)", "36%", "Up to 45% with credit score and reserve requirements"],
              ["Conventional (Fannie Mae DU)", "Up to 50%", "Set by the automated findings"],
              ["[[FHA|/glossary/fha-loan]]", "31% front / 43% back", "Often, with compensating factors"],
              ["[[VA|/glossary/va-loan]]", "41%", "Yes, if residual income is sufficient"],
              ["Personal loans", "Varies by lender", "Many prefer under 36–40%"],
            ],
            note: "Guidelines change and lenders add their own overlays. Confirm current limits with your lender.",
          },
        ],
      },
      {
        id: "lower-dti",
        heading: "How to lower your DTI quickly",
        body: [
          {
            type: "steps",
            items: [
              {
                title: "Eliminate a whole payment",
                text: "Paying off a small loan removes its full monthly payment from the ratio. Paying down a large balance often barely moves the minimum.",
              },
              {
                title: "Target card balances",
                text: "Card minimums fall as balances fall, and lower [[utilization|/glossary/credit-utilization]] helps your score at the same time.",
              },
              {
                title: "Avoid new credit before applying",
                text: "A new car loan months before a mortgage application can push you over a limit.",
              },
              {
                title: "Document all income",
                text: "Bonuses, overtime and side income with a two-year history can usually be counted — raising the denominator.",
              },
            ],
          },
          {
            type: "callout",
            tone: "tip",
            title: "Consolidation can help — or hurt",
            text: "Rolling cards into a fixed loan can lower your total required payment, but a long term adds interest. See [[when debt consolidation saves money|/guides/debt-consolidation-loan-guide]].",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is a good debt-to-income ratio?",
        a: "36% or lower is generally considered healthy, with housing at 28% or less. Many mortgage programs accept higher ratios when credit and reserves are strong.",
      },
      {
        q: "Is DTI based on gross or net income?",
        a: "Gross monthly income — what you earn before tax and deductions.",
      },
      {
        q: "Does rent count in debt-to-income?",
        a: "When you apply for a mortgage, lenders replace your rent with the proposed new housing payment. For other loans, many lenders include your rent.",
      },
      {
        q: "Does DTI affect my credit score?",
        a: "No. Credit bureaus do not know your income, so DTI is not part of your score. Lenders calculate it separately from your application.",
      },
    ],
    sources: [
      "Consumer Financial Protection Bureau — What is a debt-to-income ratio?",
      "Fannie Mae Selling Guide — B3-6-02, Debt-to-Income Ratios",
      "HUD Handbook 4000.1 — FHA underwriting ratios",
      "U.S. Department of Veterans Affairs — VA home loan eligibility (DTI and residual income rules are set out in the VA Lenders Handbook, Pamphlet 26-7)",
    ],
    calculators: ["debt-to-income-calculator", "affordability-calculator", "debt-consolidation-calculator"],
    related: ["how-much-house-can-i-afford", "credit-score-and-borrowing-costs"],
    terms: ["debt-to-income", "credit-utilization", "minimum-payment", "underwriting"],
  },
  {
    slug: "mortgage-refinance-break-even",
    title: "Should You Refinance? How to Calculate Your Break-Even Point",
    excerpt:
      "Divide closing costs by monthly savings — then check the lifetime cost. A worked example on a $300,000 balance shows why both numbers matter.",
    category: "Mortgages",
    keywords: [
      "should I refinance",
      "refinance break even",
      "refinance break even calculator",
      "when to refinance mortgage",
      "is refinancing worth it",
      "refinance closing costs",
    ],
    readTime: "8 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-11-16",
    updated: "2026-11-19",
    keyTakeaways: [
      "Break-even months = total closing costs ÷ monthly payment savings.",
      "Dropping from 7.25% to 6.25% on $300,000 saves $241 a month on a new 30-year loan — break-even in about 25 months.",
      "Matching your remaining 28-year term instead saves less per month ($196) but about $28,900 more in lifetime interest.",
      "Refinance only if you expect to keep the loan well past the break-even date.",
    ],
    sections: [
      {
        id: "formula",
        heading: "The break-even formula",
        body: [
          "[[Refinancing|/glossary/refinancing]] replaces your mortgage with a new one, usually to get a lower rate. It is not free: [[closing costs|/glossary/closing-costs]] typically run 2–6% of the loan amount. The break-even point tells you how long the lower payment takes to repay those costs.",
          {
            type: "formula",
            expression: "Break-even (months) = closing costs ÷ monthly savings",
            legend: [
              { symbol: "Closing costs", meaning: "Lender fees, appraisal, title, recording and any points — paid in cash or rolled into the loan" },
              { symbol: "Monthly savings", meaning: "Current principal & interest payment − new principal & interest payment" },
            ],
          },
        ],
      },
      {
        id: "example",
        heading: "Worked example: 7.25% to 6.25%",
        body: [
          "You owe $300,000 at 7.25% with 28 years (336 payments) remaining, so your principal-and-interest payment is $2,088.47. A lender offers 6.25% with $6,000 of closing costs (2%).",
          {
            type: "table",
            caption: "Refinancing a $300,000 balance — two new-term choices",
            columns: ["", "Keep current loan", "New 30-year at 6.25%", "New 28-year at 6.25%"],
            rows: [
              ["Monthly payment", "$2,088.47", "$1,847.15", "$1,892.94"],
              ["Monthly savings", "—", "$241.32", "$195.53"],
              ["Break-even", "—", "≈ 25 months", "≈ 31 months"],
              ["Interest still to pay", "$401,726", "$364,975", "$336,028"],
              ["Lifetime saving after $6,000 costs", "—", "$30,752", "$59,698"],
            ],
            note: "Principal and interest only. Assumes closing costs paid in cash and the loan held to maturity.",
          },
          {
            type: "callout",
            tone: "warning",
            title: "Watch the term reset",
            text: "The new 30-year loan has the lower payment, but it adds two years of payments. Matching your remaining term — or paying the old payment amount on the new loan — captures far more of the rate cut.",
          },
          "Run your own figures in the [[refinancing calculator|/calculators/refinancing-calculator]].",
        ],
      },
      {
        id: "when-worth-it",
        heading: "When refinancing is worth it",
        body: [
          {
            type: "list",
            items: [
              "**You will stay past break-even.** In the example, selling within two years would leave you roughly where you started.",
              "**The rate drop is meaningful.** A drop of around one percentage point usually clears costs within two to three years; smaller drops need low closing costs or a long horizon.",
              "**You remove PMI.** If your home has appreciated to 20%+ [[equity|/glossary/equity]], a refinance can eliminate [[PMI|/glossary/pmi]] — adding to the monthly savings.",
              "**You switch from an ARM to fixed.** Locking a [[fixed rate|/glossary/fixed-rate]] before an [[adjustable-rate mortgage|/glossary/adjustable-rate-mortgage]] resets can be worth it even with little rate saving.",
            ],
          },
        ],
      },
      {
        id: "checklist",
        heading: "Refinance checklist",
        body: [
          {
            type: "steps",
            items: [
              { title: "Get a Loan Estimate from 3+ lenders", text: "Compare APR and Section A–C costs on the standardized form, not just the rate." },
              { title: "Calculate break-even and lifetime cost", text: "Use both numbers — a fast break-even can still lose money if the term resets." },
              { title: "Check your prepayment terms", text: "Confirm the current loan has no [[prepayment penalty|/glossary/prepayment-penalty]]." },
              { title: "Lock the rate", text: "A [[rate lock|/glossary/rate-lock]] protects the quote while the appraisal and underwriting finish." },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How do you calculate the break-even point on a refinance?",
        a: "Divide total closing costs by the monthly principal-and-interest savings. $6,000 ÷ $241.32 ≈ 25 months.",
      },
      {
        q: "Is it worth refinancing for 1%?",
        a: "Often, if you will keep the loan beyond the break-even point — typically two to three years for a one-point drop with average closing costs.",
      },
      {
        q: "Should I roll closing costs into the loan?",
        a: "It avoids paying cash up front, but you pay interest on the costs for the life of the loan and the true break-even takes longer.",
      },
      {
        q: "Does refinancing restart my mortgage?",
        a: "Yes — it is a new loan with a new term. You can choose a shorter term, or keep paying your old payment amount to avoid extending the payoff date.",
      },
    ],
    sources: [
      "Consumer Financial Protection Bureau — Loan Estimate explainer",
      "Consumer Financial Protection Bureau — Should I refinance? (handout)",
      "Freddie Mac — Refinance guidance for homeowners",
    ],
    calculators: ["refinancing-calculator", "mortgage-calculator", "loan-comparison-calculator"],
    related: ["15-vs-30-year-mortgage", "apr-vs-interest-rate"],
    terms: ["refinancing", "closing-costs", "rate-lock", "equity", "discount-points"],
  },
  {
    slug: "extra-mortgage-payments-savings",
    title: "Extra Mortgage Payments: How Much They Really Save",
    excerpt:
      "What $100, $200 or $500 extra a month — or switching to biweekly — does to a $300,000 mortgage, and when prepaying beats investing.",
    category: "Mortgages",
    keywords: [
      "extra mortgage payments",
      "pay extra on mortgage principal",
      "how much does extra payment save",
      "biweekly mortgage payments",
      "pay off mortgage early",
      "extra principal payment calculator",
    ],
    readTime: "7 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-11-15",
    updated: "2026-11-19",
    keyTakeaways: [
      "On a $300,000, 30-year mortgage at 6.5%, an extra $200 a month saves $103,449 of interest and almost 7 years.",
      "Even $100 a month cuts 4 years off the loan and saves $60,995.",
      "Biweekly payments work because they add one extra monthly payment per year — not because of any special interest math.",
      "Extra payments only help if your lender applies them to principal; ask, and check your statement.",
    ],
    sections: [
      {
        id: "why-it-works",
        heading: "Why extra payments are so powerful",
        body: [
          "Each month's interest is calculated on the outstanding [[principal|/glossary/principal]]. An extra dollar paid today removes that dollar from every future interest calculation for the rest of the loan. Because [[amortization|/glossary/amortization]] front-loads interest, extra payments made early in the term save the most.",
          "Your required payment does not change — the loan simply reaches zero sooner, and the months you skip at the end are the interest you never pay.",
        ],
      },
      {
        id: "numbers",
        heading: "The numbers on a $300,000 mortgage",
        body: [
          "Base loan: $300,000, 30 years, 6.5% fixed. Required principal-and-interest payment: $1,896.20. Total interest if you never prepay: $382,633.",
          {
            type: "table",
            caption: "Extra monthly principal on a $300,000, 30-year loan at 6.5%",
            columns: ["Extra per month", "Paid off in", "Time saved", "Interest saved"],
            rows: [
              ["$0", "30 years", "—", "—"],
              ["$100", "26 years", "4 years", "$60,995"],
              ["$200", "23 years 1 month", "6 years 11 months", "$103,449"],
              ["$500", "17 years 6 months", "12 years 6 months", "$179,759"],
              ["Biweekly (≈ $158)", "24 years 2 months", "5 years 10 months", "$87,256"],
            ],
            note: "Extra paid every month from the first payment and applied entirely to principal. Model your own loan with the [[extra payment calculator|/calculators/extra-payment-calculator]].",
          },
          {
            type: "callout",
            tone: "info",
            title: "How biweekly payments really work",
            text: "Paying half your payment every two weeks means 26 half-payments — 13 full payments — a year instead of 12. That extra payment, about $158 a month spread out, does all the work. You get the same result by adding 1/12 of your payment each month, without signing up for a paid biweekly program.",
          },
        ],
      },
      {
        id: "how-to",
        heading: "How to make extra payments correctly",
        body: [
          {
            type: "steps",
            items: [
              {
                title: "Confirm there is no prepayment penalty",
                text: "Most modern mortgages allow prepayment freely, but check your note for a [[prepayment penalty|/glossary/prepayment-penalty]] clause.",
              },
              {
                title: "Mark it as principal",
                text: "Use your [[loan servicer|/glossary/loan-servicer]]'s \"additional principal\" field. Unlabeled extra money may be held or applied to next month's payment instead.",
              },
              {
                title: "Check your next statement",
                text: "The principal balance should fall by the full extra amount.",
              },
              {
                title: "Automate it",
                text: "A fixed recurring extra amount is easier to sustain than occasional lump sums — though lump sums like bonuses help too.",
              },
            ],
          },
        ],
      },
      {
        id: "prepay-or-invest",
        heading: "Prepay the mortgage or invest the money?",
        body: [
          "Prepaying earns a guaranteed return equal to your mortgage rate — 6.5% in the example — with no market risk. Whether that beats investing depends on your situation:",
          {
            type: "list",
            items: [
              "**Do these first:** capture any employer retirement match, build an emergency fund, and clear credit cards and other debt costing more than the mortgage.",
              "**Prepay when:** your mortgage rate is high, you want lower risk, or you plan to retire debt-free.",
              "**Invest when:** your mortgage rate is low relative to expected long-run investment returns and you are comfortable with volatility.",
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Prepaying reduces flexibility",
            text: "Money paid into the house is hard to get back out — you would need to sell, refinance or take a [[HELOC|/glossary/heloc]]. Keep your cash reserve before accelerating payments.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How much do I save by paying an extra $200 a month on my mortgage?",
        a: "On a $300,000, 30-year loan at 6.5%, an extra $200 a month saves about $103,449 in interest and pays the loan off 6 years and 11 months early.",
      },
      {
        q: "Is it better to pay extra monthly or once a year?",
        a: "Monthly saves slightly more because each extra dollar stops accruing interest sooner, but a yearly lump sum of the same total gets you most of the benefit.",
      },
      {
        q: "Do extra payments lower my monthly payment?",
        a: "No. On a standard fixed-rate mortgage the required payment stays the same; the loan ends sooner. Some lenders offer a recast that lowers the payment after a large lump sum, usually for a fee.",
      },
      {
        q: "Are biweekly mortgage programs worth it?",
        a: "The savings come from making one extra payment a year. You can get the same effect free by adding 1/12 of a payment each month; avoid programs that charge setup or processing fees.",
      },
    ],
    sources: [
      "Consumer Financial Protection Bureau — Checklist for making your monthly mortgage payment",
      "Consumer Financial Protection Bureau — Prepayment penalties",
      "USAccountGuide amortization model (month-by-month simulation, interest compounded monthly)",
    ],
    calculators: ["extra-payment-calculator", "early-payoff-calculator", "mortgage-calculator"],
    related: ["15-vs-30-year-mortgage", "how-loan-interest-works"],
    terms: ["principal", "amortization", "prepayment-penalty", "loan-servicer"],
  },
  {
    slug: "debt-consolidation-loan-guide",
    title: "Debt Consolidation Loans: When They Actually Save Money",
    excerpt:
      "A worked comparison of $15,000 in credit card debt versus an 11.5% consolidation loan with a 5% fee — and the four conditions that decide whether it pays.",
    category: "Debt",
    keywords: [
      "debt consolidation loan",
      "is debt consolidation a good idea",
      "consolidate credit card debt",
      "debt consolidation pros and cons",
      "personal loan to pay off credit cards",
      "debt consolidation savings",
    ],
    readTime: "8 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-11-14",
    updated: "2026-11-19",
    keyTakeaways: [
      "Consolidation saves money only when the new loan's APR — fees included — is clearly below your current average rate.",
      "Moving $15,000 of 22% card debt to an 11.5% loan with a 5% fee saves about $1,970 and lowers the payment to $412.",
      "Keep paying the old $500 a month on the new loan and the saving grows to about $2,847, debt-free in 38 months.",
      "It fails if the cleared cards are run up again — close the spending gap first.",
    ],
    sections: [
      {
        id: "how-it-works",
        heading: "How a consolidation loan works",
        body: [
          "[[Debt consolidation|/glossary/debt-consolidation]] replaces several debts with one new loan — usually an [[unsecured personal loan|/glossary/personal-loan]] with a fixed rate, fixed payment and fixed end date. You use the proceeds to pay off the cards, then repay the single loan.",
          "The appeal is threefold: a lower interest rate, one payment instead of several, and a guaranteed payoff date. Revolving card balances with [[minimum payments|/glossary/minimum-payment]] have none of those.",
        ],
      },
      {
        id: "example",
        heading: "Worked example: $15,000 of card debt",
        body: [
          {
            type: "table",
            caption: "Current credit card balances",
            columns: ["Card", "Balance", "APR"],
            rows: [
              ["Card A", "$6,000", "24%"],
              ["Card B", "$5,000", "22%"],
              ["Card C", "$4,000", "19%"],
              ["Total / weighted average", "$15,000", "22.0%"],
            ],
          },
          "Option 1: keep the cards and pay $500 a month, highest rate first (the [[avalanche method|/guides/debt-snowball-vs-avalanche]]). Option 2: take a 4-year personal loan at 11.5% APR with a 5% [[origination fee|/glossary/origination-fee]], borrowing $15,789 so that $15,000 reaches the cards after the fee.",
          {
            type: "table",
            caption: "Cards vs consolidation loan",
            columns: ["", "Keep cards ($500/mo)", "Loan, required payment", "Loan, keep paying $500"],
            rows: [
              ["Monthly payment", "$500", "$411.93", "$500"],
              ["Months to debt-free", "44", "48", "38"],
              ["Interest + fees", "$6,743", "$4,773", "$3,896"],
              ["Saving vs cards", "—", "$1,970", "$2,847"],
            ],
            note: "Card interest compounded monthly at the stated APRs with no new purchases. Loan cost includes the $789 origination fee.",
          },
          {
            type: "callout",
            tone: "tip",
            title: "Don't let the lower payment slow you down",
            text: "The loan's required payment is $88 lower than what you were paying. Keeping the payment at $500 is what turns a good deal into a great one — try it in the [[debt consolidation calculator|/calculators/debt-consolidation-calculator]].",
          },
        ],
      },
      {
        id: "when-it-works",
        heading: "Four conditions for consolidation to pay off",
        body: [
          {
            type: "list",
            ordered: true,
            items: [
              "**The APR is meaningfully lower.** Compare the loan's [[APR|/guides/apr-vs-interest-rate]] — which includes the origination fee — with your weighted card rate, not just the headline rate.",
              "**The term is not too long.** Stretching to 5–7 years can lower the payment while raising total interest above what you pay today.",
              "**Your credit qualifies you for a good rate.** Rates are heavily [[score|/guides/credit-score-and-borrowing-costs]]-dependent; borrowers with fair credit may be offered rates close to their card APRs.",
              "**The spending has stopped.** If the cards fill up again, you end up with the loan and new card debt.",
            ],
          },
        ],
      },
      {
        id: "alternatives",
        heading: "Alternatives to a consolidation loan",
        body: [
          {
            type: "table",
            caption: "Debt consolidation options compared",
            columns: ["Option", "Best for", "Watch out for"],
            rows: [
              ["Personal loan", "Fixed payoff date, good credit", "Origination fees of 0–10%"],
              ["[[Balance transfer|/glossary/balance-transfer]] card", "Debt you can clear within the 0% period", "3–5% transfer fee; high rate after the promo"],
              ["Home equity loan or [[HELOC|/glossary/heloc]]", "Large balances, lowest rates", "Your home becomes [[collateral|/glossary/collateral]]"],
              ["Nonprofit debt management plan", "Struggling with payments", "Cards are usually closed; small monthly fee"],
              ["Snowball or avalanche, no new loan", "Rates you can live with", "Requires discipline; no rate reduction"],
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Be careful turning unsecured debt into secured debt",
            text: "Using home equity can cut the rate sharply, but missing payments on a secured loan can cost you the house. Card debt carries no such risk.",
          },
        ],
      },
      {
        id: "steps",
        heading: "How to consolidate, step by step",
        body: [
          {
            type: "steps",
            items: [
              { title: "List every debt", text: "Balance, APR and minimum payment. Calculate your weighted average rate." },
              {
                title: "Prequalify with several lenders",
                text: "Prequalification uses a [[soft inquiry|/glossary/soft-inquiry]] and does not affect your score.",
              },
              { title: "Compare APR and total cost", text: "Total of payments plus fees over the full term, against keeping the cards." },
              { title: "Pay the cards off directly", text: "Many lenders will pay creditors for you — it removes temptation." },
              {
                title: "Keep the cards open but unused",
                text: "Closing old accounts can raise your [[utilization|/glossary/credit-utilization]] and shorten your credit history.",
              },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is debt consolidation a good idea?",
        a: "It is when the new loan's APR, including fees, is clearly lower than your current average rate, the term is not much longer, and you stop adding new debt.",
      },
      {
        q: "Does a debt consolidation loan hurt your credit?",
        a: "Applying causes a hard inquiry and a small, temporary dip. Paying off card balances usually lowers utilization, which tends to help your score over the following months.",
      },
      {
        q: "How much can I save by consolidating credit card debt?",
        a: "In our example, moving $15,000 at a 22% average to an 11.5% loan with a 5% fee saves about $1,970 — or $2,847 if you keep paying the old $500 a month.",
      },
      {
        q: "What credit score do I need for a debt consolidation loan?",
        a: "Requirements vary by lender. The best rates generally go to scores in the good-to-excellent range; lower scores may still qualify but at rates that erase the savings.",
      },
    ],
    sources: [
      "Consumer Financial Protection Bureau — What do I need to know about consolidating my credit card debt?",
      "Federal Trade Commission — How to get out of debt (consolidation and debt relief options)",
      "Federal Reserve — G.19 Consumer Credit, interest rates on credit card plans and personal loans",
    ],
    calculators: ["debt-consolidation-calculator", "debt-payoff-calculator", "personal-loan-calculator"],
    related: ["debt-snowball-vs-avalanche", "debt-to-income-ratio-explained", "credit-card-interest-explained"],
    terms: ["debt-consolidation", "origination-fee", "balance-transfer", "credit-utilization", "personal-loan", "charge-off"],
  },
  {
    slug: "car-loan-interest-rates",
    title: "Car Loan Interest Rates by Credit Score: What You'll Pay",
    excerpt:
      "How credit tier, term and new-vs-used change your auto loan rate — with the payment and total interest on a $35,000 car loan at each tier.",
    category: "Auto loans",
    keywords: [
      "car loan interest rate",
      "car loan interest rates by credit score",
      "auto loan rates",
      "average car loan interest rate",
      "good interest rate for a car loan",
      "car loan calculator",
    ],
    readTime: "9 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-11-19",
    updated: "2026-11-19",
    keyTakeaways: [
      "Your credit tier is the biggest driver of your car loan rate — on a $35,000, 60-month loan, deep-subprime pricing can cost about $10,955 more interest than super-prime.",
      "Used-car loans are typically priced a few points above new-car loans for the same borrower.",
      "Longer terms lower the payment but raise total interest: 84 months costs $2,790 more than 60 months at the same 7% rate.",
      "Get pre-approved before visiting the dealer — it gives you a rate to beat and limits dealer rate markups.",
    ],
    sections: [
      {
        id: "what-sets-rate",
        heading: "What determines your car loan rate",
        body: [
          "An auto loan is a [[secured loan|/glossary/secured-loan]] — the car is the [[collateral|/glossary/collateral]] — so rates sit below unsecured personal loans. Within that, lenders price five factors:",
          {
            type: "list",
            ordered: true,
            items: [
              "**Credit score and history.** The single largest factor. Lenders group borrowers into tiers and price each tier differently.",
              "**Loan term.** Longer terms carry more risk of the car being worth less than the balance, so they usually cost more.",
              "**New or used.** Used cars depreciate less predictably and are harder to resell after a default, so rates are higher.",
              "**Down payment and loan-to-value.** More money down lowers the [[loan-to-value|/glossary/loan-to-value]] ratio and the lender's risk.",
              "**Where you borrow.** Credit unions, banks, online lenders and manufacturer finance arms all price differently; dealers can add a markup when they arrange the loan.",
            ],
          },
        ],
      },
      {
        id: "by-credit-score",
        heading: "Car loan rates by credit score",
        body: [
          "Lenders and credit bureaus commonly sort borrowers into five score tiers. The table applies an illustrative rate to each tier to show how much the tier alone changes your cost on the same $35,000 car loan over 60 months.",
          {
            type: "table",
            caption: "$35,000 new-car loan, 60 months — effect of credit tier (illustrative rates)",
            columns: ["Credit tier", "Score range", "Example APR", "Monthly payment", "Total interest"],
            rows: [
              ["Super prime", "781–850", "5.5%", "$668.54", "$5,112"],
              ["Prime", "661–780", "7.0%", "$693.04", "$6,583"],
              ["Near prime", "601–660", "9.5%", "$735.07", "$9,104"],
              ["Subprime", "501–600", "13.0%", "$796.36", "$12,781"],
              ["Deep subprime", "300–500", "16.0%", "$851.13", "$16,068"],
            ],
            note: "Example rates illustrate typical spreads between tiers; they are not current market quotes. For today's averages, see the latest quarterly auto-finance report from Experian or the Federal Reserve G.19 release, and get real quotes from lenders.",
          },
          {
            type: "callout",
            tone: "info",
            title: "The same car, a $10,955 difference",
            text: "Moving from deep-subprime to super-prime pricing on this loan cuts total interest from $16,068 to $5,112. Raising your score before you buy is often worth more than negotiating the sticker price — see [[how your credit score sets borrowing costs|/guides/credit-score-and-borrowing-costs]].",
          },
        ],
      },
      {
        id: "new-vs-used",
        heading: "New vs used: why used-car rates are higher",
        body: [
          "For the same borrower, used-car loans are usually priced a few percentage points higher. The illustrative comparison below keeps the amount and term identical.",
          {
            type: "table",
            caption: "$35,000 over 60 months — new vs used (illustrative rates)",
            columns: ["Credit tier", "New-car APR", "Used-car APR", "Extra interest on used"],
            rows: [
              ["Super prime", "5.5%", "7.5%", "$1,967"],
              ["Prime", "7.0%", "9.5%", "$2,521"],
              ["Near prime", "9.5%", "13.5%", "$4,217"],
              ["Subprime", "13.0%", "18.5%", "$6,118"],
              ["Deep subprime", "16.0%", "21.5%", "$6,336"],
            ],
          },
          "A used car can still be the cheaper purchase overall because the price is lower — compare the total cost of each option in our [[car loan calculator|/calculators/auto-loan-calculator]], not just the rate.",
        ],
      },
      {
        id: "term",
        heading: "How the loan term changes what you pay",
        body: [
          {
            type: "table",
            caption: "$35,000 at 7.0% — effect of the term",
            columns: ["Term", "Monthly payment", "Total interest"],
            rows: [
              ["36 months", "$1,080.70", "$3,905"],
              ["48 months", "$838.12", "$5,230"],
              ["60 months", "$693.04", "$6,583"],
              ["72 months", "$596.72", "$7,964"],
              ["84 months", "$528.24", "$9,372"],
            ],
            note: "Same rate for every term to isolate the effect of time; in practice lenders often charge more for 72- and 84-month loans, widening the gap.",
          },
          {
            type: "callout",
            tone: "warning",
            title: "Long terms and negative equity",
            text: "Cars lose value fastest in the first years. On a 72- or 84-month loan you can owe more than the car is worth for years — a problem if it is totaled or you want to trade it in. Many advisers cap new-car loans at 60 months and used-car loans at 48.",
          },
        ],
      },
      {
        id: "lower-rate",
        heading: "How to get a lower car loan rate",
        body: [
          {
            type: "steps",
            items: [
              {
                title: "Check your credit first",
                text: "Fix report errors and pay card balances down to lower [[credit utilization|/glossary/credit-utilization]] a month or two before applying.",
              },
              {
                title: "Get pre-approved by a credit union or bank",
                text: "A [[pre-approval|/glossary/pre-approval]] gives you a firm rate to compare with dealer financing. Rate shopping within a short window is generally treated as a single inquiry for scoring.",
              },
              {
                title: "Let the dealer try to beat it",
                text: "Dealers can earn a markup on the rate they arrange. On $35,000 over 60 months, a 2-point markup (9% instead of 7%) costs about $2,010.",
              },
              {
                title: "Shorten the term or put more down",
                text: "Both reduce the lender's risk and your total interest. Even an extra $2,000–$3,000 down can move you into a better pricing band.",
              },
              {
                title: "Compare 0% offers with cash rebates",
                text: "Manufacturer deals often make you choose. Do the maths before you sign — the next section shows how.",
              },
            ],
          },
        ],
      },
      {
        id: "zero-percent",
        heading: "0% financing vs a cash rebate",
        body: [
          {
            type: "example",
            title: "$35,000 car: 0% for 60 months, or a $3,000 rebate and a 6.0% credit-union loan",
            rows: [
              { label: "0% offer — monthly payment", value: "$583.33" },
              { label: "0% offer — total paid", value: "$35,000" },
              { label: "Rebate — amount financed", value: "$32,000" },
              { label: "Rebate — monthly payment at 6.0%", value: "$618.65" },
              { label: "Rebate — total paid", value: "$37,119" },
            ],
            text: "Here 0% wins by about $2,119. The rebate only wins if you can borrow the $32,000 at roughly 3.6% or less over 60 months. Run both options through the [[loan comparison calculator|/calculators/loan-comparison-calculator]].",
          },
        ],
      },
      {
        id: "mistakes",
        heading: "Mistakes that raise your real cost",
        body: [
          {
            type: "list",
            items: [
              "**Shopping on the monthly payment.** A dealer can hit any payment by stretching the term. Negotiate price, then rate, then term.",
              "**Rolling negative equity into the new loan.** You pay interest on the old car's shortfall for years.",
              "**Financing add-ons.** Extended warranties, GAP and protection packages bought at the dealer are financed at your loan rate; price them separately.",
              "**Ignoring the APR.** Fees change the true cost — compare offers on [[APR|/guides/apr-vs-interest-rate]], not the quoted rate.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is a good interest rate for a car loan?",
        a: "A good rate is one at or below what lenders charge your credit tier for the same term and vehicle age. Borrowers with scores above about 780 get the lowest rates; compare at least three quotes, including a credit union.",
      },
      {
        q: "What credit score do you need for a car loan?",
        a: "There is no universal minimum — lenders finance every tier — but scores above about 660 usually qualify for prime pricing, and scores below 600 face much higher subprime rates.",
      },
      {
        q: "Are used-car loan rates higher than new-car rates?",
        a: "Yes, typically by a few percentage points for the same borrower, because used cars are riskier collateral. The lower purchase price can still make a used car cheaper overall.",
      },
      {
        q: "Does getting pre-approved for a car loan hurt my credit?",
        a: "It causes a hard inquiry and a small, temporary dip. Scoring models generally treat multiple auto-loan inquiries within a short shopping window as one.",
      },
      {
        q: "How do I calculate my car loan payment?",
        a: "Use the amortization formula with the amount financed, monthly rate and number of months — or enter price, down payment, trade-in, tax, rate and term in our car loan calculator.",
      },
    ],
    sources: [
      "Experian — State of the Automotive Finance Market (quarterly report; credit tier definitions)",
      "Federal Reserve — G.19 Consumer Credit, auto loan interest rates",
      "Consumer Financial Protection Bureau — Auto loans: shopping for financing and dealer rate markups",
      "myFICO — How credit inquiries for auto loans are scored during rate shopping",
    ],
    calculators: ["auto-loan-calculator", "loan-comparison-calculator", "apr-calculator"],
    related: ["credit-score-and-borrowing-costs", "how-to-calculate-loan-payment"],
    terms: ["secured-loan", "collateral", "loan-to-value", "pre-approval", "apr"],
  },
  {
    slug: "credit-card-interest-explained",
    title: "How Credit Card Interest Works (and How to Pay Less)",
    excerpt:
      "Daily rates, average daily balance, grace periods and the real cost of minimum payments — worked through on a $5,000 balance at 24% APR.",
    category: "Credit",
    keywords: [
      "how does credit card interest work",
      "credit card interest calculation",
      "credit card APR explained",
      "average daily balance",
      "credit card minimum payment",
      "how to avoid credit card interest",
    ],
    readTime: "9 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-11-19",
    updated: "2026-11-19",
    keyTakeaways: [
      "Card interest is charged daily: APR ÷ 365, applied to your average daily balance.",
      "Pay the full statement balance by the due date and you pay no interest on purchases, thanks to the grace period.",
      "A $5,000 balance at 24% paid only at the minimum takes about 16 years 9 months and costs $8,442 in interest.",
      "A fixed $200 a month clears the same balance in 3 years for about $2,001 of interest.",
    ],
    sections: [
      {
        id: "how-calculated",
        heading: "How credit card interest is calculated",
        body: [
          "Credit cards are [[revolving credit|/glossary/revolving-credit]]: you borrow, repay and borrow again up to your [[credit limit|/glossary/credit-limit]]. Interest is quoted as an [[APR|/glossary/apr]] but charged daily, and most US issuers use the average daily balance method.",
          {
            type: "formula",
            expression: "Interest = average daily balance × (APR ÷ 365) × days in cycle",
            legend: [
              { symbol: "Average daily balance", meaning: "Sum of each day's balance in the billing cycle ÷ number of days" },
              { symbol: "APR ÷ 365", meaning: "Daily periodic rate (some issuers divide by 360)" },
              { symbol: "Days in cycle", meaning: "Usually 28–31 days" },
            ],
          },
          {
            type: "example",
            title: "$5,000 balance, 24% APR, 30-day cycle",
            rows: [
              { label: "Daily periodic rate (24% ÷ 365)", value: "0.0658%" },
              { label: "Interest if the balance stays at $5,000", value: "$98.63" },
              { label: "Pay $2,000 on day 16 → average daily balance", value: "$4,000" },
              { label: "Interest on that average balance", value: "$78.90" },
            ],
            text: "Paying earlier in the cycle lowers the average daily balance, so even a mid-cycle payment saves interest.",
          },
        ],
      },
      {
        id: "grace-period",
        heading: "The grace period: how to pay zero interest",
        body: [
          "Most cards give a [[grace period|/glossary/grace-period]] on purchases: if you pay the full statement balance by the due date, no interest is charged on those purchases. Under the CARD Act, issuers that offer a grace period must mail or deliver statements at least 21 days before the payment is due.",
          {
            type: "callout",
            tone: "warning",
            title: "Carry a balance and you lose the grace period",
            text: "If you pay less than the full statement balance, interest usually applies to new purchases from the day you make them until you pay the card off in full again — typically for one or two cycles.",
          },
        ],
      },
      {
        id: "minimum-payments",
        heading: "The real cost of minimum payments",
        body: [
          "A common [[minimum payment|/glossary/minimum-payment]] formula is 1% of the balance plus that month's interest, with a floor such as $35. Because the minimum falls as the balance falls, the debt shrinks more and more slowly.",
          {
            type: "table",
            caption: "$5,000 at 24% APR — minimum payments vs fixed payments",
            columns: ["Payment strategy", "Time to pay off", "Total interest"],
            rows: [
              ["Minimum only (1% + interest, $35 floor)", "16 years 9 months", "$8,442"],
              ["Fixed $150 a month", "4 years 8 months", "$3,322"],
              ["Fixed $200 a month", "3 years", "$2,001"],
              ["Fixed $300 a month", "1 year 9 months", "$1,143"],
            ],
            note: "Assumes no new purchases and a constant APR. Model your own card in the [[credit card payoff calculator|/calculators/credit-card-payoff-calculator]].",
          },
          {
            type: "callout",
            tone: "info",
            title: "Read the minimum payment warning on your statement",
            text: "The CARD Act requires statements to show how long payoff takes at the minimum and the monthly payment needed to clear the balance in 3 years. For $5,000 at 24%, that 3-year payment is about $196.",
          },
        ],
      },
      {
        id: "other-rates",
        heading: "Other APRs on the same card",
        body: [
          {
            type: "table",
            caption: "Rates a single card can carry",
            columns: ["Rate", "Applies to", "What to know"],
            rows: [
              ["Purchase APR", "Everyday purchases", "Avoidable with the grace period"],
              ["[[Balance transfer|/glossary/balance-transfer]] APR", "Moved balances", "Often 0% for a promo period, plus a 3–5% fee"],
              ["Cash advance APR", "ATM withdrawals and cash equivalents", "Usually higher, no grace period, plus a fee"],
              ["Penalty APR", "Balances after a serious late payment", "Can apply to existing balances once you are 60+ days late"],
              ["Introductory APR", "New accounts", "Reverts to the regular rate when the promo ends"],
            ],
          },
        ],
      },
      {
        id: "pay-less",
        heading: "How to pay less credit card interest",
        body: [
          {
            type: "steps",
            items: [
              { title: "Pay the full statement balance", text: "This keeps the grace period and makes purchases interest-free." },
              {
                title: "Pay more than the minimum — on a fixed amount",
                text: "Choose a fixed payment and keep it as the balance falls. Use the [[debt payoff calculator|/calculators/debt-payoff-calculator]] to find the amount that hits your target date.",
              },
              { title: "Pay early in the cycle", text: "A payment before the statement date lowers the average daily balance and the reported utilization." },
              {
                title: "Ask for a lower APR",
                text: "Issuers sometimes reduce rates for customers with a good payment history. It costs nothing to ask.",
              },
              {
                title: "Consider a 0% balance transfer",
                text: "If you can clear most of the balance during the promo, the fee is usually far smaller than the interest saved — check the [[balance transfer calculator|/calculators/balance-transfer-calculator]].",
              },
              {
                title: "Target the highest APR first",
                text: "With several cards, the [[avalanche method|/guides/debt-snowball-vs-avalanche]] minimizes total interest.",
              },
            ],
          },
          {
            type: "callout",
            tone: "tip",
            title: "Interest and your credit score",
            text: "Lower balances also lower your [[credit utilization|/glossary/credit-utilization]], one of the fastest-moving parts of your score — see [[how your credit score sets borrowing costs|/guides/credit-score-and-borrowing-costs]].",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How is credit card interest calculated?",
        a: "Most issuers divide the APR by 365 to get a daily rate and apply it to your average daily balance for each day in the billing cycle.",
      },
      {
        q: "Do you pay interest if you pay your credit card in full?",
        a: "Not on purchases, as long as you pay the full statement balance by the due date and your card has a grace period. Cash advances usually accrue interest immediately.",
      },
      {
        q: "Why is my credit card interest so high?",
        a: "Card APRs are high because the debt is unsecured and revolving. Carrying a balance also removes the grace period, so new purchases start accruing interest too.",
      },
      {
        q: "How long will it take to pay off $5,000 on a credit card?",
        a: "At 24% APR, about 16 years 9 months on minimum payments, 3 years at $200 a month, or 1 year 9 months at $300 a month.",
      },
    ],
    sources: [
      "Consumer Financial Protection Bureau — How do credit card companies calculate interest?",
      "Credit CARD Act of 2009 and Regulation Z (12 CFR 1026) — grace period, minimum payment disclosure and penalty APR rules",
      "Federal Reserve — G.19 Consumer Credit, interest rates on credit card plans",
    ],
    calculators: ["credit-card-payoff-calculator", "balance-transfer-calculator", "debt-payoff-calculator"],
    related: ["debt-snowball-vs-avalanche", "debt-consolidation-loan-guide"],
    terms: ["revolving-credit", "grace-period", "minimum-payment", "balance-transfer", "credit-utilization"],
  },
  {
    slug: "fdic-insurance-explained",
    title: "FDIC Insurance Explained: Limits and What Is Covered",
    excerpt:
      "How the $250,000 limit really works, how ownership categories multiply coverage, what is never insured, and how fintech apps and credit unions fit in.",
    category: "Banking",
    keywords: [
      "FDIC insurance",
      "FDIC insurance limit",
      "how does FDIC insurance work",
      "is my money safe in the bank",
      "NCUA insurance",
      "FDIC coverage joint account",
    ],
    readTime: "9 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-11-19",
    updated: "2026-11-19",
    keyTakeaways: [
      "FDIC insurance covers $250,000 per depositor, per insured bank, per ownership category.",
      "A couple can insure $1,000,000 at one bank with two single accounts and one joint account.",
      "Stocks, bonds, mutual funds, crypto, annuities and safe deposit box contents are never FDIC insured.",
      "Credit unions have the same $250,000 protection through the NCUA.",
      "Fintech apps are not banks: coverage passes through their partner banks, once your money is there.",
    ],
    sections: [
      {
        id: "what-it-is",
        heading: "What FDIC insurance is",
        body: [
          "The Federal Deposit Insurance Corporation is an independent US government agency created in 1933 after thousands of bank failures. If an FDIC-insured bank fails, the FDIC pays depositors their insured balances, backed by the full faith and credit of the United States. The agency states that no depositor has lost a penny of insured deposits since coverage began in 1934.",
          "Coverage is automatic. You do not apply or pay for it — banks pay the premiums — and it applies to citizens and non-citizens alike. What you do need to check is that the institution is actually an FDIC member and that your balance fits inside the limits.",
          {
            type: "table",
            caption: "What FDIC insurance covers and what it does not",
            columns: ["Covered", "Not covered"],
            rows: [
              ["Checking accounts", "Stocks, bonds and mutual funds"],
              ["Savings accounts", "Crypto assets"],
              ["Money market deposit accounts", "Annuities and life insurance policies"],
              ["Certificates of deposit (CDs)", "Municipal securities and US Treasury securities"],
              ["Cashier's checks and money orders issued by the bank", "Safe deposit box contents"],
            ],
            note: "Investment products are not insured even when you buy them at a bank branch.",
          },
        ],
      },
      {
        id: "the-limit",
        heading: "How the $250,000 limit works",
        body: [
          "The standard insurance amount is **$250,000 per depositor, per insured bank, per ownership category**. Each of the three parts matters:",
          {
            type: "list",
            items: [
              "**Per depositor:** coverage belongs to each person, not to each account. Two savings accounts in your name alone at one bank are added together.",
              "**Per insured bank:** deposits at different chartered banks are insured separately. Different branches or brand names of the same chartered bank count as one bank.",
              "**Per ownership category:** single, joint, retirement and trust deposits are each insured separately, even at the same bank.",
            ],
          },
          {
            type: "table",
            caption: "Main ownership categories and their limits",
            columns: ["Ownership category", "Coverage at one bank"],
            rows: [
              ["Single accounts", "$250,000 per owner"],
              ["Joint accounts", "$250,000 per co-owner"],
              ["Certain retirement accounts (such as IRAs held in deposits)", "$250,000 per owner"],
              ["Trust accounts", "$250,000 per owner, per eligible beneficiary, up to five beneficiaries"],
              ["Business accounts (corporations, partnerships, associations)", "$250,000 per entity"],
            ],
            note: "Simplified from the FDIC's deposit insurance rules; trust account rules were unified on April 1, 2024.",
          },
        ],
      },
      {
        id: "worked-examples",
        heading: "Worked examples",
        body: [
          {
            type: "example",
            title: "One person, one bank",
            rows: [
              { label: "Checking (single)", value: "$40,000" },
              { label: "Savings (single)", value: "$180,000" },
              { label: "CD (single)", value: "$80,000" },
              { label: "Total in the single category", value: "$300,000" },
              { label: "Insured / uninsured", value: "$250,000 / $50,000" },
            ],
            text: "All three accounts share one $250,000 limit because they have the same owner, bank and category.",
          },
          {
            type: "example",
            title: "A couple, one bank",
            rows: [
              { label: "Partner A single account", value: "$250,000 insured" },
              { label: "Partner B single account", value: "$250,000 insured" },
              { label: "Joint account ($250,000 per co-owner)", value: "$500,000 insured" },
              { label: "Total insured at one bank", value: "$1,000,000" },
            ],
            text: "Adding IRAs or trust accounts with named beneficiaries can raise the total further.",
          },
          {
            type: "callout",
            tone: "tip",
            title: "Check your own numbers",
            text: "The FDIC's free Electronic Deposit Insurance Estimator (EDIE) calculates coverage account by account. Use it before a large deposit such as a home sale or inheritance.",
          },
        ],
      },
      {
        id: "more-coverage",
        heading: "Four ways to insure more than $250,000",
        body: [
          {
            type: "steps",
            items: [
              { title: "Use more than one bank", text: "Each separately chartered bank gives you a fresh $250,000 per category." },
              { title: "Use more ownership categories", text: "Single, joint, IRA and trust deposits are insured separately at the same bank." },
              { title: "Name beneficiaries", text: "Payable-on-death accounts count as trust accounts, insured per eligible beneficiary up to five." },
              { title: "Ask about deposit networks", text: "Some banks spread large deposits across many partner banks so each piece stays under the limit, while you deal with one bank." },
            ],
          },
        ],
      },
      {
        id: "fintech-and-credit-unions",
        heading: "Fintech apps, brokerages and credit unions",
        body: [
          "**Fintech apps** are usually not banks. They place your money at partner banks, and FDIC insurance \"passes through\" to you only if the money has actually been deposited at the bank and the records identify you as the owner. The insurance protects against the failure of the bank — not the failure of the app itself — so recovering funds can be slow if the fintech company collapses. Read the account agreement for the partner bank's name.",
          "**Brokerage cash sweep programs** work similarly, moving uninvested cash to program banks. Securities themselves are covered by SIPC, a different protection that replaces missing assets up to $500,000 (including $250,000 for cash) if a brokerage fails; it does not protect against investment losses.",
          "**Credit unions** are insured by the National Credit Union Administration's Share Insurance Fund, with the same $250,000 limit per member, per insured credit union, per ownership category. Look for the NCUA sign; a small number of state-chartered credit unions use private insurance instead.",
          "Ready to compare? See [[best banks|/best-banks]], [[high-yield savings accounts|/best-banks/high-yield-savings-accounts]] and [[CD rates|/best-banks/cd-rates]].",
        ],
      },
      {
        id: "if-a-bank-fails",
        heading: "What happens if your bank fails",
        body: [
          {
            type: "steps",
            items: [
              { title: "Regulators close the bank", text: "Usually on a Friday, and the FDIC is appointed receiver." },
              { title: "Insured deposits are transferred or paid", text: "Most often another bank takes over the accounts and you become its customer; otherwise the FDIC pays you directly, historically within a few business days." },
              { title: "Cards, checks and direct deposits usually keep working", text: "When a healthy bank assumes the deposits." },
              { title: "Uninsured amounts become a claim", text: "You receive a receiver's certificate and may recover part of the money as the failed bank's assets are sold." },
            ],
          },
          "Loans do not disappear: you still owe your mortgage or car loan to whoever acquires it.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does FDIC insurance cover?",
        a: "Up to $250,000 per depositor, per FDIC-insured bank, for each account ownership category.",
      },
      {
        q: "Are joint accounts insured for $500,000?",
        a: "Yes, when there are two co-owners: each co-owner's share of all joint accounts at the bank is insured up to $250,000.",
      },
      {
        q: "Are CDs FDIC insured?",
        a: "Yes. CDs issued by FDIC member banks are deposits, covered up to the limit together with your other deposits in the same category at that bank, including accrued interest.",
      },
      {
        q: "Is a money market fund FDIC insured?",
        a: "No. A money market mutual fund is an investment. A money market deposit account at a bank is insured.",
      },
      {
        q: "How do I know if my bank is FDIC insured?",
        a: "Search for it in the FDIC's BankFind tool or look for the official FDIC sign. For credit unions, use the NCUA's Credit Union Locator.",
      },
      {
        q: "Does FDIC insurance cover fraud or theft from my account?",
        a: "No. FDIC insurance only applies when a bank fails. Unauthorized transactions are handled under other consumer protection laws such as the Electronic Fund Transfer Act.",
      },
    ],
    sources: [
      "Federal Deposit Insurance Corporation — Deposit Insurance At A Glance and Your Insured Deposits",
      "FDIC — Electronic Deposit Insurance Estimator (EDIE)",
      "FDIC — BankFind Suite",
      "FDIC — Final rule simplifying deposit insurance for trust accounts (effective April 1, 2024)",
      "National Credit Union Administration — Share insurance coverage",
      "Securities Investor Protection Corporation — What SIPC Protects",
    ],
    calculators: ["compound-interest-calculator", "interest-calculator"],
    related: ["how-to-switch-banks", "cd-ladder-guide"],
    terms: ["apy"],
  },
  {
    slug: "how-to-switch-banks",
    title: "How to Switch Banks: A Step-by-Step Checklist",
    excerpt:
      "Move your direct deposit, bills and savings to a new bank without a missed payment or a surprise fee — with a timeline and a printable-style checklist.",
    category: "Banking",
    keywords: [
      "how to switch banks",
      "switching banks checklist",
      "change bank accounts",
      "move direct deposit",
      "switch your direct deposit checklist",
      "how to close a bank account",
    ],
    readTime: "8 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-11-19",
    updated: "2026-12-21",
    keyTakeaways: [
      "Open and fund the new account before you touch the old one.",
      "Run both accounts in parallel for one to two months while payments migrate.",
      "Direct deposit changes typically take one or two pay cycles.",
      "Close the old account in writing and keep the confirmation.",
    ],
    sections: [
      {
        id: "when-to-switch",
        heading: "Signs it is time to switch",
        body: [
          {
            type: "list",
            items: [
              "You pay a monthly fee you cannot reliably waive.",
              "Your savings earn close to nothing while other insured banks pay several percent.",
              "You were charged overdraft fees more than once this year.",
              "The app, ATM network or support hours no longer fit how you bank.",
              "You moved and there is no branch or fee-free ATM nearby.",
            ],
          },
          {
            type: "example",
            title: "What staying can cost in a year",
            rows: [
              { label: "$12 monthly fee", value: "$144" },
              { label: "Three $35 overdraft fees", value: "$105" },
              { label: "$15,000 savings at 0.01% instead of 4.00% APY", value: "$598.50 in missed interest" },
              { label: "Total", value: "$847.50" },
            ],
            text: "Illustrative figures. Compare real accounts in [[best banks|/best-banks]] and [[banks with no monthly fees|/best-banks/no-monthly-fee-banks]].",
          },
        ],
      },
      {
        id: "choose",
        heading: "Step 1: Choose the new account",
        body: [
          "Decide what the account must do before comparing brands. A checking account should be judged on fees, ATM access and features such as Zelle and early direct deposit; a savings account on APY, conditions and transfer speed.",
          {
            type: "table",
            caption: "What to compare before you open",
            columns: ["Question", "Where to find the answer"],
            rows: [
              ["Is there a monthly fee, and how is it waived?", "Fee schedule"],
              ["How much is overdraft, and can I decline it?", "Fee schedule and overdraft disclosure"],
              ["Which ATMs are free? Any reimbursement?", "ATM locator and account terms"],
              ["Is the APY conditional on deposits or balance?", "Rate sheet"],
              ["Is the institution FDIC or NCUA insured?", "FDIC BankFind or NCUA locator"],
            ],
          },
          "Our [[checking account|/best-banks/checking-accounts]] and [[online bank|/best-banks/online-banks]] comparisons list these terms for each product.",
        ],
      },
      {
        id: "timeline",
        heading: "Step 2: Follow the switching timeline",
        body: [
          {
            type: "steps",
            items: [
              { title: "Day 1 — Open and fund the new account", text: "Link the old account as an external account and move a starting balance. Order the debit card and set up the app." },
              { title: "Week 1 — Build your payment inventory", text: "Go through three months of statements (twelve for annual bills) and list every direct deposit, automatic payment, subscription and linked app." },
              { title: "Week 1 — Redirect income", text: "Give your employer, benefits agency or clients the new routing and account numbers. Some employers let you split a deposit between accounts." },
              { title: "Weeks 2–4 — Move bills and subscriptions", text: "Update each biller, and note the date. Do not forget payment apps, brokerage links, tax refund details and insurance premiums." },
              { title: "Weeks 4–8 — Watch both accounts", text: "Keep a buffer in the old account until a full cycle passes with no activity." },
              { title: "Week 8 — Close the old account", text: "Transfer the remainder, download statements and request closure in writing." },
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Do not close too early",
            text: "A payment that hits a closed account can be returned unpaid, which may mean late fees from the biller. Some banks also reopen a closed account when a transaction arrives, and charge fees on it.",
          },
        ],
      },
      {
        id: "direct-deposit",
        heading: "Checklist: switch your direct deposit",
        body: [
          "Income is the first thing to move, because bills follow the money. Work through each source on this list.",
          {
            type: "steps",
            items: [
              { title: "Get the new account details", text: "You need the routing number and full account number, and whether it is checking or savings. Many banks offer a pre-filled direct deposit form in the app; a voided check also works." },
              { title: "Update your employer", text: "Change it in the payroll portal or give HR the new form. Ask when the change takes effect, and whether you can split the deposit, for example a fixed amount to the old account until the switch is done." },
              { title: "Check your next pay stub", text: "Confirm where the deposit went. Changes can take effect after the next payroll is already processed, so one more paycheck may still go to the old account." },
              { title: "Move federal benefits", text: "For Social Security, VA or other federal payments, contact the agency that pays you. MyMoney.gov lists the Treasury's Go Direct line, (877) 874-6347, for federal benefit payments." },
              { title: "Update other income", text: "Pension and annuity payers, gig and freelance platforms, payment apps that cash out to your bank, and the bank details for any state or federal tax refund still pending." },
              { title: "Leave the old account open for now", text: "The CFPB suggests leaving money in the old account until all deposits and payments have switched, so nothing bounces in the gap." },
            ],
          },
          {
            type: "callout",
            tone: "tip",
            title: "Use the switch to qualify for perks",
            text: "Many accounts waive monthly fees or pay bonuses once a qualifying direct deposit arrives. Check the minimum amount and timing in the account's terms before you redirect pay. Compare options in [[checking accounts|/best-banks/checking-accounts]].",
          },
        ],
      },
      {
        id: "inventory",
        heading: "The payment inventory: what people forget",
        body: [
          {
            type: "table",
            caption: "Easy-to-miss items when switching banks",
            columns: ["Category", "Examples"],
            rows: [
              ["Income", "Paycheck, Social Security, pension, tax refunds, side-gig platforms"],
              ["Housing", "Mortgage or rent autopay, HOA dues, utilities"],
              ["Debt", "Credit card autopay, student loans, car loan"],
              ["Insurance", "Auto, home or renters, life — including annual premiums"],
              ["Subscriptions", "Streaming, software, gym, cloud storage"],
              ["Money apps", "PayPal, Venmo, Cash App, brokerage and retirement transfers"],
              ["Annual items", "Property tax, memberships, domain renewals"],
            ],
          },
        ],
      },
      {
        id: "close",
        heading: "Step 3: Close the old account properly",
        body: [
          {
            type: "list",
            ordered: true,
            items: [
              "Confirm no pending transactions or outstanding checks remain.",
              "Download or request at least a year of statements — you may need them for taxes or a mortgage application.",
              "Move the remaining balance by transfer or ask for a check.",
              "Ask the bank to close the account and send written confirmation.",
              "Destroy the old debit card and checks.",
            ],
          },
          "Closing a deposit account in good standing does not affect your credit score. An account closed with a negative balance, however, can be reported to ChexSystems and sent to collections, so clear any amount owed first.",
          "If you are moving savings as well, check how deposit insurance applies to the new balances in [[FDIC insurance explained|/guides/fdic-insurance-explained]].",
        ],
      },
    ],
    faqs: [
      {
        q: "How long does it take to switch banks?",
        a: "Opening the new account takes minutes; fully moving deposits and payments usually takes four to eight weeks because you should wait for a full billing cycle before closing the old account.",
      },
      {
        q: "Does switching banks hurt my credit score?",
        a: "No. Deposit accounts are not reported to the credit bureaus. Just make sure no loan or card payment is missed during the move.",
      },
      {
        q: "Is there a fee to close a bank account?",
        a: "Usually not, but some banks charge an early closure fee if the account is closed within a set period after opening, commonly 90 to 180 days. Check the fee schedule.",
      },
      {
        q: "Can I switch banks if my account is overdrawn?",
        a: "You can open a new account, but repay the negative balance before closing the old one. Unpaid overdrafts can be reported to banking-history agencies and make new accounts harder to open.",
      },
      {
        q: "Should I keep my old account open?",
        a: "Only if it is free and you have a use for it — for example, branch access for cash. Otherwise close it to avoid inactivity fees and reduce fraud exposure.",
      },
    ],
    sources: [
      "Consumer Financial Protection Bureau — Moving your checking account",
      "MyMoney.gov — Federal benefit payments by direct deposit (Treasury Go Direct)",
      "Consumer Financial Protection Bureau — Checklist for opening and closing a bank account",
      "Federal Deposit Insurance Corporation — BankFind Suite",
      "Consumer Financial Protection Bureau — Overdraft and account fees guidance; Regulation E (12 CFR 1005)",
      "Consumer Financial Protection Bureau — Chex Systems and checking account reporting companies; your rights under the Fair Credit Reporting Act",
    ],
    calculators: ["compound-interest-calculator"],
    related: ["fdic-insurance-explained", "cd-ladder-guide"],
    terms: ["apy"],
  },
  {
    slug: "cd-ladder-guide",
    title: "CDs and CD Ladders Explained: Rates, Penalties and Strategy",
    excerpt:
      "How certificates of deposit work, what early withdrawal really costs, and how to build a CD ladder that keeps cash coming due every year.",
    category: "Banking",
    keywords: [
      "CD ladder",
      "how do CDs work",
      "certificate of deposit explained",
      "CD early withdrawal penalty",
      "how to build a CD ladder",
      "CD vs savings account",
    ],
    readTime: "10 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-11-19",
    updated: "2026-11-19",
    keyTakeaways: [
      "A CD pays a fixed rate for a fixed term in exchange for leaving the money untouched.",
      "$10,000 at 4.00% APY earns $400 in one year and about $2,167 over five years.",
      "Withdrawing early costs a penalty, commonly several months of interest.",
      "A ladder splits your money across staggered terms so part of it matures regularly.",
      "CDs at FDIC banks and NCUA credit unions are insured up to $250,000.",
    ],
    sections: [
      {
        id: "how-cds-work",
        heading: "How a certificate of deposit works",
        body: [
          "A certificate of deposit is a time deposit: you give a bank or credit union a lump sum for a set term — commonly three months to five years — and it pays a guaranteed rate, quoted as an [[APY|/glossary/apy]]. Unlike a savings account, the rate cannot fall during the term. Credit unions call the same product a share certificate.",
          {
            type: "table",
            caption: "CD vs high-yield savings vs money market account",
            columns: ["", "CD", "High-yield savings", "Money market account"],
            rows: [
              ["Rate", "Fixed for the term", "Variable", "Variable"],
              ["Access", "Penalty before maturity", "Any time", "Any time, often with checks or debit card"],
              ["Add money later", "Usually not", "Yes", "Yes"],
              ["Minimum deposit", "Often $500–$1,000 or more; some $0", "Often $0", "Often higher"],
              ["Best for", "Money with a known date", "Emergency fund", "Savings you occasionally spend from"],
            ],
          },
          "See current options in [[best CD rates|/best-banks/cd-rates]], [[high-yield savings accounts|/best-banks/high-yield-savings-accounts]] and [[money market accounts|/best-banks/money-market-accounts]].",
        ],
      },
      {
        id: "what-you-earn",
        heading: "What a CD earns",
        body: [
          {
            type: "formula",
            expression: "Value at maturity = Deposit × (1 + APY)^years",
            legend: [
              { symbol: "Deposit", meaning: "Amount placed in the CD" },
              { symbol: "APY", meaning: "Annual percentage yield, as a decimal" },
              { symbol: "years", meaning: "Term length in years" },
            ],
          },
          {
            type: "table",
            caption: "$10,000 CD at 4.00% APY, interest left to compound",
            columns: ["Term", "Value at maturity", "Interest earned"],
            rows: [
              ["6 months", "$10,198", "$198"],
              ["1 year", "$10,400", "$400"],
              ["2 years", "$10,816", "$816"],
              ["3 years", "$11,249", "$1,249"],
              ["5 years", "$12,167", "$2,167"],
            ],
            note: "Illustrative rate. Real CDs pay different rates for different terms.",
          },
          "Run other amounts and rates in the [[compound interest calculator|/calculators/compound-interest-calculator]].",
        ],
      },
      {
        id: "penalties",
        heading: "Early withdrawal penalties",
        body: [
          "Each institution sets its own penalty, normally expressed as a number of days or months of interest, and longer terms carry larger penalties. If you withdraw before the CD has earned that much interest, the penalty can come out of your principal. Federal rules set only a floor: at least seven days' simple interest on money withdrawn within the first six days after deposit.",
          {
            type: "example",
            title: "$10,000 one-year CD at 4.00%, withdrawn after four months",
            rows: [
              { label: "Interest earned so far", value: "About $132" },
              { label: "Penalty of 90 days' simple interest", value: "$98.63" },
              { label: "Net interest kept", value: "About $33" },
              { label: "With a 180-day penalty instead", value: "$197.26 — about $65 of principal lost" },
            ],
            text: "Always read the penalty on the product page before opening — we list it for every CD we cover.",
          },
          {
            type: "callout",
            tone: "info",
            title: "Penalties are tax-deductible",
            text: "An early withdrawal penalty is reported on Form 1099-INT and can be deducted as an adjustment to income on your federal return.",
          },
        ],
      },
      {
        id: "types",
        heading: "Types of CD",
        body: [
          {
            type: "table",
            caption: "Common CD varieties",
            columns: ["Type", "How it differs", "Trade-off"],
            rows: [
              ["Traditional", "Fixed rate, fixed term", "Penalty for early withdrawal"],
              ["No-penalty", "Withdraw the full balance without a penalty after an initial period", "Usually a lower rate"],
              ["Bump-up", "Lets you raise the rate once or twice if the bank's rates rise", "Lower starting rate"],
              ["Add-on", "Allows extra deposits during the term", "Less common"],
              ["Jumbo", "High minimum, often $100,000", "Not always a better rate"],
              ["IRA CD", "Held inside an individual retirement account", "IRA contribution and withdrawal rules apply"],
              ["Brokered", "Bought through a brokerage; can be sold before maturity", "Sale price can be below what you paid"],
            ],
          },
        ],
      },
      {
        id: "build-a-ladder",
        heading: "How to build a CD ladder",
        body: [
          "A ladder spreads one sum across several CDs with staggered maturities. You get some of the higher yield of longer terms without locking everything up, and you reinvest at whatever rates exist as each rung matures.",
          {
            type: "steps",
            items: [
              { title: "Decide the total and the rungs", text: "For example $10,000 in five rungs of $2,000." },
              { title: "Open one CD per term", text: "1-year, 2-year, 3-year, 4-year and 5-year." },
              { title: "When the 1-year CD matures, reinvest in a new 5-year CD", text: "Or take the cash if you need it." },
              { title: "Repeat each year", text: "After four years every rung is a 5-year CD, and one matures every twelve months." },
            ],
          },
          {
            type: "table",
            caption: "A $10,000 five-rung ladder in year one",
            columns: ["Rung", "Deposit", "Term", "Matures"],
            rows: [
              ["1", "$2,000", "1 year", "Year 1 → reinvest for 5 years"],
              ["2", "$2,000", "2 years", "Year 2 → reinvest for 5 years"],
              ["3", "$2,000", "3 years", "Year 3 → reinvest for 5 years"],
              ["4", "$2,000", "4 years", "Year 4 → reinvest for 5 years"],
              ["5", "$2,000", "5 years", "Year 5 → reinvest for 5 years"],
            ],
          },
          "Variations: a **short ladder** (3, 6, 9 and 12 months) for money needed within a year; a **barbell** (half short, half long) when you are unsure where rates are heading.",
        ],
      },
      {
        id: "maturity-and-tax",
        heading: "Maturity, renewal and taxes",
        body: [
          {
            type: "list",
            items: [
              "**Grace period:** after maturity you typically have a short window, often seven to ten days, to withdraw or change the term without penalty.",
              "**Automatic renewal:** if you do nothing, most CDs roll into a new CD of the same term at the current rate, which may be lower than rates elsewhere. Set a calendar reminder.",
              "**Taxes:** CD interest is ordinary income in the year it is credited or made available, even if you leave it in the CD. On multi-year CDs you generally owe tax each year, not only at maturity.",
              "**Insurance:** principal and accrued interest count toward your $250,000 limit — see [[FDIC insurance explained|/guides/fdic-insurance-explained]].",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Are CDs worth it?",
        a: "They are when you have money you will not need until a known date and want a guaranteed rate. For money you may need at any time, a high-yield savings account is the better fit.",
      },
      {
        q: "Can you lose money in a CD?",
        a: "Not from market movements at an insured bank or credit union. You can lose part of your principal if you withdraw so early that the penalty exceeds the interest earned.",
      },
      {
        q: "What happens when a CD matures?",
        a: "The bank notifies you ahead of maturity. During the grace period you can withdraw, add funds or pick a new term; otherwise it usually renews automatically.",
      },
      {
        q: "How many CDs should a ladder have?",
        a: "Three to five rungs is typical. More rungs give more frequent access but more accounts to manage.",
      },
      {
        q: "Should I choose a long or short CD?",
        a: "Match the term to when you need the money. If you have no date in mind, a ladder avoids having to guess the direction of interest rates.",
      },
      {
        q: "Is CD interest taxed?",
        a: "Yes, as ordinary income at the federal level and usually by states with an income tax. Banks report it on Form 1099-INT.",
      },
    ],
    sources: [
      "Federal Deposit Insurance Corporation — Deposit insurance coverage for certificates of deposit",
      "Federal Reserve Regulation D (12 CFR 204.2) — time deposit definition and minimum early withdrawal penalty",
      "Consumer Financial Protection Bureau — What is a certificate of deposit (CD)?",
      "Internal Revenue Service — Topic No. 403 Interest Received; Publication 550, Investment Income and Expenses",
      "U.S. Securities and Exchange Commission — Investor Bulletin: High-Yield CDs and brokered CDs",
    ],
    calculators: ["compound-interest-calculator", "interest-calculator", "simple-interest-calculator"],
    related: ["fdic-insurance-explained", "how-to-switch-banks"],
    terms: ["apy", "yield"],
  },
  {
    slug: "how-credit-card-rewards-work",
    title: "How Credit Card Rewards Work: Cash Back, Points and Miles",
    excerpt:
      "Where rewards come from, how to value a point, when welcome offers are worth chasing, and the mistakes that turn rewards into a net loss.",
    category: "Credit",
    keywords: [
      "how do credit card rewards work",
      "credit card points explained",
      "cash back vs points",
      "how much are credit card points worth",
      "credit card welcome bonus",
      "are credit card rewards taxable",
    ],
    readTime: "10 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-11-19",
    updated: "2026-11-19",
    keyTakeaways: [
      "Rewards are a rebate of roughly 1% to 5% of what you spend, funded mainly by merchant fees and interest.",
      "One month of interest at 24% APR wipes out a 2% reward — rewards only pay if you pay in full.",
      "Value a point by dividing the cash price of a redemption by the points it costs.",
      "Welcome offers can be worth more than a year of everyday rewards, but only on spending you already planned.",
      "Rewards earned by spending are generally treated as a rebate, not taxable income.",
    ],
    sections: [
      {
        id: "where-rewards-come-from",
        heading: "Where rewards come from",
        body: [
          "Each time you pay by card, the merchant pays a processing fee, most of which is the interchange fee that goes to the card issuer. Issuers return part of it to you as rewards to win your spending, and they also earn interest and fees from cardholders who carry balances or pay late. That is why rewards cards usually have higher [[APRs|/glossary/apr]] than plain low-rate cards.",
          {
            type: "callout",
            tone: "warning",
            title: "The one rule that makes rewards work",
            text: "At 24% APR, a carried balance costs about 2% a month. A card that pays 2% back and charges 2% a month is a losing trade. Pay the statement balance in full, every month.",
          },
        ],
      },
      {
        id: "types",
        heading: "Cash back, points and miles",
        body: [
          {
            type: "table",
            caption: "Rewards currencies compared",
            columns: ["Currency", "Typical value", "Flexibility", "Effort"],
            rows: [
              ["Cash back", "Fixed — 1 cent per cent earned", "Statement credit, deposit or check", "None"],
              ["Bank points", "Often about 1 cent; more through travel portals or transfer partners", "Cash, travel, gift cards, partner transfers", "Medium to high"],
              ["Airline miles", "Varies by route and date", "That airline and its partners", "High"],
              ["Hotel points", "Varies by property and night", "That hotel group", "Medium"],
            ],
          },
          "Compare real cards in [[cash back|/best-credit-cards/cash-back]], [[travel|/best-credit-cards/travel]], [[airline|/best-credit-cards/airline]] and [[hotel|/best-credit-cards/hotel]] credit cards.",
        ],
      },
      {
        id: "earning",
        heading: "How earning rates work",
        body: [
          {
            type: "list",
            items: [
              "**Flat rate:** one rate on everything, for example 1.5% or 2%.",
              "**Bonus categories:** higher rates at merchants coded as dining, groceries, gas, travel or streaming. The merchant's category code decides, not what you bought — groceries at a warehouse club or superstore often do not count as \"grocery stores\".",
              "**Rotating categories:** a high rate on categories that change quarterly, usually requiring activation and capped at a set amount of spending.",
              "**Spending caps:** many bonus rates apply only up to a yearly or quarterly limit, then drop to the base rate.",
              "**Portal bonuses:** extra points for booking travel through the issuer's own site.",
            ],
          },
          {
            type: "example",
            title: "One year on a card paying 3% dining, 2% groceries, 1% other",
            rows: [
              { label: "Dining: $300 a month × 3%", value: "$108" },
              { label: "Groceries: $600 a month × 2%", value: "$144" },
              { label: "Everything else: $1,100 a month × 1%", value: "$132" },
              { label: "Total rewards", value: "$384" },
              { label: "Effective rate on $24,000 spent", value: "1.6%" },
            ],
            text: "A flat 2% card would earn $480 on the same spending — always calculate your effective rate, not the headline rate.",
          },
        ],
      },
      {
        id: "valuing-points",
        heading: "How to value points and miles",
        body: [
          {
            type: "formula",
            expression: "Cents per point = (cash price − taxes and fees) × 100 ÷ points required",
            legend: [
              { symbol: "Cash price", meaning: "What you would otherwise pay in dollars" },
              { symbol: "Taxes and fees", meaning: "Cash you still pay on the award booking" },
              { symbol: "Points required", meaning: "Points or miles the redemption costs" },
            ],
          },
          {
            type: "table",
            caption: "The same 50,000 points, three redemptions",
            columns: ["Redemption", "What you get", "Cents per point"],
            rows: [
              ["Statement credit at 1 cent each", "$500", "1.0¢"],
              ["Gift cards or merchandise at 0.8 cent each", "$400", "0.8¢"],
              ["Award flight priced at $750 cash, $30 in taxes", "$720 of value", "1.44¢"],
            ],
          },
          "A high cents-per-point figure only matters if you would have paid the cash price. A $4,000 business-class seat you would never buy is not $4,000 of real savings.",
        ],
      },
      {
        id: "welcome-offers",
        heading: "Welcome offers and their fine print",
        body: [
          "A welcome offer pays a lump sum of cash, points or miles after you spend a set amount within a window, commonly three months from account opening.",
          {
            type: "steps",
            items: [
              { title: "Check the spending requirement against your budget", text: "If you need to spend more than usual to qualify, the bonus is costing you money." },
              { title: "Know what counts", text: "Purchases count; balance transfers, cash advances, fees and returned purchases normally do not." },
              { title: "Read the eligibility rules", text: "Many issuers restrict bonuses if you have held the same card, or opened several cards, in recent years." },
              { title: "Mark the deadline", text: "The window usually starts on the approval date, not when the card arrives." },
              { title: "Factor in the annual fee", text: "Subtract it from the bonus value, especially if it is not waived in year one." },
            ],
          },
        ],
      },
      {
        id: "mistakes-and-taxes",
        heading: "Common mistakes, and how rewards are taxed",
        body: [
          {
            type: "list",
            items: [
              "Carrying a balance on a rewards card.",
              "Paying an annual fee for credits you do not use — work it out in [[are annual fee credit cards worth it?|/guides/are-annual-fee-credit-cards-worth-it]]",
              "Letting points lapse by closing the account before redeeming.",
              "Redeeming points for merchandise at a poor rate.",
              "Applying for many cards in a short period and lowering your credit score before a mortgage application.",
            ],
          },
          "**Taxes:** rewards you earn by spending are generally treated by the IRS as a rebate or discount on the purchase, not as income. Rewards received without a spending requirement — such as a bank account opening bonus or a referral bonus — can be taxable, and issuers may report them on Form 1099-MISC or 1099-INT. Business owners should note that rebates reduce the deductible cost of the purchases.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are credit card rewards free money?",
        a: "Only if you pay in full, avoid fees you would not otherwise pay, and do not spend more because of the rewards. Otherwise interest and fees quickly exceed what you earn.",
      },
      {
        q: "How much is a credit card point worth?",
        a: "Often about one cent when redeemed for cash or travel through the issuer, sometimes less for gift cards or merchandise and sometimes more through airline or hotel transfer partners.",
      },
      {
        q: "Do points expire?",
        a: "Most bank points do not expire while the account is open and in good standing. Airline and hotel programs set their own rules, and some expire points after a period of inactivity.",
      },
      {
        q: "What happens to my rewards if I close the card?",
        a: "With many issuers you forfeit unredeemed rewards when the account closes. Redeem or transfer them first. Miles already moved to an airline or hotel program stay in that program.",
      },
      {
        q: "Do I earn rewards on returned purchases?",
        a: "No. When a purchase is refunded, the rewards earned on it are deducted.",
      },
      {
        q: "Is it better to have one rewards card or several?",
        a: "One flat-rate card is simplest. Adding one category card for your largest expense can raise your effective rate; beyond two or three cards the extra reward is usually small relative to the effort.",
      },
    ],
    sources: [
      "Consumer Financial Protection Bureau — Credit card rewards: issue spotlight and consumer guidance",
      "Federal Reserve — Regulation II and interchange fee data",
      "Internal Revenue Service — Announcement 2002-18 (frequent flyer miles)",
      "Credit CARD Act of 2009 and Regulation Z (12 CFR 1026)",
    ],
    calculators: ["credit-card-payoff-calculator", "balance-transfer-calculator"],
    related: ["credit-card-interest-explained", "are-annual-fee-credit-cards-worth-it", "how-to-do-a-balance-transfer"],
    terms: ["apr", "credit-score"],
  },
  {
    slug: "how-to-do-a-balance-transfer",
    title: "How to Do a Balance Transfer (and When It Saves Money)",
    excerpt:
      "A step-by-step walkthrough of moving card debt to a 0% intro APR card, with the fee math on a $6,000 balance and the traps that cancel the savings.",
    category: "Credit",
    keywords: [
      "how to do a balance transfer",
      "balance transfer credit card",
      "is a balance transfer worth it",
      "balance transfer fee",
      "0% APR balance transfer",
      "how do balance transfers work",
    ],
    readTime: "9 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-11-19",
    updated: "2026-11-19",
    keyTakeaways: [
      "A balance transfer moves debt to a card with a low or 0% introductory APR, usually for a fee of 3% to 5%.",
      "Moving $6,000 from 24% APR to 0% for 18 months with a 3% fee saves about $1,277 if you pay it off in the promo period.",
      "Divide the balance plus fee by the promo months to get the payment that clears it in time.",
      "A transfer does not reduce what you owe — it only stops interest while you repay.",
    ],
    sections: [
      {
        id: "how-it-works",
        heading: "How a balance transfer works",
        body: [
          "You open (or already hold) a card with a promotional [[APR|/glossary/apr]] on transferred balances, and ask that issuer to pay off a balance you owe elsewhere. The debt, plus a transfer fee, then appears on the new card and accrues little or no interest until the promotional period ends. After that, the card's regular APR applies to whatever remains.",
          {
            type: "table",
            caption: "The terms that decide whether a transfer is worth it",
            columns: ["Term", "What to look for"],
            rows: [
              ["Intro APR and length", "0% for as long as possible; by law a promotional rate must last at least six months"],
              ["Balance transfer fee", "Commonly 3% to 5% of the amount moved, with a minimum of about $5"],
              ["Transfer window", "The intro rate or fee often applies only to transfers made within a set period after opening"],
              ["Regular APR afterward", "Applies to any balance left when the promotion ends"],
              ["Credit limit", "You can only move what fits, fee included"],
              ["Purchase APR", "May be different from the transfer APR"],
            ],
          },
          "Compare current offers in [[balance transfer credit cards|/best-credit-cards/balance-transfer]].",
        ],
      },
      {
        id: "the-math",
        heading: "The math on a $6,000 balance",
        body: [
          {
            type: "formula",
            expression: "Monthly payment to finish in time = (balance + transfer fee) ÷ promo months",
            legend: [
              { symbol: "Transfer fee", meaning: "Balance × fee percentage" },
              { symbol: "Promo months", meaning: "Length of the introductory period" },
            ],
          },
          {
            type: "example",
            title: "$6,000 at 24% APR vs a 0% transfer for 18 months with a 3% fee",
            rows: [
              { label: "Transfer fee (3%)", value: "$180" },
              { label: "New balance", value: "$6,180" },
              { label: "Payment to clear in 18 months", value: "$343.33 a month" },
              { label: "Cost of the transfer route", value: "$180" },
              { label: "Same $343.33 a month at 24% APR", value: "22 months, about $1,457 interest" },
              { label: "Saving", value: "About $1,277 and four months" },
            ],
            text: "Model your own balance in the [[balance transfer calculator|/calculators/balance-transfer-calculator]].",
          },
          {
            type: "table",
            caption: "Transfer fee on different balances",
            columns: ["Balance moved", "3% fee", "4% fee", "5% fee"],
            rows: [
              ["$2,000", "$60", "$80", "$100"],
              ["$5,000", "$150", "$200", "$250"],
              ["$10,000", "$300", "$400", "$500"],
              ["$15,000", "$450", "$600", "$750"],
            ],
          },
          "If you can only afford $250 a month, $1,680 of the $6,180 would remain after 18 months and start accruing interest at the regular APR — still far cheaper than the roughly $2,256 of interest from paying $250 a month at 24% for 34 months, but no longer interest-free.",
        ],
      },
      {
        id: "steps",
        heading: "Step by step",
        body: [
          {
            type: "steps",
            items: [
              { title: "Add up your balances and APRs", text: "Prioritize the highest-rate debt if the new limit will not cover everything." },
              { title: "Check your credit", text: "The longest 0% offers generally go to applicants with good to excellent credit. Use the issuer's preapproval tool where available." },
              { title: "Choose a card from a different issuer", text: "Issuers generally do not allow transfers between their own cards." },
              { title: "Request the transfer", text: "During the application or afterward online, giving the old card's account number and the amount." },
              { title: "Keep paying the old card", text: "Until you see the transfer post, which can take from a few days to a few weeks." },
              { title: "Set up autopay for the payoff amount", text: "Use the formula above, not the minimum payment." },
              { title: "Stop using the old card for new debt", text: "Keep it open if it has no annual fee, to protect your credit utilization." },
            ],
          },
        ],
      },
      {
        id: "traps",
        heading: "Traps that cancel the savings",
        body: [
          {
            type: "list",
            items: [
              "**Paying only the minimum:** the balance will not be cleared by the end of the promotion.",
              "**Paying late:** a late payment can end the promotional rate early and trigger a late fee.",
              "**New purchases on the transfer card:** if purchases do not share the 0% rate, they accrue interest, and carrying a transferred balance can remove the grace period on new purchases.",
              "**Missing the transfer window:** transfers made after the stated period may not get the intro rate or fee.",
              "**Running the old cards back up:** you end with two balances instead of one.",
            ],
          },
          {
            type: "callout",
            tone: "info",
            title: "0% intro APR is not deferred interest",
            text: "On a true 0% introductory APR card, interest starts only on the remaining balance after the promotion. Store financing advertised as \"no interest if paid in full\" is deferred interest: miss the deadline and interest is charged back to the purchase date.",
          },
        ],
      },
      {
        id: "alternatives",
        heading: "When another option is better",
        body: [
          {
            type: "table",
            caption: "Balance transfer vs alternatives",
            columns: ["Option", "Works best when", "Watch for"],
            rows: [
              ["Balance transfer card", "You can repay within the promo period and have good credit", "Transfer fee; rate jump afterward"],
              ["Debt consolidation loan", "You need three to five years and a fixed payment", "Origination fees; rate depends on credit"],
              ["Avalanche or snowball payoff", "Balances are small or you would not qualify for 0%", "Requires discipline, no rate relief"],
              ["Nonprofit credit counseling plan", "You are struggling to make minimums", "Accounts are usually closed; monthly fee"],
            ],
          },
          "Compare the first two with the [[debt consolidation calculator|/calculators/debt-consolidation-calculator]], and read [[debt snowball vs avalanche|/guides/debt-snowball-vs-avalanche]] and the [[debt consolidation loan guide|/guides/debt-consolidation-loan-guide]].",
        ],
      },
    ],
    faqs: [
      {
        q: "Does a balance transfer hurt your credit score?",
        a: "Applying usually adds a hard inquiry and a new account, which can lower your score slightly at first. Paying the debt down then lowers your utilization, which tends to help over time.",
      },
      {
        q: "How long does a balance transfer take?",
        a: "From a few days to a few weeks depending on the issuers. Keep making payments on the old card until the transfer posts.",
      },
      {
        q: "Can I transfer a balance between two cards from the same bank?",
        a: "Generally no. Issuers normally accept transfers only from other lenders.",
      },
      {
        q: "Is a 3% balance transfer fee worth it?",
        a: "Usually, when the alternative is paying card interest for a year or more. At 24% APR, a 3% fee equals roughly six weeks of interest.",
      },
      {
        q: "Can I transfer more than my credit limit?",
        a: "No. The transfer plus the fee must fit within the new card's limit, and some issuers cap transfers below the full limit.",
      },
      {
        q: "What happens when the 0% period ends?",
        a: "Any remaining balance starts accruing interest at the card's regular APR from that date. Interest is not charged retroactively on a true introductory APR offer.",
      },
    ],
    sources: [
      "Consumer Financial Protection Bureau — What is a balance transfer and how does it work?",
      "Credit CARD Act of 2009 and Regulation Z (12 CFR 1026.55) — promotional rates must last at least six months; payment allocation rules",
      "Consumer Financial Protection Bureau — Deferred interest promotions explained",
      "Federal Reserve — G.19 Consumer Credit",
    ],
    calculators: ["balance-transfer-calculator", "credit-card-payoff-calculator", "debt-consolidation-calculator"],
    related: ["credit-card-interest-explained", "debt-snowball-vs-avalanche", "debt-consolidation-loan-guide"],
    terms: ["apr", "credit-score"],
  },
  {
    slug: "are-annual-fee-credit-cards-worth-it",
    title: "Are Annual Fee Credit Cards Worth It? The Break-Even Math",
    excerpt:
      "A simple formula to decide whether a $95, $250 or $550 card pays for itself, how to value credits honestly, and what to do when it no longer does.",
    category: "Credit",
    keywords: [
      "are annual fee credit cards worth it",
      "credit card annual fee",
      "annual fee break even",
      "is a travel card worth it",
      "how to avoid credit card annual fee",
      "downgrade credit card",
    ],
    readTime: "8 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-11-19",
    updated: "2026-11-19",
    keyTakeaways: [
      "An annual fee is worth paying only when the extra rewards and credits you would actually use exceed it.",
      "A $95 card earning 1 point more per dollar than your no-fee card breaks even at $9,500 of yearly spending in its bonus categories.",
      "Value credits at what you would have spent anyway, not at face value.",
      "Judge the card on year two onward — welcome offers are one-time.",
      "If the math stops working, ask for a downgrade before closing the account.",
    ],
    sections: [
      {
        id: "what-the-fee-buys",
        heading: "What an annual fee buys",
        body: [
          {
            type: "table",
            caption: "Typical annual fee tiers",
            columns: ["Tier", "Usually includes", "Suits"],
            rows: [
              ["$0", "Solid base rewards, sometimes a 0% intro APR", "Most people; anyone who wants simplicity"],
              ["About $95–$150", "Higher travel and dining rates, no foreign transaction fee, larger welcome offer", "Regular travelers and heavy dining or grocery spenders"],
              ["About $250–$400", "Annual travel or dining credits, some lounge or hotel perks", "People who will use the credits every year"],
              ["$500 and up", "Airport lounge access, elite status, multiple statement credits", "Frequent flyers who value the perks"],
            ],
            note: "Tiers are a general guide; each card's exact fee and benefits are on its product page.",
          },
          "See fee and no-fee options side by side in [[travel credit cards|/best-credit-cards/travel]] and [[no-annual-fee credit cards|/best-credit-cards/no-annual-fee]].",
        ],
      },
      {
        id: "formula",
        heading: "The break-even formula",
        body: [
          {
            type: "formula",
            expression: "Net value = extra rewards + credits you would use − annual fee",
            legend: [
              { symbol: "Extra rewards", meaning: "Rewards on the fee card minus what your no-fee card would earn on the same spending" },
              { symbol: "Credits you would use", meaning: "Only benefits that replace money you already spend" },
              { symbol: "Annual fee", meaning: "The yearly charge, plus any authorized-user fees" },
            ],
          },
          {
            type: "formula",
            expression: "Break-even spending = (annual fee − credits you would use) ÷ extra rewards rate",
            legend: [
              { symbol: "Extra rewards rate", meaning: "Fee card rate minus no-fee card rate, as a decimal" },
            ],
          },
        ],
      },
      {
        id: "examples",
        heading: "Three worked examples",
        body: [
          {
            type: "example",
            title: "A $95 card: 3% on dining and travel vs a 2% no-fee card",
            rows: [
              { label: "Extra rewards rate", value: "1%" },
              { label: "Break-even spending on dining and travel", value: "$9,500 a year" },
              { label: "If you spend $6,000 a year there", value: "$60 extra − $95 fee = −$35" },
              { label: "If you spend $15,000 a year there", value: "$150 extra − $95 fee = +$55" },
            ],
          },
          {
            type: "example",
            title: "A $250 card with a $120 dining credit and 4% on groceries vs 2% no-fee",
            rows: [
              { label: "Credit you would fully use", value: "$120" },
              { label: "Fee left to cover", value: "$130" },
              { label: "Extra rewards rate on groceries", value: "2%" },
              { label: "Break-even grocery spending", value: "$6,500 a year (about $542 a month)" },
            ],
          },
          {
            type: "example",
            title: "A $550 premium card",
            rows: [
              { label: "$300 travel credit, fully used", value: "$300" },
              { label: "Lounge visits: 8 a year at $25 you would otherwise spend on airport food", value: "$200" },
              { label: "Other credits you would use about half of", value: "$60" },
              { label: "Extra rewards on $10,000 of travel at 2 points more", value: "$200" },
              { label: "Net value", value: "$760 − $550 = +$210" },
            ],
            text: "Remove the lounge visits and the result is +$10 — premium cards depend heavily on perks you personally use.",
          },
        ],
      },
      {
        id: "valuing-credits",
        heading: "How to value credits honestly",
        body: [
          {
            type: "steps",
            items: [
              { title: "Would I buy this anyway?", text: "A credit for a service you never use is worth $0, not face value." },
              { title: "Is it easy to use?", text: "Credits split into monthly amounts or limited to specific merchants are often partly wasted. Discount them." },
              { title: "Does it change my spending?", text: "If a $10 monthly credit leads to a $25 order you would not have placed, it costs you $15." },
              { title: "What would I pay in cash?", text: "Value lounge access or elite status at what you would actually pay for it, not the list price." },
            ],
          },
          {
            type: "callout",
            tone: "tip",
            title: "Run the numbers for year two",
            text: "A welcome offer can make almost any card profitable in the first year. Decide based on the ongoing value, and set a reminder a month before the fee renews.",
          },
        ],
      },
      {
        id: "when-it-stops",
        heading: "When the card no longer pays for itself",
        body: [
          {
            type: "list",
            ordered: true,
            items: [
              "**Ask for a retention offer.** Call before the fee posts and ask whether any offers are available on your account; there is no guarantee.",
              "**Request a product change.** Many issuers let you move to a no-annual-fee card in the same family, keeping the account's age and credit limit.",
              "**Redeem or transfer your rewards first.** Points can be forfeited when an account closes.",
              "**Close as a last resort.** Closing removes that credit limit from your utilization calculation, which can lower your score for a while.",
            ],
          },
          "Many issuers refund the annual fee if you close or downgrade shortly after it posts — ask about the refund window. For how rewards are earned and valued, read [[how credit card rewards work|/guides/how-credit-card-rewards-work]].",
        ],
      },
    ],
    faqs: [
      {
        q: "Is a $95 annual fee worth it?",
        a: "It is if the card earns at least $95 more per year than your best no-fee alternative, after counting only the credits you would truly use. For a card that earns one percentage point more, that means about $9,500 of spending in its bonus categories.",
      },
      {
        q: "Can I get an annual fee waived?",
        a: "Some cards waive the fee in the first year as part of the offer. After that, issuers occasionally grant retention offers on request, but it is not something to count on.",
      },
      {
        q: "Does an annual fee affect my credit score?",
        a: "No. The fee is simply a charge on your statement. It counts toward your balance until you pay it.",
      },
      {
        q: "What happens if I do not pay the annual fee?",
        a: "It is billed like any purchase. Leaving it unpaid leads to interest, late fees and eventually negative credit reporting.",
      },
      {
        q: "Should I close a card to avoid the annual fee?",
        a: "Ask for a downgrade to a no-fee version first. That keeps the account history and credit limit; closing should be the fallback.",
      },
      {
        q: "Are annual fees tax-deductible?",
        a: "Not for personal cards. For a card used for business, the fee is generally deductible as a business expense.",
      },
    ],
    sources: [
      "Consumer Financial Protection Bureau — Credit card fees and how to compare card terms (Schumer box)",
      "Regulation Z (12 CFR 1026.6) — account-opening disclosures including annual fees",
      "Fair Isaac Corporation (FICO) — What is in my FICO Scores?",
      "Internal Revenue Service — Guide to business expense resources",
    ],
    calculators: ["credit-card-payoff-calculator", "balance-transfer-calculator"],
    related: ["how-credit-card-rewards-work", "credit-card-interest-explained", "how-to-do-a-balance-transfer"],
    terms: ["apr", "credit-score"],
  },
  {
    slug: "how-to-build-credit-score",
    title: "How to Build Your Credit Score in the USA",
    excerpt:
      "A step-by-step plan to go from no credit file to a good score: what counts, what does not, how long it takes, and how newcomers to the US can start.",
    category: "Credit",
    keywords: [
      "how to build credit",
      "how to build credit score",
      "build credit from scratch",
      "how to improve credit score",
      "build credit in the USA",
      "what is a good credit score",
    ],
    readTime: "11 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-11-19",
    updated: "2026-11-19",
    keyTakeaways: [
      "Payment history (35%) and amounts owed (30%) make up about two-thirds of a FICO score.",
      "You can start with a secured card, a student card, a credit-builder loan or as an authorized user.",
      "A FICO score usually appears after about six months of reported activity.",
      "Keep balances low relative to limits and pay every bill on time — autopay removes most of the risk.",
      "Income, debit cards and bank balances are not part of your credit score.",
    ],
    sections: [
      {
        id: "what-is-a-credit-score",
        heading: "What a credit score is — and what counts as good",
        body: [
          "A [[credit score|/glossary/credit-score]] is a three-digit summary of the information in your credit reports at Equifax, Experian and TransUnion. Lenders use it to decide whether to approve you and what rate to charge. The most widely used model, FICO, runs from 300 to 850.",
          {
            type: "table",
            caption: "FICO score ranges",
            columns: ["Score", "Rating", "What it usually means"],
            rows: [
              ["800–850", "Exceptional", "Best available rates and terms"],
              ["740–799", "Very good", "Better-than-average rates"],
              ["670–739", "Good", "Approved for most mainstream products"],
              ["580–669", "Fair", "Higher rates; fewer options"],
              ["300–579", "Poor", "Secured products or a co-signer often needed"],
            ],
            note: "Ranges as published by FICO. Each lender sets its own cut-offs.",
          },
          "The difference is real money: see how score bands change loan costs in [[credit score and borrowing costs|/guides/credit-score-and-borrowing-costs]].",
        ],
      },
      {
        id: "what-counts",
        heading: "The five things that make up your score",
        body: [
          {
            type: "table",
            caption: "FICO score factors",
            columns: ["Factor", "Weight", "How to do well"],
            rows: [
              ["Payment history", "35%", "Never be 30 or more days late"],
              ["Amounts owed (utilization)", "30%", "Use a small share of your credit limits"],
              ["Length of credit history", "15%", "Keep your oldest accounts open"],
              ["New credit", "10%", "Space out applications"],
              ["Credit mix", "10%", "Over time, a card plus an installment loan helps slightly"],
            ],
          },
          {
            type: "list",
            items: [
              "**Not in your score:** income, savings, checking balances, debit card use, rent and utilities (unless specifically reported), age, marital status, and checking your own credit.",
              "**In your reports but handled separately:** collections, bankruptcies and other public records.",
            ],
          },
        ],
      },
      {
        id: "start-from-zero",
        heading: "Step 1: Open your first reported account",
        body: [
          "With no accounts, there is nothing to score. Choose one starter product that reports to all three bureaus:",
          {
            type: "table",
            caption: "Ways to start a credit file",
            columns: ["Option", "How it works", "Cost", "Best for"],
            rows: [
              ["Secured credit card", "A refundable deposit sets your limit", "Deposit; ideally no annual fee", "Anyone who can set aside a deposit"],
              ["Student credit card", "Unsecured card for college students", "Usually no annual fee", "Students with some income"],
              ["Authorized user", "Added to a relative's card", "None", "Someone with a trusted family member who pays on time"],
              ["Credit-builder loan", "Payments go into a locked account, released at the end", "Interest and sometimes a fee", "People who prefer saving to spending"],
              ["Rent and utility reporting", "A service adds on-time payments to your file", "Free to a monthly fee", "Renters with thin files"],
            ],
          },
          "Compare real options in [[secured credit cards|/best-credit-cards/secured]] and [[first credit cards|/best-credit-cards/first-credit-card]].",
          {
            type: "callout",
            tone: "info",
            title: "New to the United States?",
            text: "Credit history from another country does not transfer to the US bureaus. You can still begin right away: many issuers accept an Individual Taxpayer Identification Number (ITIN) instead of a Social Security number, and secured cards are designed for applicants with no US file.",
          },
        ],
      },
      {
        id: "use-it-right",
        heading: "Step 2: Use the account the right way",
        body: [
          {
            type: "steps",
            items: [
              { title: "Charge something small every month", text: "A subscription or a tank of gas is enough to generate reported activity." },
              { title: "Turn on autopay for the statement balance", text: "This guarantees on-time payments and avoids interest." },
              { title: "Keep utilization low", text: "Aim for under 30% of your limit when the statement closes; under 10% is better." },
              { title: "Do not carry a balance on purpose", text: "Paying interest does nothing for your score." },
              { title: "Leave the account open", text: "Its age and limit keep working for you." },
            ],
          },
          {
            type: "example",
            title: "Utilization on a $500 limit",
            rows: [
              { label: "$45 statement balance", value: "9% — excellent" },
              { label: "$150 statement balance", value: "30% — acceptable" },
              { label: "$400 statement balance", value: "80% — likely to lower your score" },
            ],
            text: "Utilization has no memory in most scoring models: pay the balance down and the score recovers when the next statement reports.",
          },
        ],
      },
      {
        id: "timeline",
        heading: "Step 3: Know the timeline",
        body: [
          {
            type: "table",
            caption: "What to expect and when",
            columns: ["When", "What happens"],
            rows: [
              ["Month 1–2", "The account appears on your credit reports"],
              ["About month 6", "Enough history exists for a FICO score to be calculated"],
              ["Months 6–12", "Eligible for a limit increase or graduation from a secured card"],
              ["Year 1–2", "With no missed payments, many people reach the good range"],
              ["Year 2 and beyond", "Account age builds; a second card or a loan adds depth"],
            ],
            note: "Typical pattern, not a guarantee — results depend on your whole file.",
          },
        ],
      },
      {
        id: "raise-existing",
        heading: "Raising a score you already have",
        body: [
          {
            type: "list",
            ordered: true,
            items: [
              "**Bring every account current.** A late payment hurts most when it is recent; the effect fades as on-time payments accumulate.",
              "**Pay down revolving balances.** This is usually the fastest lever — work out a plan with the [[credit card payoff calculator|/calculators/credit-card-payoff-calculator]].",
              "**Ask for a higher limit** on a card you manage well, without increasing spending.",
              "**Dispute errors** with the bureau and the company that reported them.",
              "**Avoid unnecessary applications** in the months before a mortgage or car loan.",
              "**Keep old no-fee cards open** rather than closing them.",
            ],
          },
          {
            type: "table",
            caption: "How long negative items stay on credit reports",
            columns: ["Item", "Typical time on report"],
            rows: [
              ["Late payments", "7 years"],
              ["Accounts in collections", "7 years from the original delinquency"],
              ["Chapter 13 bankruptcy", "7 years"],
              ["Chapter 7 bankruptcy", "10 years"],
              ["Hard inquiries", "2 years (scored for about 12 months)"],
            ],
          },
        ],
      },
      {
        id: "monitor",
        heading: "Check your reports — it is free and does not hurt your score",
        body: [
          "You can get your reports from all three bureaus free every week at AnnualCreditReport.com, the site authorized by federal law. Many banks and card issuers also show a free score in their apps. Checking your own credit is a soft inquiry and never lowers your score.",
          {
            type: "callout",
            tone: "warning",
            title: "Be wary of “credit repair” promises",
            text: "No company can legally remove accurate negative information. Under the Credit Repair Organizations Act, a company cannot charge you before it has performed its services. Everything such a firm can do — disputing errors — you can do yourself for free.",
          },
        ],
      },
    ],
    faqs: [
      { q: "How long does it take to build credit?", a: "About six months of reported activity to generate a FICO score, and typically one to two years of on-time payments and low balances to reach the good range." },
      { q: "What is a good credit score?", a: "On the FICO scale, 670 to 739 is good, 740 to 799 is very good and 800 or higher is exceptional." },
      { q: "Can I build credit without a credit card?", a: "Yes. Credit-builder loans, student loans, auto loans and rent or utility reporting services can all add positive history, although a credit card is usually the simplest tool." },
      { q: "Does checking my credit score lower it?", a: "No. Checking your own reports or score is a soft inquiry with no effect. Only hard inquiries from applications can lower a score slightly." },
      { q: "Does paying rent build credit?", a: "Only if your payments are reported to the bureaus, usually through a rent-reporting service or your landlord's property management system." },
      { q: "Can I build credit with an ITIN?", a: "Yes. Credit bureaus can create a file without a Social Security number, and many issuers accept an ITIN on applications. Policies differ by issuer, so check before applying." },
      { q: "Will a debit card build credit?", a: "No. Debit card transactions use your own money and are not reported to the credit bureaus." },
    ],
    sources: [
      "Fair Isaac Corporation (FICO) — What is in my FICO Scores? and FICO Score ranges",
      "Consumer Financial Protection Bureau — How do I get and keep a good credit score?",
      "Federal Trade Commission — Free credit reports (AnnualCreditReport.com) and Credit Repair Organizations Act guidance",
      "Fair Credit Reporting Act (15 U.S.C. 1681c) — reporting time limits for negative information",
    ],
    calculators: ["credit-card-payoff-calculator", "debt-to-income-calculator", "debt-payoff-calculator"],
    related: ["credit-score-and-borrowing-costs", "credit-card-interest-explained", "how-credit-card-rewards-work"],
    terms: ["credit-score", "apr", "cosigner", "charge-off"],
  },
  {
    slug: "new-vs-used-car-financing",
    title: "New vs Used Car Financing: Rates, Costs and Trade-Offs",
    excerpt:
      "Used cars cost less but usually carry higher APRs. See both financed side by side, with depreciation, loan terms and how to avoid negative equity.",
    category: "Auto loans",
    keywords: [
      "new vs used car financing",
      "new vs used car loan",
      "used car loan rates",
      "is it better to finance a new or used car",
      "certified pre-owned financing",
      "car loan term",
    ],
    readTime: "9 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-11-19",
    updated: "2026-11-19",
    keyTakeaways: [
      "Used-car loans usually have higher APRs and shorter maximum terms than new-car loans.",
      "A cheaper used car can still cost far less in total, even at a higher rate.",
      "New cars lose value fastest in the first years, which raises the risk of owing more than the car is worth.",
      "Compare total cost, not the monthly payment — and get preapproved before visiting a dealer.",
    ],
    sections: [
      {
        id: "how-they-differ",
        heading: "How new and used car loans differ",
        body: [
          {
            type: "table",
            caption: "New vs used car financing at a glance",
            columns: ["", "New car", "Used car"],
            rows: [
              ["Typical APR", "Lower", "Higher, rising with the car's age"],
              ["Manufacturer promotions", "0% or low-rate offers for strong credit, at times", "Rare, except some certified pre-owned programs"],
              ["Maximum term", "Often up to 72 or 84 months", "Often shorter for older vehicles"],
              ["Lender restrictions", "Few", "Age and mileage limits are common"],
              ["Depreciation", "Fastest in the first years", "Slower — the first owner absorbed the steepest drop"],
              ["Insurance cost", "Higher", "Usually lower"],
              ["Warranty", "Full factory coverage", "Remaining or none; certified programs add some"],
            ],
          },
          "Lenders charge more on used cars because the collateral is worth less and harder to value. For how rates are set, read [[car loan interest rates|/guides/car-loan-interest-rates]], and compare lenders in [[best auto loan rates|/best-loans/auto-loans]].",
        ],
      },
      {
        id: "side-by-side",
        heading: "Side by side: a $40,000 new car vs a $25,000 used car",
        body: [
          {
            type: "example",
            title: "10% down, 60-month loans",
            rows: [
              { label: "New: $36,000 financed at 6.5% APR", value: "$704.38 a month" },
              { label: "New: total interest", value: "$6,263" },
              { label: "Used: $22,500 financed at 9.0% APR", value: "$467.06 a month" },
              { label: "Used: total interest", value: "$5,524" },
              { label: "Difference in monthly payment", value: "$237.32" },
              { label: "Difference in total paid (price + interest)", value: "$15,739" },
            ],
            text: "Rates are illustrative. Even with an APR 2.5 points higher, the used car costs far less overall because much less is borrowed. Model your own numbers in the [[auto loan calculator|/calculators/auto-loan-calculator]].",
          },
          {
            type: "table",
            caption: "The same loans at different terms",
            columns: ["Loan", "Term", "Monthly payment", "Total interest"],
            rows: [
              ["$36,000 at 6.5%", "60 months", "$704.38", "$6,263"],
              ["$36,000 at 6.5%", "72 months", "$605.16", "$7,571"],
              ["$22,500 at 9.0%", "48 months", "$559.91", "$4,376"],
              ["$22,500 at 9.0%", "60 months", "$467.06", "$5,524"],
            ],
          },
        ],
      },
      {
        id: "depreciation",
        heading: "Depreciation and negative equity",
        body: [
          "A new car loses value fastest in its first years. If you put little money down and choose a long term, the loan balance can stay above the car's value for years — called negative equity or being “upside down”. That becomes a problem if the car is totaled or you need to sell.",
          {
            type: "list",
            items: [
              "**Put money down:** 20% on a new car and 10% on a used one is a common guideline.",
              "**Keep the term short:** the balance falls faster than the value.",
              "**Do not roll an old loan into a new one:** it starts you underwater.",
              "**Consider GAP coverage** when you finance most of a new car's price; compare your insurer's price with the dealer's.",
            ],
          },
          "Check what price fits your budget with the [[car affordability calculator|/calculators/car-affordability-calculator]].",
        ],
      },
      {
        id: "cpo",
        heading: "The middle path: certified pre-owned",
        body: [
          "Certified pre-owned (CPO) vehicles are late-model used cars inspected and warrantied under a manufacturer's program. They cost more than ordinary used cars, but manufacturers' finance arms sometimes offer promotional rates on them, narrowing the APR gap with new cars.",
          {
            type: "table",
            caption: "Which option fits",
            columns: ["If you…", "Consider"],
            rows: [
              ["Keep cars 8–10 years and want the full warranty", "New"],
              ["Want the lowest total cost", "Used, 2–4 years old"],
              ["Want warranty cover without new-car depreciation", "Certified pre-owned"],
              ["Change cars every 2–3 years", "Compare with leasing in the [[lease vs buy calculator|/calculators/lease-vs-buy-calculator]]"],
            ],
          },
        ],
      },
      {
        id: "shop-the-loan",
        heading: "Shop the loan before you shop the car",
        body: [
          {
            type: "steps",
            items: [
              { title: "Check your credit", text: "Your score band largely determines the APR you will be offered." },
              { title: "Get preapproved by a bank or credit union", text: "Credit unions frequently post lower auto rates than banks; a preapproval gives you a rate to beat." },
              { title: "Keep applications within two weeks", text: "Scoring models treat auto-loan inquiries made in a short window as one." },
              { title: "Negotiate the price, not the payment", text: "A longer term can hide a higher price behind a lower payment." },
              { title: "Let the dealer try to beat your rate", text: "Then compare APR, term and fees on the contract itself." },
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "For older used cars, check the lender's limits first",
            text: "Many lenders will not finance vehicles above a certain age or mileage, or charge more for them. Confirm before you agree on a car.",
          },
        ],
      },
    ],
    faqs: [
      { q: "Is it cheaper to finance a new or used car?", a: "A used car is usually cheaper overall because you borrow less, even though its APR is typically higher. Compare total cost over the years you will own the car." },
      { q: "Why are used car loan rates higher?", a: "Older vehicles are worth less as collateral and their value is less predictable, so lenders price in more risk." },
      { q: "What is a good loan term for a car?", a: "Shorter is cheaper. Many advisers suggest no more than 60 months for a new car and 48 for a used one, with payments that fit comfortably in your budget." },
      { q: "Can I finance a car from a private seller?", a: "Some banks and credit unions offer private-party auto loans, sometimes at a higher rate. Dealer-arranged financing is not available for private sales." },
      { q: "Is 0% financing really free?", a: "The loan carries no interest, but it normally requires excellent credit and may replace a cash rebate. Compare the rebate plus an outside loan with the 0% offer." },
      { q: "How much should I put down on a car?", a: "A common guideline is 20% for new and 10% for used, enough to stay ahead of depreciation and reduce interest." },
    ],
    sources: [
      "Consumer Financial Protection Bureau — Auto loans: shopping for your loan and understanding the contract",
      "Federal Trade Commission — Financing or leasing a car; Buying a used car from a dealer (Used Car Rule)",
      "Federal Reserve — G.19 Consumer Credit, terms of credit at commercial banks and finance companies",
      "Fair Isaac Corporation (FICO) — How rate shopping affects your FICO Scores",
    ],
    calculators: ["auto-loan-calculator", "car-affordability-calculator", "lease-vs-buy-calculator"],
    related: ["car-loan-interest-rates", "how-to-refinance-an-auto-loan", "credit-score-and-borrowing-costs"],
    terms: ["apr", "credit-score", "cosigner"],
  },
  {
    slug: "how-to-refinance-an-auto-loan",
    title: "How to Refinance an Auto Loan (and When It Pays)",
    excerpt:
      "When refinancing a car loan saves money, the steps and paperwork, and a worked example on a $22,000 balance — including the trap of stretching the term.",
    category: "Auto loans",
    keywords: [
      "how to refinance an auto loan",
      "refinance car loan",
      "auto loan refinance",
      "when to refinance car loan",
      "is refinancing a car worth it",
      "auto refinance rates",
    ],
    readTime: "8 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-11-19",
    updated: "2026-11-19",
    keyTakeaways: [
      "Refinancing replaces your car loan with a new one from another lender, ideally at a lower APR.",
      "On a $22,000 balance with 48 months left, dropping from 11% to 7% saves about $2,006 at the same term.",
      "Extending the term lowers the payment but gives back part of the saving.",
      "It pays most when your credit has improved or your original loan came from a dealer mark-up.",
    ],
    sections: [
      {
        id: "when-it-makes-sense",
        heading: "When refinancing makes sense",
        body: [
          {
            type: "table",
            caption: "Refinance or keep the loan?",
            columns: ["Situation", "Refinance?", "Why"],
            rows: [
              ["Your credit score has risen since you bought", "Likely yes", "You may qualify for a lower APR"],
              ["The dealer arranged your loan", "Worth checking", "Dealer-arranged rates can include a mark-up"],
              ["Market rates have fallen", "Likely yes", "New loans are cheaper"],
              ["You need a lower payment", "Maybe", "A longer term cuts the payment but adds interest"],
              ["Fewer than about 12 months remain", "Usually no", "Little interest is left to save"],
              ["You owe more than the car is worth", "Difficult", "Most lenders cap the loan-to-value ratio"],
              ["The car is old or has high mileage", "Check limits", "Lenders set age and mileage maximums"],
            ],
          },
        ],
      },
      {
        id: "the-math",
        heading: "The math on a $22,000 balance",
        body: [
          {
            type: "example",
            title: "48 months remaining at 11% APR",
            rows: [
              { label: "Keep the loan", value: "$568.60 a month · $5,293 interest left" },
              { label: "Refinance at 7% for 48 months", value: "$526.82 a month · $3,287 interest" },
              { label: "Saving at the same term", value: "$41.78 a month · $2,006 total" },
              { label: "Refinance at 7% for 60 months", value: "$435.63 a month · $4,138 interest" },
              { label: "Saving with the longer term", value: "$132.97 a month · $1,155 total" },
            ],
            text: "Stretching to 60 months frees up more cash each month but costs about $850 more in interest than refinancing at 48 months. Test your own loan in the [[refinancing calculator|/calculators/refinancing-calculator]] and the [[auto loan calculator|/calculators/auto-loan-calculator]].",
          },
          {
            type: "formula",
            expression: "Net saving = interest remaining on old loan − interest on new loan − fees",
            legend: [
              { symbol: "Fees", meaning: "Title transfer, lien recording, and any lender or prepayment fee" },
            ],
          },
        ],
      },
      {
        id: "steps",
        heading: "How to refinance, step by step",
        body: [
          {
            type: "steps",
            items: [
              { title: "Get your payoff amount", text: "Ask your current lender for the 10-day payoff figure and check the contract for a prepayment penalty." },
              { title: "Check the car's value", text: "Lenders compare the loan with the vehicle's value; owing more than it is worth limits your options." },
              { title: "Check your credit", text: "Correct any report errors before you apply." },
              { title: "Collect quotes within 14 days", text: "Include a credit union, a bank and an online lender. Many offer prequalification with a soft inquiry." },
              { title: "Compare APR, term and fees", text: "Choose the lowest total cost at a term no longer than what you have left, if you can afford the payment." },
              { title: "Submit documents", text: "Typically proof of income, insurance, registration, the VIN and mileage, and the payoff letter." },
              { title: "Keep paying the old loan", text: "Until the new lender confirms it has been paid off; then verify the lien was transferred." },
            ],
          },
          "See current lenders and their published terms in [[best auto loan rates|/best-loans/auto-loans]].",
        ],
      },
      {
        id: "costs",
        heading: "Costs and restrictions to check",
        body: [
          {
            type: "table",
            caption: "What can reduce the saving",
            columns: ["Item", "What to know"],
            rows: [
              ["Title and lien fees", "Charged by your state's motor vehicle agency; amounts vary by state"],
              ["Prepayment penalty", "Uncommon, and prohibited in some states; check your contract"],
              ["Lender fees", "Many refinance lenders charge none; some charge a processing fee"],
              ["Minimum and maximum balance", "Lenders set a floor and a ceiling for refinance loans"],
              ["Vehicle age and mileage", "Maximums are common, for example a model-year or odometer limit"],
              ["Add-on products", "GAP or service contracts from the old loan may be refundable pro rata when it is paid off"],
            ],
          },
          {
            type: "callout",
            tone: "tip",
            title: "Ask about a refund on GAP and warranties",
            text: "If you financed GAP coverage or a service contract in the original loan, paying that loan off early may entitle you to a partial refund. Contact the provider with your payoff confirmation.",
          },
        ],
      },
      {
        id: "credit-impact",
        heading: "Effect on your credit",
        body: [
          "Each full application is a hard inquiry, but FICO models count auto-loan inquiries made within a short shopping window as a single inquiry. The new loan also lowers the average age of your accounts slightly. Both effects are small and temporary compared with the benefit of a lower rate and on-time payments.",
          "If your score is the obstacle, work on it first with [[how to build your credit score|/guides/how-to-build-credit-score]].",
        ],
      },
    ],
    faqs: [
      { q: "How soon can I refinance a car loan?", a: "As soon as the title and lien from the original purchase have been recorded, which can take a few weeks to a couple of months. Many lenders also want to see a few on-time payments." },
      { q: "Does refinancing a car hurt your credit?", a: "Slightly and briefly: the application adds a hard inquiry and a new account. Rate shopping within about two weeks is treated as one inquiry by FICO models." },
      { q: "Is it worth refinancing for 1%?", a: "It depends on the balance and remaining term. On a large balance with several years left it can be; on a small or nearly paid-off loan the saving may not cover the fees." },
      { q: "Can I refinance with the same lender?", a: "Some lenders do not refinance their own auto loans. Ask, but expect to move to a different lender." },
      { q: "Can I refinance if I am upside down on the loan?", a: "It is harder. Lenders limit the loan-to-value ratio, so you may need to pay down the balance first." },
      { q: "Does refinancing restart my loan?", a: "Yes, it is a new loan with a new term. Choosing a term equal to or shorter than what you have left keeps you from paying longer." },
    ],
    sources: [
      "Consumer Financial Protection Bureau — Should I refinance my auto loan? and auto loan key terms",
      "Federal Trade Commission — Financing or leasing a car",
      "Fair Isaac Corporation (FICO) — Rate shopping and credit inquiries",
      "Federal Reserve — G.19 Consumer Credit",
    ],
    calculators: ["refinancing-calculator", "auto-loan-calculator", "early-payoff-calculator"],
    related: ["car-loan-interest-rates", "new-vs-used-car-financing", "how-to-build-credit-score"],
    terms: ["apr", "refinancing"],
  },
  {
    slug: "how-to-get-rid-of-pmi",
    title: "What Is PMI and How to Get Rid of It Sooner",
    excerpt:
      "What private mortgage insurance costs, the 80% and 78% rules that end it, and a worked example on a $360,000 loan showing how extra payments or a new appraisal can drop PMI years early.",
    category: "Mortgages",
    keywords: [
      "how to get rid of pmi",
      "what is pmi",
      "remove pmi",
      "when does pmi go away",
      "pmi cancellation 80 percent",
      "how much is pmi",
      "fha mip removal",
    ],
    readTime: "9 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-11-29",
    updated: "2026-11-29",
    keyTakeaways: [
      "PMI protects the lender, not you, and is usually required on a conventional loan with less than 20% down.",
      "Freddie Mac puts the typical cost at about $30 to $70 a month for every $100,000 borrowed.",
      "You can ask to cancel PMI once the balance reaches 80% of the home's original value; it ends automatically at 78%.",
      "On a $360,000 loan at 6.5%, an extra $200 a month reaches 80% about 2.5 years sooner and saves roughly $4,650 in PMI.",
      "FHA mortgage insurance follows different rules and often lasts for the life of the loan unless you refinance.",
    ],
    sections: [
      {
        id: "what-is-pmi",
        heading: "What PMI is and why lenders require it",
        body: [
          "Private mortgage insurance ([[PMI|/glossary/pmi]]) is a policy that repays the lender part of its loss if a borrower defaults. Lenders require it on most [[conventional loans|/glossary/conventional-loan]] when the [[down payment|/glossary/down-payment]] is under 20%, because a smaller equity cushion means a bigger loss in a foreclosure.",
          "You pay the premium, but the coverage is for the lender. It does not protect you if you lose your job or fall behind, and it adds nothing to your equity. That is why removing it as soon as the rules allow is one of the simplest ways to lower a housing payment.",
          {
            type: "callout",
            tone: "info",
            title: "PMI is not homeowners insurance",
            text: "[[Homeowners insurance|/glossary/homeowners-insurance]] covers damage to the house and is required for as long as you have a mortgage. PMI covers the lender's credit risk and is meant to be temporary.",
          },
        ],
      },
      {
        id: "how-much",
        heading: "How much PMI costs",
        body: [
          "PMI is priced as an annual percentage of the loan amount and billed monthly with your mortgage payment. Freddie Mac estimates about $30 to $70 a month per $100,000 borrowed, which works out to roughly 0.36% to 0.84% a year. The rate you are quoted depends mainly on your credit score and your [[loan-to-value ratio|/glossary/loan-to-value]].",
          {
            type: "table",
            caption: "Monthly PMI on a $360,000 loan at different annual rates",
            columns: ["Annual PMI rate", "Monthly cost", "Yearly cost"],
            rows: [
              ["0.30%", "$90", "$1,080"],
              ["0.50%", "$150", "$1,800"],
              ["0.80%", "$240", "$2,880"],
              ["1.20%", "$360", "$4,320"],
            ],
            note: "Illustrative rates. Your quote appears on the Loan Estimate, page 1 (Projected Payments) and page 2.",
          },
          {
            type: "formula",
            expression: "Monthly PMI = loan amount × annual PMI rate ÷ 12",
            legend: [
              { symbol: "Loan amount", meaning: "The amount borrowed, not the home price" },
              { symbol: "Annual PMI rate", meaning: "Set by the mortgage insurer from your credit score, LTV and loan type" },
            ],
          },
          "Estimate your own premium in the [[PMI calculator|/calculators/pmi-calculator]] and see it alongside principal, interest, taxes and insurance in the [[mortgage calculator|/calculators/mortgage-calculator]].",
        ],
      },
      {
        id: "ways-to-pay",
        heading: "The four ways PMI can be paid",
        body: [
          {
            type: "table",
            caption: "PMI payment structures",
            columns: ["Type", "How it works", "Can it be cancelled?"],
            rows: [
              ["Borrower-paid monthly", "Added to each mortgage payment", "Yes, under the 80% and 78% rules"],
              ["Single premium", "Paid once at closing, in cash or financed", "Nothing to cancel; usually no refund if you sell or refinance early"],
              ["Split premium", "Part upfront, a smaller amount monthly", "The monthly part can be cancelled"],
              ["Lender-paid (LPMI)", "No PMI line; you accept a higher interest rate", "No: the higher rate stays until you refinance or pay off"],
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Lender-paid PMI can cost more in the long run",
            text: "A rate even 0.25 percentage point higher lasts for the whole loan, while borrower-paid PMI normally ends within a decade. Compare both offers over the years you expect to keep the loan.",
          },
        ],
      },
      {
        id: "when-it-ends",
        heading: "When PMI ends: the 80% and 78% rules",
        body: [
          "For borrower-paid PMI on a single-family primary residence financed on or after July 29, 1999, the federal Homeowners Protection Act sets three dates. All of them are measured against the home's original value, which is the lower of the purchase price and the appraised value at closing.",
          {
            type: "table",
            caption: "Homeowners Protection Act milestones",
            columns: ["Milestone", "When it happens", "What you need"],
            rows: [
              ["Cancellation on request", "Balance reaches 80% of original value (on schedule, or sooner with extra payments)", "Written request, a good payment history, no second liens, and possibly proof the value has not fallen"],
              ["Automatic termination", "Balance is scheduled to reach 78% of original value", "Being current on payments"],
              ["Final termination", "The midpoint of the loan term (after 15 years on a 30-year loan)", "Being current on payments"],
            ],
            note: "Loans the lender classes as high-risk can follow different dates, which must be disclosed to you at closing.",
          },
          "\"Good payment history\" means no payment 30 or more days late in the past 12 months and none 60 or more days late in the past 24 months. Your servicer must tell you the date the balance is scheduled to reach 80% on your PMI disclosure, and it appears on your annual escrow statement.",
        ],
      },
      {
        id: "worked-example",
        heading: "Worked example: a $400,000 home with 10% down",
        body: [
          {
            type: "example",
            title: "$360,000 loan, 30-year fixed at 6.5%, PMI at 0.5% a year",
            rows: [
              { label: "Principal and interest", value: "$2,275.44 a month" },
              { label: "PMI", value: "$150 a month" },
              { label: "80% of original value", value: "Balance of $320,000" },
              { label: "Reached on schedule", value: "Month 95 (7 years 11 months) · about $14,250 of PMI paid" },
              { label: "78% automatic end", value: "Balance of $312,000, month 109 (9 years 1 month) · about $16,350 paid" },
            ],
            text: "Asking for cancellation at 80% instead of waiting for the automatic date saves 14 payments, about $2,100. Check the [[amortization schedule|/calculators/amortization-calculator]] for your own loan to find the month.",
          },
          "Extra principal payments move the 80% date forward, because the request rule uses your actual balance. The automatic 78% date does not move: it is fixed by the original schedule.",
          {
            type: "table",
            caption: "Months to reach a $320,000 balance (80% of original value)",
            columns: ["Extra principal each month", "Time to 80%", "PMI paid", "PMI saved"],
            rows: [
              ["$0", "7 years 11 months", "$14,250", "—"],
              ["$200", "5 years 4 months", "$9,600", "$4,650"],
              ["$500", "3 years 8 months", "$6,600", "$7,650"],
            ],
            note: "Same loan as above. Extra payments also cut interest; see the [[extra payment calculator|/calculators/extra-payment-calculator]].",
          },
        ],
      },
      {
        id: "new-appraisal",
        heading: "Using a higher home value to drop PMI",
        body: [
          "If your home has gained value, you may not need to wait for the original-value dates. Most conventional loans are sold to Fannie Mae or Freddie Mac, and their servicing rules let you remove PMI based on a new valuation once the loan has seasoned. Servicers set the details, so ask yours for its requirements in writing.",
          {
            type: "table",
            caption: "Typical Fannie Mae and Freddie Mac thresholds based on current value",
            columns: ["Loan age", "Maximum loan-to-value", "Usual conditions"],
            rows: [
              ["Under 2 years", "Generally not allowed on value alone", "Unless the value rose because of substantial improvements"],
              ["2 to 5 years", "75%", "Good payment history; appraisal ordered through the servicer"],
              ["More than 5 years", "80%", "Good payment history; appraisal ordered through the servicer"],
            ],
          },
          {
            type: "example",
            title: "Same loan, three years later",
            rows: [
              { label: "Balance after 36 payments", value: "$347,102" },
              { label: "New appraisal at $460,000", value: "LTV 75.5% — just misses the 75% limit" },
              { label: "New appraisal at $470,000", value: "LTV 73.9% — qualifies" },
            ],
            text: "A small principal prepayment can close the gap: paying the balance down to $345,000 brings the LTV at $460,000 to exactly 75%. An appraisal usually costs a few hundred dollars and is not refunded if the value comes in low, so check recent nearby sales first.",
          },
        ],
      },
      {
        id: "steps",
        heading: "How to request PMI removal",
        body: [
          {
            type: "steps",
            items: [
              { title: "Find your numbers", text: "Get the current principal balance from your statement and the original value from your closing documents or PMI disclosure." },
              { title: "Calculate your LTV", text: "Divide the balance by the original value (or by an estimated current value if you plan to use an appraisal)." },
              { title: "Call the servicer first", text: "Ask which rule applies, whether an appraisal is required and who orders it, and what form the request must take." },
              { title: "Send a written request", text: "Use the servicer's form or a dated letter, and keep a copy. Mention the Homeowners Protection Act if you are at 80% of original value." },
              { title: "Check the next statements", text: "Confirm the PMI line is gone and that your escrow payment was recalculated. Premiums paid after the termination date must be refunded within 45 days." },
            ],
          },
        ],
      },
      {
        id: "fha-va-usda",
        heading: "FHA, VA and USDA loans work differently",
        body: [
          {
            type: "table",
            caption: "Government-backed loan insurance and fees",
            columns: ["Loan", "What you pay", "How long it lasts"],
            rows: [
              ["FHA", "1.75% upfront premium plus an annual MIP (0.50% to 0.55% on most 30-year loans)", "Life of the loan with under 10% down; 11 years with 10% or more"],
              ["VA", "One-time funding fee (waived for some veterans); no monthly mortgage insurance", "Paid once at closing"],
              ["USDA", "1% upfront guarantee fee plus a 0.35% annual fee", "Life of the loan"],
            ],
          },
          "The Homeowners Protection Act does not apply to FHA mortgage insurance premiums. For an [[FHA loan|/glossary/fha-loan]] with less than 10% down, the usual way out is refinancing into a conventional loan once you have at least 20% equity. Weigh the closing costs against the premium you would stop paying with the [[refinance break-even guide|/guides/mortgage-refinance-break-even]], and compare programs in the [[FHA loan calculator|/calculators/fha-loan-calculator]].",
        ],
      },
      {
        id: "avoid-pmi",
        heading: "Ways to avoid PMI from the start",
        body: [
          {
            type: "list",
            items: [
              "**Put 20% down.** The cleanest option, but compare the cost of waiting to save against a few years of PMI.",
              "**Use a VA loan** if you are eligible: there is no monthly mortgage insurance.",
              "**Piggyback (80-10-10).** A first mortgage for 80% plus a second loan or [[HELOC|/glossary/heloc]] for 10%. The second loan usually has a higher, often variable, rate.",
              "**Lender-paid PMI.** No monthly premium, but a permanently higher rate; best if you expect to sell or refinance within a few years.",
              "**Lender or state programs.** Some banks and housing finance agencies offer low-down-payment loans without PMI, often with income limits.",
            ],
          },
          {
            type: "callout",
            tone: "tip",
            title: "PMI is not always a bad deal",
            text: "If saving another 10% would take five years while prices and rents rise, buying sooner with PMI can cost less overall. Run both paths in the [[affordability calculator|/calculators/affordability-calculator]] and read [[how much house you can afford|/guides/how-much-house-can-i-afford]].",
          },
        ],
      },
    ],
    faqs: [
      { q: "What is PMI on a mortgage?", a: "Private mortgage insurance is a policy that protects the lender if you default on a conventional loan. It is usually required when you put down less than 20% and is added to your monthly payment." },
      { q: "How much is PMI per month?", a: "Freddie Mac estimates about $30 to $70 a month for every $100,000 borrowed. On a $360,000 loan that is roughly $108 to $252 a month, depending mainly on your credit score and down payment." },
      { q: "When does PMI automatically go away?", a: "On a conventional loan, PMI ends automatically when your balance is scheduled to reach 78% of the home's original value, as long as you are current. You can ask to cancel it earlier, at 80%." },
      { q: "Can I remove PMI if my home value went up?", a: "Often yes. Fannie Mae and Freddie Mac rules typically allow removal at 75% of the current appraised value after two years, or 80% after five years, with a good payment history. Your servicer orders the appraisal and sets the details." },
      { q: "Do extra payments help remove PMI sooner?", a: "Yes, for a cancellation request. The 80% request rule uses your actual balance, so extra principal payments bring that date forward. The automatic 78% termination still follows the original schedule." },
      { q: "Can FHA mortgage insurance be removed?", a: "If you put down 10% or more, the annual MIP ends after 11 years. With less than 10% down it lasts for the life of the loan, so most borrowers remove it by refinancing into a conventional loan once they have 20% equity." },
      { q: "Is PMI tax deductible?", a: "Mortgage insurance premiums are again deductible as mortgage interest starting with the 2026 tax year for taxpayers who itemize, subject to IRS rules. Check IRS Publication 936 or a tax professional for your situation." },
    ],
    sources: [
      "Consumer Financial Protection Bureau — When can I remove private mortgage insurance (PMI) from my loan?",
      "Homeowners Protection Act of 1998, 12 U.S.C. 4901 et seq.",
      "Freddie Mac — What is private mortgage insurance?",
      "Fannie Mae Servicing Guide — B-8.1-04, Termination of Conventional Mortgage Insurance",
      "U.S. Department of Housing and Urban Development — Mortgagee Letter 2023-05, FHA annual mortgage insurance premium",
      "U.S. Department of Veterans Affairs — VA funding fee and loan closing costs",
      "USDA Rural Development — Single Family Housing Guaranteed Loan Program Overview 101 (upfront and annual fees, January 2026)",
      "Internal Revenue Service — Publication 936, Home Mortgage Interest Deduction",
    ],
    calculators: ["pmi-calculator", "mortgage-calculator", "extra-payment-calculator", "fha-loan-calculator"],
    related: ["first-time-buyer-mortgage-guide", "extra-mortgage-payments-savings", "how-much-house-can-i-afford", "mortgage-refinance-break-even"],
    terms: ["pmi", "loan-to-value", "down-payment", "appraisal", "fha-loan", "conventional-loan"],
  },
  {
    slug: "how-to-get-a-personal-loan",
    title: "How to Get a Personal Loan: Step by Step",
    excerpt:
      "What lenders check, how to prequalify without hurting your credit, the documents to have ready and how to compare offers on APR and fees — with a worked example.",
    category: "Loans",
    keywords: [
      "how to get a personal loan",
      "what is a personal loan",
      "get a personal loan",
      "personal loan requirements",
      "how do personal loans work",
      "personal loan prequalification",
    ],
    readTime: "8 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-12-15",
    updated: "2026-12-21",
    keyTakeaways: [
      "A personal loan is usually an unsecured, fixed-rate installment loan repaid in equal monthly payments over two to seven years.",
      "Lenders look at your credit, income and debt-to-income ratio; some also accept a co-applicant or collateral.",
      "Prequalifying shows your likely rate with a soft inquiry; only the final application is a hard inquiry.",
      "Compare offers by APR and total cost — an origination fee is deducted from the money you receive.",
      "Funding can take as little as one business day after approval at many online lenders.",
    ],
    sections: [
      {
        id: "what-it-is",
        heading: "What a personal loan is",
        body: [
          "A [[personal loan|/glossary/personal-loan]] gives you a lump sum that you repay in fixed monthly installments over a set [[term|/glossary/loan-term]]. Most are [[unsecured|/glossary/unsecured-loan]], so the rate depends on your credit and income rather than on collateral. People use them to consolidate credit card debt, pay for a home repair or cover a large one-time expense.",
          {
            type: "table",
            caption: "Personal loan vs other ways to borrow",
            columns: ["", "Personal loan", "Credit card", "HELOC"],
            rows: [
              ["Rate", "Usually fixed", "Variable", "Usually variable"],
              ["Repayment", "Fixed payments, set end date", "Minimum payment, no end date", "Draw period, then repayment"],
              ["Collateral", "Usually none", "None", "Your home"],
              ["Best for", "A known amount repaid in a few years", "Short-term spending paid in full", "Large or ongoing home costs"],
            ],
          },
          "If your costs will arrive over time rather than all at once, a [[personal line of credit|/guides/personal-line-of-credit]] lets you draw only what you need and pay interest on that amount.",
        ],
      },
      {
        id: "what-lenders-check",
        heading: "What lenders check",
        body: [
          {
            type: "list",
            items: [
              "**Credit score and history**: few lenders publish a cutoff. Prosper states a minimum of 600 and Happy Money 620; most others weigh your whole profile.",
              "**Income**: some lenders set a floor — Discover, for example, requires at least $25,000 in individual or household income.",
              "**Debt-to-income ratio**: the CFPB defines [[DTI|/glossary/debt-to-income]] as your monthly debt payments divided by gross monthly income. Check yours with the [[DTI calculator|/calculators/debt-to-income-calculator]].",
              "**Identity and residency**: lenders typically ask for an SSN, a US address and a bank account.",
            ],
          },
        ],
      },
      {
        id: "steps",
        heading: "How to get a personal loan in seven steps",
        body: [
          {
            type: "steps",
            items: [
              { title: "Decide the amount and the purpose", text: "Borrow the amount you need plus any origination fee, not the maximum you are offered." },
              { title: "Check your credit reports", text: "Fix errors before you apply; see [[how to build your credit score|/guides/how-to-build-credit-score]]." },
              { title: "Estimate an affordable payment", text: "Try terms and rates in the [[personal loan calculator|/calculators/personal-loan-calculator]]." },
              { title: "Prequalify with three or more lenders", text: "Upgrade, Avant, Best Egg, Prosper, Happy Money, Discover and U.S. Bank each say checking your rate does not affect your credit score." },
              { title: "Compare APR, fees and term", text: "APR includes the origination fee, so it is the fairest single number for comparing offers of the same term." },
              { title: "Submit the full application", text: "This is a [[hard inquiry|/glossary/hard-inquiry]]. Have your ID, pay stubs or tax returns and bank details ready." },
              { title: "Accept, receive the funds and set up autopay", text: "Many lenders fund within one to a few business days; autopay often earns a small rate discount and prevents late fees." },
            ],
          },
          {
            type: "callout",
            tone: "info",
            title: "Rate checks and your credit",
            text: "The [[CFPB explains|https://www.consumerfinance.gov/ask-cfpb/when-will-a-lender-run-a-credit-check-or-obtain-a-copy-of-my-credit-report-en-322/]] that a lender can't pull your credit report if you are only asking about rates, and that a hard pull can affect your score.",
          },
        ],
      },
      {
        id: "compare-offers",
        heading: "Comparing two offers: a worked example",
        body: [
          {
            type: "example",
            title: "$15,000 for 5 years",
            rows: [
              { label: "Offer A", value: "11.9% interest rate, 6% origination fee ($900)" },
              { label: "Offer A — cash received", value: "$14,100" },
              { label: "Offer A — monthly payment", value: "$332.91" },
              { label: "Offer B", value: "13.5% interest rate, no fee" },
              { label: "Offer B — cash received", value: "$15,000" },
              { label: "Offer B — monthly payment", value: "$345.15" },
            ],
            text: "Offer A has the lower payment, but you receive $900 less. To get the same $15,000 in hand from Offer A you would need to borrow about $15,957, raising its payment to about $354 — more than Offer B. Comparing APRs reveals this: Offer A's APR is about 14.7% versus 13.5% for Offer B.",
          },
        ],
      },
      {
        id: "if-declined",
        heading: "If you are declined or the rate is too high",
        body: [
          {
            type: "list",
            items: [
              "**Ask why**: a lender that denies you must give you the reasons or tell you how to request them.",
              "**Add a co-applicant**: Upgrade, Prosper, U.S. Bank and Navy Federal accept joint applications.",
              "**Offer collateral**: Upgrade has a car-secured loan, Best Egg a home-fixture secured loan and Navy Federal savings-secured loans.",
              "**Improve and reapply**: paying down card balances lowers both your utilization and your DTI.",
              "Compare lenders that work with lower scores in [[personal loans for bad credit|/best-loans/personal-loans-for-bad-credit]].",
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Never pay to \"guarantee\" a loan",
            text: "The [[FTC warns|https://consumer.ftc.gov/articles/what-know-about-advance-fee-loans]] that legitimate lenders won't promise a loan before you apply or ask for a fee upfront to release it.",
          },
        ],
      },
    ],
    faqs: [
      { q: "How long does it take to get a personal loan?", a: "Prequalifying takes minutes. After you accept, many online lenders fund in one to three business days; some banks can fund the same day for existing customers." },
      { q: "What credit score do I need for a personal loan?", a: "It varies by lender. A few publish a minimum, such as 600 at Prosper and 620 at Happy Money, while the lowest advertised rates go to borrowers with excellent credit." },
      { q: "Does prequalifying affect my credit score?", a: "No. Prequalification uses a soft inquiry. Only the full application, after you choose an offer, is a hard inquiry." },
      { q: "Can I pay off a personal loan early?", a: "Most major lenders do not charge a prepayment penalty, but check the loan agreement before you sign." },
      { q: "Is a personal loan better than a credit card?", a: "For a balance you need several years to repay, usually yes: the rate is often lower and fixed, and the payoff date is set. For spending you pay off within the month, a card costs nothing in interest." },
    ],
    sources: [
      "Consumer Financial Protection Bureau — When will a lender run a credit check or obtain a copy of my credit report?",
      "Consumer Financial Protection Bureau — What is a debt-to-income ratio?",
      "Federal Trade Commission — What to know about advance-fee loans",
      "Lenders' official personal loan pages (Upgrade, Avant, Best Egg, Prosper, Happy Money, Discover, U.S. Bank, Navy Federal), checked December 2026",
    ],
    calculators: ["personal-loan-calculator", "debt-to-income-calculator", "loan-comparison-calculator", "debt-consolidation-calculator"],
    related: ["debt-consolidation-loan-guide", "how-to-build-credit-score", "credit-score-and-borrowing-costs", "apr-vs-interest-rate"],
    terms: ["personal-loan", "origination-fee", "debt-to-income", "soft-inquiry", "hard-inquiry", "cosigner"],
  },
  {
    slug: "what-is-a-heloc",
    title: "What Is a HELOC? How It Works, Costs and Risks",
    excerpt:
      "How a home equity line of credit works through its draw and repayment periods, the payment jump to plan for, fees, tax rules for 2026 and how it compares with a home equity loan.",
    category: "Mortgages",
    keywords: [
      "what is a heloc",
      "heloc",
      "how does a heloc work",
      "heloc vs home equity loan",
      "heloc rates",
      "heloc payment",
      "first lien heloc",
    ],
    readTime: "9 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-12-15",
    updated: "2026-12-15",
    keyTakeaways: [
      "A HELOC is a revolving line of credit secured by your home: you borrow, repay and borrow again up to a limit during the draw period.",
      "Rates are usually variable and move with an index such as the prime rate, which rose to 7.25% after the Fed's December 9, 2026 increase.",
      "Payments often jump when the draw period ends and you must repay principal — on $50,000 at 8.75%, from about $365 to $442 a month.",
      "Interest is deductible in 2026 only if the money is used to buy, build or substantially improve the home that secures the line.",
      "Because your home is the collateral, falling behind can lead to foreclosure.",
    ],
    sections: [
      {
        id: "how-it-works",
        heading: "How a HELOC works",
        body: [
          "A [[home equity line of credit|/glossary/heloc]] lets you borrow repeatedly against the [[equity|/glossary/equity]] in your home — the value minus what you still owe on the mortgage. The lender sets a credit limit, and you draw money as you need it, paying interest only on what you have used.",
          {
            type: "table",
            caption: "The two phases of a HELOC",
            columns: ["", "Draw period", "Repayment period"],
            rows: [
              ["Typical length", "About 10 years", "Often 10 or 20 years"],
              ["Can you borrow?", "Yes, up to the limit", "No new draws"],
              ["Usual minimum payment", "Often interest only", "Principal and interest"],
              ["Rate", "Usually variable", "Usually variable (some plans allow fixed-rate conversion)"],
            ],
            note: "Per the CFPB and FTC; terms vary by lender and appear in the HELOC disclosures.",
          },
          "The CFPB notes that the draw period could last 10 years and that the balance is then repaid often over 10 or 20 years. Some plans instead require the whole balance as a [[balloon payment|/glossary/balloon-payment]] when the draw period ends.",
        ],
      },
      {
        id: "rate",
        heading: "How the rate is set",
        body: [
          "Most HELOCs carry a [[variable rate|/glossary/variable-rate]] made of an [[index|/glossary/index-rate]] plus a fixed [[margin|/glossary/margin-rate]]. Federal rules require the lender to disclose the index it uses, how the APR is determined and any limits on how much the rate can change.",
          {
            type: "callout",
            tone: "info",
            title: "Where rates stand now",
            text: "The Federal Reserve raised its target range by 0.25 point to 4%–4.25% on December 9, 2026, and the bank [[prime rate|/glossary/prime-rate]] it publishes rose to 7.25% (Fed H.15 release). A HELOC priced at prime + 1.50% would therefore be at 8.75%.",
          },
        ],
      },
      {
        id: "payment-jump",
        heading: "The payment jump to plan for",
        body: [
          {
            type: "example",
            title: "$50,000 balance at 8.75% variable",
            rows: [
              { label: "Draw period, interest-only payment", value: "$364.58 a month" },
              { label: "Repayment over 20 years", value: "$441.86 a month" },
              { label: "Repayment over 10 years", value: "$626.63 a month" },
              { label: "If the rate rises 1 point (20-year repayment)", value: "$474.26 a month" },
            ],
            text: "Interest-only payments do not reduce the balance. Paying some principal during the draw period softens the jump later. Model your own line in the [[HELOC calculator|/calculators/heloc-calculator]].",
          },
          "See payments for specific balances in our HELOC payment tables, such as the [[payment on a $50k HELOC|/payments/heloc-payment-on-50k]].",
        ],
      },
      {
        id: "costs",
        heading: "Fees to ask about",
        body: [
          {
            type: "list",
            items: [
              "Application fee, and origination, appraisal, title or other closing costs",
              "Annual or membership fee",
              "Inactivity fee for not using the line",
              "Cancellation fee for closing the line early, usually within the first two or three years",
              "Conversion fee for locking part of the balance at a fixed rate",
              "Transaction fees on each draw, on some plans",
            ],
          },
          "These are the charges the [[CFPB lists for HELOCs|https://www.consumerfinance.gov/ask-cfpb/what-fees-can-my-lender-charge-if-i-take-out-a-heloc-en-249/]]. The lender must itemize the fees to open, use or maintain the plan in its disclosures.",
        ],
      },
      {
        id: "compare",
        heading: "HELOC vs home equity loan vs cash-out refinance",
        body: [
          {
            type: "table",
            caption: "Three ways to borrow against your home",
            columns: ["", "HELOC", "Home equity loan", "Cash-out refinance"],
            rows: [
              ["How you get the money", "Draw as needed up to a limit", "Lump sum", "Lump sum from a new, larger mortgage"],
              ["Rate", "Usually variable", "Usually fixed", "Fixed or adjustable"],
              ["Your first mortgage", "Stays; HELOC is a second lien", "Stays; loan is a second lien", "Replaced"],
              ["Best for", "Ongoing or uncertain costs, like a renovation in stages", "One known expense", "When the new mortgage rate is not higher than your current one"],
            ],
          },
          "The CFPB describes both a HELOC and a [[home equity loan|/glossary/home-equity-loan]] as second mortgages you pay on top of your first. Compare a refinance with the [[cash-out refinance calculator|/calculators/cash-out-refinance-calculator]].",
          {
            type: "callout",
            tone: "info",
            title: "What is a first-lien HELOC?",
            text: "Some lenders offer a HELOC in first lien position — it replaces your mortgage (or is used on a home you own outright) rather than sitting behind it. It works like other HELOCs but becomes your only loan on the home, so it suits homeowners with a small or no mortgage balance.",
          },
        ],
      },
      {
        id: "rules",
        heading: "Your rights, and when a lender can freeze the line",
        body: [
          {
            type: "list",
            items: [
              "**Three-day right to cancel**: for a HELOC on your principal home, you can cancel until midnight of the third business day after opening, under [[Regulation Z §1026.15|https://www.consumerfinance.gov/rules-policy/regulations/1026/15/]].",
              "**Freezes and reductions**: a lender may stop new draws or cut your limit if the home's value declines significantly, if it reasonably believes a material change in your finances will keep you from repaying, or if you default on a material obligation, among other listed reasons ([[§1026.40(f)|https://www.consumerfinance.gov/rules-policy/regulations/1026/40/]]).",
              "**Calling the loan**: the lender can terminate the plan and demand full payment only for fraud, failure to meet repayment terms or actions that harm its security in the home.",
            ],
          },
        ],
      },
      {
        id: "taxes",
        heading: "Is HELOC interest tax deductible?",
        body: [
          "For 2026, HELOC interest is deductible only if you itemize and the money is used to buy, build or substantially improve the home that secures the line. Mortgage interest is deductible on up to $750,000 of qualifying debt ($375,000 if married filing separately), or $1 million for debt taken out before December 16, 2017.",
          "The 2025 tax law (Public Law 119-21) removed the 2025 end date from these rules, so they continue in 2026 and later years. See [[IRS Publication 936|https://www.irs.gov/publications/p936]] or a tax professional for your situation.",
        ],
      },
      {
        id: "shopping",
        heading: "How to shop for a HELOC",
        body: [
          {
            type: "steps",
            items: [
              { title: "Know your equity", text: "Lenders cap the line by your combined [[loan-to-value ratio|/glossary/loan-to-value]] — your mortgage plus the HELOC as a share of the home's value." },
              { title: "Compare the margin and the index", text: "The margin is fixed for the life of the plan; a lower margin saves money every month." },
              { title: "Ask about rate caps", text: "Federal rules require the lender to disclose periodic and lifetime limits on rate changes." },
              { title: "Price the fees", text: "Closing costs, annual fees and early-closure fees can outweigh a small rate difference." },
              { title: "Check the repayment terms", text: "Know the draw-period length, the repayment term and whether a balloon payment is due." },
              { title: "Ask about fixed-rate conversion", text: "Some plans let you lock part of the balance at a fixed rate, sometimes for a fee." },
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Your home is the collateral",
            text: "The CFPB warns that if you fall behind or can't repay the loan on schedule, you could lose your home. Borrow for things that add lasting value, not for everyday spending.",
          },
        ],
      },
    ],
    faqs: [
      { q: "How does a HELOC work?", a: "You get a credit limit secured by your home. During the draw period, often about 10 years, you borrow as needed and usually pay at least the interest. In the repayment period you can no longer draw and repay principal and interest, often over 10 or 20 years." },
      { q: "Are HELOC rates fixed or variable?", a: "Usually variable, tied to an index such as the prime rate plus a margin. Some lenders let you convert part of the balance to a fixed rate." },
      { q: "What is the difference between a HELOC and a home equity loan?", a: "A home equity loan pays a lump sum, usually at a fixed rate, repaid in equal payments. A HELOC is a revolving line you draw from as needed, usually at a variable rate." },
      { q: "Can a lender freeze my HELOC?", a: "Yes, in specific cases set by federal rules — for example, a significant drop in your home's value or a material change in your finances that makes the lender reasonably believe you can't repay." },
      { q: "Can I cancel a HELOC after signing?", a: "For a HELOC on your principal residence, you can cancel for any reason until midnight of the third business day after opening." },
      { q: "Is HELOC interest tax deductible in 2026?", a: "Only if you itemize and use the money to buy, build or substantially improve the home that secures the line, within the $750,000 mortgage debt limit." },
    ],
    sources: [
      "Consumer Financial Protection Bureau — What you should know about home equity lines of credit (HELOC)",
      "Consumer Financial Protection Bureau — What fees can my lender charge if I take out a HELOC?",
      "Consumer Financial Protection Bureau — What is the difference between a home equity loan and a HELOC?",
      "Federal Trade Commission — Home equity loans and home equity lines of credit",
      "Regulation Z, 12 CFR 1026.15 — right of rescission",
      "Regulation Z, 12 CFR 1026.40 — requirements for home equity plans",
      "Federal Reserve — H.15 Selected Interest Rates (bank prime loan rate, December 2026)",
      "Federal Reserve — FOMC statement of December 9, 2026",
      "Internal Revenue Service — Publication 936, Home Mortgage Interest Deduction",
      "Public Law 119-21 (One Big Beautiful Bill Act), section 70108",
    ],
    calculators: ["heloc-calculator", "cash-out-refinance-calculator", "mortgage-calculator", "loan-comparison-calculator"],
    related: ["mortgage-refinance-break-even", "how-loan-interest-works", "apr-vs-interest-rate", "debt-consolidation-loan-guide"],
    terms: ["heloc", "home-equity-loan", "equity", "prime-rate", "variable-rate", "loan-to-value", "line-of-credit", "lien"],
  },
  {
    slug: "student-loan-repayment-plans-and-forgiveness",
    title: "Student Loan Repayment Plans and Forgiveness (2026–27)",
    excerpt:
      "What changed on July 1, 2026: the new Repayment Assistance Plan, the end of SAVE, which plans you can still use, PSLF and other forgiveness, 2026–27 rates and the new borrowing limits.",
    category: "Debt",
    keywords: [
      "student loan forgiveness",
      "student loan repayment plans",
      "repayment assistance plan",
      "RAP student loan",
      "SAVE plan ended",
      "PSLF",
      "student loan interest rates 2026-27",
      "student loan changes july 1 2026",
    ],
    readTime: "11 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-12-15",
    updated: "2026-12-15",
    keyTakeaways: [
      "The 2025 law created a new income-driven plan, the Repayment Assistance Plan (RAP): 1% to 10% of income, at least $10 a month, forgiveness after 30 years.",
      "A court order ended SAVE in March 2026; former SAVE borrowers get 90 days after their servicer's notice to pick a new plan.",
      "Any loan first disbursed on or after July 1, 2026 — including a new consolidation loan — limits all your Direct Loans to RAP or the Tiered Standard plan.",
      "PSLF still forgives the balance tax-free after 120 qualifying payments; most other forgiveness granted from 2026 on can be federally taxable.",
      "Enroll in autopay by December 31, 2026 to get the larger 1% rate reduction through June 2028.",
    ],
    sections: [
      {
        id: "what-changed",
        heading: "What changed in 2026",
        body: [
          "The One Big Beautiful Bill Act, signed July 4, 2025, rewrote federal student loan repayment, and the Education Department's rules took effect July 1, 2026. Which plans you can use now depends on when your loans were disbursed.",
          {
            type: "table",
            caption: "Plans available by loan date",
            columns: ["Your loans", "Plans you can use", "Notes"],
            rows: [
              ["All disbursed before July 1, 2026", "Standard, Graduated, Extended, IBR, RAP, and PAYE or ICR until July 1, 2028", "No Tiered Standard plan"],
              ["Any loan first disbursed on or after July 1, 2026 (including a new consolidation loan)", "RAP or Tiered Standard only — for all your Direct Loans", "Parent PLUS loans: Tiered Standard only"],
              ["Former SAVE plan", "Must choose a new plan", "SAVE ended by court order in March 2026"],
            ],
            note: "Per StudentAid.gov, December 2026.",
          },
          {
            type: "callout",
            tone: "warning",
            title: "If you don't choose a plan",
            text: "Former SAVE borrowers without newer loans are placed in the Standard plan; borrowers with a loan made on or after July 1, 2026 are placed in Tiered Standard. Neither is based on income, so payments can be much higher than under RAP or IBR.",
          },
        ],
      },
      {
        id: "rap",
        heading: "How the Repayment Assistance Plan (RAP) works",
        body: [
          "RAP sets your payment as a percentage of adjusted gross income (AGI): $120 a year if AGI is $10,000 or less, then 1% for $10,000–$20,000, rising one point for each additional $10,000, up to 10% above $100,000. The annual amount is divided by 12 and reduced by $50 for each dependent, with a $10 monthly minimum.",
          {
            type: "table",
            caption: "Estimated RAP payments",
            columns: ["AGI", "Rate", "No dependents", "One dependent", "Two dependents"],
            rows: [
              ["$35,000", "3%", "$87.50", "$37.50", "$10.00"],
              ["$55,000", "5%", "$229.17", "$179.17", "$129.17"],
              ["$75,000", "7%", "$437.50", "$387.50", "$337.50"],
              ["$110,000", "10%", "$916.67", "$866.67", "$816.67"],
            ],
            note: "Illustrative, single filer. Married couples filing jointly use combined income, reduced if both have federal loans.",
          },
          {
            type: "list",
            items: [
              "**Your balance won't grow**: if an on-time payment doesn't cover the interest, the unpaid interest is waived.",
              "**Principal match**: if an on-time payment reduces principal by less than $50, the Education Department makes up the difference, up to $50.",
              "**No payment cap**: at higher incomes RAP can cost more than the Standard plan.",
              "**Forgiveness after 30 years**: 360 qualifying payments; the forgiven amount may be taxable.",
              "**Recertify every year**: miss it and your payment reverts to the 10-year Standard amount.",
            ],
          },
          "Estimate your payment and payoff date with the [[student loan calculator|/calculators/student-loan-calculator]].",
        ],
      },
      {
        id: "other-plans",
        heading: "The other plans",
        body: [
          {
            type: "table",
            caption: "Federal repayment plans at a glance",
            columns: ["Plan", "Payment", "Forgiveness", "Status"],
            rows: [
              ["Standard", "Fixed, 10 years", "None", "For loans before July 1, 2026"],
              ["Tiered Standard", "Fixed; 10–25 years by balance ($25k, $50k, $100k tiers)", "None", "For loans on or after July 1, 2026"],
              ["IBR", "10% or 15% of discretionary income, capped at the 10-year Standard amount", "20 or 25 years", "Open to pre-July 2026 loans; hardship test removed"],
              ["PAYE / ICR", "Income-based", "20 / 25 years", "End by July 1, 2028"],
              ["RAP", "1%–10% of AGI, $10 minimum", "30 years", "Open to all Direct Loan borrowers except Parent PLUS"],
            ],
          },
          "Switching to RAP and back has a cost: progress made under RAP does not count toward IBR, ICR or PAYE forgiveness, though it does count toward PSLF.",
        ],
      },
      {
        id: "forgiveness",
        heading: "Forgiveness and discharge programs",
        body: [
          {
            type: "table",
            caption: "Federal programs that cancel student debt",
            columns: ["Program", "Who qualifies", "Taxable?"],
            rows: [
              ["Public Service Loan Forgiveness (PSLF)", "120 qualifying payments while working full time for government or an eligible nonprofit, on an income-driven plan (including RAP)", "No"],
              ["Income-driven plan forgiveness", "Remaining balance after 20–30 years of payments, depending on the plan", "Generally yes for discharges from 2026"],
              ["Closed school discharge", "Enrolled, on approved leave or withdrew within 180 days before the school closed", "Check IRS rules"],
              ["Borrower defense", "The school's misconduct, such as misrepresentation, harmed you", "Check IRS rules"],
              ["Total and permanent disability", "Documented through VA, SSA or a medical professional", "May be excluded"],
            ],
            note: "PSLF payments under Tiered Standard do not qualify, and Parent PLUS loans can no longer qualify for PSLF because they can't enter RAP.",
          },
          "Federal tax relief for income-driven forgiveness under the American Rescue Plan covered discharges through December 31, 2025, per the [[IRS Publication 4681|https://www.irs.gov/publications/p4681]]. A borrower who reached the forgiveness milestone before 2026 is not taxed federally even if the discharge was processed later. Some states tax forgiven debt.",
          {
            type: "callout",
            tone: "info",
            title: "PSLF employer rule from July 1, 2026",
            text: "A final rule effective July 1, 2026 lets the Education Department exclude employers it determines have a \"substantial illegal purpose\". Borrowers keep credit for work performed until such a determination takes effect.",
          },
        ],
      },
      {
        id: "rates-limits",
        heading: "2026–27 interest rates and new borrowing limits",
        body: [
          {
            type: "table",
            caption: "Fixed rates for loans first disbursed July 1, 2026 – June 30, 2027",
            columns: ["Loan", "Interest rate", "Origination fee"],
            rows: [
              ["Direct Subsidized and Unsubsidized (undergraduate)", "6.52%", "1.057%"],
              ["Direct Unsubsidized (graduate or professional)", "8.07%", "1.057%"],
              ["Direct PLUS (parents, graduate or professional)", "9.07%", "4.228%"],
            ],
            note: "From StudentAid.gov. Rates are fixed for the life of each loan.",
          },
          {
            type: "list",
            items: [
              "**Graduate students**: $20,500 a year and $100,000 total in unsubsidized loans.",
              "**Professional students**: $50,000 a year and $200,000 total.",
              "**Lifetime limit**: $257,500 across all federal student loans, including past Grad PLUS.",
              "**Grad PLUS**: no longer available to new borrowers; students already enrolled with Direct Loans on June 30, 2026 keep the old limits through 2028–29 at most.",
              "**Parent PLUS**: $20,000 a year and $65,000 total per student.",
              "**Undergraduate limits**: unchanged.",
            ],
          },
        ],
      },
      {
        id: "action-steps",
        heading: "What to do now",
        body: [
          {
            type: "steps",
            items: [
              { title: "Find your servicer", text: "Log in at StudentAid.gov and open My Aid to see your servicer: Edfinancial, MOHELA, Aidvantage, Nelnet, CRI or another. Their help is free." },
              { title: "Check which plans you can use", text: "Note whether any of your loans were disbursed on or after July 1, 2026 before you consolidate or borrow again." },
              { title: "Compare RAP, IBR and Standard", text: "Use StudentAid.gov's Loan Simulator; at higher incomes a fixed plan may cost less." },
              { title: "Turn on autopay by December 31, 2026", text: "StudentAid.gov says the autopay rate reduction is 1% from July 1, 2026 through June 30, 2028 for borrowers enrolled by that date." },
              { title: "Pursuing PSLF? Certify your employer", text: "Make every payment on time and in full under a qualifying plan, and certify employment regularly." },
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Avoid student loan relief scams",
            text: "[[StudentAid.gov|https://studentaid.gov/resources/scams]] states you never have to pay for help with your federal student aid, and the [[FTC warns|https://consumer.ftc.gov/consumer-alerts/2025/06/student-loan-scammers-wont-offer-relief]] it's illegal for companies to charge before they help. Never share your FSA ID.",
          },
        ],
      },
    ],
    faqs: [
      { q: "Is the SAVE plan gone?", a: "Yes. A court order ended SAVE in March 2026. Servicers are notifying borrowers in groups through the end of 2026, and each borrower has 90 days after the notice to choose a new plan." },
      { q: "What is the Repayment Assistance Plan?", a: "RAP is the income-driven plan created by the 2025 law. Payments are 1% to 10% of adjusted gross income, minus $50 per dependent, with a $10 minimum; unpaid interest is waived on on-time payments and any remaining balance is forgiven after 30 years." },
      { q: "Does RAP count for Public Service Loan Forgiveness?", a: "Yes. RAP is a qualifying plan for PSLF, as long as each payment is made on time and in full. Tiered Standard payments do not count." },
      { q: "Is student loan forgiveness taxable in 2026?", a: "PSLF remains tax-free. The federal exclusion for other income-driven forgiveness covered discharges through 2025, so forgiveness from 2026 on can be taxable unless the milestone was reached earlier; death and disability discharges may be excluded." },
      { q: "What are federal student loan rates for 2026–27?", a: "6.52% for undergraduate Direct Loans, 8.07% for graduate unsubsidized loans and 9.07% for PLUS loans, fixed for loans first disbursed from July 1, 2026 to June 30, 2027." },
      { q: "Should I consolidate my federal loans now?", a: "Be careful: a Direct Consolidation Loan made on or after July 1, 2026 limits all your Direct Loans to RAP or Tiered Standard, and including Parent PLUS loans restricts you to Tiered Standard. Consolidation cannot be undone." },
    ],
    sources: [
      "Federal Student Aid (StudentAid.gov) — One Big Beautiful Bill Act updates and definitions (updated October 30, 2026)",
      "Federal Student Aid — The SAVE Plan has ended; IDR plan court actions (September 2026)",
      "Federal Student Aid — Income-driven repayment plans",
      "Federal Student Aid — Public Service Loan Forgiveness",
      "Federal Student Aid — Student loan discharge and forgiveness (closed school, borrower defense and disability discharge)",
      "Federal Student Aid — Interest rates and fees for federal student loans, 2026–27",
      "Federal Student Aid — Loan servicers",
      "Federal Student Aid — Direct Consolidation Loan",
      "Federal Student Aid — Avoiding scams",
      "Federal Register — William D. Ford Federal Direct Loan Program final rule, 90 FR 48966 (October 31, 2025)",
      "Internal Revenue Service — Publication 4681, Canceled Debts, Foreclosures, Repossessions, and Abandonments",
      "Federal Trade Commission — Student loan scammers won't offer relief (June 2025)",
    ],
    calculators: ["student-loan-calculator", "debt-payoff-calculator", "extra-payment-calculator", "debt-to-income-calculator"],
    related: ["debt-snowball-vs-avalanche", "how-to-build-credit-score", "how-loan-interest-works", "credit-score-and-borrowing-costs"],
    terms: ["loan-servicer", "deferment", "forbearance", "default", "interest", "principal"],
  },
  {
    slug: "international-student-money-checklist",
    title: "Studying in the US: Bank Account and Credit Card Checklist for International Students",
    seoTitle: "International Student Checklist: US Bank Account and Card",
    excerpt:
      "Arriving for the spring semester? Where to open your first US bank account, which student credit card to apply for, and a week-by-week money plan for your first 90 days.",
    category: "Banking",
    keywords: [
      "international student money checklist",
      "studying in the US bank account",
      "best bank for international students",
      "best credit card for international students",
      "student credit card no foreign transaction fee",
      "first 90 days in the US international student",
      "spring semester international student USA",
    ],
    readTime: "10 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-12-16",
    updated: "2026-12-16",
    keyTakeaways: [
      "Open a checking account in your first week at a big branch bank. Bank of America and Chase publish rules that let non-citizens open with a passport and no SSN.",
      "Pick an account whose monthly fee disappears for students: Chase Secure Banking (ages 17–24), Bank of America Advantage SafeBalance (under 25) and Wells Fargo Everyday Checking (owner aged 17–24).",
      "Your first credit card needs an SSN or ITIN with most issuers. Capital One and Discover say some of their student and secured cards accept an ITIN.",
      "If you will fly home or travel, choose a card with no foreign transaction fee. The Capital One and Discover student cards charge none; Bank of America's student card charges 3%.",
      "Pay the full statement balance every month on autopay: that builds a US credit score without paying interest.",
    ],
    sections: [
      {
        id: "plan",
        heading: "Your first 90 days, step by step",
        body: [
          "Thousands of students arrive in January for the spring semester, and the first weeks set up everything else: rent, a phone plan, tuition, and later a credit history. Doing things in the right order saves fees and frustration, because the documents you have on day one differ from the ones you will have a few months in.",
          {
            type: "steps",
            items: [
              {
                title: "Before you fly",
                text: "Keep your passport, visa, Form I-20 (or DS-2019) and admission letter in your carry-on. Bring a home-country debit or credit card that works abroad, and tell your home bank your travel dates so it does not block the card.",
              },
              {
                title: "Week 1: get proof of a US address",
                text: "Banks ask for one. A signed lease, a campus housing assignment or a letter from your international student office usually works.",
              },
              {
                title: "Week 1–2: open a checking account",
                text: "Book a branch appointment and bring the originals: passport with visa, Form I-20 or DS-2019, your I-94 arrival record (download it from the CBP I-94 website after you land), a student ID and proof of address. Without an SSN, expect to open in person rather than online.",
              },
              {
                title: "Week 2–3: set up money from home",
                text: "Give your family your account number, routing number and the bank's SWIFT code for international wires. Send a small test transfer first.",
              },
              {
                title: "When you start an on-campus job: get an SSN",
                text: "Students with authorized employment apply for a Social Security number, then add it to their bank profile.",
              },
              {
                title: "Month 1–3: apply for your first credit card",
                text: "With an SSN or ITIN, apply for one student card (or a secured card), use it lightly and set up autopay for the full statement balance.",
              },
            ],
          },
          "For the full list of documents and the rules on SSNs and ITINs, see our detailed page on [[banking for international students|/best-banks/international-students]].",
        ],
      },
      {
        id: "where-to-bank",
        heading: "Where to open your bank account",
        body: [
          "A checking account is where you will receive money from home, pay rent and get a debit card. Big branch banks are the easiest first step without an SSN, because federal rules let them identify a non-US person by passport number and country of issuance. Online-only banks and fintech apps are convenient later, but many ask for an SSN and a US residence history.",
          {
            type: "table",
            caption: "Branch banks with published rules for non-US citizens (checked December 2026)",
            columns: ["Bank and account", "Without an SSN", "Monthly fee for students", "Good to know"],
            rows: [
              [
                "[[Bank of America Advantage Banking|/best-banks/accounts/bank-of-america-advantage-banking-newcomer]]",
                "States it does not require an SSN; two unexpired IDs, such as a foreign passport plus a second ID",
                "SafeBalance tier: fee waived while an owner is under 25",
                "Opening for non-citizens is by appointment; interpretation in over 200 languages",
              ],
              [
                "[[Chase Total Checking|/best-banks/accounts/chase-total-checking-newcomer]]",
                "Passport plus a secondary ID such as an I-20, DS-2019 or student ID; one ID must show a US address",
                "Total Checking: $15, waived with $500+ in electronic deposits; Secure Banking is $0 for ages 17–24",
                "Large branch and ATM network",
              ],
              [
                "[[Wells Fargo Everyday Checking|/best-banks/accounts/wells-fargo-everyday-checking-newcomer]]",
                "SSN or ITIN normally required; without one, a government ID showing nationality or residence",
                "$15, waived when the primary owner is 17–24",
                "$3 per withdrawal at non-Wells Fargo ATMs in the US",
              ],
            ],
            note: "Summarised from each bank's own pages. Requirements vary by branch, so call ahead and confirm which documents your branch accepts.",
          },
          {
            type: "callout",
            tone: "tip",
            title: "Choose a bank near campus",
            text: "Check which bank has a branch and fee-free ATMs on or near campus. Out-of-network ATM fees from both banks can add up to several dollars per withdrawal. Compare fee-waived options in [[student checking accounts|/best-banks/student-checking-accounts]] and [[banks for foreigners|/best-banks/banks-for-foreigners]].",
          },
          {
            type: "list",
            items: [
              "**Deposits are protected** by FDIC insurance whatever your citizenship. See [[FDIC insurance explained|/guides/fdic-insurance-explained]].",
              "**Tax form**: as a nonresident alien you will usually certify your status on Form W-8BEN with the bank, so interest is reported correctly.",
              "**Debit is not credit**: debit card spending uses your own money and does not build a credit score.",
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Never use your student ID number as an SSN",
            text: "If a form asks for a Social Security number and you do not have one, leave it blank or tell the banker you are a non-US person. Entering your university ID number, or any made-up number, in the SSN field can be treated as giving false information. Universities such as Florida State warn students about exactly this.",
          },
        ],
      },
      {
        id: "which-card",
        heading: "Which credit card for international students",
        body: [
          "Your credit history from home does not transfer to the US bureaus, so you start with no file. A student card is the natural first card; a secured card, backed by a refundable deposit, is the fallback if you are declined. Most issuers ask for an SSN or ITIN on the application.",
          {
            type: "table",
            caption: "Student and starter cards to consider (checked December 2026)",
            columns: ["Card", "Annual fee", "Foreign transaction fee", "Rewards", "SSN / ITIN"],
            rows: [
              [
                "[[Capital One Savor Student|/best-credit-cards/cards/capital-one-savor-student]]",
                "$0",
                "None",
                "3% on dining, groceries, entertainment and streaming",
                "Listed by Capital One among cards you may get with an ITIN",
              ],
              [
                "[[Capital One Quicksilver Student|/best-credit-cards/cards/capital-one-quicksilver-student]]",
                "$0",
                "None",
                "Flat 1.5% cash back",
                "Listed by Capital One among cards you may get with an ITIN",
              ],
              [
                "[[Discover it Student Cash Back|/best-credit-cards/cards/discover-it-student-cash-back]]",
                "$0",
                "None",
                "Cash back with a first-year Cashback Match; 0% intro APR on purchases for 6 months",
                "Discover says student applicants need a valid SSN or ITIN",
              ],
              [
                "[[Bank of America Customized Cash Rewards for Students|/best-credit-cards/cards/bank-of-america-customized-cash-rewards-students]]",
                "$0",
                "3%",
                "3% in a category you choose",
                "Check the issuer's application requirements",
              ],
              [
                "[[Capital One Platinum Secured|/best-credit-cards/cards/capital-one-platinum-secured]]",
                "$0",
                "None",
                "None. Deposit as low as $49 for a $200+ line",
                "Listed by Capital One among cards you may get with an ITIN",
              ],
            ],
            note: "Terms from each issuer's own pages. Offers change, so confirm the current terms before applying.",
          },
          {
            type: "list",
            items: [
              "**Eat out and buy groceries a lot?** The Savor Student's 3% categories match a typical student budget.",
              "**Want simplicity?** The Quicksilver Student pays the same rate on everything.",
              "**Flying home or travelling?** Avoid the 3% foreign transaction fee: on $1,500 of spending abroad it costs $45. All three Capital One cards and the Discover card charge none. Check acceptance in your home country too, because Visa and Mastercard are accepted more widely abroad than some other networks.",
              "**Under 21?** Under federal rules an issuer needs to see your own independent income or a co-signer aged 21 or over. Income from an on-campus job counts; money your family sends is assessed differently by each issuer.",
              "**No SSN or ITIN yet?** Most mainstream cards are not available until you have one. Keep using your debit card and apply once you have a number.",
            ],
          },
          "See every option side by side in [[best student credit cards|/best-credit-cards/student-credit-cards]] and [[secured credit cards|/best-credit-cards/secured]].",
        ],
      },
      {
        id: "build-credit",
        heading: "Use your first card to build a US credit score",
        body: [
          "A good score later makes it easier to rent an apartment, get a phone contract without a deposit, or finance a car after graduation. The habits are simple:",
          {
            type: "steps",
            items: [
              { title: "Put one small bill on the card", text: "A streaming subscription or a phone plan creates monthly activity." },
              { title: "Turn on autopay for the full statement balance", text: "You never pay interest and never miss a due date." },
              { title: "Keep the balance low", text: "Aim to keep the reported balance under 30% of your [[credit limit|/glossary/credit-limit]], and under 10% if you can." },
              { title: "Apply for one card at a time", text: "Each application is a [[hard inquiry|/glossary/hard-inquiry]]; space them out by several months." },
            ],
          },
          {
            type: "example",
            title: "Credit utilization on a $500 student card limit",
            rows: [
              { label: "$40 statement balance", value: "8% — excellent" },
              { label: "$150 statement balance", value: "30% — acceptable" },
              { label: "$450 statement balance", value: "90% — likely to lower your score" },
            ],
            text: "A FICO score usually appears after about six months of reported activity. The full plan is in [[how to build your credit score|/guides/how-to-build-credit-score]].",
          },
        ],
      },
      {
        id: "money-from-home",
        heading: "Receiving money from home without overpaying",
        body: [
          {
            type: "list",
            items: [
              "**Compare the amount that arrives in dollars**, not just the fee. The exchange rate usually includes a margin above the mid-market rate, and both the sending and receiving bank may charge a wire fee.",
              "**Ask your bank for its incoming international wire fee** and the exact wire details to give your family: account number, routing number, SWIFT code and the bank's address.",
              "**Pay tuition the way your school says.** Many universities direct international payments to a specific provider; your bursar's office lists the accepted methods.",
              "**Pay in the local currency** when a card terminal abroad offers to charge you in dollars. That conversion is often at a worse rate than your card network's.",
            ],
          },
        ],
      },
      {
        id: "scams",
        heading: "Watch out for scams aimed at students",
        body: [
          {
            type: "callout",
            tone: "warning",
            title: "Government agencies do not call demanding payment",
            text: "Scammers pose as immigration, police or tax officials and threaten visa problems or arrest unless you pay by gift card, wire or cryptocurrency. Real agencies do not demand payment this way. Hang up and contact your international student office. Never share your SSN, bank login or one-time codes, and be wary of rental listings that ask for a deposit before you have seen the place or signed a lease.",
          },
          "Report scams to the Federal Trade Commission at ReportFraud.ftc.gov and tell your bank immediately if you sent money or shared account details.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the best bank for international students in the US?",
        a: "A large branch bank near your campus is usually easiest for a first account without an SSN. Bank of America and Chase publish rules that let non-US citizens open with a passport and a second ID, and both offer an account whose monthly fee is waived for young customers.",
      },
      {
        q: "What is the best credit card for international students?",
        a: "A no-annual-fee student card with no foreign transaction fee, such as the Capital One Savor Student, Quicksilver Student or Discover it Student Cash Back. Most issuers require an SSN or ITIN; Capital One lists some cards you may get with an ITIN.",
      },
      {
        q: "Can I open a US bank account without an SSN?",
        a: "Yes. Federal identification rules let banks use your passport number and country of issuance. Expect to open in person with your passport, I-20 or DS-2019, I-94 record and proof of a US address.",
      },
      {
        q: "Can I open a US bank account before I arrive?",
        a: "Usually not. Most banks want you in the US with a local address and open accounts for non-citizens at a branch. HSBC accepts applications from a list of eligible countries, but its online sole accounts require an SSN or a valid tax certificate. Plan to bring a home-country card that works abroad for your first weeks.",
      },
      {
        q: "What is the I-94 and why does the bank ask for it?",
        a: "The I-94 is your electronic arrival record from US Customs and Border Protection. It shows your admission date and status, and some banks and universities ask for a copy. You can download it from the CBP I-94 website a few days after you arrive.",
      },
      {
        q: "Can I get a credit card as an international student without an SSN?",
        a: "Usually only with an ITIN, and only at issuers that accept one. With neither number, most mainstream cards are not available; use your debit card until you have one.",
      },
      {
        q: "Does using a debit card build credit?",
        a: "No. Debit transactions use your own money and are not reported to the credit bureaus. Only credit accounts, such as a credit card or loan, build a credit history.",
      },
      {
        q: "Should I close my bank account at home?",
        a: "Usually not. Keeping it open makes it easier to receive money from family and to pay bills at home. Check its fees for maintenance and international card use.",
      },
    ],
    sources: [
      "31 CFR 1020.220 — Customer Identification Program requirements for banks",
      "Bank of America — How to open a bank account as an international student",
      "Chase — Opening a bank account as an international student",
      "Wells Fargo — What you'll need to open an Everyday Checking account",
      "Capital One — How to get a credit card with an ITIN",
      "Discover — Student credit card requirements",
      "Consumer Financial Protection Bureau — Can a credit card company consider my age when deciding to lend me a card?",
      "U.S. Department of Homeland Security — Study in the States frequently asked questions",
      "U.S. Customs and Border Protection — I-94 official website",
      "Florida State University Center for Global Engagement — Banking guidance for international students",
      "Internal Revenue Service — Individual Taxpayer Identification Number (ITIN)",
      "Internal Revenue Service — About Form W-8 BEN",
      "Federal Trade Commission — How to avoid a government impersonation scam",
    ],
    calculators: ["credit-card-payoff-calculator", "compound-interest-calculator", "student-loan-calculator"],
    related: ["proof-of-funds-us-visa", "how-to-build-credit-score", "fdic-insurance-explained", "how-credit-card-rewards-work", "credit-card-interest-explained"],
    terms: ["credit-score", "credit-utilization", "credit-limit", "hard-inquiry", "apr", "grace-period"],
  },
  {
    slug: "bank-account-for-immigrants",
    title: "How to Open a Bank Account as an Immigrant in the US: Documents by Status",
    seoTitle: "How to Open a US Bank Account as an Immigrant",
    excerpt:
      "Green card, work visa, asylum or no SSN at all: what to bring to the bank in each situation, low-cost accounts, your rights when sending money home, and how to start building US credit.",
    category: "Banking",
    keywords: [
      "bank account for immigrants",
      "how to open a bank account as an immigrant",
      "open bank account without SSN",
      "ITIN bank account",
      "matricula consular bank account",
      "bank account with green card",
      "bank account for H-1B visa holders",
      "send money home remittance rights",
    ],
    readTime: "11 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-12-16",
    updated: "2026-12-16",
    keyTakeaways: [
      "You do not need to be a US citizen or have a Social Security number to open a bank account. Federal rules let banks identify non-US persons with an ITIN, a passport number or another photo ID that shows nationality or residence.",
      "What to bring depends on your situation: a green card, a work visa with an employment authorization card, a foreign passport, or a consular ID card at the banks that accept one.",
      "Expect to open in person if you have no SSN, and call the branch first to confirm the documents it accepts.",
      "Bank On certified accounts have no overdraft or NSF fees and low or no monthly fees, which makes them a safe first account.",
      "When you send money abroad, federal law gives you a written breakdown of fees and the exchange rate, 30 minutes to cancel and 180 days to report an error.",
    ],
    sections: [
      {
        id: "what-the-law-requires",
        heading: "What a bank is required to ask you",
        body: [
          "Every US bank must verify the identity of new customers under a federal Customer Identification Program. The rule sets out four pieces of information. None of them is citizenship, and for non-US persons the identification number does not have to be a Social Security number.",
          {
            type: "table",
            caption: "Minimum information under 31 CFR 1020.220",
            columns: ["What the bank must collect", "What it can be for a non-US person"],
            rows: [
              ["Name", "As shown on your ID"],
              ["Date of birth", "As shown on your ID"],
              ["Address", "A residential or business street address"],
              [
                "Identification number",
                "One or more of: a taxpayer identification number (SSN or ITIN), a passport number and country of issuance, an alien identification card number, or the number and country of any other government-issued photo ID that shows nationality or residence",
              ],
            ],
            note: "This is the federal minimum. Each bank writes its own list of acceptable documents, so two banks, or two branches of one bank, can ask for different things.",
          },
          "The Social Security Administration says the same from its side: banks may ask for your SSN, but you generally are not required to provide one if you do not have one.",
        ],
      },
      {
        id: "documents-by-status",
        heading: "What to bring, by immigration situation",
        body: [
          {
            type: "table",
            caption: "Typical documents by situation",
            columns: ["Your situation", "Identification number", "Photo ID banks commonly accept", "Good to know"],
            rows: [
              [
                "Permanent resident (green card)",
                "SSN",
                "Permanent resident card",
                "You can usually open online like a citizen once your SSN and US address are on file.",
              ],
              [
                "Work visa (H-1B, L-1, O-1 and similar)",
                "SSN, once issued",
                "Passport with visa, or an employment authorization card",
                "If your SSN has not arrived yet, open in person with your passport and add the number later.",
              ],
              [
                "Asylum seeker or refugee with work authorization",
                "SSN, once issued",
                "Employment authorization card (EAD)",
                "Work authorization lets you apply for an SSN. Bring the EAD and a second ID.",
              ],
              [
                "No SSN, but an ITIN",
                "ITIN",
                "Foreign passport or consular ID card",
                "Some banks accept an ITIN even online; Wells Fargo states it does.",
              ],
              [
                "No SSN and no ITIN",
                "Passport number, or the number of another government photo ID",
                "Foreign passport, or a consular ID card where the bank accepts it",
                "Usually in person only. Call ahead: acceptance varies most in this group.",
              ],
            ],
            note: "Most banks also ask for a second ID and proof of address. A lease, utility bill or a letter from your employer usually works.",
          },
          {
            type: "callout",
            tone: "info",
            title: "SSN or ITIN?",
            text: "The Social Security Administration generally issues SSNs only to noncitizens authorized to work by the Department of Homeland Security. People who need a US tax number but cannot get an SSN apply to the IRS for an ITIN with Form W-7. An ITIN does not authorize work, but many banks and some card issuers accept it.",
          },
          {
            type: "callout",
            tone: "tip",
            title: "Arriving on an immigrant visa?",
            text: "You may be able to request an SSN on your immigrant visa application. The SSA then mails the card to your US address, with no separate office visit.",
          },
        ],
      },
      {
        id: "which-banks",
        heading: "What the big banks say they accept",
        body: [
          {
            type: "table",
            caption: "As stated on each bank's own pages (checked December 2026)",
            columns: ["Bank", "Without an SSN", "Consular ID card", "How to open"],
            rows: [
              [
                "[[Bank of America|/best-banks/accounts/bank-of-america-advantage-banking-newcomer]]",
                "States an SSN is not required; two unexpired IDs, such as a foreign passport (with or without a US visa) or an employment authorization card",
                "Not listed as a primary ID",
                "Appointment at a financial center; interpretation in over 200 languages",
              ],
              [
                "[[Chase|/best-banks/accounts/chase-total-checking-newcomer]]",
                "Passport, Matrícula Consular card or employment authorization card as primary ID; one ID must show a US address",
                "Matrícula Consular accepted as primary ID",
                "At a branch",
              ],
              [
                "[[Wells Fargo|/best-banks/accounts/wells-fargo-everyday-checking-newcomer]]",
                "SSN or ITIN normally required; without one, a government ID showing nationality or residence",
                "Consular cards from Colombia, Guatemala or Mexico accepted as primary ID",
                "Online with an SSN or ITIN; otherwise at a branch",
              ],
            ],
            note: "Summarised from each bank's own pages. Policies change and vary by branch, so confirm before you go. More options in [[best banks for foreigners and newcomers|/best-banks/banks-for-foreigners]].",
          },
          {
            type: "list",
            items: [
              "**Credit unions** are member-owned and often serve local immigrant communities; some accept ITINs or consular IDs. Membership is usually based on where you live or work.",
              "**Deposits are insured** by the FDIC (banks) or NCUA (credit unions) regardless of citizenship. See [[FDIC insurance explained|/guides/fdic-insurance-explained]].",
              "**Denied because of a past banking record?** Banks check reports such as ChexSystems. You can request your report and dispute errors.",
            ],
          },
        ],
      },
      {
        id: "low-cost-accounts",
        heading: "Choose a low-cost first account",
        body: [
          "Without a bank account, cashing checks and paying bills through check cashers, money orders or prepaid cards adds fees on every transaction. A basic checking account removes most of them.",
          {
            type: "list",
            items: [
              "**Bank On certified accounts** meet national standards: no overdraft or NSF fees, low or no monthly fees, and tools to manage money. Hundreds of banks and credit unions offer one; search the Bank On account list for one near you.",
              "**Check how to avoid the monthly fee.** Many accounts waive it with a direct deposit, a minimum balance, or for younger customers.",
              "**Look for fee-free ATMs near your home and work.** Out-of-network ATMs can charge on both sides.",
              "**Turn off overdraft coverage** if your account offers it, so a card purchase is declined instead of costing a fee.",
            ],
          },
          "Moving your paycheck and bills over later? Follow the steps in [[how to switch banks|/guides/how-to-switch-banks]].",
        ],
      },
      {
        id: "send-money-home",
        heading: "Sending money home: your rights",
        body: [
          "Federal law protects consumers in the US who send more than $15 abroad through a remittance transfer provider, including banks and money transfer companies that send more than 500 transfers a year.",
          {
            type: "steps",
            items: [
              { title: "Before you pay", text: "The provider must show you the fees and taxes it collects, the exchange rate, fees charged by its agents abroad and the amount expected to be delivered." },
              { title: "In your language", text: "If the provider advertised or served you in your language, receipts and disclosures generally must be in that language too." },
              { title: "Within 30 minutes", text: "You can cancel at no charge, unless the money has already been picked up or deposited." },
              { title: "Within 180 days", text: "Report a mistake, counted from the date the provider said the money would be available. The provider must investigate." },
            ],
          },
          {
            type: "callout",
            tone: "tip",
            title: "Compare the amount that arrives",
            text: "A low fee can hide a poor exchange rate. Compare providers on how much the recipient gets in their currency, using the disclosure each provider must give you before you pay.",
          },
        ],
      },
      {
        id: "build-credit",
        heading: "Start a US credit history",
        body: [
          "Credit history from another country does not transfer to the US bureaus, and a bank account does not build credit by itself. Once you have an SSN or ITIN, a credit card that reports to the bureaus is the simplest start.",
          {
            type: "list",
            items: [
              "**With an ITIN:** Capital One lists cards you may be able to get with an ITIN, including its Platinum Secured card. Compare options in [[secured credit cards|/best-credit-cards/secured]].",
              "**With an SSN:** compare [[first credit cards|/best-credit-cards/first-credit-card]] and secured cards.",
              "**Use it lightly and pay in full on autopay.** The full plan is in [[how to build your credit score|/guides/how-to-build-credit-score]].",
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Nobody can sell you a credit history",
            text: "Be wary of anyone who charges to open an account for you, promises a credit score for a fee, or asks you to deposit money to unlock a loan. Advance-fee loan offers are a common scam.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can an immigrant open a bank account in the US?",
        a: "Yes. Citizenship is not required. Federal rules ask banks to verify your name, date of birth, address and an identification number, which for non-US persons can be an ITIN, a passport number or another government photo ID.",
      },
      {
        q: "Can I open a bank account without an SSN?",
        a: "Yes at many banks. Bank of America states that an SSN is not required, and other banks accept an ITIN or a passport. Without an SSN you will usually need to open in person.",
      },
      {
        q: "Do banks accept the Matrícula Consular?",
        a: "Some do. Chase lists the Matrícula Consular card as a primary ID, and Wells Fargo accepts consular cards from Colombia, Guatemala and Mexico. Policies vary, so call the branch first.",
      },
      {
        q: "Does a bank ask about my immigration status?",
        a: "The federal identification rule asks for identity, not citizenship or immigration status. Banks can set their own document lists, and some ask for a visa or immigration document as one of your IDs.",
      },
      {
        q: "Can I open a bank account with an ITIN?",
        a: "Yes. Many banks accept an ITIN in place of an SSN; Wells Fargo states you can use one even when applying online.",
      },
      {
        q: "Is my money safe in a US bank if I am not a citizen?",
        a: "Yes. FDIC and NCUA insurance cover deposits up to $250,000 per depositor, per institution, per ownership category, regardless of citizenship or residency.",
      },
      {
        q: "Can I cancel a money transfer to another country?",
        a: "Usually yes, within 30 minutes of paying and at no charge, unless the money has already been picked up or deposited.",
      },
    ],
    sources: [
      "31 CFR 1020.220 — Customer Identification Program requirements for banks",
      "Social Security Administration — Social Security Numbers for Noncitizens",
      "Internal Revenue Service — Individual Taxpayer Identification Number (ITIN)",
      "Bank of America — How to open a bank account as an international professional",
      "Chase — Acceptable forms of identification",
      "Wells Fargo — What you'll need to open an Everyday Checking account",
      "Bank On — Certified accounts",
      "Consumer Financial Protection Bureau — What is a remittance transfer and what are my rights?",
      "Capital One — How to get a credit card with an ITIN",
      "Federal Deposit Insurance Corporation — Deposit insurance coverage",
      "Consumer Financial Protection Bureau — Chex Systems and checking account reports",
      "Federal Trade Commission — What to know about advance-fee loans",
    ],
    calculators: ["credit-card-payoff-calculator", "compound-interest-calculator", "debt-to-income-calculator"],
    related: ["international-student-money-checklist", "how-to-build-credit-score", "fdic-insurance-explained", "how-to-switch-banks"],
    terms: ["credit-score", "credit-utilization", "credit-limit", "hard-inquiry", "apy"],
  },
  {
    slug: "credit-cards-for-immigrants",
    title: "Credit Cards for Immigrants: How to Get Approved With an ITIN or No US Credit History",
    seoTitle: "Credit Cards for Immigrants: ITIN or No US Credit",
    excerpt:
      "Your credit history from home does not follow you to the US. Which cards accept an ITIN, what to do if you already have an American Express card abroad, secured vs unsecured cards, and a first-year plan to build a US score.",
    category: "Credit",
    keywords: [
      "credit cards for immigrants",
      "credit card with ITIN",
      "credit card without SSN",
      "credit card no credit history immigrant",
      "secured credit card ITIN",
      "first credit card new to the US",
      "American Express Global Card Relationship",
    ],
    readTime: "10 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-12-16",
    updated: "2026-12-16",
    keyTakeaways: [
      "US credit bureaus do not import your history from abroad, so most newcomers start with no US credit file.",
      "Most card applications ask for an SSN or ITIN. Capital One lists secured, starter and student cards you may get with an ITIN, and Discover's student cards accept an SSN or ITIN.",
      "A secured card is the easiest approval: a refundable deposit sets your limit. Capital One's Platinum Secured starts at a $49, $99 or $200 deposit for a line of at least $200.",
      "Already an American Express Card Member in another country? Amex says it may use your existing account history when you apply for a US card.",
      "Pay the full statement balance on autopay and keep balances low: a FICO score usually appears after about six months.",
    ],
    sections: [
      {
        id: "why-start-over",
        heading: "Why immigrants start with no US credit score",
        body: [
          "Equifax, Experian and TransUnion only hold information reported by US lenders. Years of on-time payments in Brazil, India or Mexico do not appear in your US file, so a card issuer sees no history at all, not bad history. Issuers treat that as unknown risk, which is why newcomers are often declined for mainstream cards in their first months.",
          "The fix is to open one or two accounts that report to all three US bureaus and use them carefully. Within about six months of reported activity, a FICO score can be calculated.",
          {
            type: "table",
            caption: "What builds US credit, and what does not",
            columns: ["Builds credit (reported to the bureaus)", "Does not build credit"],
            rows: [
              ["Secured credit card", "Debit card and cash"],
              ["Unsecured starter or student credit card", "Prepaid card"],
              ["Credit-builder loan from a bank or credit union", "Payday loan"],
              ["Retail or store credit card", "Credit history from another country"],
            ],
            note: "Based on the CFPB's guidance on starting or rebuilding credit history.",
          },
        ],
      },
      {
        id: "ssn-or-itin",
        heading: "Step 1: get an SSN or ITIN",
        body: [
          "Card applications ask for a taxpayer identification number. Which one you can get depends on your situation:",
          {
            type: "list",
            items: [
              "**Social Security number (SSN)** — issued to noncitizens authorized to work in the US, such as green card holders and work visa holders. With an SSN, you can apply for any card.",
              "**ITIN** — issued by the IRS to people who have a federal tax filing requirement but cannot get an SSN. You apply with Form W-7, usually together with a tax return. Only some issuers accept it.",
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Keep your ITIN active",
            text: "ITINs can expire. Capital One notes an ITIN expires if it is not used on a federal tax return at least once every three years, and the IRS explains how to renew one. An expired ITIN can cause problems with an application or with tax forms from your bank.",
          },
        ],
      },
      {
        id: "which-cards",
        heading: "Step 2: choose a card that accepts your situation",
        body: [
          {
            type: "table",
            caption: "Cards to consider when you are new to US credit (checked December 2026)",
            columns: ["Card", "Type", "Annual fee", "Foreign transaction fee", "ITIN"],
            rows: [
              [
                "[[Capital One Platinum Secured|/best-credit-cards/cards/capital-one-platinum-secured]]",
                "Secured: $49, $99 or $200 deposit for a line of at least $200",
                "$0",
                "None",
                "Listed by Capital One as a card you may get with an ITIN",
              ],
              [
                "[[Capital One Quicksilver Secured|/best-credit-cards/cards/capital-one-quicksilver-secured]]",
                "Secured: $200 minimum deposit; 1.5% cash back",
                "$0",
                "None",
                "Listed by Capital One as a card you may get with an ITIN",
              ],
              [
                "[[Capital One Platinum|/best-credit-cards/cards/capital-one-platinum]]",
                "Unsecured, for no credit history or fair credit",
                "$0",
                "None",
                "Listed by Capital One as a card you may get with an ITIN",
              ],
              [
                "[[Capital One Savor Student|/best-credit-cards/cards/capital-one-savor-student]] / [[Quicksilver Student|/best-credit-cards/cards/capital-one-quicksilver-student]]",
                "Unsecured, for students",
                "$0",
                "None",
                "Listed by Capital One as cards you may get with an ITIN",
              ],
              [
                "[[Discover it Student Cash Back|/best-credit-cards/cards/discover-it-student-cash-back]]",
                "Unsecured, for students",
                "$0",
                "None",
                "Discover says student applicants need a valid SSN or ITIN",
              ],
            ],
            note: "Terms from each issuer's own pages. With an SSN you can also compare every card in [[secured credit cards|/best-credit-cards/secured]] and [[first credit cards|/best-credit-cards/first-credit-card]].",
          },
          {
            type: "list",
            items: [
              "**Check eligibility before you apply.** Capital One offers an eligibility check with no impact on your credit score. A declined application still costs a [[hard inquiry|/glossary/hard-inquiry]].",
              "**Travel home often?** Every card in the table charges no foreign transaction fee, which on other cards is often 3% of each purchase abroad.",
              "**Under 21?** Federal rules require issuers to see your own independent income or a co-signer aged 21 or older.",
              "**Apply for one card at a time.** Wait a few months between applications.",
            ],
          },
        ],
      },
      {
        id: "amex-global",
        heading: "Already have an American Express card abroad?",
        body: [
          "American Express runs a Card Member-only service called Global Card Relationship. If you hold an Amex card issued in another country, you sign in to your existing account and apply for a US card with your new US address. Amex says it may use your account history to make a decision, and you can keep your original Member Since date.",
          {
            type: "callout",
            tone: "info",
            title: "What about using a foreign credit report?",
            text: "For a few years, some issuers accepted credit reports from certain countries through third-party services. Those programs have changed, and the American Express newcomer page that described one now returns an error. Do not pay anyone who promises to transfer your credit history; check directly with the issuer.",
          },
        ],
      },
      {
        id: "other-options",
        heading: "No card yet? Other ways to start",
        body: [
          {
            type: "list",
            items: [
              "**Credit-builder loan** — offered mainly by credit unions and banks. The loan amount is held in a savings account while you make small payments, usually over 6 to 24 months, and you receive the money at the end. Payments are reported to the bureaus.",
              "**Authorized user** — a relative or partner with good credit adds you to their card. It only helps if the issuer reports authorized users to the bureaus, so ask first.",
              "**Retail or store card** — often easier to get with a low limit, but usually with a high APR. Use it only for planned purchases you pay off in full.",
            ],
          },
          "Some app-based cards advertise applications with only a passport. Before applying, check which bank issues the card, whether it reports to all three bureaus and what fees it charges.",
        ],
      },
      {
        id: "first-year",
        heading: "Step 3: your first-year plan",
        body: [
          {
            type: "steps",
            items: [
              { title: "Month 1", text: "Open the card and put one small recurring bill on it, such as your phone plan." },
              { title: "Every month", text: "Pay the full statement balance on autopay, so you never pay interest or miss a due date." },
              { title: "Keep it low", text: "Keep the reported balance under 30% of your [[credit limit|/glossary/credit-limit]], and under 10% if you can." },
              { title: "Around month 6", text: "A FICO score usually appears. Check your free credit reports and dispute any errors." },
              { title: "Months 6–12", text: "Ask about a credit limit increase or moving from a secured to an unsecured card." },
            ],
          },
          "The full plan, with score ranges and timelines, is in [[how to build your credit score|/guides/how-to-build-credit-score]]. Opening your first bank account too? See [[how to open a bank account as an immigrant|/guides/bank-account-for-immigrants]].",
          {
            type: "callout",
            tone: "warning",
            title: "Avoid credit scams",
            text: "Nobody can legally sell you a credit score or remove accurate negative information. Be wary of anyone who asks for a fee before helping, offers a loan if you pay a deposit first, or asks for your SSN or ITIN by phone.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can an immigrant get a credit card in the US?",
        a: "Yes. You need a US address and, at most issuers, an SSN or ITIN. With no US credit history, a secured card or a starter card for people with no credit is the most likely approval.",
      },
      {
        q: "Can I get a credit card with an ITIN?",
        a: "Yes, at issuers that accept one. Capital One lists several secured, starter and student cards you may get with an ITIN, and Discover says its student cards accept an SSN or ITIN.",
      },
      {
        q: "Can I get a credit card without an SSN or ITIN?",
        a: "Rarely. Most mainstream issuers require one of the two. Some app-based cards advertise passport-only applications; check who issues them, the fees and whether they report to all three bureaus.",
      },
      {
        q: "Does my credit history from my home country count in the US?",
        a: "Generally no. US bureaus keep their own files. If you already hold an American Express card abroad, Amex's Global Card Relationship service may use that account's history when you apply for a US card.",
      },
      {
        q: "What is the easiest credit card for an immigrant to get?",
        a: "A secured card, because your refundable deposit sets the limit. Capital One's Platinum Secured starts at a $49, $99 or $200 deposit for a credit line of at least $200.",
      },
      {
        q: "How long does it take to build credit as a newcomer?",
        a: "About six months of reported activity for a FICO score, and typically one to two years of on-time payments and low balances to reach the good range.",
      },
    ],
    sources: [
      "Capital One — How to get a credit card with an ITIN",
      "Discover — Student credit card requirements",
      "American Express — Global Card Relationship",
      "Consumer Financial Protection Bureau — What are some ways to start or rebuild a good credit history?",
      "Consumer Financial Protection Bureau — Can a credit card company consider my age when deciding to lend me a card?",
      "Internal Revenue Service — Individual Taxpayer Identification Number (ITIN)",
      "Social Security Administration — Social Security Numbers for Noncitizens",
      "Fair Isaac Corporation (FICO) — What is in my FICO Scores?",
      "Federal Trade Commission — What to know about advance-fee loans",
    ],
    calculators: ["credit-card-payoff-calculator", "debt-to-income-calculator", "debt-payoff-calculator"],
    related: ["bank-account-for-immigrants", "how-to-build-credit-score", "international-student-money-checklist", "credit-card-interest-explained"],
    terms: ["credit-score", "credit-utilization", "credit-limit", "hard-inquiry", "apr", "grace-period"],
  },
  {
    slug: "send-money-abroad",
    title: "How to Send Money Abroad From the US: Costs, the 2026 Remittance Tax and Your Rights",
    seoTitle: "How to Send Money Abroad From the US: Costs and 2026 Tax",
    excerpt:
      "How to compare bank wires and money transfer services by the amount that actually arrives, the 1% federal tax on cash-funded transfers since 2026, your rights to cancel and fix errors, and the rules for large amounts.",
    category: "Banking",
    keywords: [
      "send money abroad",
      "how to send money internationally",
      "remittance tax 2026",
      "1% remittance tax",
      "international money transfer fees",
      "wire money overseas",
      "send money to family abroad gift tax",
    ],
    readTime: "10 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-12-16",
    updated: "2026-12-16",
    keyTakeaways: [
      "Compare the amount your recipient will receive, not the advertised fee: the exchange rate a provider uses is often where most of the cost sits.",
      "Since January 1, 2026, a 1% federal tax applies when you pay for a transfer abroad with cash, a money order or a cashier's check. Funding it from a bank account or a US debit or credit card avoids it.",
      "For most transfers over $15, federal rules give you a written price disclosure before you pay, 30 minutes to cancel and 180 days to report an error.",
      "Banks and transfer companies report cash transactions over $10,000 a day. That is legal and routine; splitting cash into smaller amounts to avoid the report is a federal crime.",
      "Gifts to one person over $19,000 in 2026 mean the sender files a gift tax return, but tax is rarely owed.",
    ],
    sections: [
      {
        id: "compare",
        heading: "Compare by the amount that arrives",
        body: [
          "Every transfer has two costs: the fees you see and the exchange rate. A service with a $0 fee can still cost more than one charging $5 if it converts your dollars at a worse rate. The only number that settles it is how much the recipient gets in their currency.",
          "That number is easy to find. For most transfers, federal rules require the provider to show you, before you pay, the exchange rate, its fees, any taxes it collects and the amount that will be received. Get that figure from two or three providers for the same amount and pick the highest.",
          {
            type: "table",
            caption: "Common ways to send money abroad",
            columns: ["Method", "How it works", "Usually best for"],
            rows: [
              [
                "Bank wire",
                "Your bank sends the money to the recipient's bank account using its SWIFT code and account number. Intermediary banks may take a fee along the way.",
                "Large amounts to a bank account, such as a property payment or tuition",
              ],
              [
                "Online or app transfer service",
                "You pay from your bank account or card and the money goes to a bank account, mobile wallet or cash pickup.",
                "Regular, smaller transfers to family",
              ],
              [
                "Cash at an agent location",
                "You hand over cash at a store or agent, and the recipient picks up cash or receives a deposit.",
                "Senders without a bank account. Since 2026, this adds a 1% federal tax.",
              ],
            ],
            note: "Many banks and services also show a lower price for slower delivery. If the money is not urgent, compare the standard option too.",
          },
          "Don't have a US bank account yet? Opening one makes transfers cheaper and avoids the cash tax. See [[how to open a bank account as an immigrant|/guides/bank-account-for-immigrants]].",
        ],
      },
      {
        id: "remittance-tax",
        heading: "The 1% remittance tax since 2026",
        body: [
          "The One, Big, Beautiful Bill created a federal excise tax on certain transfers abroad. Beginning January 1, 2026, a 1% tax applies to remittances sent from the US to recipients in other countries when the sender gives the provider cash, a money order, a cashier's check or a similar physical instrument.",
          {
            type: "list",
            items: [
              "**Who pays:** the sender. The provider collects it with the transfer and pays it to the IRS.",
              "**How much:** 1% of the amount sent. Sending $500 in cash costs an extra $5 in tax, on top of the provider's fees.",
              "**How to avoid it:** pay from an account at a bank or credit union, or with a debit or credit card issued in the US. Those transfers are not subject to the tax.",
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Check the card terms before paying by credit card",
            text: "Avoiding the tax with a credit card can cost more if your issuer treats the transfer as a cash advance, which usually means an upfront fee and interest from day one. A bank account or debit card avoids both.",
          },
        ],
      },
      {
        id: "your-rights",
        heading: "Your rights when you send money",
        body: [
          "The Consumer Financial Protection Bureau's remittance rule covers transfers of more than $15 sent by a person in the US to someone abroad through a company that sends more than 500 transfers a year. Most banks, credit unions and money transfer companies qualify.",
          {
            type: "list",
            items: [
              "**A price disclosure before you pay**, with the exchange rate, fees, taxes and the amount to be received, and a receipt afterward.",
              "**Your language:** the disclosures must be in the language the provider mainly uses to advertise or sell the service at that location.",
              "**30 minutes to cancel:** in most cases you can cancel for a full refund within 30 minutes of paying, as long as the money has not been picked up or deposited.",
              "**180 days to report an error:** for example, if less money arrived than promised or it never arrived. The provider generally has 90 days to investigate and must tell you the result.",
            ],
          },
          "If a provider does not resolve a problem, you can submit a complaint to the CFPB.",
        ],
      },
      {
        id: "large-amounts",
        heading: "Sending large amounts: reporting and gift tax",
        body: [
          "Large transfers are legal, but two rules apply.",
          {
            type: "table",
            caption: "Rules that apply to large amounts",
            columns: ["Rule", "When it applies", "What it means for you"],
            rows: [
              [
                "Currency Transaction Report (CTR)",
                "More than $10,000 in cash in one business day at one institution, counting all your cash transactions that day together",
                "The bank or transfer company asks for your ID and files a report. Nothing is wrong, and the transfer goes ahead.",
              ],
              [
                "Gift tax return (Form 709)",
                "Gifts to one person above $19,000 in 2026 ($20,000 in 2027)",
                "The sender files a return. Tax is rarely owed because the excess counts against a large lifetime exemption. The recipient does not pay US gift tax.",
              ],
            ],
            note: "Tuition paid directly to a school and medical bills paid directly to the provider do not count toward the gift limit.",
          },
          {
            type: "callout",
            tone: "warning",
            title: "Never split cash to avoid the report",
            text: "Breaking cash into smaller amounts to stay under $10,000 is called structuring. It is a federal crime even when the money itself is legal, with penalties of up to five years in prison and a fine of up to $250,000. If you need to send a large amount, send it in one go from your bank account.",
          },
        ],
      },
      {
        id: "scams",
        heading: "Avoid transfer scams",
        body: [
          "Money sent through a wire or a transfer company works like cash: once it is picked up, it is usually gone. Scammers ask for these payments for that reason.",
          {
            type: "list",
            items: [
              "**Anyone who says you can only pay by wire, transfer service, crypto or gift card** is almost certainly a scammer, whatever the reason they give.",
              "**Only send to people you know.** Don't send money to an online love interest you have never met, or to collect a prize.",
              "**Paid a scammer?** Contact the provider immediately, say it was fraud and ask it to stop or reverse the transfer. Then report it at ReportFraud.ftc.gov.",
            ],
          },
        ],
      },
      {
        id: "checklist",
        heading: "Checklist before every transfer",
        body: [
          {
            type: "steps",
            items: [
              { title: "Get two or three quotes", text: "Same amount, same delivery speed. Compare the amount received." },
              { title: "Pay from your account", text: "A bank account or US debit card avoids the 1% cash tax and cash advance fees." },
              { title: "Double-check the recipient", text: "Name exactly as on their ID or account, account number, SWIFT code or mobile wallet number." },
              { title: "Keep the receipt", text: "You need it to cancel within 30 minutes or report an error within 180 days." },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is the cheapest way to send money abroad from the US?",
        a: "It depends on the country, amount and speed. Ask two or three providers for a quote and compare the amount your recipient will receive, which includes both fees and the exchange rate. Paying from a bank account usually costs less than paying in cash.",
      },
      {
        q: "What is the 1% remittance tax?",
        a: "A federal tax in effect since January 1, 2026 on transfers abroad paid with cash, a money order, a cashier's check or a similar instrument. The sender pays it and the provider collects it. Transfers funded from a bank account or a US debit or credit card are not taxed.",
      },
      {
        q: "Is there a limit on how much money I can send abroad?",
        a: "There is no general federal limit, though providers set their own limits. Cash transactions over $10,000 in a day are reported, and gifts to one person over $19,000 in 2026 require a gift tax return from the sender.",
      },
      {
        q: "Do I pay tax when I send money to my family abroad?",
        a: "Only the 1% remittance tax if you pay in cash. Gift tax is rarely owed: above $19,000 per person in 2026 you file Form 709, and the excess counts against a lifetime exemption.",
      },
      {
        q: "Can I cancel an international money transfer?",
        a: "For most transfers over $15, you have 30 minutes after paying to cancel for a full refund, unless the money has already been picked up or deposited.",
      },
      {
        q: "What if the money doesn't arrive?",
        a: "Report it to the provider within 180 days. It generally has 90 days to investigate and must tell you the result. For some errors, such as money that never arrives, you may get a refund or have the transfer resent. If it doesn't resolve the problem, submit a complaint to the CFPB.",
      },
    ],
    sources: [
      "Consumer Financial Protection Bureau — What is a remittance transfer and what are my rights?",
      "Internal Revenue Service — Treasury, IRS issue proposed regulations on the new remittance transfer tax",
      "Internal Revenue Service — Frequently asked questions on gift taxes",
      "FinCEN — Notice to Customers: A CTR Reference Guide",
      "FinCEN — Frequently asked questions regarding the Currency Transaction Report",
      "Federal Trade Commission — A way to spot scams: how someone asks you to pay",
    ],
    calculators: ["interest-calculator", "credit-card-payoff-calculator"],
    related: ["bank-account-for-immigrants", "credit-cards-for-immigrants", "international-student-money-checklist", "how-to-switch-banks"],
    terms: ["apr", "grace-period"],
  },
  {
    slug: "loans-for-immigrants",
    title: "Loans for Immigrants: Personal Loans, Car Loans and Mortgages by Immigration Status",
    seoTitle: "Loans for Immigrants: Personal, Car and Mortgage",
    excerpt:
      "What lenders may ask about your immigration status, which mortgage programs accept green card holders and visa holders after FHA's 2025 change, how to get a personal or car loan with little US credit, and what to have ready.",
    category: "Loans",
    keywords: [
      "loans for immigrants",
      "personal loan for non US citizen",
      "mortgage for green card holder",
      "mortgage on a work visa",
      "FHA loan non-permanent resident",
      "car loan for immigrants",
      "ITIN loan",
    ],
    readTime: "11 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-12-16",
    updated: "2026-12-16",
    keyTakeaways: [
      "Federal rules let a lender consider your immigration status and anything it needs to know about its ability to collect the loan. It may not discriminate based on national origin.",
      "Green card holders can use the same mortgage programs as citizens, including FHA. Since May 25, 2025, non-permanent residents such as work visa holders can no longer get FHA loans.",
      "Fannie Mae still buys mortgages made to lawful non-permanent residents on the same terms as citizens, so a conventional loan is the main option on a visa.",
      "Lenders increasingly ask for proof that your work authorization will continue: pay stubs, W-2s, tax returns and your visa or EAD dates.",
      "With a thin US credit file, build it for six to twelve months first, add a co-signer, or borrow against a deposit at your own bank or credit union.",
    ],
    sections: [
      {
        id: "what-lenders-ask",
        heading: "What a lender may ask about your status",
        body: [
          "Under Regulation B, which implements the Equal Credit Opportunity Act, a lender may consider your immigration status or permanent resident status, along with any information it needs to understand its rights to collect repayment. In practice, that means questions about how long you can stay and work in the US.",
          "A lender may not treat you differently because of your national origin, race or the country you come from. Being asked about your visa is allowed; being refused because of your nationality is not.",
          {
            type: "callout",
            tone: "info",
            title: "Why lenders ask more questions in 2026",
            text: "In July 2026, the FDIC, NCUA and OCC told banks and credit unions to consider whether a borrower's income could be interrupted by the loss of work authorization. They noted lenders might review pay stubs, W-2s, tax returns, employer verifications and evidence of continuing work authorization. Expect those requests, especially for loans longer than your visa.",
          },
        ],
      },
      {
        id: "by-status",
        heading: "Loan options by immigration status",
        body: [
          {
            type: "table",
            caption: "What is generally available (checked December 2026)",
            columns: ["Your situation", "Personal and car loans", "Mortgages"],
            rows: [
              [
                "Permanent resident (green card)",
                "Treated like a citizen at most lenders, with an SSN and US credit history",
                "Conventional, FHA, and other programs on the same terms as citizens",
              ],
              [
                "Work visa or EAD (H-1B, L-1, O-1, asylum applicant and similar)",
                "Available at some lenders; expect questions about your visa dates and income",
                "Conventional loans through lenders that sell to Fannie Mae. No FHA since May 25, 2025.",
              ],
              [
                "Student visa (F-1, J-1)",
                "Harder: limited income and a defined stay. A co-signer or secured loan helps.",
                "Rare",
              ],
              [
                "ITIN only, no SSN",
                "Some banks, credit unions and dealers lend with an ITIN",
                "Outside the main programs; some community lenders and credit unions offer ITIN mortgages, usually with a larger down payment",
              ],
            ],
            note: "Each lender sets its own rules on top of these programs. Ask before you apply, so you don't take a hard inquiry for a loan you can't get.",
          },
        ],
      },
      {
        id: "mortgages",
        heading: "Mortgages: FHA vs conventional",
        body: [
          "The biggest change for immigrant home buyers came in 2025. HUD's Mortgagee Letter 2025-09 removed non-permanent residents from FHA eligibility for case numbers assigned on or after May 25, 2025. FHA loans, with their 3.5% minimum down payment, are no longer available to borrowers on a visa or EAD; green card holders remain eligible.",
          "Conventional loans did not change. Fannie Mae's Selling Guide says it buys mortgages made to non-US citizens who are lawful permanent or non-permanent residents under the same terms available to citizens. Fannie Mae does not list the exact documents; each lender decides how to verify that you are legally present.",
          {
            type: "list",
            items: [
              "**Green card holder:** compare FHA and conventional quotes, as a citizen would. See the [[first-time buyer mortgage guide|/guides/first-time-buyer-mortgage-guide]].",
              "**Work visa or EAD:** look for a conventional loan. Expect to show a steady work history and signs your employment will continue, such as a renewal history or a pending green card application.",
              "**ITIN only:** ask local credit unions and community lenders. A HUD-approved housing counselor, free or low cost, can point you to programs near you.",
            ],
          },
        ],
      },
      {
        id: "personal-car",
        heading: "Personal loans and car loans",
        body: [
          "Personal loan rules vary widely. Upgrade, for example, says applicants must be a US citizen, a permanent resident, or living in the US on a valid visa. Other online lenders ask for a valid SSN. Read the eligibility section, or call, before you check your rate.",
          {
            type: "list",
            items: [
              "**Start with your own bank or credit union.** A lender that already sees your deposits is more likely to approve a newcomer, and credit unions often offer share-secured loans backed by your savings.",
              "**Car loans:** dealer financing and credit unions are often more flexible with thin credit files than online lenders. Get a preapproval first so you can compare the dealer's offer. See [[new vs used car financing|/guides/new-vs-used-car-financing]].",
              "**A co-signer with US credit** can get you approved and a lower rate. They are fully responsible for the debt if you don't pay.",
              "**Avoid high-cost shortcuts.** Payday and \"buy here, pay here\" loans are expensive and usually don't build your credit history.",
            ],
          },
          "Compare offers by APR, not monthly payment, in [[how to get a personal loan|/guides/how-to-get-a-personal-loan]].",
        ],
      },
      {
        id: "get-ready",
        heading: "Get ready before you apply",
        body: [
          {
            type: "steps",
            items: [
              { title: "Build a US credit file", text: "Six to twelve months with a secured or starter card. See [[credit cards for immigrants|/guides/credit-cards-for-immigrants]]." },
              { title: "Gather income proof", text: "Two years of tax returns, recent pay stubs, W-2s and an employer letter if you can." },
              { title: "Have your status documents ready", text: "Green card, visa and I-94, or EAD, with expiration dates and any renewal or pending application." },
              { title: "Check your debt-to-income ratio", text: "Most lenders want total monthly debt payments under about 36% to 43% of gross income. Use the [[DTI calculator|/calculators/debt-to-income-calculator]]." },
              { title: "Ask before applying", text: "Confirm the lender accepts your status and ID number, then use prequalification with a soft inquiry when offered." },
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Upfront fees mean a scam",
            text: "A legitimate lender does not guarantee approval or ask you to pay a fee before you get the loan. Offers aimed at immigrants with \"no credit check\" and a fee by wire or gift card are a common scam.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can a lender ask about my immigration status?",
        a: "Yes. Regulation B allows a lender to consider your immigration or permanent resident status and information it needs to know about collecting repayment. It cannot discriminate based on national origin.",
      },
      {
        q: "Can I get an FHA loan on a work visa?",
        a: "Not anymore. For FHA case numbers assigned on or after May 25, 2025, non-permanent residents are not eligible. Green card holders still are. Visa holders can look at conventional loans instead.",
      },
      {
        q: "Can I get a mortgage on an H-1B visa?",
        a: "Yes, through a conventional loan. Fannie Mae buys mortgages made to lawful non-permanent residents on the same terms as citizens, though each lender sets its own documentation rules, such as proof of continuing employment.",
      },
      {
        q: "Can I get a loan with an ITIN?",
        a: "At some lenders. Some banks, credit unions and car dealers accept an ITIN for personal and auto loans, and some community lenders offer ITIN mortgages, usually with larger down payments and higher rates than standard programs.",
      },
      {
        q: "How can I get a loan with no US credit history?",
        a: "Build a credit file first with a secured card, borrow against your savings at your own bank or credit union, or apply with a co-signer who has good US credit.",
      },
      {
        q: "Does my visa expiration date matter for a loan?",
        a: "It can. Lenders may weigh whether your income will continue for the life of the loan, so they may ask for your visa or EAD dates, renewal history and any pending green card application.",
      },
    ],
    sources: [
      "12 CFR 1002.6 — Rules concerning evaluation of applications (Regulation B)",
      "FDIC, NCUA and OCC — Interagency Guidance on Lending to Individuals Not Legally Authorized to Work in the United States (July 13, 2026)",
      "HUD Mortgagee Letter 2025-09 — Revisions to Residency Requirements",
      "Fannie Mae Selling Guide B2-2-02 — Non–U.S. Citizen Borrower Eligibility Requirements",
      "Upgrade — Personal loans eligibility",
      "Consumer Financial Protection Bureau — Find a housing counselor",
      "Consumer Financial Protection Bureau — What are some ways to start or rebuild a good credit history?",
      "Federal Trade Commission — What to know about advance-fee loans",
    ],
    calculators: ["personal-loan-calculator", "auto-loan-calculator", "mortgage-calculator", "debt-to-income-calculator"],
    related: ["credit-cards-for-immigrants", "bank-account-for-immigrants", "how-to-get-a-personal-loan", "first-time-buyer-mortgage-guide"],
    terms: ["apr", "debt-to-income", "cosigner", "credit-score", "fha-loan", "conventional-loan"],
  },
  {
    slug: "taxes-for-immigrants",
    title: "US Taxes for Immigrants: Resident or Nonresident, What to File and Foreign Accounts",
    seoTitle: "US Taxes for Immigrants: What You Need to File",
    excerpt:
      "How the IRS decides whether you are a resident or nonresident for tax purposes, which return to file (1040 or 1040-NR) and when, reporting bank accounts back home (FBAR and Form 8938), tax treaties, and where to get free help.",
    category: "Fundamentals",
    keywords: [
      "taxes for immigrants",
      "substantial presence test",
      "resident alien vs nonresident alien tax",
      "1040-NR",
      "FBAR foreign bank account",
      "Form 8938",
      "do immigrants pay taxes on foreign income",
    ],
    readTime: "12 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-12-16",
    updated: "2026-12-16",
    keyTakeaways: [
      "Your tax status is not your immigration status. The IRS treats you as a resident if you pass the green card test or the substantial presence test; otherwise you are a nonresident.",
      "Residents are taxed like citizens, on worldwide income, and file Form 1040. Nonresidents are generally taxed only on US income and file Form 1040-NR.",
      "Substantial presence: at least 31 days this year and 183 weighted days over three years. F-1 and J-1 students are generally exempt from counting days for their first five calendar years.",
      "Residents with accounts abroad may need to file an FBAR when the combined balance exceeds $10,000 at any time in the year, and Form 8938 above higher thresholds.",
      "The year you arrive or leave can be a dual-status year. Free help is available through the IRS VITA program.",
    ],
    sections: [
      {
        id: "resident-or-not",
        heading: "Resident or nonresident: the two IRS tests",
        body: [
          "For US tax purposes, a non-citizen is a nonresident unless they meet one of two tests for the calendar year. This has nothing to do with your visa category or whether you plan to stay.",
          {
            type: "table",
            caption: "How the IRS decides your tax residency",
            columns: ["Test", "You are a resident if", "Typical example"],
            rows: [
              ["Green card test", "You were a lawful permanent resident at any time during the year", "Anyone with a green card"],
              [
                "Substantial presence test",
                "You were in the US at least 31 days this year and at least 183 days over three years, counting all days this year, 1/3 of last year's days and 1/6 of the days the year before",
                "An H-1B or L-1 worker after their first months in the US",
              ],
            ],
            note: "Some days don't count, including days as an \"exempt individual\" (such as most F-1 and J-1 students) and days you could not leave because of a medical condition. You report those on Form 8843.",
          },
          {
            type: "example",
            title: "Example: counting days on an H-1B for 2026",
            rows: [
              { label: "Days in 2026 (count all)", value: "140" },
              { label: "Days in 2025 (1/3 of 150)", value: "50" },
              { label: "Days in 2024 (1/6 of 120)", value: "20" },
              { label: "Total", value: "210 days" },
            ],
            text: "210 is at least 183, and 140 is over 31, so you are a resident for 2026.",
          },
        ],
      },
      {
        id: "what-to-file",
        heading: "What each status means for your return",
        body: [
          {
            type: "table",
            caption: "Resident vs nonresident for tax purposes",
            columns: ["", "Resident", "Nonresident"],
            rows: [
              ["Income taxed", "Worldwide income, in the same way as a US citizen", "Generally only US-source income and income connected with a US business"],
              ["Return", "Form 1040", "Form 1040-NR"],
              ["Usual due date", "April 15", "April 15 if you had wages with US tax withheld; otherwise June 15"],
              ["Bank account interest", "Report it", "Usually certify status on Form W-8BEN with the bank"],
            ],
            note: "Due dates move to the next business day when they fall on a weekend or holiday.",
          },
          "**The arrival or departure year** is often split: nonresident for part of the year and resident for the rest. That is a dual-status return, with its own rules on which form to use and which deductions apply. Check IRS Publication 519, U.S. Tax Guide for Aliens, or get help.",
          "**No SSN?** If you have income that must be reported but cannot get a Social Security number, you file with an ITIN, which you request on Form W-7, usually together with your first return. See [[SSN or ITIN|/guides/bank-account-for-immigrants]].",
        ],
      },
      {
        id: "students",
        heading: "Students on F-1 or J-1 visas",
        body: [
          {
            type: "list",
            items: [
              "**Usually nonresidents for five years.** Students temporarily present in F-1, J-1 or M-1 status for less than five calendar years are generally nonresident aliens.",
              "**No Social Security or Medicare tax** on wages for allowed work, such as on-campus jobs, while you are a nonresident student. If your paycheck shows those taxes, ask your employer to refund them.",
              "**Form 8843 every year,** even with no income, to show why your days don't count toward substantial presence.",
              "**Form 1040-NR** only if you have taxable income, such as wages or a taxable scholarship.",
            ],
          },
          "More on banking and a first card in the [[international student money checklist|/guides/international-student-money-checklist]].",
        ],
      },
      {
        id: "foreign-accounts",
        heading: "Bank accounts and assets back home",
        body: [
          "Once you are a US resident for tax purposes, two separate reports can apply to accounts and investments outside the US. Neither is a tax by itself, but penalties for not filing can be steep.",
          {
            type: "table",
            caption: "FBAR and Form 8938 (individuals living in the US)",
            columns: ["", "FBAR (FinCEN Form 114)", "Form 8938"],
            rows: [
              ["When it applies", "Combined value of foreign financial accounts over $10,000 at any time in the year", "Foreign financial assets over $50,000 on the last day of the year or $75,000 at any time (single). Joint filers: $100,000 or $150,000."],
              ["Where you file", "Online with FinCEN, separately from your tax return", "Attached to your Form 1040"],
              ["Due date", "April 15, with an automatic extension to October 15", "With your tax return"],
            ],
            note: "An account counts whether or not it earned income. Interest and other income from abroad must also be reported on your return.",
          },
          {
            type: "callout",
            tone: "info",
            title: "Moving money to the US",
            text: "Bringing your own savings into the US is not income. Large transfers and gifts have their own reporting rules; see [[how to send money abroad|/guides/send-money-abroad]].",
          },
        ],
      },
      {
        id: "treaties",
        heading: "Tax treaties and double taxation",
        body: [
          "The US has income tax treaties with many countries. Under them, residents of those countries may be taxed at a reduced rate, or be exempt, on certain income from US sources. The benefits vary by country and type of income, and many have time limits, such as for students and researchers.",
          "Residents who pay tax abroad on income the US also taxes can often claim a foreign tax credit, so the same income is not taxed twice in full.",
        ],
      },
      {
        id: "help",
        heading: "Free help and avoiding scams",
        body: [
          {
            type: "list",
            items: [
              "**VITA:** the IRS Volunteer Income Tax Assistance program offers free basic return preparation, generally for people who meet the Earned Income Tax Credit income guidelines. Many universities run VITA sites that handle nonresident returns.",
              "**Your employer or school** often provides access to nonresident tax software.",
              "**State taxes are separate.** Most states have their own income tax and their own residency rules.",
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "The IRS doesn't threaten you by phone",
            text: "Callers who say they are from the IRS or immigration, threaten arrest or deportation, and demand payment by gift card, wire or crypto are scammers. The IRS normally contacts you first by mail.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Do immigrants have to pay US taxes?",
        a: "Anyone with US income may have to file. Residents for tax purposes, including green card holders, are taxed on worldwide income like citizens. Nonresidents are generally taxed only on US income.",
      },
      {
        q: "What is the substantial presence test?",
        a: "You are a US tax resident if you were in the US at least 31 days this year and 183 days over three years, counting all days this year, one-third of last year's and one-sixth of the year before. Some days, such as most days as an F-1 or J-1 student, don't count.",
      },
      {
        q: "Do I pay US tax on income from my home country?",
        a: "If you are a resident for tax purposes, yes: you report worldwide income, though a foreign tax credit or a tax treaty can reduce double taxation. Nonresidents generally don't pay US tax on foreign income.",
      },
      {
        q: "Do I need to report my bank account back home?",
        a: "As a US tax resident, file an FBAR if your foreign accounts together exceeded $10,000 at any time during the year, and Form 8938 if your foreign assets exceed its higher thresholds.",
      },
      {
        q: "Do F-1 students pay Social Security tax?",
        a: "Generally no. F-1, J-1 and M-1 students who are nonresidents, usually during their first five calendar years, are exempt from Social Security and Medicare taxes on wages for work their visa allows.",
      },
      {
        q: "When is the tax deadline for nonresidents?",
        a: "April 15 if you received wages with US income tax withheld. Otherwise, Form 1040-NR is due June 15.",
      },
    ],
    sources: [
      "Internal Revenue Service — Determining an individual's tax residency status",
      "Internal Revenue Service — Substantial presence test",
      "Internal Revenue Service — Taxation of U.S. residents",
      "Internal Revenue Service — Taxation of nonresident aliens",
      "Internal Revenue Service — Instructions for Form 1040-NR",
      "Internal Revenue Service — Foreign student liability for Social Security and Medicare taxes",
      "Internal Revenue Service — Report of Foreign Bank and Financial Accounts (FBAR)",
      "Internal Revenue Service — Comparison of Form 8938 and FBAR requirements",
      "Internal Revenue Service — Tax treaties",
      "Internal Revenue Service — Individual Taxpayer Identification Number (ITIN)",
      "Internal Revenue Service — Free tax return preparation for qualifying taxpayers",
      "Federal Trade Commission — How to avoid a government impersonation scam",
    ],
    calculators: ["compound-interest-calculator", "debt-to-income-calculator"],
    related: ["international-student-money-checklist", "bank-account-for-immigrants", "send-money-abroad", "loans-for-immigrants"],
    terms: ["interest", "apy"],
  },
  {
    slug: "health-insurance-for-immigrants",
    title: "Health Insurance for Immigrants: Marketplace, Medicaid and the 2027 Changes",
    seoTitle: "Health Insurance for Immigrants: Options and 2027 Changes",
    excerpt:
      "Who can buy a Marketplace plan and who still gets savings from 2027, the Medicaid changes since October 2026, the 5-year wait, options for visa holders and students, and where to get care without insurance.",
    category: "Fundamentals",
    keywords: [
      "health insurance for immigrants",
      "can immigrants get Obamacare",
      "Marketplace subsidies immigrants 2027",
      "Medicaid for green card holders",
      "health insurance on a work visa",
      "J-1 health insurance requirements",
      "health care without insurance",
    ],
    readTime: "11 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-12-16",
    updated: "2026-12-16",
    keyTakeaways: [
      "Lawfully present immigrants, including visa holders, refugees and TPS holders, can buy a Marketplace plan. Undocumented immigrants and DACA recipients cannot.",
      "Starting January 1, 2027, only green card holders, Cuban or Haitian entrants and COFA migrants can get Marketplace savings. Other lawfully present immigrants pay full price.",
      "Since October 1, 2026, full Medicaid and CHIP are limited to the same three groups, and green card holders generally wait 5 years.",
      "For 2027 coverage on HealthCare.gov, enroll by December 22 for coverage from January 1. Open Enrollment ends January 31 this year. Moving to the US opens a 60-day Special Enrollment Period.",
      "Without insurance, community health centers charge based on income, and hospital emergency rooms must screen and stabilize anyone regardless of ability to pay.",
    ],
    sections: [
      {
        id: "who-qualifies",
        heading: "Who can get what, by immigration status",
        body: [
          "Two separate questions decide your options: whether you can buy a plan on the Health Insurance Marketplace at all, and whether you qualify for savings (the premium tax credit) or Medicaid. A 2025 federal law narrowed the second group sharply.",
          {
            type: "table",
            caption: "Coverage options from January 1, 2027 (HealthCare.gov, checked December 2026)",
            columns: ["Your situation", "Marketplace plan", "Marketplace savings", "Full Medicaid or CHIP"],
            rows: [
              ["Green card holder (LPR)", "Yes", "Yes, if income qualifies", "Yes, generally after a 5-year wait"],
              ["Cuban or Haitian entrant; COFA migrant", "Yes", "Yes, if income qualifies", "Yes, if income qualifies"],
              ["Refugee, asylee, TPS, other humanitarian status", "Yes", "No, from 2027", "No (some states cover lawfully residing children and pregnant people)"],
              ["Work or student visa (H-1B, L-1, F-1, J-1 and similar)", "Yes", "No, from 2027", "No"],
              ["DACA recipient", "No", "No", "No"],
              ["Undocumented", "No", "No", "No; emergency Medicaid only"],
            ],
            note: "A refugee or asylee who later becomes a green card holder does not have to wait 5 years for Medicaid.",
          },
          {
            type: "callout",
            tone: "warning",
            title: "Lost your savings for 2027?",
            text: "If you are lawfully present but not in one of the three groups, your 2026 premium tax credit ends with the year. Log in to HealthCare.gov or your state exchange, update your application and compare full-price plans, including bronze plans and any employer coverage.",
          },
        ],
      },
      {
        id: "marketplace",
        heading: "Buying a Marketplace plan",
        body: [
          {
            type: "list",
            items: [
              "**Open Enrollment for 2027:** on HealthCare.gov, enroll by December 22 for coverage starting January 1. Open Enrollment ends January 31 this year. State-run exchanges set their own dates.",
              "**Just arrived?** Moving to the US from another country can qualify you for a Special Enrollment Period, generally within 60 days of the move.",
              "**Savings are based on income:** green card holders, Cuban or Haitian entrants and COFA migrants with income between 100% and 400% of the federal poverty level may qualify for the premium tax credit.",
              "**Have your documents ready:** your green card, I-94, visa, EAD or other immigration document numbers are needed to verify your status.",
            ],
          },
          "Undocumented family members can still apply for coverage on behalf of documented relatives, such as US-citizen children.",
        ],
      },
      {
        id: "medicaid",
        heading: "Medicaid and CHIP after October 2026",
        body: [
          "Beginning October 1, 2026, federal Medicaid and CHIP funding is limited to US citizens and certain noncitizen groups. HealthCare.gov lists lawful permanent residents, Cuban or Haitian entrants and COFA migrants as the immigration statuses that generally qualify for full coverage, if you also meet your state's income and residency rules.",
          {
            type: "list",
            items: [
              "**5-year waiting period:** most green card holders become eligible 5 years after getting qualified status. People who were refugees or asylees before getting a green card are exempt.",
              "**Children and pregnant people:** some states remove the 5-year wait for lawfully residing children and pregnant people. Check your state.",
              "**Emergency Medicaid:** if you meet all other rules but not the immigration requirement, Medicaid may still pay for treatment of an emergency medical condition.",
              "**State-funded programs:** some states use their own money to cover groups that lost federal Medicaid. Ask your state Medicaid agency.",
            ],
          },
        ],
      },
      {
        id: "visa-students",
        heading: "Work visas, students and exchange visitors",
        body: [
          {
            type: "list",
            items: [
              "**Employer coverage first.** On a work visa, an employer plan is usually the best value, because the employer pays part of the premium. Losing that job usually opens a Special Enrollment Period on the Marketplace.",
              "**F-1 students:** most universities require a student health plan or proof of comparable coverage. Check your school's requirement before buying anything else.",
              "**J-1 exchange visitors** must carry insurance for the whole program, for themselves and any J-2 dependents. The minimum: $100,000 in medical benefits per accident or illness, $25,000 for repatriation of remains, $50,000 for medical evacuation, and a deductible of no more than $500 per accident or illness.",
              "**Short-term travel or visitor plans** often exclude pre-existing conditions and don't meet Marketplace standards. Read what they exclude before relying on one.",
            ],
          },
        ],
      },
      {
        id: "no-insurance",
        heading: "Getting care without insurance",
        body: [
          {
            type: "list",
            items: [
              "**Community health centers:** HRSA funds about 1,400 health centers with more than 16,000 sites. How much you pay depends on your income. Use the Find a Health Center tool.",
              "**Emergency rooms:** under EMTALA, hospitals that take Medicare must give anyone a medical screening exam for an emergency, including active labor, and stabilize them, regardless of ability to pay.",
              "**Ask about financial assistance:** nonprofit hospitals have charity care policies, and many bills can be reduced or paid in installments if you ask before they go to collections.",
            ],
          },
          {
            type: "callout",
            tone: "info",
            title: "Medical bills and your credit",
            text: "An unpaid medical bill sent to collections can still hurt you. Ask for an itemized bill, apply for financial assistance and set up a payment plan early. Building credit? See [[credit cards for immigrants|/guides/credit-cards-for-immigrants]].",
          },
        ],
      },
      {
        id: "public-charge",
        heading: "Will using health benefits affect my immigration case?",
        body: [
          "If you are applying for a visa or a green card, US Citizenship and Immigration Services may consider whether you are likely to become a \"public charge\", meaning someone who relies mainly on government help. HealthCare.gov notes there is new guidance on how this is determined. Read the current USCIS guidance, or ask an immigration attorney or accredited representative, before applying for Medicaid or CHIP if your case is pending.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can immigrants get Obamacare?",
        a: "Lawfully present immigrants, including green card holders, visa holders, refugees and TPS holders, can buy a Marketplace plan. Undocumented immigrants and DACA recipients cannot.",
      },
      {
        q: "Who still gets Marketplace subsidies in 2027?",
        a: "Starting January 1, 2027, only lawful permanent residents, Cuban or Haitian entrants and COFA migrants can get the premium tax credit and other savings, if their income qualifies. Other lawfully present immigrants can buy plans at full price.",
      },
      {
        q: "Can green card holders get Medicaid?",
        a: "Yes, if they meet state income rules, but most must wait 5 years after getting qualified status. Former refugees and asylees don't have to wait, and some states waive the wait for children and pregnant people.",
      },
      {
        q: "Can I get health insurance on an H-1B or F-1 visa?",
        a: "Yes. Employer plans and student health plans are the usual options, and you can also buy a Marketplace plan, though from 2027 without savings.",
      },
      {
        q: "What health insurance does a J-1 visa require?",
        a: "At least $100,000 in medical benefits per accident or illness, $25,000 for repatriation of remains, $50,000 for medical evacuation, and a deductible no higher than $500 per accident or illness.",
      },
      {
        q: "Where can I get care without insurance?",
        a: "At community health centers, which charge based on income, and in hospital emergency rooms, which must screen and stabilize anyone with an emergency regardless of ability to pay.",
      },
    ],
    sources: [
      "HealthCare.gov — Coverage for lawfully present immigrants",
      "HealthCare.gov — Health coverage for immigrants",
      "HealthCare.gov — Immigration statuses that qualify for the Marketplace",
      "HealthCare.gov — When can you get health insurance?",
      "HealthCare.gov — Getting health coverage outside Open Enrollment",
      "Centers for Medicare & Medicaid Services — Guidance on new limits on federal Medicaid and CHIP funding for certain noncitizens (April 2026)",
      "22 CFR 62.14 — Insurance requirements for exchange visitors",
      "HealthCare.gov — Low-cost care at community health centers",
      "HRSA — Find a Health Center",
      "Centers for Medicare & Medicaid Services — Emergency Medical Treatment & Labor Act (EMTALA)",
    ],
    calculators: ["debt-payoff-calculator", "debt-to-income-calculator"],
    related: ["taxes-for-immigrants", "bank-account-for-immigrants", "international-student-money-checklist", "credit-cards-for-immigrants"],
    terms: ["credit-score", "debt"],
  },
  {
    slug: "renting-for-immigrants",
    title: "Renting an Apartment as an Immigrant: No US Credit, Deposits and Your Rights",
    seoTitle: "Renting an Apartment as an Immigrant With No US Credit",
    excerpt:
      "How landlords screen tenants, what to offer when you have no US credit history or SSN, your rights if a screening report gets you denied, rental scams aimed at newcomers, and how on-time rent can help you build credit and buy later.",
    category: "Credit",
    keywords: [
      "renting an apartment as an immigrant",
      "rent apartment without credit history",
      "rent apartment without SSN",
      "tenant screening report",
      "rental scams",
      "renters insurance",
      "rent reporting build credit",
    ],
    readTime: "10 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-12-17",
    updated: "2026-12-17",
    keyTakeaways: [
      "Most landlords run a tenant screening report that can include your credit report, rental history and employment verification. Newcomers usually have no US file, not a bad one.",
      "Offset a missing credit history with proof of income, savings, an employer letter, a co-signer or a larger deposit, where your state allows it.",
      "If a screening report leads a landlord to deny you, require a co-signer or charge a higher deposit or rent, you must be told which company made the report and can get a free copy within 60 days.",
      "Landlords can't discriminate based on national origin under the federal Fair Housing Act.",
      "Never wire money, pay with gift cards or crypto, or hand over your SSN before you have seen the place and agreed to rent it.",
    ],
    sections: [
      {
        id: "screening",
        heading: "How landlords screen tenants",
        body: [
          "When you apply, many landlords order a tenant screening report to decide whether to rent to you and how much to charge for the security deposit. According to the CFPB, it can include:",
          {
            type: "list",
            items: [
              "Credit reports",
              "Rental history, including any eviction actions and lawsuits",
              "Employment verification",
              "Criminal history and other public records",
              "A risk score or recommendation based on criteria the landlord chooses",
            ],
          },
          "A newcomer's problem is usually a thin or missing US file: the report comes back with little or nothing. Your history from another country generally won't appear, so you need other ways to show you will pay.",
        ],
      },
      {
        id: "no-credit",
        heading: "What to offer when you have no US credit",
        body: [
          {
            type: "table",
            caption: "Ways to strengthen an application without US credit history",
            columns: ["Option", "What it shows the landlord", "What to have ready"],
            rows: [
              ["Proof of income", "You can afford the rent. Many landlords look for gross monthly income of about three times the rent.", "Offer letter, recent pay stubs or employment contract"],
              ["Employer or school letter", "Your job or program is real and ongoing", "Letter on letterhead with your start date and salary or funding"],
              ["Bank statements and savings", "A cushion if income stops", "Two or three months of US or foreign statements"],
              ["Co-signer or guarantor", "Someone with US credit will pay if you don't", "A US-based co-signer, or a paid guarantor company some landlords accept"],
              ["Larger deposit or prepaid rent", "Less risk for the landlord", "Only where your state allows it; check limits first"],
              ["Rental references", "You paid rent before", "Letter from a previous landlord, even abroad, with contact details"],
            ],
            note: "If you have an SSN or ITIN, open a secured or starter credit card right away so you have a US file by your next lease. See [[credit cards for immigrants|/guides/credit-cards-for-immigrants]].",
          },
          {
            type: "callout",
            tone: "info",
            title: "No SSN?",
            text: "Some landlords and screening companies can run a check with a passport, ITIN or visa instead of an SSN; others can't. Ask before you pay an application fee, and ask whether the fee is refundable if they can't screen you.",
          },
        ],
      },
      {
        id: "your-rights",
        heading: "Your rights as an applicant",
        body: [
          "Under the Fair Credit Reporting Act, a landlord who takes an adverse action because of a screening report must give you a notice. An adverse action includes not only a denial but also requiring a co-signer, or a larger deposit or higher rent than other applicants. The notice must:",
          {
            type: "list",
            items: [
              "Give the name, address and phone number of the company that provided the report",
              "Explain your right to a free copy of the report if you ask within 60 days",
              "Explain your right to dispute inaccurate information. The company generally has 30 days to investigate, sometimes 45.",
            ],
          },
          "The federal Fair Housing Act also makes it illegal to refuse to rent, or set different terms, because of race, color, religion, sex, national origin, familial status or disability. If you believe you were turned away because of where you are from, you can file a complaint.",
        ],
      },
      {
        id: "money",
        heading: "Deposits, fees and move-in costs",
        body: [
          "Budget for more than the first month's rent. Common upfront costs include an application or screening fee, a security deposit, sometimes the last month's rent, utility deposits and renters insurance.",
          {
            type: "list",
            items: [
              "**Security deposit limits and return deadlines are set by state law,** and many cities add rules. Check your state attorney general or housing agency before you pay.",
              "**Get a receipt for every payment** and pay by check, bank transfer or card, never cash without a receipt.",
              "**Document the unit's condition** with dated photos at move-in and move-out, so you can recover your deposit.",
              "**Renters insurance** covers your belongings, which the landlord's policy does not, plus personal liability. The NAIC puts typical premiums at roughly $15 to $30 a month.",
            ],
          },
        ],
      },
      {
        id: "scams",
        heading: "Rental scams that target newcomers",
        body: [
          "Scammers copy real listings or invent ones, often priced below the market, and target people who can't easily see the place in person.",
          {
            type: "list",
            items: [
              "**They say they are abroad** and can't show the property, then pressure you to decide fast.",
              "**They ask for payment by wire transfer, gift card or cryptocurrency** for the application fee, deposit or first month. That is always a scam; the money works like cash.",
              "**They ask for your SSN, a photo of your ID and pay stubs** before you have agreed to rent. Until then, a landlord doesn't need your SSN or credit score, and landlords normally pull your credit themselves.",
              "**Check the address online:** the same home listed for sale, or listed by a different owner, is a red flag.",
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Already paid?",
            text: "Contact the company you used to send the money right away, say it was fraud and ask for a reversal. Then report it at ReportFraud.ftc.gov. See also [[sending money safely|/guides/send-money-abroad]].",
          },
        ],
      },
      {
        id: "build-credit",
        heading: "Make your rent count toward buying a home",
        body: [
          "Rent is often your largest monthly bill, but it only helps your credit if it's reported. Ask your landlord or property manager whether they report on-time payments to the credit bureaus. Fannie Mae says positive rent payment reporting can help renters establish or improve a credit score and potentially improve mortgage eligibility later.",
          "When you're ready to buy, see [[loans and mortgages for immigrants|/guides/loans-for-immigrants]] and [[how much house you can afford|/guides/how-much-house-can-i-afford]].",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I rent an apartment without a US credit history?",
        a: "Yes. Offer proof of income, bank statements, an employer letter, a co-signer or guarantor, or a larger deposit where your state allows it. Ask the landlord which they accept before applying.",
      },
      {
        q: "Can I rent an apartment without an SSN?",
        a: "Often, yes. Some landlords and screening companies can check you with a passport, ITIN or visa. Ask before paying an application fee, and don't give your SSN to anyone before you've agreed to rent.",
      },
      {
        q: "What can I do if I'm denied because of a tenant screening report?",
        a: "The landlord must tell you which company made the report. You can get a free copy if you ask within 60 days and dispute any errors; the company generally has 30 days to investigate.",
      },
      {
        q: "Can a landlord refuse to rent to me because I'm an immigrant?",
        a: "Not because of your national origin. The Fair Housing Act prohibits housing discrimination based on national origin, race, color, religion, sex, familial status or disability.",
      },
      {
        q: "Do I need renters insurance?",
        a: "Some leases require it, and it's usually inexpensive. The landlord's insurance covers the building, not your belongings or your liability if someone is hurt in your home.",
      },
      {
        q: "Does paying rent build credit?",
        a: "Only if the payments are reported to the credit bureaus. Ask your landlord whether they report on-time rent, or whether they work with a rent reporting service.",
      },
    ],
    sources: [
      "Consumer Financial Protection Bureau — What is a tenant screening report?",
      "Consumer Financial Protection Bureau — What should I do if my rental application is denied because of a tenant screening report?",
      "U.S. Department of Justice — The Fair Housing Act",
      "Federal Trade Commission — Rental listing scams",
      "NAIC — For rent: protecting your belongings with renters insurance",
      "Fannie Mae — Positive rent payment reporting",
    ],
    calculators: ["affordability-calculator", "debt-to-income-calculator"],
    related: ["credit-cards-for-immigrants", "bank-account-for-immigrants", "loans-for-immigrants", "how-much-house-can-i-afford"],
    terms: ["credit-score", "cosigner", "debt-to-income"],
  },
  {
    slug: "proof-of-funds-us-visa",
    title: "Proof of Funds for a US Visa: How Much You Need and How to Show It",
    seoTitle: "Proof of Funds for a US Visa: How Much You Need",
    excerpt:
      "How much money you need to show for a US visitor, student or immigrant visa, which bank statements and sponsor documents work, the 2026 income minimums for green card sponsors, and the mistakes that get applications refused.",
    category: "Banking",
    keywords: [
      "proof of funds US visa",
      "how much money to show for US visa",
      "bank statement for US visa",
      "B1/B2 visa proof of funds",
      "F-1 visa financial requirements",
      "I-20 proof of funds",
      "I-864 income requirements 2026",
      "affidavit of support minimum income",
    ],
    readTime: "11 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-12-18",
    updated: "2026-12-18",
    keyTakeaways: [
      "There is no fixed minimum balance for a B-1/B-2 visitor visa. You need enough to pay for the trip you describe, from your own money or from someone who will pay for you.",
      "F-1 and M-1 students need documentary evidence of funds in the amount printed on the Form I-20. The school sets that amount: tuition, fees and living costs for the program, one academic year or 12 months, whichever is shortest.",
      "Family green card sponsors generally need household income of at least 125% of the HHS poverty guidelines: $24,650 for a household of two under the guidelines in effect from March 1, 2026.",
      "Officers look for money that is really yours and has a clear history. A large deposit that appears just before you apply, with no explanation, raises questions.",
      "Never borrow \"show money\" or buy a statement from an agent. False financial documents can get you refused and barred, and a false affidavit of support can lead to criminal prosecution.",
    ],
    sections: [
      {
        id: "by-visa",
        heading: "How much money you need, by visa type",
        body: [
          "\"Proof of funds\" means something different for each visa. For a visit it is a judgment call by the consular officer. For students it is a specific figure on a form. For family green cards it is a legal income test the sponsor must pass.",
          {
            type: "table",
            caption: "What counts as enough money for the most common US visas",
            columns: ["Visa", "How much", "Who decides", "Main evidence"],
            rows: [
              ["B-1/B-2 visitor", "No fixed amount: enough to cover the trip you plan", "Consular officer at the interview", "Bank statements or tax returns, yours or your sponsor's"],
              ["F-1 / M-1 student", "The amount on your Form I-20", "Your school (before issuing the I-20), then the consular officer", "Bank statements, sponsor documents, scholarship or financial aid letters"],
              ["J-1 exchange visitor", "The funding shown on your Form DS-2019", "Your program sponsor, then the consular officer", "Funding letters from the program, scholarship or employer"],
              ["K-1 fiancé(e)", "Enough that you won't need public support", "Consular officer; Form I-864 comes later, when you adjust status", "The consulate may ask for Form I-134 from your US fiancé(e)"],
              ["Family-based green card", "Sponsor income of at least 125% of the poverty guidelines", "USCIS or the consular officer", "Form I-864, tax returns, pay stubs, proof of assets"],
            ],
            note: "Your embassy or consulate can ask for more, or different, documents. Always check its own instructions before the interview.",
          },
          {
            type: "callout",
            tone: "info",
            title: "This is not legal advice",
            text: "This guide explains the money side of a visa application, using rules published by the State Department, DHS and USCIS as of December 2026. Immigration rules change often. For your own case, follow your embassy's instructions and consider an immigration attorney or accredited representative.",
          },
        ],
      },
      {
        id: "visitor",
        heading: "Visitor visa (B-1/B-2): show that the trip is affordable",
        body: [
          "No regulation sets a minimum bank balance for a tourist or business visa. The State Department says you can show that your transportation, medical and living costs are covered with bank statements or certified income tax returns, either your own or those of the person paying for the trip. If you can't cover everything yourself, you can show that someone else will pay some or all of it.",
          "Money is only part of the picture. Every visitor applicant must also convince the officer that the visit is temporary, and a steady income, a job and family at home often say more than a large balance. A big balance with no job and no explanation can look worse than a modest one backed by a payslip.",
          {
            type: "example",
            title: "Budgeting a two-week trip for two",
            rows: [
              { label: "Round-trip flights (2 × $900)", value: "$1,800" },
              { label: "Hotel, 13 nights × $180", value: "$2,340" },
              { label: "Food, transit and tickets (2 people × 14 days × $60)", value: "$1,680" },
              { label: "Trip cost", value: "$5,820" },
              { label: "20% cushion for emergencies", value: "$1,164" },
              { label: "Comfortable amount to show", value: "about $7,000" },
            ],
            text: "The figures are illustrative. The point is to show money that clearly covers the trip you describe on your DS-160, plus a margin, without draining the savings you will come home to.",
          },
          {
            type: "list",
            items: [
              "**Someone in the US is paying?** Bring a letter from them saying what they will cover, with their recent bank statements, pay stubs or tax return.",
              "**Your employer is paying for a business trip?** A letter on company letterhead stating the purpose and who pays the costs is usually stronger than your personal balance.",
              "**Traveling for medical treatment?** Expect to show the hospital's cost estimate and how you will pay it. Not being able to show the money is a common reason these applications fail.",
              "**Visa bonds.** Under a State Department pilot program, some visitor visa applicants from designated countries have been required to post a bond of several thousand dollars, returned if they follow the visa's terms. The list of countries has changed several times, so check your embassy's page.",
            ],
          },
        ],
      },
      {
        id: "students",
        heading: "Student visa (F-1 and M-1): match the I-20",
        body: [
          "For students, the number is set before you ever reach the consulate. Your school's designated school official (DSO) must collect evidence of your financial ability before issuing the Form I-20. The I-20 shows the estimated tuition, fees and living expenses for the length of your program, one academic year or 12 months, whichever is shortest, and the sources of money that cover them.",
          "Federal rules then require you to have documentary evidence of financial support in the amount on the I-20 when you are admitted to the US, and the consular officer must be satisfied that you have enough money for your expenses. DHS advises bringing the same evidence to the visa interview and keeping it with you when you enter the US, in case a Customs and Border Protection officer asks for it.",
          {
            type: "example",
            title: "Reading the cost and funding sections of an I-20",
            rows: [
              { label: "Tuition and fees", value: "$32,000" },
              { label: "Living expenses (set by the school for its area)", value: "$18,000" },
              { label: "Health insurance and books", value: "$3,000" },
              { label: "Total estimated costs", value: "$53,000" },
              { label: "Funding: personal savings", value: "$10,000" },
              { label: "Funding: parents (sponsor)", value: "$35,000" },
              { label: "Funding: school scholarship", value: "$8,000" },
              { label: "Total funding", value: "$53,000" },
            ],
            text: "Your documents must add up to the funding total: a $10,000 statement in your name, statements and a support letter from your parents showing at least $35,000, and the scholarship letter. If you bring a spouse or children on F-2 visas, the school adds their costs and you must show more.",
          },
          "DHS lists family bank statements, documentation from a sponsor, financial aid letters, scholarship letters and a letter from an employer showing annual salary as common evidence. Some schools set stricter rules, such as how recent the statements must be, so ask the international student office.",
          {
            type: "callout",
            tone: "tip",
            title: "Budget for the fees too",
            text: "Before the interview you pay the I-901 SEVIS fee: $350 for F and M students and $220 for most J exchange visitors, according to ICE. It is separate from the visa application fee, and spouses and children on F-2, M-2 or J-2 visas don't pay it.",
          },
          "For what to do with the money once you arrive, see the [[bank account and credit card checklist for international students|/guides/international-student-money-checklist]].",
        ],
      },
      {
        id: "green-card",
        heading: "Green card sponsors: the 125% income test",
        body: [
          "Most family-based immigrants, and employment-based immigrants whose petition was filed by a relative or by a company a relative owns 5% or more of, need a sponsor to sign Form I-864, the Affidavit of Support. The sponsor's household income generally must be at least 125% of the federal poverty guidelines for their household size, which counts the sponsor, their dependents and the immigrants being sponsored.",
          {
            type: "table",
            caption: "Minimum sponsor income on Form I-864, guidelines effective March 1, 2026",
            columns: ["Household size", "125% (most sponsors)", "100% (active-duty military sponsoring a spouse or child)"],
            rows: [
              ["2", "$24,650", "$19,720"],
              ["3", "$31,075", "$24,860"],
              ["4", "$37,500", "$30,000"],
              ["5", "$43,925", "$35,140"],
              ["6", "$50,350", "$40,280"],
              ["7", "$56,775", "$45,420"],
              ["8", "$63,200", "$50,560"],
              ["Each additional person", "+$6,425", "+$5,140"],
            ],
            note: "Figures for the 48 contiguous states, DC, Puerto Rico, the US Virgin Islands, Guam and the Northern Mariana Islands. Alaska and Hawaii have higher minimums; see USCIS Form I-864P.",
          },
          "If income falls short, the sponsor has two main options:",
          {
            type: "list",
            items: [
              "**Use assets.** Savings, stocks, bonds, CDs and real estate can count at their cash value, minus what is owed on them. The total generally must be at least five times the income shortfall, or three times when the immigrant is the spouse of a US citizen or a citizen's child aged 18 or older. The immigrant's own assets can also count.",
              "**Add a joint sponsor.** A US citizen or permanent resident who need not be related to the immigrant can sign a separate I-864. The joint sponsor must reach the 125% minimum alone; their income can't be added to yours.",
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Signing an I-864 is a long-term financial contract",
            text: "The sponsor's obligation usually lasts until the immigrant becomes a citizen or is credited with 40 quarters of work, about 10 years. Divorce does not end it. If the immigrant receives means-tested public benefits, the agency can ask the sponsor to repay them and sue if they don't. The current edition of the form also authorizes USCIS to check the sponsor's credit reports, so lift any credit freeze promptly if asked.",
          },
        ],
      },
      {
        id: "how-to-show",
        heading: "How to present your bank statements and documents",
        body: [
          "Officers see thousands of statements. The ones that work are easy to read, clearly genuine and tell a consistent story.",
          {
            type: "steps",
            items: [
              {
                title: "Use official statements covering several months",
                text: "Print them from the bank or get them stamped at a branch, with your name, account number and the bank's details. A balance letter from the bank is a useful extra, not a substitute for the history.",
              },
              {
                title: "Explain every large deposit",
                text: "Money from selling a car or property, a bonus or a family gift is fine, but bring the proof: a sale contract, a payslip or a signed gift letter with the giver's own statement.",
              },
              {
                title: "Show the sponsor's side, too",
                text: "A sponsor letter should say who they are, how they are related to you, what they will pay and for how long. Attach their statements and proof of income such as pay stubs, an employment letter or a tax return.",
              },
              {
                title: "Make the numbers easy to follow",
                text: "Add a one-page summary that converts each balance to US dollars, with the date and exchange rate you used. Bring English translations of documents in other languages.",
              },
              {
                title: "Prefer money you can actually use",
                text: "Cash in checking, savings and term deposits is the clearest evidence. Property and retirement funds show stability, but they don't pay tuition next month.",
              },
            ],
          },
        ],
      },
      {
        id: "mistakes",
        heading: "Mistakes that get applications refused",
        body: [
          {
            type: "list",
            items: [
              "**Parking borrowed money.** A relative's lump sum deposited the week before the interview, with no explanation, suggests the money isn't really available to you.",
              "**Buying a bank statement or \"show money\" service.** Agents who sell statements, fake balance letters or temporary deposits are selling fraud. Misrepresenting facts to get a visa can make you permanently inadmissible, and false statements on an affidavit of support can lead to criminal prosecution.",
              "**Showing too much for the story.** A visitor who claims a modest salary but presents a huge balance will be asked where it came from.",
              "**Ignoring the I-20 math.** If your documents add up to less than the I-20's funding total, ask the school to reissue the I-20 or get more evidence before the interview.",
              "**Forgetting dependents.** Spouses and children need their own costs covered, for students and for green card sponsors alike.",
            ],
          },
          {
            type: "callout",
            tone: "tip",
            title: "Moving the money later",
            text: "Once you have the visa, plan how the money will reach you. Compare transfer costs and exchange rates before you fly; see [[how to send money from abroad and the 2026 remittance tax|/guides/send-money-abroad]] and [[how to open a US bank account as an immigrant|/guides/bank-account-for-immigrants]].",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How much money do I need in the bank for a US tourist visa?",
        a: "There is no official minimum. Show enough to cover the flights, lodging, food and other costs of the trip you describe, plus a margin, either in your own accounts or from a sponsor who documents their support.",
      },
      {
        q: "How many months of bank statements do I need for a US visa?",
        a: "The State Department doesn't fix a number for visitor visas. Several recent months of statements show that the money has been there over time; some schools and consulates set their own requirement, so check their instructions.",
      },
      {
        q: "How much money do I need to show for an F-1 student visa?",
        a: "The amount on your Form I-20. Your school calculates it from tuition, fees and living costs for one academic year or the program length if shorter, and lists the funding sources that must cover it.",
      },
      {
        q: "Can my parents or a relative be my sponsor?",
        a: "Yes. For visitor and student visas, bring a letter from the sponsor explaining what they will pay, plus their bank statements and proof of income. For green cards, the petitioner must sign Form I-864, and a joint sponsor can help if the petitioner's income is too low.",
      },
      {
        q: "What is the minimum income to sponsor a spouse for a green card in 2026?",
        a: "For a household of two in the 48 contiguous states, $24,650 a year, which is 125% of the poverty guidelines in effect from March 1, 2026. Active-duty military sponsoring a spouse need 100%, or $19,720.",
      },
      {
        q: "Can I use money that a relative deposits right before the interview?",
        a: "Money that appears suddenly with no explanation weakens your application. If a relative is helping, present them as a sponsor with their own documents, or keep a gift letter and proof of where the money came from.",
      },
    ],
    sources: [
      "U.S. Department of State — Visitor visa",
      "22 CFR 41.61 — Students, academic and nonacademic (consular requirements)",
      "8 CFR 214.2(f) — Academic and language students (F-1)",
      "Study in the States (DHS) — Financial ability",
      "Study in the States (DHS) — What financial information should be included on the Form I-20?",
      "ICE — I-901 SEVIS fee",
      "USCIS — Affidavit of support",
      "USCIS — I-864P, HHS poverty guidelines for affidavit of support",
      "8 CFR 213a.2 — Use of affidavit of support",
      "USCIS — I-134, Declaration of Financial Support",
    ],
    calculators: ["compound-interest-calculator"],
    related: ["international-student-money-checklist", "bank-account-for-immigrants", "send-money-abroad", "taxes-for-immigrants"],
  },  {
    slug: "student-loans-and-mortgage-approval",
    title: "How Student Loans Affect Getting a Mortgage (2026 Rules)",
    excerpt:
      "How Fannie Mae, Freddie Mac, VA and USDA count student loan payments in your debt-to-income ratio, including $0 income-driven payments and deferred loans, with a worked example on a $40,000 balance.",
    category: "Mortgages",
    keywords: [
      "student loans and mortgage",
      "buying a house with student loan debt",
      "are student loans considered when applying for a mortgage",
      "student loan debt mortgage qualification",
      "deferred student loans mortgage",
      "income driven repayment mortgage dti",
      "student loan payment dti calculation",
    ],
    readTime: "8 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-12-21",
    updated: "2026-12-21",
    keyTakeaways: [
      "Student loans count in your debt-to-income ratio even when the payment is $0 or the loan is deferred, under most loan programs.",
      "Fannie Mae can use a documented $0 income-driven payment; Freddie Mac and USDA count 0.5% of the balance instead.",
      "VA can ignore a loan deferred at least 12 months past closing, but otherwise counts at least 5% of the balance divided by 12.",
      "On a $40,000 balance, the payment a lender counts ranges from $0 to $400 a month depending on the program and the loan's status.",
      "The SAVE plan ended in March 2026, and the new Repayment Assistance Plan has a $10 minimum payment.",
    ],
    sections: [
      {
        id: "why-it-matters",
        heading: "Why student loans matter to a mortgage lender",
        body: [
          "Lenders approve a mortgage mainly on your [[debt-to-income ratio|/glossary/debt-to-income]] (DTI): your monthly debt payments, including the new housing payment, divided by your gross monthly income. A student loan payment sits in that total like a car loan or a credit card minimum.",
          "The catch is that the payment a lender counts is not always the one you pay. If your credit report shows $0, because you are on an income-driven plan or the loan is deferred, most programs make the lender count a calculated payment anyway. That calculated payment can be the difference between approval and denial. Read [[DTI explained|/guides/debt-to-income-ratio-explained]] for the limits lenders use.",
        ],
      },
      {
        id: "rules-by-program",
        heading: "The rule each loan program uses",
        body: [
          {
            type: "table",
            caption: "Student loan payment counted in DTI, by program",
            columns: ["Program", "Credit report shows $0 (income-driven plan)", "Deferred or in forbearance", "Payment above $0"],
            rows: [
              ["Fannie Mae (most conventional loans)", "$0, if servicer documents confirm the actual payment is $0", "1% of the balance, or the fully amortizing payment from the loan terms", "The payment on the credit report or latest statement"],
              ["Freddie Mac (conventional loans)", "0.5% of the balance; more than $0 is always required", "0.5% of the balance if reported as $0", "The payment on the credit report, or another documented payment above $0"],
              ["VA", "The greater of 5% of the balance ÷ 12 or the reported payment; lower only with a recent servicer statement", "$0 if deferred at least 12 months past closing", "The reported payment, if above the 5% ÷ 12 figure"],
              ["USDA", "0.5% of the balance", "0.5% of the balance, regardless of payment status", "The reported or documented payment"],
            ],
            note: "Sources: Fannie Mae Selling Guide B3-6-05 (08/05/2026), Freddie Mac Guide 5401.2 (effective 08/05/2026), VA Lender's Handbook VAP 26-7 chapter 4, USDA HB-1-3555 chapter 11. Your lender applies the version in force on your application date.",
          },
          {
            type: "callout",
            tone: "info",
            title: "FHA loans",
            text: "FHA follows its own student loan rule in HUD Handbook 4000.1. We could not open the current handbook text to confirm it, so ask your lender how it will calculate your payment before you choose an [[FHA loan|/glossary/fha-loan]].",
          },
          "You rarely pick between Fannie Mae and Freddie Mac yourself: the lender decides where a [[conventional loan|/glossary/conventional-loan]] goes. If your report shows $0 on an income-driven plan, it is worth asking a lender whether it will underwrite to Fannie Mae's rule.",
        ],
      },
      {
        id: "worked-example",
        heading: "Worked example: a $40,000 student loan",
        body: [
          {
            type: "table",
            caption: "Monthly payment counted on a $40,000 balance",
            columns: ["Situation", "Fannie Mae", "Freddie Mac", "VA", "USDA"],
            rows: [
              ["$0 income-driven payment", "$0 (with documents)", "$200", "$166.67", "$200"],
              ["Deferred", "$400 (1%) or the amortizing payment", "$200", "$0 if deferred 12+ months past closing", "$200"],
              ["$250 payment on the credit report", "$250", "$250", "$250", "$250"],
            ],
            note: "0.5% of $40,000 is $200; 1% is $400; 5% ÷ 12 is $166.67.",
          },
          {
            type: "example",
            title: "Same buyer, $6,000 gross monthly income, $1,800 housing payment and $300 of other debt",
            rows: [
              { label: "Fannie Mae, $0 documented payment", value: "DTI 35.0%" },
              { label: "VA, 5% ÷ 12 rule", value: "DTI 37.8%" },
              { label: "Freddie Mac or USDA, 0.5% rule", value: "DTI 38.3%" },
              { label: "Fannie Mae, loan deferred (1%)", value: "DTI 41.7%" },
            ],
            text: "Nothing about the buyer changed, only the rule applied to one loan. Try your own numbers in the [[debt-to-income calculator|/calculators/debt-to-income-calculator]].",
          },
        ],
      },
      {
        id: "exclusions",
        heading: "When a student loan can be left out",
        body: [
          {
            type: "list",
            items: [
              "**Someone else pays it (Fannie Mae).** The payment can be excluded if another person has made it for the last 12 months, shown by their canceled checks or bank statements, and that person is not an interested party such as the seller.",
              "**Forgiveness is close (Freddie Mac).** The payment can be excluded if you are eligible or approved for forgiveness, cancellation or discharge and 10 or fewer payments remain, or the loan is deferred and the full balance will be forgiven when the deferment ends.",
              "**Long deferment (VA).** No payment is counted if you document a deferment lasting at least 12 months after closing.",
              "**USDA has no exclusion.** Loans paid by others or in a forgiveness program still count until you are released from liability.",
            ],
          },
        ],
      },
      {
        id: "2026-changes",
        heading: "What changed for borrowers in 2025 and 2026",
        body: [
          "The One Big Beautiful Bill Act, signed on July 4, 2025, rewrote federal repayment plans. According to Federal Student Aid, a court order ended the SAVE plan in March 2026, servicers began sending 90-day notices on July 1, 2026, and borrowers who do not choose are placed in the Standard or Tiered Standard plan. ICR and PAYE end no later than July 1, 2028.",
          "The new Repayment Assistance Plan (RAP) sets payments at 1% to 10% of adjusted gross income divided by 12, minus $50 per dependent, with a minimum of $10 a month.",
          {
            type: "callout",
            tone: "tip",
            title: "What a $10 minimum means for your DTI",
            text: "None of the agency guides mention RAP yet. Read as written, a payment above $0 is used as reported by Fannie Mae, Freddie Mac and USDA, so a small RAP payment can count for less than the 0.5% or 1% figures. VA still uses the greater of the reported payment or 5% ÷ 12 unless your servicer statement shows the lower terms. Confirm with your lender.",
          },
          "Estimate your payment under different plans in the [[student loan calculator|/calculators/student-loan-calculator]] and read [[repayment plans and forgiveness|/guides/student-loan-repayment-plans-and-forgiveness]].",
        ],
      },
      {
        id: "steps",
        heading: "How to prepare before you apply",
        body: [
          {
            type: "steps",
            items: [
              { title: "Check what your credit report shows", text: "Look at the monthly payment reported for each student loan. A wrong or missing figure can trigger the 0.5% or 1% calculation." },
              { title: "Get a current servicer statement", text: "It documents your actual payment and plan. VA requires one dated within 60 days of closing to use a payment below its 5% ÷ 12 figure." },
              { title: "Recertify early", text: "Freddie Mac uses the higher of your current payment or 0.5% of the balance if a recertification or payment change is due before your first mortgage payment." },
              { title: "Ask which rule the lender uses", text: "Get pre-approved with more than one lender and ask how each counts your student loans. See [[how much house you can afford|/guides/how-much-house-can-i-afford]]." },
              { title: "Consider paying off small balances", text: "A loan you can clear before applying removes its payment from DTI entirely, under every program." },
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: "Are student loans considered when applying for a mortgage?", a: "Yes. Lenders include a monthly student loan payment in your debt-to-income ratio. Under Freddie Mac and USDA rules even a $0 or deferred loan counts at 0.5% of the balance; Fannie Mae uses 1% for deferred loans." },
      { q: "Can I get a mortgage with a $0 income-driven student loan payment?", a: "Yes. Fannie Mae lets the lender use $0 if your servicer documents confirm the actual payment is $0. Freddie Mac and USDA count 0.5% of the balance, and VA the greater of 5% of the balance divided by 12 or the reported payment." },
      { q: "Do deferred student loans count toward DTI?", a: "Usually. Fannie Mae counts 1% of the balance or the fully amortizing payment, and Freddie Mac and USDA 0.5%. VA ignores the loan only if it is deferred at least 12 months beyond closing." },
      { q: "How much house can I afford with student loans?", a: "Subtract the student loan payment your lender will count, not necessarily the one you pay, from what your income allows. Our [[affordability calculator|/calculators/affordability-calculator]] lets you add it as a monthly debt." },
      { q: "Should I pay off student loans before buying a house?", a: "Paying off a small balance removes its payment from DTI under every program. For large balances, keeping cash for the down payment and reserves often helps more; compare both in the DTI calculator." },
      { q: "Do private student loans count the same way?", a: "Yes. The agency rules above apply to student loans generally, not only federal ones, so a private loan's reported payment, or the calculated figure if it shows $0, goes into DTI." },
    ],
    sources: [
      "Fannie Mae Selling Guide — B3-6-05, Monthly Debt Obligations (Student Loans), dated 08/05/2026",
      "Freddie Mac Single-Family Seller/Servicer Guide — Section 5401.2, Monthly debt payment-to-income (DTI) ratio, effective 08/05/2026",
      "U.S. Department of Veterans Affairs — Lender's Handbook VA Pamphlet 26-7, Chapter 4, Credit Underwriting (Topic 5)",
      "USDA Rural Development — HB-1-3555, Chapter 11, Ratio Analysis, section 11.2 B (revised 05-05-25)",
      "Federal Student Aid — Big updates to federal student loans (One Big Beautiful Bill Act)",
      "Federal Student Aid — SAVE plan court actions and Repayment Assistance Plan",
    ],
    calculators: ["debt-to-income-calculator", "affordability-calculator", "student-loan-calculator", "mortgage-calculator"],
    related: ["debt-to-income-ratio-explained", "how-much-house-can-i-afford", "student-loan-repayment-plans-and-forgiveness", "first-time-buyer-mortgage-guide"],
    terms: ["debt-to-income", "conventional-loan", "va-loan", "usda-loan", "fha-loan", "deferment", "forbearance", "pre-approval"],
  },  {
    slug: "what-is-a-bridge-loan",
    title: "What Is a Bridge Loan? How It Works, Costs and Alternatives",
    excerpt:
      "How a bridge loan lets you buy a new home before selling your current one, what it costs, how lenders count it in your debt-to-income ratio, which companies offer one, and the cheaper alternatives to compare first.",
    category: "Mortgages",
    keywords: [
      "what is a bridge loan",
      "bridge loan",
      "how does a bridge loan work",
      "bridge loan cost",
      "bridge loan for homes",
      "rocket mortgage bridge loan",
      "buy before you sell",
      "bridge loan vs heloc",
    ],
    readTime: "9 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-12-21",
    updated: "2026-12-21",
    keyTakeaways: [
      "A bridge loan borrows against the home you are selling to pay the down payment on the next one, and is repaid when the old home sells.",
      "Expect interest from day one plus upfront costs; Rocket Mortgage, for example, quotes 2% to 5% in closing costs and interest-only payments until the sale.",
      "Until you have a signed sales contract, Fannie Mae and Freddie Mac make lenders count both housing payments, and the bridge payment, in your DTI.",
      "Bridge loans of 12 months or less are exempt from several federal mortgage protections, including the ability-to-repay rule.",
      "Many big banks, including Chase, do not offer bridge loans; a HELOC opened before you list is often the cheaper alternative.",
    ],
    sections: [
      {
        id: "how-it-works",
        heading: "How a bridge loan works",
        body: [
          "A [[bridge loan|/glossary/bridge-loan]] is short-term financing secured by the home you already own. You use the money, usually for the down payment and closing costs, to buy the next home before the first one sells. When the sale closes, its proceeds pay off the bridge loan.",
          {
            type: "steps",
            items: [
              { title: "Check your equity", text: "The loan is sized from your current home's value minus what you owe. Lenders cap it as a share of value or of equity." },
              { title: "List or contract the current home", text: "Rocket Mortgage, for example, says the home typically must be listed for sale, or you need a listing agreement or guaranteed buyout." },
              { title: "Close on the new home", text: "The bridge money covers the down payment, and a regular mortgage covers the rest of the price." },
              { title: "Carry both homes for a while", text: "You pay the old mortgage, the new mortgage and the bridge loan's interest, unless the lender defers payments." },
              { title: "Sell and repay", text: "The sale proceeds pay off the bridge loan and the old mortgage. If the home does not sell in time, the principal is still due." },
            ],
          },
          "Federal HMDA rules describe exactly this pattern: a bridge or swing loan finances the down payment, and the borrower repays it with funds from selling the existing home.",
        ],
      },
      {
        id: "cost",
        heading: "What a bridge loan costs: worked example",
        body: [
          "No lender we checked publishes a bridge loan interest rate on its own pages, so the example below uses an illustrative rate. Ask for the rate, the fees and the payment schedule in writing before you commit.",
          {
            type: "example",
            title: "$150,000 bridge loan, interest-only at an illustrative 9%",
            rows: [
              { label: "Monthly interest", value: "$1,125" },
              { label: "Interest if the home sells in 4 months", value: "$4,500" },
              { label: "Interest if it takes 6 months", value: "$6,750" },
              { label: "Closing costs at 2% to 5%", value: "$3,000 to $7,500" },
              { label: "Total for a 6-month bridge", value: "$9,750 to $14,250" },
            ],
            text: "Interest-only payment = loan amount × annual rate ÷ 12. Every extra month the old home sits on the market adds another $1,125 here, on top of two mortgage payments.",
          },
          {
            type: "table",
            caption: "How much you can borrow under a 90% combined loan-to-value cap",
            columns: ["Current home value", "Owed on mortgage", "90% of value", "Maximum bridge loan"],
            rows: [
              ["$400,000", "$200,000", "$360,000", "$160,000"],
              ["$500,000", "$250,000", "$450,000", "$200,000"],
              ["$700,000", "$300,000", "$630,000", "$330,000"],
            ],
            note: "90% CLTV is the cap HomeLight states for its program; other providers use different limits, and the bridge amount also reduces the equity you have left after the sale.",
          },
        ],
      },
      {
        id: "dti",
        heading: "How lenders count a bridge loan when you apply for the new mortgage",
        body: [
          "The mortgage on the new home is usually a conventional loan underwritten to Fannie Mae or Freddie Mac rules, and both treat the bridge loan and your current home's payment as debts until the sale is secured.",
          {
            type: "table",
            caption: "Fannie Mae and Freddie Mac rules for a home pending sale",
            columns: ["Rule", "Fannie Mae", "Freddie Mac"],
            rows: [
              ["Bridge loan as down payment money", "Acceptable if not cross-collateralized against the new home; lender documents you can carry the new home, current home and bridge loan", "Eligible source of funds when secured by your real property"],
              ["Bridge loan payment in DTI", "Counted, unless there is a fully executed sales contract and financing contingencies are cleared", "Counted when there is a payment; a single-pay bridge loan with no monthly payment adds nothing"],
              ["Current home's payment in DTI", "Both current and new housing payments count, unless there is an executed sales contract and financing contingencies are cleared", "Can be excluded with an executed sales contract, plus proof the buyer's financing contingency is cleared if there is one"],
            ],
            note: "Sources: Fannie Mae Selling Guide B3-4.3-14, B3-6-05 (08/05/2026) and B3-6-06 (09/02/2026); Freddie Mac Guide 5501.3 (11/04/2026), 5401.2 (08/05/2026) and FAQs FA1814 and FA1838. VA's Buyer's Guide says the lender can disregard the current mortgage payment when the purchase depends on selling the current home.",
          },
          {
            type: "example",
            title: "Buyer with $15,000 gross monthly income and $500 of other debt",
            rows: [
              { label: "Before a sales contract: current home $2,400 + new home $3,900 + bridge interest $1,125", value: "DTI 52.8%" },
              { label: "Same buyer with a single-pay bridge loan (no monthly payment)", value: "DTI 45.3%" },
              { label: "After an executed sales contract with contingencies cleared", value: "DTI 29.3%" },
            ],
            text: "Getting the current home under contract before you apply for the new mortgage can change the approval completely. Run your own figures in the [[debt-to-income calculator|/calculators/debt-to-income-calculator]].",
          },
        ],
      },
      {
        id: "who-offers",
        heading: "Who offers bridge loans and buy-before-you-sell programs",
        body: [
          {
            type: "table",
            caption: "Programs described on each company's own website, December 21, 2026",
            columns: ["Company", "Product", "What its page states"],
            rows: [
              ["Rocket Mortgage", "Bridge loan", "$45,000 to $500,000; best for 740+ credit scores; interest-only payments until the home sells; 2% to 5% closing costs; only the interest payment counts in DTI"],
              ["Guaranteed Rate", "Rate Bridge", "Borrow up to 85% of your current home's equity; no payment due for 4 months"],
              ["HomeLight", "Buy Before You Sell", "Up to 90% CLTV and $2 million, 0% interest and no monthly payments; a program fee paid when the home sells"],
              ["Knock", "Knock Bridge Loan", "No interest for 6 months; Knock buys the home at an agreed price if unsold after 6 months; 2.25% fee for a purchase offer to remove the sale contingency"],
              ["Orchard", "Move First", "Interest-free equity advance repaid when the home sells; single-family homes in Orchard's markets"],
              ["Flyhomes", "Buy Before You Sell", "Bridge loan fees based on the loan amount; a guaranteed backup contract if the home has not sold after 180 days"],
            ],
            note: "Terms, states and fees change; read the full disclosures before applying. Chase states that it does not offer bridge loans in any state, and we found no bridge loan product from Bank of America, Wells Fargo, U.S. Bank, Navy Federal or PenFed.",
          },
        ],
      },
      {
        id: "protections",
        heading: "Fewer federal protections on short bridge loans",
        body: [
          "Regulation Z, which carries most federal mortgage rules, carves out bridge loans with a term of 12 months or less from several requirements:",
          {
            type: "list",
            items: [
              "**Ability to repay.** The lender does not have to follow the federal ability-to-repay underwriting rules (12 CFR 1026.43(a)(3)(ii)).",
              "**Higher-priced loan escrow and appraisal rules.** A short bridge loan is exempt from the mandatory escrow account and the special appraisal requirements (12 CFR 1026.35).",
              "**Balloon payments on high-cost loans.** The ban on balloon payments does not apply to a short bridge loan (12 CFR 1026.32(d)(1)(ii)(B)).",
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Plan for the home not selling",
            text: "Ask what happens at maturity: whether the loan can be extended, at what cost, and whether the lender can demand the full balance. Rocket Mortgage's own FAQ notes that the principal must be repaid even if the home has not sold.",
          },
        ],
      },
      {
        id: "alternatives",
        heading: "Alternatives to compare first",
        body: [
          {
            type: "table",
            caption: "Ways to buy before you sell",
            columns: ["Option", "How it works", "Main trade-off"],
            rows: [
              ["HELOC on your current home", "Open a line of credit against the home before you list it and draw the down payment", "Usually lower upfront cost, but it must be in place before you list; variable rate"],
              ["Home equity loan", "A fixed lump sum secured by the current home", "Fixed payments start right away and count in DTI"],
              ["Cash-out refinance", "Replace the current mortgage with a larger one", "Closing costs on the whole loan; makes little sense if you are about to sell"],
              ["Contingent offer", "Your purchase depends on selling your current home", "No extra borrowing, but sellers often prefer offers without contingencies"],
              ["Sell first, then rent", "Sell, move into a rental, then buy", "Two moves and rent, but no overlap of mortgages"],
              ["Buy-before-you-sell company", "A company advances equity or backs your sale with a guaranteed offer", "Program fees, often a percentage of the price, and market limits"],
            ],
          },
          "See how a line of credit is priced in [[what is a HELOC|/guides/what-is-a-heloc]] and the [[HELOC calculator|/calculators/heloc-calculator]], and check what the new payment does to your budget in [[how much house you can afford|/guides/how-much-house-can-i-afford]].",
          {
            type: "callout",
            tone: "tip",
            title: "When a bridge loan makes sense",
            text: "It fits buyers with plenty of equity, strong income and a home likely to sell quickly, in a market where a contingent offer would lose. If your income cannot carry both payments for six months or more, a contingent offer or selling first is safer.",
          },
        ],
      },
    ],
    faqs: [
      { q: "What is a bridge loan on a house?", a: "A short-term loan secured by your current home that pays the down payment and closing costs on your next home. It is repaid from the sale of the current home." },
      { q: "How much does a bridge loan cost?", a: "You pay interest from day one plus upfront fees. Rocket Mortgage quotes 2% to 5% in closing costs. On $150,000 at an illustrative 9%, interest-only payments are $1,125 a month, so a 6-month bridge costs roughly $9,750 to $14,250 in total." },
      { q: "How long does a bridge loan last?", a: "Usually months, not years. Fannie Mae sets no term limit, but federal exemptions apply only to bridge loans of 12 months or less, and providers such as Rocket Mortgage and Knock work around a 6-month window." },
      { q: "Does a bridge loan count in my debt-to-income ratio?", a: "Yes, under Fannie Mae and Freddie Mac rules, together with your current home's payment, until you have an executed sales contract with financing contingencies cleared. A single-pay bridge loan with no monthly payment adds nothing to DTI under Freddie Mac." },
      { q: "Does Rocket Mortgage offer bridge loans?", a: "Yes. Its page lists bridge loans of $45,000 to $500,000, best suited to credit scores of 740 or higher, with interest-only payments until the home sells and 2% to 5% closing costs." },
      { q: "Is a HELOC better than a bridge loan?", a: "Often, if you open it before listing the home: upfront costs are usually lower and you pay interest only on what you draw. A bridge loan can be the only option once the home is on the market." },
    ],
    sources: [
      "Fannie Mae Selling Guide — B3-4.3-14, Bridge/Swing Loans",
      "Fannie Mae Selling Guide — B3-6-05, Monthly Debt Obligations (08/05/2026), and B3-6-06, Qualifying Impact of Other Real Estate Owned (09/02/2026)",
      "Freddie Mac Single-Family Seller/Servicer Guide — 5401.2 (effective 08/05/2026), 5501.3 (effective 11/04/2026), FAQs FA1814 and FA1838",
      "U.S. Department of Veterans Affairs — VA Home Loan Guaranty Buyer's Guide (April 2022)",
      "Consumer Financial Protection Bureau — Regulation Z, 12 CFR 1026.32, 1026.35 and 1026.43, and Regulation C commentary 1003.3(c)(3)",
      "Rocket Mortgage, Guaranteed Rate, HomeLight, Knock, Orchard and Flyhomes — bridge loan and buy-before-you-sell product pages",
      "JPMorgan Chase — What is a bridge loan (edited July 21, 2026)",
    ],
    calculators: ["heloc-calculator", "debt-to-income-calculator", "affordability-calculator", "mortgage-calculator"],
    related: ["what-is-a-heloc", "how-much-house-can-i-afford", "first-time-buyer-mortgage-guide", "debt-to-income-ratio-explained"],
    terms: ["bridge-loan", "heloc", "home-equity-loan", "equity", "loan-to-value", "interest-only-loan", "debt-to-income"],
  },  {
    slug: "types-of-mortgage-loans",
    title: "Conventional, FHA, VA, USDA and Jumbo Loans Compared (2027 Limits)",
    seoTitle: "Types of Mortgage Loans: Conventional, FHA, VA and More",
    excerpt:
      "The five main mortgage types side by side: minimum down payment, credit score, DTI, mortgage insurance and who qualifies, with the 2027 conforming loan limit that separates conventional from jumbo loans.",
    category: "Mortgages",
    keywords: [
      "types of mortgage loans",
      "conventional loan",
      "what is a conventional loan",
      "conventional vs fha",
      "jumbo loans",
      "what is a va loan",
      "usda loan requirements",
      "conforming loan limit 2027",
    ],
    readTime: "9 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-12-21",
    updated: "2026-12-21",
    keyTakeaways: [
      "Conventional loans follow Fannie Mae and Freddie Mac rules; they need as little as 3% down and private mortgage insurance above 80% loan-to-value.",
      "The 2027 conforming loan limit is $855,400 in most of the country and up to $1,283,100 in high-cost areas; anything larger is a jumbo loan.",
      "FHA loans allow 3.5% down with a credit score of 580 or more, or 10% down with 500 to 579.",
      "VA loans need no down payment and no monthly mortgage insurance, but most borrowers pay a one-time funding fee of 1.25% to 3.3%.",
      "USDA guaranteed loans need no down payment but are limited to rural areas and moderate-income households.",
    ],
    sections: [
      {
        id: "at-a-glance",
        heading: "The main mortgage types at a glance",
        body: [
          {
            type: "table",
            caption: "Core rules by loan type",
            columns: ["Loan type", "Minimum down payment", "Credit score", "Mortgage insurance", "Who it suits"],
            rows: [
              ["Conventional (conforming)", "3% (97% LTV) for first-time buyers or HomeReady / Home Possible; 5% otherwise", "620 for manually underwritten fixed-rate loans; no set minimum in Fannie Mae's automated system", "Private mortgage insurance above 80% LTV, removable later", "Good credit and steady income"],
              ["Jumbo", "Set by each lender", "Set by each lender", "Set by each lender", "Loans above the conforming limit"],
              ["FHA", "3.5% with a 580+ score; 10% with 500–579", "500 minimum", "Upfront and annual premium, often for the life of the loan", "Lower scores or small savings"],
              ["VA", "None", "No VA minimum; lenders set their own", "None monthly; one-time funding fee unless exempt", "Veterans, service members and eligible surviving spouses"],
              ["USDA guaranteed", "None", "Lender and USDA underwriting", "Upfront guarantee fee and annual fee", "Moderate incomes in USDA-designated rural areas"],
            ],
            note: "Sources: Fannie Mae Selling Guide B3-5.1-01 (11/04/2026), B2-1.3-01, B5-6-01 and B7-1-01; Freddie Mac Home Possible; FHA risk-management rule (Federal Register, 2010); VA funding fee page (updated December 7, 2026); 7 CFR part 3555.",
          },
          "Lenders can be stricter than these program minimums, a practice called overlays, so the score or down payment one lender requires can differ from another's.",
        ],
      },
      {
        id: "conventional",
        heading: "Conventional loans",
        body: [
          "A [[conventional loan|/glossary/conventional-loan]] is any mortgage not insured or guaranteed by a government agency. Most are \"conforming\": they meet Fannie Mae or Freddie Mac standards so the lender can sell them, which keeps rates competitive.",
          {
            type: "list",
            items: [
              "**Down payment.** Fannie Mae allows 97% loan-to-value (3% down) on a fixed-rate, one-unit home when at least one borrower is a first-time buyer. HomeReady (Fannie Mae) and Home Possible (Freddie Mac) also allow 3% down for borrowers earning up to 80% of the area median income.",
              "**Credit score.** Fannie Mae's guide sets 620 for manually underwritten fixed-rate loans and 640 for ARMs; for loans run through its Desktop Underwriter system, a minimum score \"is not required\" and the system weighs overall risk instead.",
              "**DTI.** Up to 36% when manually underwritten, 45% with strong credit and reserves, and 50% through Desktop Underwriter.",
              "**Mortgage insurance.** Required when the loan is more than 80% of the home's value, and it can be cancelled later. See [[how to get rid of PMI|/guides/how-to-get-rid-of-pmi]].",
            ],
          },
          {
            type: "callout",
            tone: "tip",
            title: "Usually cheapest for strong borrowers",
            text: "With a good score and 20% down, a conventional loan carries no mortgage insurance at all, which is often why it beats an FHA loan on total cost. Compare both in the [[mortgage calculator|/calculators/mortgage-calculator]] and [[PMI calculator|/calculators/pmi-calculator]].",
          },
        ],
      },
      {
        id: "jumbo",
        heading: "Jumbo loans and the 2027 conforming limit",
        body: [
          "Fannie Mae and Freddie Mac can only buy loans up to the conforming loan limit set each year by the FHFA. Loans above it are [[jumbo loans|/glossary/jumbo-loan]], and each lender sets its own rules for them.",
          {
            type: "table",
            caption: "2027 conforming loan limits for one-unit homes (FHFA)",
            columns: ["Area", "2027 limit"],
            rows: [
              ["Most of the United States (baseline)", "$855,400 (up $22,650 from 2026)"],
              ["High-cost area ceiling", "$1,283,100 (150% of the baseline)"],
              ["Alaska, Hawaii, Guam and the U.S. Virgin Islands (baseline)", "$1,283,100"],
              ["Alaska, Hawaii, Guam and the U.S. Virgin Islands (ceiling)", "$1,924,650"],
            ],
            note: "The limits apply to loans Fannie Mae and Freddie Mac acquire in 2027. Counties between the baseline and the ceiling have their own limit on FHFA's conforming loan limit map.",
          },
          {
            type: "example",
            title: "$1,000,000 home in a county at the $855,400 baseline",
            rows: [
              { label: "20% down ($200,000)", value: "$800,000 loan: conforming" },
              { label: "10% down ($100,000)", value: "$900,000 loan: jumbo, $44,600 over the limit" },
              { label: "Down payment needed to stay conforming", value: "$144,600 (14.46%)" },
            ],
            text: "A slightly bigger down payment can move a loan from jumbo to conforming. Some buyers instead pair a conforming first mortgage with a second loan for the gap.",
          },
        ],
      },
      {
        id: "fha",
        heading: "FHA loans",
        body: [
          "An [[FHA loan|/glossary/fha-loan]] is made by a private lender and insured by the Federal Housing Administration. That insurance lets lenders accept lower credit scores and smaller down payments.",
          {
            type: "table",
            caption: "FHA down payment by credit score",
            columns: ["Credit score", "Maximum loan-to-value", "Minimum down payment"],
            rows: [
              ["580 or higher", "96.5%", "3.5%"],
              ["500 to 579", "90%", "10%"],
              ["Below 500", "Not eligible", "—"],
            ],
            note: "Federal Housing Administration risk-management rule, Federal Register, September 3, 2010.",
          },
          "The trade-off is mortgage insurance: FHA charges an upfront premium plus an annual premium, and with less than 10% down the annual premium lasts for the life of the loan. Our [[PMI guide|/guides/how-to-get-rid-of-pmi]] covers how FHA premiums differ, and the [[FHA loan calculator|/calculators/fha-loan-calculator]] includes them in the payment.",
          {
            type: "callout",
            tone: "info",
            title: "FHA loan limits",
            text: "FHA sets its own county-by-county loan limits, which are lower than the conforming limit in most counties. Check the limit for your county with your lender or HUD's FHA loan limit lookup before you shop.",
          },
        ],
      },
      {
        id: "va",
        heading: "VA loans",
        body: [
          "A [[VA loan|/glossary/va-loan]] is guaranteed by the Department of Veterans Affairs for eligible veterans, service members and surviving spouses. VA says the program \"doesn't require down payments or monthly mortgage insurance\", and with full entitlement there is no VA loan limit as long as you can afford the loan and the appraisal supports the price.",
          {
            type: "table",
            caption: "VA funding fee on a purchase loan (effective April 7, 2023)",
            columns: ["Down payment", "First use", "After first use"],
            rows: [
              ["Less than 5%", "2.15%", "3.3%"],
              ["5% or more", "1.5%", "1.5%"],
              ["10% or more", "1.25%", "1.25%"],
            ],
            note: "Source: VA, funding fee and closing costs (last updated December 7, 2026).",
          },
          "On a $400,000 home bought with no down payment on first use, the funding fee is $8,600. Veterans receiving VA compensation for a service-connected disability, surviving spouses receiving Dependency and Indemnity Compensation and active-duty Purple Heart recipients are among those exempt. Estimate a payment in the [[VA loan calculator|/calculators/va-loan-calculator]].",
        ],
      },
      {
        id: "usda",
        heading: "USDA guaranteed loans",
        body: [
          "USDA's Section 502 Guaranteed loan lets the loan equal the home's market value plus the upfront guarantee fee, so no down payment is required. Two limits decide who qualifies:",
          {
            type: "list",
            items: [
              "**Location.** USDA only guarantees loans in areas Rural Development designates as rural, which include many small towns and outer suburbs.",
              "**Income.** Household adjusted income must not exceed USDA's moderate-income limit for the area.",
            ],
          },
          "Instead of private mortgage insurance, the loan carries an upfront guarantee fee and an annual fee. Federal rules cap them at 3.5% and 0.5% of the loan; USDA sets the current rates below those caps. Read more under [[USDA loan|/glossary/usda-loan]].",
        ],
      },
      {
        id: "choose",
        heading: "How to choose",
        body: [
          {
            type: "steps",
            items: [
              { title: "Check VA and USDA eligibility first", text: "If you qualify, no down payment and no monthly mortgage insurance are hard to beat." },
              { title: "Compare conventional and FHA with your real score", text: "With 620 or more and a few percent down, price both: FHA's insurance often lasts longer, while conventional PMI depends heavily on your score." },
              { title: "Check the loan amount against your county limit", text: "Above the conforming limit you are in jumbo territory, where rules and pricing vary by lender." },
              { title: "Get Loan Estimates from several lenders", text: "Compare rate, points, mortgage insurance and closing costs on the same loan type and amount." },
            ],
          },
          "Work out the price range that fits your income first in [[how much house can I afford|/guides/how-much-house-can-i-afford]], and see every step in the [[first-time buyer mortgage guide|/guides/first-time-buyer-mortgage-guide]].",
        ],
      },
    ],
    faqs: [
      { q: "What is a conventional loan?", a: "A mortgage not insured or guaranteed by a government agency. Most follow Fannie Mae or Freddie Mac rules, allow as little as 3% down for eligible borrowers and require private mortgage insurance above 80% loan-to-value." },
      { q: "What is the conforming loan limit for 2027?", a: "$855,400 for a one-unit home in most of the United States and up to $1,283,100 in high-cost areas, according to the FHFA. In Alaska, Hawaii, Guam and the U.S. Virgin Islands the baseline is $1,283,100." },
      { q: "What is a jumbo loan?", a: "A mortgage larger than the conforming loan limit, so Fannie Mae and Freddie Mac cannot buy it. Each lender sets its own down payment, credit score and reserve requirements." },
      { q: "Is FHA or conventional better?", a: "FHA accepts lower scores and 3.5% down, but its mortgage insurance often lasts for the life of the loan. Borrowers with good credit usually pay less overall with a conventional loan, especially with 20% down." },
      { q: "Do VA loans have a down payment?", a: "No. VA does not require a down payment or monthly mortgage insurance. Most borrowers pay a one-time funding fee of 1.25% to 3.3% of the loan, unless exempt." },
      { q: "Who qualifies for a USDA loan?", a: "Households under USDA's moderate-income limit buying in an area Rural Development designates as rural. No down payment is required." },
    ],
    sources: [
      "Fannie Mae Selling Guide — B3-5.1-01 General Requirements for Credit Scores (11/04/2026), B3-6-02 Debt-to-Income Ratios, B2-1.3-01 Purchase Transactions, B5-6-01 HomeReady, B7-1-01 Provision of Mortgage Insurance",
      "Freddie Mac — Home Possible mortgage",
      "Federal Housing Finance Agency — FHFA Announces Conforming Loan Limit for 2027 (November 24, 2026) and Conforming Loan Limit data page",
      "Federal Register — Federal Housing Administration Risk Management Initiatives: New Loan-to-Value and Credit Score Requirements (September 3, 2010)",
      "U.S. Department of Veterans Affairs — VA funding fee and loan closing costs (updated December 7, 2026); VA home loan limits",
      "Code of Federal Regulations — 7 CFR part 3555, Guaranteed Rural Housing Program",
      "Consumer Financial Protection Bureau — Explore loan options",
    ],
    calculators: ["mortgage-calculator", "fha-loan-calculator", "va-loan-calculator", "pmi-calculator"],
    related: ["first-time-buyer-mortgage-guide", "how-to-get-rid-of-pmi", "how-much-house-can-i-afford", "student-loans-and-mortgage-approval"],
    terms: ["conventional-loan", "jumbo-loan", "fha-loan", "va-loan", "usda-loan", "pmi", "loan-to-value", "down-payment"],
  },  {
    slug: "personal-line-of-credit",
    title: "Personal Line of Credit: How It Works, Rates and Where to Get One",
    excerpt:
      "How a personal line of credit works, what interest and minimum payments really cost on a $10,000 balance, current rates and terms from U.S. Bank, KeyBank, Huntington, Regions and Navy Federal, and when a personal loan or HELOC is the better choice.",
    category: "Loans",
    keywords: [
      "personal line of credit",
      "how does a line of credit work",
      "line of credit vs personal loan",
      "secured line of credit",
      "unsecured line of credit",
      "getting a line of credit",
      "line of credit for bad credit",
      "overdraft line of credit",
    ],
    readTime: "8 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-12-21",
    updated: "2026-12-21",
    keyTakeaways: [
      "A personal line of credit lets you borrow up to a limit, repay and borrow again; you pay interest only on what you have drawn.",
      "Rates are usually variable and tied to the prime rate; current published ranges run from about 8% to 22% APR for borrowers who qualify.",
      "Most banks require a checking or savings account with them, and the lowest rates need scores of 760 to 800.",
      "Low minimum payments stretch the debt: $10,000 at 15% takes 79 months and about $5,790 in interest at $200 a month.",
      "Savings-secured lines and overdraft lines exist for smaller amounts or thinner credit, and many big banks, including Bank of America, do not offer an unsecured personal line.",
    ],
    sections: [
      {
        id: "how-it-works",
        heading: "How a personal line of credit works",
        body: [
          "A [[line of credit|/glossary/line-of-credit]] is [[revolving credit|/glossary/revolving-credit]]: the lender approves a limit, you draw what you need, and as you repay, that credit becomes available again. The CFPB describes it as \"a loan that you access from time to time.\" Unlike a [[HELOC|/glossary/heloc]], a personal line is usually unsecured.",
          {
            type: "table",
            caption: "Line of credit, personal loan and credit card compared",
            columns: ["", "Personal line of credit", "Personal loan", "Credit card"],
            rows: [
              ["How you get the money", "Draw any amount up to the limit, when you need it", "One lump sum at the start", "Purchases and cash advances"],
              ["Interest", "Only on the drawn balance, usually variable", "On the full amount from day one, usually fixed", "On balances not paid in full, variable"],
              ["Payments", "Minimum based on the balance", "Fixed payment until paid off", "Minimum based on the balance"],
              ["Best for", "Uneven or uncertain costs over time", "A known one-time expense", "Everyday spending paid in full"],
            ],
          },
          "Banks fund a draw by transfer to your checking account, by access checks, in online banking or, at some banks, with a card. Many lines can also be linked to checking as overdraft protection.",
        ],
      },
      {
        id: "where-to-get-one",
        heading: "Where to get a personal line of credit",
        body: [
          {
            type: "table",
            caption: "Unsecured personal lines of credit, from each lender's own page (checked December 21, 2026)",
            columns: ["Lender", "APR (variable)", "Line amount", "Annual fee", "Key requirements"],
            rows: [
              ["U.S. Bank", "11.25%–21.25% as of December 11, 2026", "Up to $25,000", "$0", "U.S. Bank personal checking account; FICO 680+ for quick funding; lowest rate for scores of 800+"],
              ["KeyBank Preferred Credit Line", "From 13.00% as of December 21, 2026 (ZIP 44114)", "$500–$25,000", "$0", "Live in one of 15 states; lowest rate needs FICO 780+; minimum payment 1/120 of the balance or $50"],
              ["Huntington Premier Unsecured Line", "8.00%–18.00% as of September 22, 2026, capped at 18%", "$10,000–$100,000", "$50", "Minimum FICO 760; home ownership verification above $20,000; select states"],
              ["Regions Preferred Line of Credit", "Prime + 4.00% to Prime + 22.50%", "$500–$50,000", "$50", "Regions deposit account open at least 6 months; minimum payment 3% or $50"],
            ],
            note: "Rates and terms change; confirm on the lender's page before applying. We did not find an unsecured consumer personal line of credit on the current pages of Bank of America, Wells Fargo, TD Bank, Truist or Alliant.",
          },
          {
            type: "callout",
            tone: "info",
            title: "You usually need to bank there first",
            text: "U.S. Bank, Regions and Navy Federal tie their lines to an account at the bank or credit union, and the CFPB notes that lenders often require a checking account at the same institution. Check this before you apply elsewhere.",
          },
        ],
      },
      {
        id: "cost",
        heading: "What a line of credit costs: $10,000 at 15%",
        body: [
          "Interest accrues daily on the drawn balance. U.S. Bank, for example, says interest \"only accrues on the money you borrow\". On $10,000 at 15% APR, that is about $125 a month in interest. How fast you pay it down decides the total cost.",
          {
            type: "table",
            caption: "Paying off $10,000 at 15% APR",
            columns: ["Monthly payment", "Months to pay off", "Total interest"],
            rows: [
              ["$200", "79", "$5,791"],
              ["$300", "44", "$3,017"],
              ["$400", "31", "$2,065"],
              ["36-month personal loan at the same 15%: $346.65", "36", "$2,480"],
            ],
            note: "Fixed rate assumed for comparison; a variable rate moves with the prime rate.",
          },
          {
            type: "formula",
            expression: "Monthly interest ≈ drawn balance × APR ÷ 12",
            legend: [
              { symbol: "Drawn balance", meaning: "Only the amount you have borrowed, not the full limit" },
              { symbol: "APR", meaning: "The current variable rate, usually the prime rate plus a margin" },
            ],
          },
          "A minimum of 2% or 3% of the balance feels light but keeps the debt alive for years. Try your own numbers in the [[credit card payoff calculator|/calculators/credit-card-payoff-calculator]], which works the same way for any revolving balance, or price a fixed loan in the [[personal loan calculator|/calculators/personal-loan-calculator]].",
        ],
      },
      {
        id: "secured-and-overdraft",
        heading: "Secured and overdraft lines of credit",
        body: [
          {
            type: "list",
            items: [
              "**Savings-secured line.** Regions' Savings Secured Line of Credit lets you borrow up to 100% of the money in a Regions savings or money market account (up to $100,000) at Prime + 2.00% to Prime + 3.00%, with a minimum payment of 5% or $10. Because your savings back it, it can suit thin or damaged credit.",
              "**Overdraft line.** Navy Federal's Checking Line of Credit covers checking overdrafts at 13.9% to 17.9% APR, generally with a $500 limit (up to $5,000 for active duty), and a minimum payment of 2% or $20. Citi's Checking Plus is a similar variable-rate line for Regular Checking customers.",
              "**Small-dollar options.** Some banks offer short installment loans to checking customers instead, such as U.S. Bank's Simple Loan, which is repaid in three monthly payments.",
            ],
          },
          "The CFPB notes that with an overdraft line \"you pay interest on the amount you borrowed\" and may pay a fee each time the line is used. Linking a savings account for overdraft transfers is often cheaper.",
          {
            type: "callout",
            tone: "warning",
            title: "Fewer card-style protections",
            text: "Federal rules treat an overdraft line accessed by a debit card or account number differently from a credit card account, and the minimum-payment warning box on statements is required only for credit card accounts. Read the line's agreement for its rate changes, fees and grace period. Citi's Checking Plus, for example, charges interest from the transaction date.",
          },
        ],
      },
      {
        id: "how-to-get",
        heading: "How to get a line of credit",
        body: [
          {
            type: "steps",
            items: [
              { title: "Check your credit", text: "Published minimums run from FICO 680 at U.S. Bank to 760 at Huntington, and the best rates need 780 to 800. See [[how to build a credit score|/guides/how-to-build-credit-score]]." },
              { title: "Start with your own bank or credit union", text: "Most lines require an existing deposit account, sometimes open for months, and some are offered only in certain states." },
              { title: "Compare more than the rate", text: "The CFPB suggests comparing the APR, how it can change, fees to draw, annual fees and late fees." },
              { title: "Plan the payoff", text: "Decide on a payment above the minimum before you draw, and keep the balance well below the limit to protect your [[credit utilization|/glossary/credit-utilization]]." },
            ],
          },
          "If you need one fixed amount, a personal loan usually costs less and ends on a set date; compare offers in [[best personal loans|/best-loans/personal-loans]]. Homeowners borrowing larger amounts can compare a [[HELOC|/guides/what-is-a-heloc]], which is secured by the home.",
        ],
      },
    ],
    faqs: [
      { q: "How does a personal line of credit work?", a: "The lender approves a credit limit. You draw money as needed, pay interest only on what you have drawn, and the amount you repay becomes available to borrow again." },
      { q: "What is the interest rate on a personal line of credit?", a: "Usually variable, based on the prime rate plus a margin. Published ranges on December 21, 2026 included 11.25% to 21.25% at U.S. Bank and 8.00% to 18.00% at Huntington, with the lowest rates reserved for top credit scores." },
      { q: "Is a line of credit better than a personal loan?", a: "A line suits costs that arrive over time or are uncertain. For a single known amount, a personal loan's fixed payment and end date usually cost less: $10,000 at 15% costs about $2,480 in interest over 36 months, versus about $5,790 paying $200 a month on a line." },
      { q: "Can I get a line of credit with bad credit?", a: "Unsecured lines generally need good credit; published minimums start around FICO 680. A savings-secured line, such as Regions' Savings Secured Line of Credit, uses your deposits as collateral and can be easier to get." },
      { q: "Which banks offer personal lines of credit?", a: "Among the banks we checked, U.S. Bank, KeyBank, Huntington and Regions publish unsecured personal lines, and Navy Federal and Citi offer overdraft lines. Bank of America, Wells Fargo, TD Bank and Truist did not list one." },
      { q: "Does a line of credit hurt your credit score?", a: "Applying usually triggers a hard inquiry, and a high balance relative to the limit raises your credit utilization. Paying on time and keeping the balance low helps your score." },
    ],
    sources: [
      "Consumer Financial Protection Bureau — What is a personal line of credit? and What should I look for when shopping for a personal line of credit?",
      "Consumer Financial Protection Bureau — Know your overdraft options",
      "Regulation Z — 12 CFR 1026.2(a)(15) and (a)(20), 1026.7",
      "U.S. Bank — Personal line of credit, Reserve Line and Simple Loan pages",
      "KeyBank — Preferred Credit Line (rates as of 12/21/2026)",
      "Huntington — Premier Unsecured Line of Credit (rates as of September 22, 2026)",
      "Regions — Preferred Line of Credit and Savings Secured Line of Credit",
      "Navy Federal Credit Union — Checking protection and Checking Line of Credit agreement",
      "Citi — Checking Plus (variable rate) agreement",
    ],
    calculators: ["personal-loan-calculator", "credit-card-payoff-calculator", "loan-comparison-calculator", "heloc-calculator"],
    related: ["how-to-get-a-personal-loan", "what-is-a-heloc", "debt-consolidation-loan-guide", "credit-card-interest-explained"],
    terms: ["line-of-credit", "revolving-credit", "variable-rate", "prime-rate", "apr", "credit-utilization", "personal-loan", "heloc"],
  },
  {
    slug: "trump-accounts",
    title: "Trump Accounts: How to Claim, $1,000 and SpaceX Shares",
    excerpt:
      "What Trump Accounts are, which children qualify, how to claim the account, who gets the $1,000, the Dell $250 and the SpaceX shares, and how the money is taxed and withdrawn at 18.",
    category: "Fundamentals",
    keywords: [
      "trump accounts",
      "trump account",
      "how to claim trump account",
      "trump accounts spacex shares",
      "trump account $1,000",
      "form 4547",
      "530A account",
      "trump account vs 529",
      "trump account withdrawal rules",
    ],
    readTime: "9 min",
    author: "editorial-team",
    reviewer: "editorial-team",
    published: "2026-12-22",
    updated: "2026-12-22",
    keyTakeaways: [
      "A Trump Account is a type of traditional IRA for a child under 18 with a valid Social Security number. Treasury has opened more than 70 million, but a parent or guardian must claim each one.",
      "Claiming is done in the official Trump Accounts app or at TrumpAccounts.gov. As of December 22, 2026, more than 10 million accounts had been claimed.",
      "The $1,000 from the government is only for U.S. citizens born from January 1, 2025 through December 31, 2028, and you have to request it.",
      "Two donated SpaceX shares reached claimed accounts on December 21, 2026. Children born by December 31, 2026 can still get them if the account is claimed by December 2028.",
      "The money is generally locked until January 1 of the year the child turns 18. After that, traditional IRA tax rules apply.",
    ],
    sections: [
      {
        id: "what-happened",
        heading: "What happened this week",
        body: [
          "On December 21, 2026, two shares of SpaceX stock, one given by the company and one by Elon Musk, were deposited into [[more than 9 million claimed Trump Accounts|https://trumpaccounts.gov/news/trump-accounts-receive-spacex-shares-from-elon-musk]]. The stock traded at just over $150 that day, so the pair was worth a little over $300, according to the [[Associated Press report published by NPR|https://www.npr.org/2026/12/22/nx-s1-6088651/spacex-shares-children]].",
          "A day later the program said [[more than 10 million accounts had been claimed|https://trumpaccounts.gov/news/10-million-trump-accounts-claimed/]], including one million in a single day. That still leaves most of the 70 million accounts unclaimed. The White House said over 30 million accounts already hold money, [[NBC News reported|https://www.nbcnews.com/politics/trump-administration/trump-boosts-child-investment-accounts-parental-sign-ups-lag-rcna615796]].",
        ],
      },
      {
        id: "what-is-it",
        heading: "What is a Trump Account?",
        body: [
          "It is an individual retirement account (IRA) owned by a child, created by the 2025 tax law and found in [[section 530A of the tax code|https://www.law.cornell.edu/uscode/text/26/530A]]. Special rules apply during the \"growth period\", which ends on December 31 of the year before the child turns 18: who can contribute, what the money can be invested in, and when it can come out.",
          {
            type: "table",
            caption: "Trump Accounts at a glance",
            columns: ["Rule", "How it works"],
            rows: [
              ["Who can have one", "A child with a valid Social Security number who will not turn 18 by the end of the year the account is set up"],
              ["Who opens it", "Treasury has enrolled eligible children automatically since October 1, 2026; a parent or guardian must then claim it"],
              ["Yearly contribution limit", "$5,000 per child from family, friends and employers combined, adjusted for inflation after 2027"],
              ["Not counted in the limit", "The $1,000 from the government and gifts from charities, states and tribal governments"],
              ["Investments", "Low-cost funds that track a broad U.S. stock index, plus donated stock under special rules"],
              ["Earliest withdrawal", "January 1 of the year the child turns 18, with few exceptions"],
            ],
            note: "Sources: IRS Trump Accounts page and Form 4547 instructions; 26 U.S. Code § 530A.",
          },
        ],
      },
      {
        id: "how-to-claim",
        heading: "How to claim a Trump Account",
        body: [
          "If Treasury already opened the account, you do not need to file a form to open it. You do need to claim it before you can manage it or let anyone add money.",
          {
            type: "steps",
            items: [
              { title: "Gather the details", text: "You need your own identifying information and your child's legal name, Social Security number and date of birth. They must match Social Security Administration records." },
              { title: "Use the official app or website", text: "Download the Trump Accounts app from the Apple App Store or Google Play using the links on the [[IRS Trump Accounts page|https://www.irs.gov/trumpaccounts]], or start at [[TrumpAccounts.gov|https://trumpaccounts.gov/]]." },
              { title: "Verify and activate", text: "Confirm your identity and your authority to manage the child's account, review the child's details and accept the account terms." },
              { title: "Request the $1,000 if your child qualifies", text: "It is a separate election on Form 4547, even when the account was opened automatically. You can submit it in the app, on the website or through your IRS online account." },
            ],
          },
          "For help, the official phone number is 866-USA-4547. If you receive IRS Notice CP318, follow its instructions to complete or fix the election; the IRS says its phone representatives cannot correct it for you.",
          {
            type: "callout",
            tone: "warning",
            title: "Watch for fake messages",
            text: "Treasury says its first activation emails come only from no-reply@TrumpAccounts.Treasury.gov, and that it will never ask for passwords or one-time codes by email, text or phone. Type the website address yourself instead of following a link in a message.",
          },
        ],
      },
      {
        id: "free-money",
        heading: "Who gets the $1,000, the $250 and the SpaceX shares",
        body: [
          "The gifts have different rules, and one child can qualify for more than one of them.",
          {
            type: "table",
            caption: "Main government and donor contributions (checked December 22, 2026)",
            columns: ["Contribution", "Who qualifies", "What to do"],
            rows: [
              ["$1,000 from the U.S. government", "U.S. citizens born January 1, 2025 through December 31, 2028, with a valid Social Security number", "Claim the account and request it on Form 4547"],
              ["Two SpaceX shares (SpaceX and Elon Musk)", "Children born by December 31, 2026", "Claim by December 2028; the shares must be deposited before the year the child turns 18"],
              ["$250 from Michael and Susan Dell", "Children born 2016 through 2024 in qualifying ZIP codes", "[[Check the ZIP code with Invest America|https://investamerica.org/check-dell-250-eligibility/]], then claim the account to see the balance"],
              ["One SpaceX share (Gwynne and Robert Shotwell)", "About two million children ages 11 to 17 in areas with lower household incomes", "First deposits were made December 14, 2026; claim the account to see them"],
            ],
            note: "For the Dell gift, Invest America lists a final cutoff of $117,300 in median family income for the ZIP code. Some news reports still show the original $150,000.",
          },
          {
            type: "callout",
            tone: "warning",
            title: "Is your child 17? Check the calendar",
            text: "The SpaceX shares must be deposited before the year the child turns 18. For a child born in 2009, who turns 18 in 2027, that means by December 31, 2026. We found no published processing time, so a last-minute claim may not make it.",
          },
        ],
      },
      {
        id: "contributions-and-investments",
        heading: "Adding money and how it is invested",
        body: [
          "Once the account is claimed, parents, relatives, friends and employers can add up to $5,000 a year in total. Three points are easy to miss:",
          {
            type: "list",
            items: [
              "**No deduction for families.** Money you add yourself is after-tax. You cannot deduct it.",
              "**Employer money has its own cap.** An employer can contribute up to $2,500 a year per employee that is left out of the employee's taxable income. It counts toward the child's $5,000.",
              "**The limit follows the calendar year.** Unlike a regular IRA, there is no extra time until the April tax deadline. The official site says bank (ACH) transfers take several days to appear.",
            ],
          },
          "Cash goes into the [[State Street SPDR Portfolio S&P 500 ETF (SPYM)|https://home.treasury.gov/news/press-releases/sb0551]] by default. Treasury has named four more index funds that parents will be able to choose. By law, these funds cannot use borrowed money or charge more than 0.1% a year.",
          "Donated shares work differently. Under [[temporary regulations issued September 30, 2026|https://www.govinfo.gov/content/pkg/FR-2026-09-30/html/2026-20026.htm]], they generally cannot be sold for five years or until the growth period ends, whichever comes first. The same rules acknowledge that holding a single company's stock adds risk. The shares can lose value, and you cannot sell early to limit a loss.",
        ],
      },
      {
        id: "growth",
        heading: "How much could it grow by age 18?",
        body: [
          {
            type: "table",
            caption: "Value after 18 years, starting with the $1,000 government contribution",
            columns: ["You add", "Total put in", "At 4% a year", "At 7% a year"],
            rows: [
              ["Nothing", "$1,000", "$2,052", "$3,513"],
              ["$25 a month", "$6,400", "$9,942", "$14,281"],
              ["$100 a month", "$22,600", "$33,611", "$46,585"],
            ],
            note: "Our calculation, with monthly compounding and a constant return, before taxes and inflation. Stock returns are not constant or guaranteed.",
          },
          "Test other amounts in the [[compound interest calculator|/calculators/compound-interest-calculator]].",
        ],
      },
      {
        id: "withdrawals-and-taxes",
        heading: "Withdrawals and taxes at 18",
        body: [
          "Before the year the child turns 18, money can leave only in narrow cases: a transfer of the whole balance to another Trump Account, a transfer of the whole balance to an ABLE account in the year the child turns 17, the return of excess contributions, or the child's death. There is no hardship withdrawal among those exceptions.",
          "From January 1 of the year the child turns 18, most traditional IRA rules apply:",
          {
            type: "list",
            items: [
              "**What is taxed.** Growth, the $1,000, charity gifts and tax-free employer money are taxed as ordinary income when withdrawn. Money the family added after tax is not taxed again.",
              "**How it comes out.** Under IRA rules, each withdrawal is normally part taxable and part tax-free. You cannot choose to take only the after-tax money first.",
              "**The 10% additional tax.** It can apply to withdrawals before age 59½. Exceptions include higher education costs and a first home purchase, but regular income tax is still due on the taxable part.",
            ],
          },
          "The account belongs to the child, who takes control at 18. Parents cannot take the money back or decide how it is spent after that.",
        ],
      },
      {
        id: "compare",
        heading: "Trump Account vs. 529 plan vs. custodial Roth IRA",
        body: [
          {
            type: "table",
            caption: "Three ways to save for a child",
            columns: ["", "Trump Account", "529 plan", "Custodial Roth IRA"],
            rows: [
              ["Child needs earned income", "No", "No", "Yes"],
              ["Government or donor gifts", "Yes, if eligible", "Not these gifts", "Not these gifts"],
              ["Best tax result", "Growth is tax-deferred, then taxed as income", "Tax-free for qualified education costs", "Tax-free in retirement if the rules are met"],
              ["Access before 18", "Generally none", "Any time; earnings are taxed and penalized if not used for qualified costs", "Contributions any time"],
            ],
          },
          "Claiming the account costs nothing and does not require you to add your own money, so the decision to claim is separate from the decision to save there. For college savings, a 529 plan's tax-free withdrawals are hard to match. For financial aid, we did not find Department of Education guidance that names Trump Accounts, so treat any confident claim about the FAFSA with caution.",
        ],
      },
      {
        id: "immigrant-families",
        heading: "What immigrant families should know",
        body: [
          "The IRS lists two requirements for the account itself: the child's age and a valid Social Security number. The Form 4547 instructions say the number must be valid for employment. A card marked \"Valid for Work Only with DHS Authorization\" counts only while that authorization is valid. An ITIN is not enough for the child.",
          "The $1,000 is stricter: the child must be a U.S. citizen. The parent's situation is treated separately. The instructions say a parent who is a resident or nonresident alien and cannot get a Social Security number can enter an ITIN on Form 4547.",
          "Some official pages describe the accounts as being for U.S. citizens. If your child has a Social Security number but is not a citizen, confirm with the official help line before relying on the account. For related tax rules, see [[taxes for immigrants|/guides/taxes-for-immigrants]].",
        ],
      },
    ],
    faqs: [
      { q: "How do I claim my child's Trump Account?", a: "Use the official Trump Accounts app or TrumpAccounts.gov. You verify your identity and your authority over the child's account, review the child's details and accept the terms. If Treasury opened the account automatically, you do not need Form 4547 to open it." },
      { q: "Who gets the $1,000 in a Trump Account?", a: "U.S. citizens born from January 1, 2025 through December 31, 2028 who have a valid Social Security number. A parent or guardian must request it on Form 4547, which can be submitted in the app, on the website or through an IRS online account." },
      { q: "Can my child still get the free SpaceX shares?", a: "Yes, if the child was born by December 31, 2026 and the account is claimed by December 2028. The shares must be deposited before the year the child turns 18, which leaves until December 31, 2026 for children born in 2009." },
      { q: "Can I sell the SpaceX shares in a Trump Account?", a: "Generally not right away. Donated stock must be held for five years or until the end of the year before the child turns 18, whichever comes first. There are limited exceptions, such as a buyout of the company." },
      { q: "When can money be withdrawn from a Trump Account?", a: "Generally from January 1 of the year the child turns 18. Traditional IRA rules then apply, including income tax on the taxable part and a possible 10% additional tax before age 59½." },
      { q: "Are contributions to a Trump Account tax-deductible?", a: "Not for families. Parents, relatives and friends contribute after-tax money. Employers can contribute up to $2,500 a year per employee without adding it to the employee's taxable income." },
      { q: "Do I have to add my own money?", a: "No. You can claim the account and leave it with only the government or donor contributions." },
    ],
    sources: [
      "IRS — Trump Accounts (reviewed October 21, 2026)",
      "IRS — Trump Accounts frequently asked questions",
      "IRS — Instructions for Form 4547, Trump Account Election(s)",
      "26 U.S. Code § 530A — Trump accounts",
      "Federal Register — Trump Accounts temporary regulations (September 30, 2026)",
      "U.S. Department of the Treasury — Investment lineup for Trump Accounts (July 1, 2026)",
      "TrumpAccounts.gov — Program information and answers for parents",
      "TrumpAccounts.gov — SpaceX shares donated by Elon Musk and SpaceX (December 21, 2026)",
      "TrumpAccounts.gov — Over 10 million accounts claimed (December 22, 2026)",
      "TrumpAccounts.gov — First SpaceX shares from Gwynne and Robert Shotwell (December 14, 2026)",
      "Invest America — Dell $250 eligibility",
      "Associated Press via NPR — 2 SpaceX shares arrive in millions of Trump Accounts for children (December 22, 2026)",
      "NBC News — Trump boosts child investment accounts as parental sign-ups lag (December 21, 2026)",
    ],
    calculators: ["compound-interest-calculator", "interest-calculator"],
    related: ["taxes-for-immigrants", "fdic-insurance-explained", "cd-ladder-guide", "student-loan-repayment-plans-and-forgiveness"],
    terms: ["compound-interest", "interest"],
  },
  {
    slug: "dispute-credit-report-errors",
    title: "How to Dispute Credit Report Errors: Steps and Deadlines",
    excerpt: "How to dispute credit report errors with the bureau and the lender, what to send, how long the investigation can take, and what to do if the answer is no.",
    category: "Credit",
    keywords: [
      "dispute credit report errors",
      "how to dispute credit report",
      "credit report error",
      "credit dispute letter",
      "how long does a credit dispute take",
      "dispute credit report with furnisher",
      "credit dispute rejected",
    ],
    readTime: "6 min",
    author: "editorial-team",
    reviewer: "",
    published: "2026-12-25",
    updated: "2026-12-25",
    keyTakeaways: [
      "Disputing is free. Send the dispute to every bureau that shows the error and to the company that reported it.",
      "A bureau generally has 30 days to investigate. The limit can reach 45 days in two situations set by federal law.",
      "Information that is wrong, incomplete or cannot be verified must be corrected or deleted.",
      "An accurate late payment cannot be removed by a dispute. Most negative items leave the report after seven years.",
      "If the dispute fails, you can send new evidence, add a statement to your file and complain to the CFPB.",
    ],
    sections: [
      {
        id: "what-counts",
        heading: "Which credit report errors are worth disputing?",
        body: [
          "You can dispute credit report errors for free, and federal law gives the credit bureau a deadline to answer. The process works best when you name one specific mistake and prove it. Start by separating real errors from information that is accurate but unwelcome.",
          {
            type: "table",
            caption: "What to dispute and what to leave alone",
            columns: [
              "What you see",
              "Dispute it?",
              "Useful proof",
            ],
            rows: [
              [
                "An account that is not yours",
                "Yes; check for identity theft first",
                "Identity theft report, proof of identity",
              ],
              [
                "A payment marked late that you paid on time",
                "Yes",
                "Bank statement or payment confirmation",
              ],
              [
                "A wrong balance, credit limit or account status",
                "Yes",
                "Recent account statement, payoff letter",
              ],
              [
                "The same debt listed twice as if it were two debts",
                "Yes",
                "Letters showing the debt was sold or transferred",
              ],
              [
                "A negative item older than the legal limit",
                "Yes",
                "Records showing the original date",
              ],
              [
                "A late payment that really happened",
                "No",
                "None; a dispute does not erase accurate information",
              ],
            ],
          },
          "Most negative items can stay for [[seven years, and bankruptcies for up to ten|https://www.law.cornell.edu/uscode/text/15/1681c]]. A misspelled old address usually does no harm, but an address you never lived at can be a sign that someone else's data was mixed with yours.",
        ],
      },
      {
        id: "get-reports",
        heading: "Get all three reports first",
        body: [
          "Equifax, Experian and TransUnion keep separate files, so an error can appear in one and not in the others. Order all three at [[AnnualCreditReport.com|https://www.annualcreditreport.com/index.action]], which offers free reports every week. Checking your own report does not affect your credit scores.",
          "Save a copy of each report on the day you open it. Mark the account number, the wrong information and what it should say. That copy is your evidence of what the bureau was showing.",
        ],
      },
      {
        id: "how-to-dispute",
        heading: "How to dispute an error, step by step",
        body: [
          {
            type: "steps",
            items: [
              {
                title: "Collect proof for one error at a time",
                text: "Use copies, never originals. A statement that shows the payment date is stronger than a long explanation.",
              },
              {
                title: "Dispute with each bureau that shows the error",
                text: "You can file online, by mail or by phone. Correcting one bureau's file does not mean the other two will be corrected at the same time.",
              },
              {
                title: "Dispute with the company that reported it",
                text: "The law calls this company the furnisher. It can be a bank, a card issuer or a debt collector. Use the dispute address shown on your report or given by the company.",
              },
              {
                title: "Keep a record of the date",
                text: "The deadline runs from the day the dispute is received. Certified mail with a return receipt proves that day; for online disputes, save the confirmation number.",
              },
              {
                title: "Read the result and check the report again",
                text: "The bureau must send written results within five business days after it finishes, with a report based on your updated file.",
              },
            ],
          },
          {
            type: "subheading",
            text: "What to write in the dispute",
          },
          "Keep it short. Identify yourself and the account, say what is wrong, say what is right, and ask for a correction or deletion. For example:",
          {
            type: "callout",
            tone: "info",
            title: "Sample wording",
            text: "I am disputing the 30-day late payment reported for May 2026 on account ending 1234. The payment was made on May 3, before the due date of May 10. I enclose the bank statement showing it. Please correct the payment history to show that May 2026 was paid on time.",
          },
          "The FTC also publishes [[a sample letter for credit bureaus|https://consumer.ftc.gov/articles/sample-letter-credit-bureaus-disputing-errors-credit-reports]]. Do not send your full Social Security number by email.",
          {
            type: "subheading",
            text: "Why the furnisher matters",
          },
          "The bureau repeats what the furnisher sends. If the source is not corrected, the same mistake can return with a later update. A furnisher must investigate disputes about your liability, the account terms or your payments. It [[does not have to investigate|https://www.law.cornell.edu/cfr/text/12/1022.43]] a direct dispute about your name or address, past employers, credit inquiries or most public records. Send those to the bureau.",
        ],
      },
      {
        id: "how-long",
        heading: "How long does a credit dispute take?",
        body: [
          "The usual limit is 30 days, but two rules can stretch it to 45. The second one surprises many people, because it depends on where the report came from.",
          {
            type: "table",
            caption: "Legal deadlines in a credit report dispute",
            columns: [
              "Step",
              "Deadline",
            ],
            rows: [
              [
                "Bureau tells the furnisher about the dispute",
                "5 business days after receiving it",
              ],
              [
                "Bureau finishes the investigation",
                "30 days after receiving the dispute",
              ],
              [
                "You send more relevant information during those 30 days",
                "Up to 15 extra days",
              ],
              [
                "You dispute after getting your free yearly report",
                "45 days",
              ],
              [
                "Bureau sends you the written result",
                "5 business days after finishing",
              ],
              [
                "Bureau warns you that a deleted item was put back",
                "5 business days after putting it back",
              ],
            ],
            note: "Sources: 15 U.S. Code § 1681i and § 1681j(a)(3).",
          },
          "The practical lesson is to send complete proof at the start. If you plan to apply for a mortgage or a car loan, check your reports at least two or three months earlier. That leaves time for one full dispute and a second attempt.",
        ],
      },
      {
        id: "after-result",
        heading: "What happens after the investigation",
        body: [
          "If the information is inaccurate, incomplete or cannot be verified, the bureau must correct or delete it. A deleted item can return only if the furnisher certifies that it is complete and accurate, and the bureau has to tell you in writing.",
          "You can also ask the bureau to notify anyone who recently received the wrong report: the last six months for most purposes, or the last two years for employment. This is useful if you were just denied credit or a job.",
          "A correction does not guarantee a higher [[credit score|/glossary/credit-score]]. Removing a late payment you never made can help. Fixing a spelling error will not. To see what a better score is worth, read [[what your credit score costs you in dollars|/guides/credit-score-and-borrowing-costs]].",
        ],
      },
      {
        id: "if-rejected",
        heading: "What to do if your dispute is rejected",
        body: [
          "A bureau or furnisher can close a dispute as frivolous when it lacks enough information, and a furnisher can do so when it repeats one already answered. It must tell you why within five business days of that decision. Sending the same letter again rarely helps. These steps do:",
          {
            type: "list",
            ordered: true,
            items: [
              "**Ask how it was checked.** On request, the bureau must describe the procedure it used, within 15 days.",
              "**Send evidence that was not in the first dispute.** New documents make it a new dispute, not a repeat.",
              "**Add a statement to your file.** The bureau may limit it to 100 words if it helps you write it. It appears in later reports, but it does not change the data.",
              "**Complain to the CFPB.** Use the [[official complaint page|https://www.consumerfinance.gov/complaint/]] and attach the dispute and the answer.",
              "**Talk to a consumer lawyer** if the error is costing you a loan, a home or a job. The Fair Credit Reporting Act allows lawsuits in some cases.",
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Be careful with credit repair offers",
            text: "A credit repair company cannot do anything you cannot do for free. Federal law [[bars it from charging before the work is done|https://www.law.cornell.edu/uscode/text/15/1679b]] and from telling you to make false statements. Walk away from anyone who promises to remove accurate information.",
          },
        ],
      },
      {
        id: "identity-theft",
        heading: "If the account was opened by a thief",
        body: [
          "An unknown account needs more than a normal dispute. Report it first at [[IdentityTheft.gov|https://www.identitytheft.gov/]], the federal government's site for victims, which creates a report and a recovery plan. Then contact the company where the account was opened and send the report to the bureaus with your dispute.",
          "Place a free credit freeze at all three bureaus as well. A dispute fixes what already happened, while a freeze makes it harder to open the next account.",
        ],
      },
      {
        id: "next-steps",
        heading: "Start with the error that costs you most",
        body: [
          "Order the three reports, choose the mistake most likely to affect a lender's decision, and send one complete dispute to the bureau and to the furnisher. Put the 30-day date in your calendar and check the report again when the answer arrives.",
          "While you wait, keep paying every bill on time. Our guide on [[how to build your credit score|/guides/how-to-build-credit-score]] shows what to work on next, and the [[personal loan calculator|/calculators/personal-loan-calculator]] shows how much a lower rate would save.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does disputing a credit report hurt your credit score?",
        a: "Filing a dispute is not a credit application and does not by itself lower your score. The score can change if the investigation changes the information in your report.",
      },
      {
        q: "Can I dispute a late payment that is accurate?",
        a: "A dispute is meant for wrong, incomplete or unverifiable information. If the late payment is accurate, it can stay for up to seven years. You can ask the lender for a goodwill correction, but it has no obligation to agree.",
      },
      {
        q: "Do I need to dispute with all three credit bureaus?",
        a: "Only with the ones that show the error. Each bureau keeps its own file, so check all three reports before you decide.",
      },
      {
        q: "Is it better to dispute online or by mail?",
        a: "The legal deadlines are the same. Online is faster. Mail with a return receipt gives stronger proof of the date and of what you sent, which matters if the case is complex.",
      },
      {
        q: "How much does it cost to dispute an error?",
        a: "Nothing. The bureau must investigate free of charge, and you do not need to hire a credit repair company.",
      },
    ],
    sources: [
      "15 U.S. Code § 1681i — Procedure in case of disputed accuracy",
      "15 U.S. Code § 1681j — Charges for certain disclosures (45-day rule for free reports)",
      "15 U.S. Code § 1681c — How long information can be reported",
      "12 CFR § 1022.43 — Direct disputes with furnishers",
      "15 U.S. Code § 1679b — Prohibited practices of credit repair organizations",
      "CFPB — How do I dispute an error on my credit report?",
      "FTC — Sample letter to credit bureaus disputing errors",
      "AnnualCreditReport.com — Free weekly credit reports",
    ],
    sourceLinks: {
      "15 U.S. Code § 1681i — Procedure in case of disputed accuracy": "https://www.law.cornell.edu/uscode/text/15/1681i",
      "15 U.S. Code § 1681j — Charges for certain disclosures (45-day rule for free reports)": "https://www.law.cornell.edu/uscode/text/15/1681j",
      "15 U.S. Code § 1681c — How long information can be reported": "https://www.law.cornell.edu/uscode/text/15/1681c",
      "12 CFR § 1022.43 — Direct disputes with furnishers": "https://www.law.cornell.edu/cfr/text/12/1022.43",
      "15 U.S. Code § 1679b — Prohibited practices of credit repair organizations": "https://www.law.cornell.edu/uscode/text/15/1679b",
      "CFPB — How do I dispute an error on my credit report?": "https://www.consumerfinance.gov/ask-cfpb/how-do-i-dispute-an-error-on-my-credit-report-en-314/",
      "FTC — Sample letter to credit bureaus disputing errors": "https://consumer.ftc.gov/articles/sample-letter-credit-bureaus-disputing-errors-credit-reports",
      "AnnualCreditReport.com — Free weekly credit reports": "https://www.annualcreditreport.com/index.action",
    },
    calculators: [
      "personal-loan-calculator",
      "auto-loan-calculator",
    ],
    related: [
      "how-to-build-credit-score",
      "credit-score-and-borrowing-costs",
      "debt-to-income-ratio-explained",
      "how-to-get-a-personal-loan",
    ],
    terms: [
      "credit-report",
      "credit-score",
      "charge-off",
      "delinquency",
      "hard-inquiry",
    ],
  },
  {
    slug: "mortgage-escrow-shortage",
    title: "Escrow Shortage: Why Your Mortgage Payment Went Up",
    excerpt: "An escrow shortage can raise your mortgage payment even with a fixed rate. See how servicers calculate it, your repayment options and how to dispute errors.",
    category: "Mortgages",
    keywords: [
      "escrow shortage",
      "why did my mortgage payment go up",
      "escrow analysis",
      "annual escrow account statement",
      "escrow shortage vs deficiency",
      "escrow cushion",
      "pay escrow shortage in full",
    ],
    readTime: "7 min",
    author: "editorial-team",
    reviewer: "",
    published: "2026-12-27",
    updated: "2026-12-27",
    keyTakeaways: [
      "An escrow shortage means the account balance is below the target set by your servicer's analysis, usually because tax or insurance bills rose.",
      "Your payment can rise twice over: a higher monthly deposit for next year's bills, plus an amount to repay the shortage.",
      "A shortage of one month's escrow payment or more can only be required in equal installments over at least 12 months.",
      "Paying the shortage in a lump sum does not cancel the increase caused by higher bills.",
      "You can dispute a mistake in writing, and the servicer may not charge a fee for answering.",
    ],
    sections: [
      {
        id: "short-answer",
        heading: "Why an escrow shortage raises your payment",
        body: [
          "An **escrow shortage** means your mortgage escrow account holds less than it should on the day your servicer reviews it. The most common reason a fixed-rate borrower sees a higher payment is that property taxes or homeowners insurance premiums went up. Your interest rate and your principal-and-interest amount did not have to change at all.",
          "An [[escrow account|/glossary/escrow]], also called an impound account, collects part of each mortgage payment. The servicer, the company that handles your payments, uses that money to pay your tax and insurance bills. Since those bills can change every year, [[the Consumer Financial Protection Bureau (CFPB) notes|https://www.consumerfinance.gov/ask-cfpb/what-is-an-escrow-or-impound-account-en-140/]] that your total monthly payment can change too.",
          "When bills rise, the increase often has two parts. You need to deposit more each month to cover next year's bills, and you may also have to make up the gap that already exists. The second part is temporary. The first lasts as long as the bills stay at that level.",
        ],
      },
      {
        id: "escrow-analysis",
        heading: "How the yearly escrow analysis works",
        body: [
          "Federal rules in [[Regulation X|https://www.law.cornell.edu/cfr/text/12/1024.17]] require the servicer to analyze the account at the end of each 12-month escrow year. It then has 30 days from the end of that year to send you an annual escrow account statement.",
          {
            type: "subheading",
            text: "What the servicer can collect",
          },
          "Each month, the servicer may charge one-twelfth of the yearly bills it reasonably expects to pay from the account. It may also keep a **cushion**, a reserve for surprises, of no more than one-sixth of the estimated yearly payments out of the account. That equals about two months of escrow deposits. Your loan documents or state law may set a lower limit.",
          "If the servicer already knows next year's charge, it must use that figure. If it does not, it may use last year's charge, or last year's charge adjusted by no more than the latest annual change in the Consumer Price Index.",
          {
            type: "subheading",
            text: "Shortage, deficiency and surplus",
          },
          {
            type: "table",
            caption: "Three possible results of an escrow analysis",
            columns: [
              "Result",
              "What it means",
            ],
            rows: [
              [
                "Shortage",
                "The balance is below the target balance at the time of the analysis",
              ],
              [
                "Deficiency",
                "The balance is negative, for example after the servicer advanced its own money to pay a bill",
              ],
              [
                "Surplus",
                "The balance is above the target balance",
              ],
            ],
          },
          "A surplus of $50 or more must be refunded within 30 days of the analysis if you are current, meaning the servicer receives your payments within 30 days of the due date. A smaller surplus can be refunded or credited toward next year.",
        ],
      },
      {
        id: "worked-example",
        heading: "Example: how much the payment can rise",
        body: [
          "Suppose your servicer had planned for $3,600 in property taxes and $1,800 in insurance. The new figures are $4,200 and $2,400. Assume the statement also shows a $900 shortage and the servicer spreads it over 12 months. Principal and interest stay at $1,600.",
          {
            type: "table",
            caption: "Monthly payment before and after the escrow analysis (hypothetical)",
            columns: [
              "Part of the payment",
              "Before",
              "After",
            ],
            rows: [
              [
                "Principal and interest",
                "$1,600",
                "$1,600",
              ],
              [
                "Escrow for taxes and insurance",
                "$450",
                "$550",
              ],
              [
                "Shortage repayment",
                "$0",
                "$75",
              ],
              [
                "Total",
                "$2,050",
                "$2,225",
              ],
            ],
            note: "Simplified example. A real statement projects the balance month by month, including the cushion and the dates each bill is due.",
          },
          "The payment rises by $175. Of that, $100 comes from the higher bills and $75 from the shortage. If nothing else changed, the $75 would end once the shortage was repaid, but the $100 would remain.",
          "To see how taxes and insurance fit into a full housing payment, enter your numbers in the [[mortgage calculator|/calculators/mortgage-calculator]].",
        ],
      },
      {
        id: "repayment-options",
        heading: "Your options for repaying a shortage or deficiency",
        body: [
          "What the servicer may require depends on how the gap compares with one month's escrow payment.",
          {
            type: "table",
            caption: "Repayment rules under 12 CFR 1024.17(f)",
            columns: [
              "Amount",
              "Shortage",
              "Deficiency",
            ],
            rows: [
              [
                "Less than one month's escrow payment",
                "Leave it, require payment within 30 days, or require equal monthly payments over at least 12 months",
                "Leave it, require payment within 30 days, or require 2 or more equal monthly payments",
              ],
              [
                "One month's escrow payment or more",
                "Leave it, or require equal monthly payments over at least 12 months",
                "Leave it, or require 2 or more equal monthly payments",
              ],
            ],
            note: "The deficiency rules apply if you are current. If you are not, the servicer may recover a deficiency as your loan documents allow.",
          },
          {
            type: "subheading",
            text: "Can you pay the shortage in full?",
          },
          "Often, yes, if you choose to. The [[CFPB's mortgage servicing FAQs|https://files.consumerfinance.gov/f/documents/cfpb_mortgage-servicing_frequently-asked-questions.pdf]] say a servicer may accept a lump sum you offer on your own, even for a large shortage. For a shortage of one month's payment or more, it cannot require a lump sum or list it as an option on the annual statement. It may mention that voluntary choice in a separate communication.",
          "In the example above, paying the $900 voluntarily would remove the $75 installment. The payment would still be $2,150, because the higher tax and insurance deposits remain. Ask the servicer how to label an extra payment so it goes to escrow and not to principal, then check that the new payment amount reflects it.",
          "Spreading it out keeps cash in your pocket. Paying at once lowers the monthly bill. Do not drain money you may need for emergencies just to shrink the installment.",
        ],
      },
      {
        id: "check-statement",
        heading: "How to check your escrow statement",
        body: [
          "The annual statement must show your old and new monthly payments, the escrow share of each, what went into and out of the account, the ending balance, and how any shortage, deficiency or surplus will be handled. Compare it with your own documents.",
          {
            type: "steps",
            items: [
              {
                title: "Match the tax figures",
                text: "Compare the amounts paid and projected with the bills from your local tax office. If the assessed value looks wrong, ask that office about its deadline and process for appeals.",
              },
              {
                title: "Match the insurance premium",
                text: "Compare it with your policy's renewal notice. Make sure an old and a new policy are not both being charged.",
              },
              {
                title: "Check the cushion",
                text: "It should be no more than one-sixth of the estimated yearly disbursements. In the example, $6,600 in bills allows a cushion of up to $1,100.",
              },
              {
                title: "Look for other changes",
                text: "The CFPB also lists a new adjustable rate, the end of a temporary buydown, the end of an interest-only period, a change in mortgage insurance, new fees and servicer mistakes as [[reasons a payment changes|https://www.consumerfinance.gov/ask-cfpb/why-did-my-monthly-mortgage-payment-go-up-or-change-en-213/]].",
              },
            ],
          },
          "A large jump after your first year in a newly built home can happen when the first estimate did not reflect the finished property's tax assessment. If your loan carries private mortgage insurance, see [[how to get rid of PMI|/guides/how-to-get-rid-of-pmi]], a separate cost that may be adding to the total.",
          {
            type: "callout",
            tone: "tip",
            title: "If your bill drops during the year",
            text: "Say you switch to a cheaper policy or win a tax appeal. Send the servicer proof and ask for a new escrow analysis. It may run one during the year and issue a short year statement, but this rule does not require it to do so just because you ask.",
          },
        ],
      },
      {
        id: "dispute-errors",
        heading: "What to do if the servicer made a mistake",
        body: [
          "Call first and ask for a corrected statement. Write down the date, the representative's name and a reference number. If the call does not fix it, send a written **notice of error** under [[12 CFR 1024.35|https://www.law.cornell.edu/cfr/text/12/1024.35]]. Include your name, information that identifies the loan and the error you believe happened. Use the servicer's designated address for errors, which may differ from the payment address. A note on the payment coupon does not have to be treated as a notice.",
          "If you need records to find the problem, send a written **request for information** under [[12 CFR 1024.36|https://www.law.cornell.edu/cfr/text/12/1024.36]], for example for the escrow account history.",
          {
            type: "table",
            caption: "Servicer deadlines, not counting weekends and legal public holidays",
            columns: [
              "Step",
              "Notice of error",
              "Information request",
            ],
            rows: [
              [
                "Written acknowledgment",
                "5 days",
                "5 days",
              ],
              [
                "General response",
                "30 days",
                "30 days",
              ],
              [
                "Possible extension, with written notice",
                "15 more days",
                "15 more days",
              ],
            ],
            note: "Some types of requests and errors have different deadlines, and the rules list exceptions.",
          },
          "The servicer cannot charge a fee or demand a payment as a condition of responding to a notice of error. For 60 days after receiving it, the servicer also may not report negative information to credit bureaus about the payment in dispute. That protection does not erase the amount owed or stop every other remedy, so ask before paying less than the billed amount.",
          "Still unresolved? You can file a complaint with the CFPB online or by phone at (855) 411-2372.",
        ],
      },
      {
        id: "next-steps",
        heading: "Plan for the new payment",
        body: [
          "Start by separating the temporary part of the increase from the lasting part. Then verify the two bills behind it, decide whether a voluntary lump sum is worth the cash, and dispute anything that does not match your records.",
          "Do not skip the new amount while you sort it out. A servicer generally has to pay escrow bills on time while your payment is no more than 30 days overdue, and falling further behind weakens your protections. If you cannot afford the higher payment, contact the servicer right away and ask what help is available.",
          "Refinancing does not lower property taxes or insurance premiums by itself. If you are also considering it for the rate, read [[how to find your refinance break-even point|/guides/mortgage-refinance-break-even]] first. Then run your updated taxes and insurance through the [[mortgage calculator|/calculators/mortgage-calculator]] to set next month's budget.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why did my mortgage payment go up if I have a fixed rate?",
        a: "A fixed rate keeps the interest rate the same, but not the escrow deposit. Higher property taxes or insurance premiums can raise the total payment. New fees, mortgage insurance changes or a servicer error are other possibilities.",
      },
      {
        q: "Is an escrow shortage my fault?",
        a: "Usually it is not a sign that you did anything wrong. A shortage is a gap between the account balance and the target balance, and it can appear when bills come in higher than the servicer estimated.",
      },
      {
        q: "How long do I have to repay an escrow shortage?",
        a: "If it equals one month's escrow payment or more, the servicer can only require equal monthly payments over at least 12 months, or leave it in place. A smaller shortage may be required within 30 days or spread over at least 12 months.",
      },
      {
        q: "Will my payment go back down after the shortage is paid?",
        a: "The shortage installment ends, but the higher deposit for larger bills stays. A later analysis can raise or lower the payment again.",
      },
      {
        q: "What happens to money left in escrow when I pay off the loan?",
        a: "The servicer generally must return the remaining balance within 20 days, not counting weekends and legal public holidays. If you agree, it may instead credit the money to a new loan's escrow account in certain cases.",
      },
    ],
    sources: [
      "12 CFR 1024.17, Escrow accounts",
      "12 CFR 1024.34, Timely escrow payments and account balances",
      "12 CFR 1024.35, Error resolution procedures",
      "12 CFR 1024.36, Requests for information",
      "CFPB: Mortgage Servicing FAQs",
      "CFPB: Why did my monthly mortgage payment go up or change?",
      "CFPB: What is an escrow or impound account?",
    ],
    sourceLinks: {
      "12 CFR 1024.17, Escrow accounts": "https://www.law.cornell.edu/cfr/text/12/1024.17",
      "12 CFR 1024.34, Timely escrow payments and account balances": "https://www.law.cornell.edu/cfr/text/12/1024.34",
      "12 CFR 1024.35, Error resolution procedures": "https://www.law.cornell.edu/cfr/text/12/1024.35",
      "12 CFR 1024.36, Requests for information": "https://www.law.cornell.edu/cfr/text/12/1024.36",
      "CFPB: Mortgage Servicing FAQs": "https://files.consumerfinance.gov/f/documents/cfpb_mortgage-servicing_frequently-asked-questions.pdf",
      "CFPB: Why did my monthly mortgage payment go up or change?": "https://www.consumerfinance.gov/ask-cfpb/why-did-my-monthly-mortgage-payment-go-up-or-change-en-213/",
      "CFPB: What is an escrow or impound account?": "https://www.consumerfinance.gov/ask-cfpb/what-is-an-escrow-or-impound-account-en-140/",
    },
    calculators: [
      "mortgage-calculator",
      "affordability-calculator",
    ],
    related: [
      "how-to-get-rid-of-pmi",
      "mortgage-refinance-break-even",
      "first-time-buyer-mortgage-guide",
    ],
    terms: [
      "escrow",
      "piti",
      "property-tax",
      "homeowners-insurance",
      "loan-servicer",
    ],
  },
  {
    slug: "how-long-can-a-bank-hold-a-check",
    title: "How Long Can a Bank Hold a Check? Federal Time Limits",
    excerpt: "How long can a bank hold a check? Usually one or two business days, but some deposits can wait longer. See the federal limits, exceptions and your options.",
    category: "Banking",
    keywords: [
      "how long can a bank hold a check",
      "check hold",
      "funds availability",
      "when will my check clear",
      "Regulation CC",
      "large check deposit hold",
      "new account check hold",
    ],
    readTime: "8 min",
    author: "editorial-team",
    reviewer: "",
    published: "2026-12-28",
    updated: "2026-12-28",
    keyTakeaways: [
      "For most checks, the first $275 is due the next business day and the rest on the second business day.",
      "Check deposits over $6,725 in one day can be held longer, usually up to seven business days for the excess.",
      "New accounts, repeated overdrafts, redeposited checks and doubtful checks can all justify longer holds.",
      "A bank that uses an exception or a case-by-case delay generally must tell you in writing when the money will be available.",
      "Available money is not proof the check is good: if it bounces, you can owe the bank.",
    ],
    sections: [
      {
        id: "short-answer",
        heading: "How Long Can a Bank Hold a Check?",
        body: [
          "How long can a bank hold a check? In the usual case, not long: for a personal or business check, the first $275 of your day's check deposits must be available by the **next business day**, and the rest by the **second business day**. Longer holds are allowed for large deposits, new accounts and a few other situations.",
          "These limits come from a federal rule called Regulation CC, and they apply to banks and credit unions. They are maximums. Your bank may release money sooner, and its funds availability policy, usually part of your account agreement, tells you what it does in most cases.",
          {
            type: "subheading",
            text: "What counts as a business day",
          },
          "A business day is Monday through Friday, excluding the federal holidays [[listed in the rule|https://www.law.cornell.edu/cfr/text/12/229.2]]. Saturday does not count, even if your branch is open.",
          "Timing also depends on the [[cut-off time|https://www.law.cornell.edu/cfr/text/12/229.19]]. A bank may treat a deposit made after its cut-off as made on the next banking day. The cut-off cannot be earlier than 2:00 p.m. for deposits in general, or noon at ATMs and off-site facilities.",
        ],
      },
      {
        id: "time-limits",
        heading: "Check Hold Time Limits by Type of Deposit",
        body: [
          "The table shows the latest time funds must generally be available in an established account, when no exception applies.",
          {
            type: "table",
            caption: "Federal availability limits, in business days after the day of deposit",
            columns: [
              "Type of deposit",
              "Latest availability",
            ],
            rows: [
              [
                "Cash handed to a bank employee",
                "1st business day",
              ],
              [
                "Electronic payment, such as direct deposit or a wire",
                "1st business day after the bank receives it",
              ],
              [
                "U.S. Treasury check deposited to the payee's account",
                "1st business day",
              ],
              [
                "Check drawn on the same bank, deposited at a branch",
                "1st business day",
              ],
              [
                "Cashier's, certified, teller's or state and local government check, in person, to the payee's account",
                "1st business day",
              ],
              [
                "The same cashier's or government checks, not deposited in person",
                "2nd business day",
              ],
              [
                "Other checks: first $275 of the day's deposits",
                "1st business day",
              ],
              [
                "Other checks: the rest, up to the large deposit limit",
                "2nd business day",
              ],
              [
                "Cash or check at an ATM your bank does not operate",
                "5th business day",
              ],
            ],
            note: "Some checks in the next-day rows carry extra conditions, such as a special deposit slip if the bank requires one, or, for state and local government checks, a bank located in the issuing state. Sources: 12 CFR 229.10 and 229.12.",
          },
          "Older guides mention five business days for out-of-area (nonlocal) checks. The Federal Reserve now processes checks in a single region, so [[there are no longer nonlocal checks|https://www.federalreserve.gov/supervisionreg/regcccg.htm]].",
          "If your branch is in Alaska, Hawaii, Puerto Rico, Guam, American Samoa, the Northern Mariana Islands or the U.S. Virgin Islands, the bank may add one business day for many checks drawn on out-of-state banks.",
          {
            type: "subheading",
            text: "Cash withdrawals can take one day longer",
          },
          "For cash withdrawals and similar transactions, such as electronic payments or buying a cashier's check, a bank may add [[one business day|https://www.law.cornell.edu/cfr/text/12/229.12]] to the schedule for ordinary check deposits. It must still let you use $550 of those funds that way by 5:00 p.m. on the day they would otherwise be due. That is on top of the $275 next-day amount.",
          {
            type: "subheading",
            text: "Mobile deposits",
          },
          "The CFPB notes that [[mobile check deposits may follow a different timetable|https://www.consumerfinance.gov/ask-cfpb/how-quickly-can-i-get-money-after-i-deposit-a-check-into-my-checking-account-what-is-a-deposit-hold-en-1023/]]. Do not assume the table applies to a photo deposit. Check your bank's mobile deposit terms and the cut-off time shown in the app.",
        ],
      },
      {
        id: "longer-holds",
        heading: "When a Bank Can Hold a Check Longer",
        body: [
          "The [[exceptions in the rule|https://www.law.cornell.edu/cfr/text/12/229.13]] let a bank go past the normal schedule:",
          {
            type: "list",
            items: [
              "**Large deposits:** the amount of your check deposits above $6,725 in one day.",
              "**Redeposited checks:** a check that bounced and was deposited again. Checks returned only for a missing endorsement or for being postdated are excluded once the problem is fixed.",
              "**Repeated overdrafts:** your account was negative (or would have been) on six or more banking days in the past six months, or by $6,725 or more on two or more banking days. The exception lasts six months after the last such overdraft.",
              "**Reasonable cause to doubt the check:** the bank has facts suggesting it will not be paid. It cannot rest this only on the type of check or the type of customer.",
              "**Emergencies:** equipment or communication outages, another bank suspending payments, war or similar events beyond the bank's control.",
            ],
          },
          "For an ordinary check, the rule treats up to five extra business days as a reasonable extension, which means a total of seven. For a check drawn on the same bank, the reasonable extension is one extra business day. A bank can hold longer than these periods only if it can show that the extra time is reasonable.",
          {
            type: "subheading",
            text: "New accounts",
          },
          "An account is new for its first 30 calendar days, unless you already had another account at that bank for at least 30 days shortly before opening it. Cash and electronic payments still get next-day availability. So do the first $6,725 of a day's deposits of Treasury, cashier's, government and similar qualifying checks, subject to the same conditions as above; the excess is due by the ninth business day.",
          {
            type: "callout",
            tone: "warning",
            title: "Personal checks in a new account",
            text: "The federal schedule for ordinary checks does not apply to new accounts, and there is no $275 next-day guarantee. Ask the bank for its new-account hold policy before you deposit money you need soon.",
          },
          "This matters if you are [[moving to a new bank|/guides/how-to-switch-banks]] or [[opening your first U.S. account|/guides/bank-account-for-immigrants]].",
        ],
      },
      {
        id: "examples",
        heading: "Examples: When Will My Check Clear?",
        body: [
          "Suppose you hand a personal check to a teller on Thursday, December 31, 2026, before the cut-off. January 1 is a holiday and the weekend does not count, so the first business day is Monday, January 4.",
          {
            type: "example",
            title: "$2,000 check, established account",
            rows: [
              {
                label: "Monday, January 4",
                value: "$275 available",
              },
              {
                label: "Tuesday, January 5",
                value: "Remaining $1,725 available",
              },
            ],
            text: "If the bank uses the extra day for cash, $550 of the $1,725 is available for cash on Tuesday and the other $1,175 on Wednesday, January 6.",
          },
          {
            type: "example",
            title: "$10,000 check with a large deposit hold",
            rows: [
              {
                label: "Monday, January 4",
                value: "$275 available",
              },
              {
                label: "Tuesday, January 5",
                value: "$6,450 more, for $6,725 in total",
              },
              {
                label: "Tuesday, January 12",
                value: "Remaining $3,275, using a five-day extension",
              },
            ],
            text: "This shows the latest dates under the usual reasonable extension, before any extra day for cash withdrawals.",
          },
          "The $275 and $6,725 amounts took effect on [[July 1, 2025|https://www.law.cornell.edu/cfr/text/12/229.11]]. Some web pages and older disclosures still show $225 and $5,525.",
        ],
      },
      {
        id: "notice-and-rights",
        heading: "Hold Notices, Fees and What to Do",
        body: [
          "When a bank applies a large deposit, redeposit, overdraft or doubtful-check exception, it generally must give you a written notice with the deposit date, the amount delayed, the reason and when the money will be available. You should get it at the teller window. If the deposit was not made in person, or the bank learns of the problem later, it must mail or deliver the notice by the first business day after the deposit or after it learns the facts, whichever is later. Some business accounts and repeated-overdraft cases can get a single advance notice instead.",
          "A bank that normally releases money faster than the law requires can also [[delay a particular deposit|https://www.law.cornell.edu/cfr/text/12/229.16]] up to the federal limits, if its policy says so. It must give you written notice of that delay too.",
          "Fees have limits as well. If the bank delayed your funds case by case, or for doubt about the check, and did not give the notice at deposit, it generally cannot charge overdraft or returned-item fees caused only by the delay when the check is paid. It may charge them if its notice explains that you can get a refund, and then it must refund them when required if you ask.",
          {
            type: "steps",
            items: [
              {
                title: "Read the notice and your policy",
                text: "Find the reason for the hold and the release date, and compare them with the limits above.",
              },
              {
                title: "Ask the bank to review it",
                text: "Bring anything that shows the check is legitimate, and ask whether part of the money can be released early. The bank is not required to beat the legal schedule.",
              },
              {
                title: "Protect your payments",
                text: "Move due dates or use other funds so that bills do not hit money that is still held.",
              },
              {
                title: "Complain if the hold looks wrong",
                text: "You can [[file a complaint with the CFPB|https://www.consumerfinance.gov/complaint/]] online or at (855) 411-2372. For a credit union, you can also use the [[NCUA consumer assistance center|https://mycreditunion.gov/consumer-assistance-center]].",
              },
            ],
          },
        ],
      },
      {
        id: "fake-checks",
        heading: "Available Does Not Mean the Check Is Good",
        body: [
          "A bank has to release money on a schedule even though it may not yet know the check is bad. The FTC warns that [[fake checks can take weeks to be discovered|https://consumer.ftc.gov/articles/how-spot-avoid-and-report-fake-check-scams]], and if one bounces, you are stuck paying the money back to the bank.",
          "Be very careful if someone sends you a check and asks you to send part of it back by wire, gift card, payment app or cryptocurrency. An overpayment from a buyer, a \"mystery shopper\" job or a prize that requires you to return money are classic warning signs. If you already sent money, contact your bank or the payment company right away and report the scam to the FTC.",
        ],
      },
      {
        id: "bottom-line",
        heading: "Bottom Line",
        body: [
          "Plan on two business days for an ordinary check in an established account, and longer for a large amount, a new account or an account with a troubled recent history. Before depositing a check you will depend on, ask the teller for the exact release date and keep any hold notice.",
          "If slow releases are a recurring problem, compare funds availability and mobile deposit terms before you move your money. Our [[step-by-step guide to switching banks|/guides/how-to-switch-banks]] shows how to do it without missing a payment, and [[FDIC insurance explained|/guides/fdic-insurance-explained]] covers how deposits are protected.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a bank hold a check for 7 days?",
        a: "Yes, when an exception applies, such as the part of a day's check deposits above $6,725. For an ordinary check, seven business days is the second-day deadline plus the five-day extension the rule treats as reasonable. A new account is different and can involve longer waits.",
      },
      {
        q: "Do weekends count toward a check hold?",
        a: "No. Only business days count, meaning weekdays other than the federal holidays listed in Regulation CC. A Friday deposit made before the cut-off generally has Monday as its first business day, unless Monday is a holiday.",
      },
      {
        q: "How long can a bank hold a cashier's check?",
        a: "If you are the payee and hand it to a bank employee, with any special deposit slip the bank requires, it is generally due the next business day. If not deposited in person, the second business day. Exceptions for large amounts, doubtful checks and other cases can still apply.",
      },
      {
        q: "Does a direct deposit have a hold?",
        a: "A bank must make an electronic payment available by the business day after it receives both the money and the account information.",
      },
      {
        q: "Can the bank hold more money than the check is worth?",
        a: "No. A bank that accepts a check for deposit may not place a hold on funds that exceed the amount of that check.",
      },
    ],
    sources: [
      "12 CFR 229.10, next-day availability",
      "12 CFR 229.11, adjustment of dollar amounts",
      "12 CFR 229.12, availability schedule",
      "12 CFR 229.13, exceptions",
      "12 CFR 229.16, availability policy disclosure",
      "12 CFR 229.19, deposit timing and holds",
      "12 CFR 229.2, definitions",
      "Federal Reserve, Regulation CC compliance guide",
      "CFPB, deposit holds",
      "FTC, fake check scams",
      "CFPB, submit a complaint",
      "NCUA, consumer assistance center",
    ],
    sourceLinks: {
      "12 CFR 229.10, next-day availability": "https://www.law.cornell.edu/cfr/text/12/229.10",
      "12 CFR 229.11, adjustment of dollar amounts": "https://www.law.cornell.edu/cfr/text/12/229.11",
      "12 CFR 229.12, availability schedule": "https://www.law.cornell.edu/cfr/text/12/229.12",
      "12 CFR 229.13, exceptions": "https://www.law.cornell.edu/cfr/text/12/229.13",
      "12 CFR 229.16, availability policy disclosure": "https://www.law.cornell.edu/cfr/text/12/229.16",
      "12 CFR 229.19, deposit timing and holds": "https://www.law.cornell.edu/cfr/text/12/229.19",
      "12 CFR 229.2, definitions": "https://www.law.cornell.edu/cfr/text/12/229.2",
      "Federal Reserve, Regulation CC compliance guide": "https://www.federalreserve.gov/supervisionreg/regcccg.htm",
      "CFPB, deposit holds": "https://www.consumerfinance.gov/ask-cfpb/how-quickly-can-i-get-money-after-i-deposit-a-check-into-my-checking-account-what-is-a-deposit-hold-en-1023/",
      "FTC, fake check scams": "https://consumer.ftc.gov/articles/how-spot-avoid-and-report-fake-check-scams",
      "CFPB, submit a complaint": "https://www.consumerfinance.gov/complaint/",
      "NCUA, consumer assistance center": "https://mycreditunion.gov/consumer-assistance-center",
    },
    calculators: [],
    related: [
      "how-to-switch-banks",
      "fdic-insurance-explained",
      "bank-account-for-immigrants",
    ],
    terms: [],
  },
  {
    slug: "debt-validation-letter",
    title: "Debt Validation Letter: How to Dispute a Debt in 30 Days",
    excerpt: "Got a call or notice about a debt? Learn how a debt validation letter works, what the collector must show you and how to dispute in writing within 30 days.",
    category: "Debt",
    keywords: [
      "debt validation letter",
      "validation notice",
      "how to dispute a debt",
      "debt verification letter",
      "debt collector rights",
      "30-day dispute period",
      "time-barred debt",
    ],
    readTime: "7 min",
    author: "editorial-team",
    reviewer: "",
    published: "2026-12-29",
    updated: "2026-12-29",
    keyTakeaways: [
      "A debt collector generally must give you validation information in its first communication or within five days after it.",
      "Dispute in writing within the 30-day validation period and the collector must pause collecting the disputed amount until it sends verification.",
      "Not disputing is not a legal admission that you owe the debt, but the collector may assume the debt is valid.",
      "A dispute or a stop-contact letter does not erase a real debt, and you still need to answer any lawsuit.",
    ],
    sections: [
      {
        id: "what-it-is",
        heading: "What Is a Debt Validation Letter?",
        body: [
          "A debt validation letter is the written reply you send a debt collector to dispute a debt or ask for proof of it. The short answer: send it **within the 30-day validation period** shown on the collector's notice, and the collector must stop collecting the disputed amount until it sends you verification.",
          "People also use the phrase for the document the collector sends you. Its formal name is the **validation notice**. The notice tells you what the collector says you owe. Your letter is how you challenge it.",
          "These protections come from the Fair Debt Collection Practices Act and a federal rule called Regulation F. They cover debts for personal, family or household purposes. They mainly apply to [[third-party debt collectors|https://www.law.cornell.edu/uscode/text/15/1692a]], meaning businesses that collect debts or regularly collect for others. A lender collecting its own debt under its own name generally falls outside this federal definition, although state law may still protect you.",
        ],
      },
      {
        id: "notice",
        heading: "What the Collector Has to Tell You",
        body: [
          "A collector generally must provide [[validation information|https://www.law.cornell.edu/cfr/text/12/1006.34]] in its first communication with you, or send it within five days after that contact. It can arrive by mail or electronically, and the rule also allows it to be given orally in the first communication. No separate notice is required if you pay the debt before it would be due.",
          "According to the [[CFPB|https://www.consumerfinance.gov/ask-cfpb/what-information-does-a-debt-collector-have-to-give-me-about-a-debt-en-331/]], the notice should include:",
          {
            type: "list",
            ordered: false,
            items: [
              "A statement that the message is from a debt collector, with the collector's name and mailing information",
              "Your name and mailing information",
              "The name of the creditor you owe and the account number, if any",
              "An itemized amount showing interest, fees, payments and credits since a particular date",
              "The current amount of the debt",
              "How to respond, including how to dispute, and the date the 30-day period ends",
            ],
          },
          "Read the itemization line by line. Compare it with your own statements, receipts and bank records. A balance that grew with charges you do not recognize is a good reason to ask questions.",
          {
            type: "subheading",
            text: "How to spot a possible scam",
          },
          "A collector that cannot or will not give this information may not be legitimate. The CFPB advises you not to give sensitive financial information to a caller until you have confirmed who they are. Ask for the company name and mailing address, and wait for the validation information before you pay.",
        ],
      },
      {
        id: "deadline",
        heading: "How the 30-Day Dispute Period Works",
        body: [
          "The validation period ends 30 days after you receive the information, or are assumed to receive it. A collector may assume you received a notice on a date at least five days after sending it, not counting Saturdays, Sundays and legal public holidays. The end date should appear on the notice, so go by that date.",
          {
            type: "example",
            title: "A notice mailed on Monday, January 4, 2027",
            rows: [
              {
                label: "Notice sent",
                value: "January 4, 2027",
              },
              {
                label: "Earliest assumed receipt (five business days later)",
                value: "January 11, 2027",
              },
              {
                label: "30 days after that date",
                value: "February 10, 2027",
              },
            ],
            text: "A collector may assume a later receipt date. Send your letter well before the date on your own notice.",
          },
          "During those 30 days the collector may keep contacting you and collecting, as long as you have not disputed and its activity does not overshadow or contradict your right to dispute.",
        ],
      },
      {
        id: "how-to-write",
        heading: "How to Dispute a Debt in Writing",
        body: [
          "The notice usually has a response section with check boxes such as \"This is not my debt\" and \"The amount is wrong.\" You can use it or write your own letter. The CFPB also offers [[sample letters|https://www.consumerfinance.gov/ask-cfpb/what-should-i-do-when-a-debt-collector-contacts-me-en-1695/]].",
          {
            type: "steps",
            items: [
              {
                title: "Identify the account",
                text: "Give your name, mailing address and the collector's reference or account number.",
              },
              {
                title: "Say what you dispute",
                text: "State that you do not owe the debt, or name the part of the amount you think is wrong, and ask for verification.",
              },
              {
                title: "Ask for the original creditor",
                text: "If you want it, request the original creditor's name and address in the same letter.",
              },
              {
                title: "Attach copies only",
                text: "Include proof such as a payment confirmation or a settlement letter. Keep the originals.",
              },
              {
                title: "Send it with proof",
                text: "Use the collector's dispute address on the notice. The FTC notes that certified mail with a return receipt shows the collector got it.",
              },
            ],
          },
          "Stick to the facts and leave out details the dispute does not need, such as bank account numbers. Do not rely on a phone call: the pause in collection is tied to a [[written dispute or request|https://www.law.cornell.edu/uscode/text/15/1692g]]. If your notice came electronically, it must explain how to dispute or ask for information that way.",
          {
            type: "example",
            title: "Sample wording",
            rows: [
              {
                label: "Reference",
                value: "Account number from your notice",
              },
              {
                label: "Dispute",
                value: "I dispute this debt. Please send me verification of it.",
              },
              {
                label: "Creditor",
                value: "Please also send the name and address of the original creditor.",
              },
            ],
          },
        ],
      },
      {
        id: "after",
        heading: "What Happens After You Send It",
        body: [
          "Once the collector receives a written dispute sent within the validation period, it must [[stop collecting the disputed portion|https://www.law.cornell.edu/cfr/text/12/1006.38]] until it sends you verification of the debt or a copy of a judgment. If you asked for the original creditor, it must pause until it sends that information. When the original and current creditor are the same, it may say so in writing instead.",
          "Those rules do not give the collector a set number of days to answer. It can simply stay paused. If you dispute only part of the balance, it may keep collecting the rest.",
          "A repeat dispute with no new and important information can be answered by pointing you to the earlier reply. Send new evidence if you have it.",
          {
            type: "subheading",
            text: "If you miss the 30 days",
          },
          "You can still write to say the debt is wrong and ask for documents, and the CFPB says it is still worth asking. You just lose the automatic right to a collection pause. The collector may assume the debt is valid, but a court [[cannot treat your silence as an admission|https://www.law.cornell.edu/uscode/text/15/1692g]] that you owe it.",
          {
            type: "subheading",
            text: "Check your credit reports too",
          },
          "A letter to a collector is separate from a credit report dispute. If the account shows up on your reports with wrong information, follow our guide to [[disputing credit report errors|/guides/dispute-credit-report-errors]]. Negative information generally stays on a report for seven years.",
        ],
      },
      {
        id: "other-rights",
        heading: "Contact Limits, Old Debts and Lawsuits",
        body: [
          "Your rights do not end with the dispute. The main limits are these:",
          {
            type: "table",
            caption: "Federal rules for debt collectors",
            columns: [
              "Topic",
              "Rule",
            ],
            rows: [
              [
                "Time of contact",
                "Before 8 a.m. or after 9 p.m. your local time is presumed inconvenient",
              ],
              [
                "Work",
                "No contact there if the collector knows or has reason to know your employer prohibits it",
              ],
              [
                "Phone calls, per debt",
                "Presumed excessive if more than 7 calls in 7 days, or a call within 7 days after a phone conversation about it",
              ],
              [
                "Stop-contact letter",
                "After a written request, contact must stop, with limited exceptions such as notice of a specific legal step",
              ],
              [
                "Time-barred debt",
                "The collector may not sue or threaten to sue (bankruptcy claim filings are treated separately)",
              ],
            ],
            note: "Sources: 12 CFR 1006.6, 1006.14 and 1006.26. Exceptions apply, including when you give consent.",
          },
          {
            type: "subheading",
            text: "Be careful with old debts",
          },
          "A debt is time-barred when the statute of limitations for suing has run out. The period depends on the law that applies to the debt. In some states, a payment or a written acknowledgment can [[restart the clock|https://consumer.ftc.gov/articles/debt-collection-faqs]]. Consider talking to a lawyer before you pay or admit anything on an old account.",
          {
            type: "subheading",
            text: "Never ignore court papers",
          },
          "A validation letter is not an answer to a lawsuit. Respond to the court by the deadline in the papers, even if you have disputed the debt or believe it is too old. Stopping contact does not cancel a real debt, and a collector may still sue on a debt that is not time-barred.",
          {
            type: "subheading",
            text: "If the collector breaks the rules",
          },
          "Keep a log of calls and copies of every letter. You can [[submit a complaint to the CFPB|https://www.consumerfinance.gov/complaint/]] online or at (855) 411-2372, report the company to the FTC and contact your state attorney general. You may also sue within one year of a violation. Beyond actual damages, a court may award up to $1,000 more in an individual case, plus costs and reasonable attorney's fees.",
        ],
      },
      {
        id: "next-steps",
        heading: "Your Next Steps",
        body: [
          "Start with the date on the notice, since it controls your strongest protection. Then check the figures against your records, put any disagreement in writing and keep proof that you sent it.",
          "If verification shows the debt is yours and still enforceable, decide how to handle it. Ask for any settlement in writing before you pay. To see how long repayment would take at different monthly amounts, run your balances through the [[debt payoff calculator|/calculators/debt-payoff-calculator]]. If several debts are competing for the same money, compare the [[snowball and avalanche methods|/guides/debt-snowball-vs-avalanche]].",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there a required form for a debt validation letter?",
        a: "No. You can use the response section of the collector's notice, one of the CFPB sample letters or your own words. Say what you dispute or what information you want, and keep a copy.",
      },
      {
        q: "Can I dispute a debt by phone?",
        a: "You can tell the collector, but the federal pause in collection depends on a written dispute or request made within the validation period. Put it in writing.",
      },
      {
        q: "Does disputing a debt remove it?",
        a: "No. It pauses collection of the disputed amount until the collector sends verification. If the debt is verified, collection can resume.",
      },
      {
        q: "Can a collector report the debt to the credit bureaus before contacting me?",
        a: "Generally no. It must first speak with you about the debt, or send a letter or electronic message and wait a reasonable period for notice that it was undeliverable.",
      },
      {
        q: "Should I ask the collector to stop contacting me?",
        a: "You can, in writing. It limits further contact but does not erase the debt or prevent a lawsuit, and you may miss chances to resolve it.",
      },
    ],
    sources: [
      "12 CFR 1006.34, notice for validation of debts",
      "12 CFR 1006.38, disputes and requests for original-creditor information",
      "12 CFR 1006.6, communications in debt collection",
      "12 CFR 1006.14, harassing or abusive conduct",
      "12 CFR 1006.26, time-barred debts",
      "12 CFR 1006.30, other prohibited practices",
      "15 U.S.C. 1692g, validation of debts",
      "15 U.S.C. 1692a, definitions",
      "15 U.S.C. 1692k, civil liability",
      "CFPB: information a debt collector has to give you",
      "CFPB: what to do when a debt collector contacts you",
      "CFPB: submit a complaint",
      "FTC: debt collection FAQs",
    ],
    sourceLinks: {
      "12 CFR 1006.34, notice for validation of debts": "https://www.law.cornell.edu/cfr/text/12/1006.34",
      "12 CFR 1006.38, disputes and requests for original-creditor information": "https://www.law.cornell.edu/cfr/text/12/1006.38",
      "12 CFR 1006.6, communications in debt collection": "https://www.law.cornell.edu/cfr/text/12/1006.6",
      "12 CFR 1006.14, harassing or abusive conduct": "https://www.law.cornell.edu/cfr/text/12/1006.14",
      "12 CFR 1006.26, time-barred debts": "https://www.law.cornell.edu/cfr/text/12/1006.26",
      "12 CFR 1006.30, other prohibited practices": "https://www.law.cornell.edu/cfr/text/12/1006.30",
      "15 U.S.C. 1692g, validation of debts": "https://www.law.cornell.edu/uscode/text/15/1692g",
      "15 U.S.C. 1692a, definitions": "https://www.law.cornell.edu/uscode/text/15/1692a",
      "15 U.S.C. 1692k, civil liability": "https://www.law.cornell.edu/uscode/text/15/1692k",
      "CFPB: information a debt collector has to give you": "https://www.consumerfinance.gov/ask-cfpb/what-information-does-a-debt-collector-have-to-give-me-about-a-debt-en-331/",
      "CFPB: what to do when a debt collector contacts you": "https://www.consumerfinance.gov/ask-cfpb/what-should-i-do-when-a-debt-collector-contacts-me-en-1695/",
      "CFPB: submit a complaint": "https://www.consumerfinance.gov/complaint/",
      "FTC: debt collection FAQs": "https://consumer.ftc.gov/articles/debt-collection-faqs",
    },
    calculators: [
      "debt-payoff-calculator",
    ],
    related: [
      "dispute-credit-report-errors",
      "debt-snowball-vs-avalanche",
    ],
    terms: [
      "debt",
      "default",
      "credit-score",
    ],
  },
  {
    slug: "credit-freeze-vs-fraud-alert",
    title: "Credit Freeze vs Fraud Alert: Which One Do You Need?",
    excerpt: "Compare a credit freeze and a fraud alert: what each one blocks, how long it lasts, how to place or lift it for free, and what neither one can stop.",
    category: "Credit",
    keywords: [
      "credit freeze",
      "credit freeze vs fraud alert",
      "how long does a credit freeze last",
      "how to freeze your credit",
      "how to unfreeze credit",
      "extended fraud alert",
      "credit lock",
      "child credit freeze",
    ],
    readTime: "6 min",
    author: "editorial-team",
    reviewer: "",
    published: "2026-12-30",
    updated: "2026-12-30",
    keyTakeaways: [
      "A credit freeze blocks new lenders from seeing your report and stays until you remove it; it is free.",
      "A fraud alert lets lenders see your report but tells them to verify your identity first; the initial alert lasts one year.",
      "A freeze has to be placed at all three credit bureaus, while a fraud alert needs only one request.",
      "Online or phone freeze requests must take effect within one business day, and lifts within one hour.",
      "Neither tool stops fraud on accounts you already have, so keep checking your statements.",
    ],
    sections: [
      {
        id: "short-answer",
        heading: "Credit Freeze or Fraud Alert: The Short Answer",
        body: [
          "A **credit freeze** is the stronger of the two protections: it stops a credit bureau from releasing your report to new lenders until you lift it. A fraud alert leaves your report visible but asks businesses to confirm who you are before they open credit in your name. Both are free.",
          "If you are not planning to apply for credit soon, or your Social Security number has been exposed, a freeze is usually the better fit. If you expect to apply and want a warning flag without unlocking anything, a fraud alert may be enough. You can also use both.",
          {
            type: "table",
            caption: "Credit freeze vs. fraud alerts",
            columns: [
              "Tool",
              "Who can use it",
              "How long it lasts",
              "Where to request it",
            ],
            rows: [
              [
                "Credit freeze",
                "Anyone",
                "Until you remove it",
                "Each of the three bureaus",
              ],
              [
                "Initial fraud alert",
                "Anyone who suspects fraud or identity theft",
                "One year, renewable",
                "Any one bureau",
              ],
              [
                "Extended fraud alert",
                "Identity theft victims with a report",
                "Seven years",
                "Any one bureau",
              ],
              [
                "Active duty alert",
                "Active duty servicemembers",
                "One year, renewable for a deployment",
                "Any one bureau",
              ],
            ],
            note: "All four are free. The three nationwide bureaus are Equifax, Experian and TransUnion.",
          },
        ],
      },
      {
        id: "what-a-freeze-blocks",
        heading: "What a Credit Freeze Does and Does Not Block",
        body: [
          "Lenders usually will not approve an account when they cannot see your file. That makes it much harder for a thief to borrow as you. It also means your own applications can stall: a lender may treat one as incomplete if you leave the freeze on.",
          "A freeze does not lower your credit score, according to the [[CFPB|https://www.consumerfinance.gov/ask-cfpb/what-is-a-credit-freeze-or-security-freeze-on-my-credit-report-en-1341/]]. If you are working on that number, see [[how to build your credit score|/guides/how-to-build-credit-score]].",
          {
            type: "subheading",
            text: "Who can still see a frozen report",
          },
          "The [[federal freeze law|https://www.law.cornell.edu/uscode/text/15/1681c-1]] lists exceptions. A freeze does not apply to reports used by:",
          {
            type: "list",
            items: [
              "Companies you already have or had an account with, and their collectors, to review or collect the account",
              "Insurers for underwriting",
              "Employers, landlords and others doing background screening",
              "Certain government and law enforcement requests, including child support agencies",
              "Prescreened credit and insurance offers",
              "Credit monitoring services you signed up for, and requests you make for your own report or score",
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "A freeze does not guard existing accounts",
            text: "Someone who steals your card number or gets into your bank login is not applying for new credit, so a freeze will not stop them. Review statements and report unfamiliar charges to the card issuer or bank right away.",
          },
        ],
      },
      {
        id: "how-to-freeze",
        heading: "How to Freeze Your Credit at All Three Bureaus",
        body: [
          "A freeze at one bureau does not carry over to the others, so you need three separate requests. The [[USA.gov credit freeze page|https://www.usa.gov/credit-freeze]] says you can ask online, by phone or by mail.",
          {
            type: "steps",
            items: [
              {
                title: "Equifax",
                text: "Use a myEquifax account or call (888) 298-0045, as listed on the [[Equifax freeze page|https://www.equifax.com/personal/credit-report-services/credit-freeze/]].",
              },
              {
                title: "Experian",
                text: "Use a free Experian account or call 888-397-3742. The [[Experian freeze center|https://www.experian.com/freeze/center.html]] also gives a mailing address.",
              },
              {
                title: "TransUnion",
                text: "Go to TransUnion's own website and follow its security freeze instructions for online, phone or mail requests.",
              },
              {
                title: "Save the confirmations",
                text: "Keep each confirmation and your account logins somewhere safe. You will need access to each account when you want to lift a freeze.",
              },
            ],
          },
          {
            type: "subheading",
            text: "Deadlines the bureaus must meet",
          },
          {
            type: "table",
            caption: "Federal deadlines for freeze requests",
            columns: [
              "Action",
              "Online or phone",
              "By mail",
            ],
            rows: [
              [
                "Place a freeze",
                "1 business day",
                "3 business days",
              ],
              [
                "Lift or remove a freeze",
                "1 hour",
                "3 business days",
              ],
            ],
            note: "Counted from when the bureau receives your request. Written confirmation of a new freeze is due within 5 business days of placing it.",
          },
          "Ignore any offer to sell you a freeze. Bureaus do sell **credit locks**, sometimes for a fee, and the CFPB says they are no more effective than a free security freeze.",
        ],
      },
      {
        id: "lifting-a-freeze",
        heading: "How to Unfreeze Credit Before You Apply",
        body: [
          "You can remove a freeze for good or lift it temporarily for a period you choose. A temporary lift means the freeze comes back on its own, so you do not have to remember to restore it.",
          "Ask the lender, landlord or other company which bureau it will check. If it can tell you, lifting only that one may be enough. If it cannot, lift all three.",
          "Do this before you submit the application. Online and phone lifts are fast, but a mailed request can take three business days. Planning matters most for a mortgage or car loan, where a delay can hold up the whole purchase. Before applying, you can also check your numbers with the [[debt-to-income calculator|/calculators/debt-to-income-calculator]].",
        ],
      },
      {
        id: "fraud-alerts",
        heading: "How Fraud Alerts Work",
        body: [
          "You request a fraud alert from just one of the three bureaus, and it must pass the request to the other two. You will have to prove your identity.",
          {
            type: "subheading",
            text: "Initial fraud alert",
          },
          "This is for anyone who suspects in good faith that they are, or are about to become, a victim of fraud or identity theft. It lasts one year and you can renew it. A business that sees it must take reasonable steps to confirm your identity before opening a new credit plan, adding a card or raising a limit at your request. If you list a phone number, it must call you or otherwise verify the application.",
          "Equifax, for example, takes alert requests online, by mail or on its automated line at 888-836-6351, as its [[fraud alert page|https://www.equifax.com/personal/credit-report-services/credit-fraud-alerts/]] explains.",
          {
            type: "subheading",
            text: "Extended fraud alert",
          },
          "This lasts seven years and requires an identity theft report, such as an FTC report or a police report. Businesses must contact you in person or through the contact method you chose before extending that new credit. The bureaus also take you off prescreened credit and insurance offer lists for five years, unless you ask them not to.",
          {
            type: "subheading",
            text: "Active duty alert",
          },
          "Servicemembers on active duty can add an alert that lasts at least one year and removes them from prescreened offer lists for two years.",
          "You can ask a bureau to remove any alert early if you prove your identity. The [[FTC guide to freezes and fraud alerts|https://consumer.ftc.gov/articles/credit-freezes-and-fraud-alerts]] summarizes each option.",
        ],
      },
      {
        id: "children",
        heading: "Freezing a Child's Credit",
        body: [
          "Parents and guardians can request a free freeze for a child under 16. The process differs from an adult freeze, and bureaus may ask for your ID, proof of address, the child's birth certificate and Social Security card, or proof of guardianship, according to the [[FTC guide to child identity theft|https://consumer.ftc.gov/articles/how-protect-your-child-identity-theft]].",
          "Teens who are 16 or 17 can request and remove a freeze themselves. A child's freeze stays until someone with the right to do so asks the bureaus to remove it. Adults with legal authority, such as a guardian or a person holding power of attorney, can also freeze the file of an incapacitated adult.",
        ],
      },
      {
        id: "identity-theft",
        heading: "What to Do if Someone Already Used Your Identity",
        body: [
          "A freeze or alert helps prevent the next account. It does not clean up one that was already opened. Work through these steps:",
          {
            type: "list",
            ordered: true,
            items: [
              "Report the theft at [[IdentityTheft.gov|https://www.identitytheft.gov/]], the FTC's site.",
              "Contact the company where the fraudulent account or charge appeared.",
              "Place a freeze, and consider an extended fraud alert using your identity theft report.",
              "Check your reports. [[AnnualCreditReport.com offers free weekly reports|https://consumer.ftc.gov/articles/free-credit-reports]] from all three bureaus, and you can also call 877-322-8228.",
              "Dispute any account or inquiry that is not yours.",
            ],
          },
          "Our guide to [[disputing credit report errors|/guides/dispute-credit-report-errors]] covers the steps and deadlines. If a collector contacts you about a debt you did not take on, read about the [[debt validation letter|/guides/debt-validation-letter]].",
          "If a bureau misses a deadline or will not process your request, you can [[submit a complaint to the CFPB|https://www.consumerfinance.gov/complaint/]].",
        ],
      },
      {
        id: "bottom-line",
        heading: "Bottom Line: Pick the Protection That Fits",
        body: [
          "Choose a freeze when you want to shut the door to new accounts and can plan a few lifts. Choose a fraud alert when you want one request that reaches all three bureaus and keeps your file available to lenders. Victims of identity theft have a longer alert option worth using alongside a freeze.",
          "Either way, protection is only part of the job. Pull your reports this week, and if you find something that is not yours, follow our [[step-by-step dispute guide|/guides/dispute-credit-report-errors]].",
        ],
      },
    ],
    faqs: [
      {
        q: "How long does a credit freeze last?",
        a: "Under federal law it stays in place until you ask the bureau to remove it. A bureau can also remove one placed because of a material misrepresentation, after notifying you in writing.",
      },
      {
        q: "Is a credit freeze really free?",
        a: "Yes. Placing, temporarily lifting and removing a security freeze at Equifax, Experian and TransUnion costs nothing. A credit lock is a different product and may carry a fee.",
      },
      {
        q: "Can I have a freeze and a fraud alert at the same time?",
        a: "Yes. The freeze limits who can get your report, and the alert tells businesses that can see it to verify your identity before extending new credit.",
      },
      {
        q: "Will a credit freeze stop prescreened offers?",
        a: "No. Prescreened offers are one of the exceptions to a freeze. Extended and active duty alerts remove you from those lists for a set period.",
      },
      {
        q: "Do I need a PIN to lift my freeze?",
        a: "Experian says you no longer need a PIN and can manage the freeze with a free account. Equifax lets phone callers verify identity with a one-time text code or questions based on the credit report.",
      },
    ],
    sources: [
      "15 U.S.C. 1681c-1: fraud alerts and security freezes (Cornell LII)",
      "FTC: Credit freezes and fraud alerts",
      "CFPB: What is a credit freeze or security freeze?",
      "USA.gov: Credit freeze",
      "FTC: How to protect your child from identity theft",
      "FTC: Free credit reports",
      "Equifax: Security freeze",
      "Equifax: Fraud alerts",
      "Experian: Security freeze center",
    ],
    sourceLinks: {
      "15 U.S.C. 1681c-1: fraud alerts and security freezes (Cornell LII)": "https://www.law.cornell.edu/uscode/text/15/1681c-1",
      "FTC: Credit freezes and fraud alerts": "https://consumer.ftc.gov/articles/credit-freezes-and-fraud-alerts",
      "CFPB: What is a credit freeze or security freeze?": "https://www.consumerfinance.gov/ask-cfpb/what-is-a-credit-freeze-or-security-freeze-on-my-credit-report-en-1341/",
      "USA.gov: Credit freeze": "https://www.usa.gov/credit-freeze",
      "FTC: How to protect your child from identity theft": "https://consumer.ftc.gov/articles/how-protect-your-child-identity-theft",
      "FTC: Free credit reports": "https://consumer.ftc.gov/articles/free-credit-reports",
      "Equifax: Security freeze": "https://www.equifax.com/personal/credit-report-services/credit-freeze/",
      "Equifax: Fraud alerts": "https://www.equifax.com/personal/credit-report-services/credit-fraud-alerts/",
      "Experian: Security freeze center": "https://www.experian.com/freeze/center.html",
    },
    calculators: [
      "debt-to-income-calculator",
    ],
    related: [
      "dispute-credit-report-errors",
      "how-to-build-credit-score",
      "debt-validation-letter",
    ],
    terms: [
      "credit-score",
    ],
  },
  {
    slug: "irs-payment-plan",
    title: "IRS Payment Plan: Who Qualifies, Fees and Real Costs",
    excerpt: "Can't pay your tax bill? See how an IRS payment plan works, who can apply online, what the setup fees, interest and penalties cost, and how to keep it.",
    category: "Debt",
    keywords: [
      "IRS payment plan",
      "IRS payment plan online",
      "IRS installment agreement",
      "IRS payment plan fees",
      "Form 9465",
      "can't pay my taxes",
      "IRS short-term payment plan",
      "IRS payment plan interest rate",
    ],
    readTime: "7 min",
    author: "editorial-team",
    reviewer: "",
    published: "2026-12-31",
    updated: "2026-12-31",
    keyTakeaways: [
      "A short-term plan gives individuals up to 180 days to pay, with no setup fee.",
      "A monthly plan set up online costs $29 with direct debit or $69 with other payment methods.",
      "Interest and penalties keep growing until the balance is paid, so a shorter plan costs less.",
      "You can apply online for a long-term plan if you owe $50,000 or less and have filed all required returns.",
      "File your return on time even if you cannot pay, because the penalty for filing late is much larger.",
    ],
    sections: [
      {
        id: "how-it-works",
        heading: "What is an IRS payment plan?",
        body: [
          "An IRS payment plan is an agreement that lets you pay a tax bill over time instead of all at once. The short answer: if you owe less than $100,000, you can ask online for up to 180 days to pay. If you owe $50,000 or less and have filed all required returns, you can ask online for monthly payments.",
          "A plan does not freeze your bill. [[Interest|/glossary/interest]] and penalties keep building until you pay it off. Still, it is far better than ignoring the balance. This guide covers individuals, including sole proprietors and independent contractors. Other businesses follow different rules and cannot apply through the individual online tool.",
          {
            type: "callout",
            tone: "warning",
            title: "File on time, even without the money",
            text: "The [[failure-to-file penalty|https://www.irs.gov/payments/failure-to-file-penalty]] is 5% of the unpaid tax for each month or part of a month your return is late, up to 25%. The failure-to-pay penalty usually starts at 0.5% a month. An extension to file does not give you more time to pay.",
          },
        ],
      },
      {
        id: "plan-types",
        heading: "Short-term and long-term plans compared",
        body: [
          "The IRS offers [[two main kinds of plan|https://www.irs.gov/payments/payment-plans-installment-agreements]] for people who cannot pay in full today.",
          {
            type: "table",
            caption: "IRS payment plan options for individuals",
            columns: [
              "Feature",
              "Short-term plan",
              "Long-term plan",
            ],
            rows: [
              [
                "Time to pay",
                "180 days or less",
                "Monthly payments",
              ],
              [
                "Online limit (tax, penalties and interest)",
                "Less than $100,000",
                "$50,000 or less",
              ],
              [
                "Setup fee online",
                "$0",
                "$29 direct debit, $69 other methods",
              ],
              [
                "Setup fee by phone, mail or in person",
                "$0",
                "$107 direct debit, $178 other methods",
              ],
            ],
            note: "Card payments carry separate processing fees.",
          },
          {
            type: "subheading",
            text: "The Simple Payment Plan",
          },
          "Many monthly plans fall under what the IRS calls a [[Simple Payment Plan|https://www.irs.gov/payments/simple-payment-plans-for-individuals-and-businesses]]. Individuals qualify with $50,000 or less in assessed tax, penalties and interest, as long as they are current on filing and payment requirements. You do not have to send a financial statement, and no lien determination is required. Most people get up to 10 years, which is generally how long the IRS has to collect.",
          {
            type: "subheading",
            text: "The guaranteed installment agreement",
          },
          "Smaller balances have a [[guaranteed plan|https://www.irs.gov/instructions/i9465]]. You may qualify if all of these are true:",
          {
            type: "list",
            ordered: false,
            items: [
              "You owe $10,000 or less in tax, not counting interest and penalties.",
              "In the past 5 years, you filed all income tax returns, paid any income tax due and had no income tax payment plan.",
              "You cannot pay the full amount when it is due.",
              "You agree to pay within 3 years and to follow the tax laws while the plan is open.",
            ],
          },
        ],
      },
      {
        id: "cost",
        heading: "How much an IRS payment plan costs",
        body: [
          "You pay three things: the setup fee, interest and the late-payment penalty.",
          "For January through March 2027, the [[IRS interest rate|https://www.irs.gov/newsroom/interest-rates-increase-for-the-first-quarter-of-2027]] on underpayments by individuals is 8% a year, compounded daily. It was 7% from October through December 2026, and it can change every quarter.",
          "The [[failure-to-pay penalty|https://www.irs.gov/payments/failure-to-pay-penalty]] is 0.5% of the unpaid tax for each month or part of a month, up to 25%. If you filed on time, it drops to 0.25% a month while an approved payment plan is in effect.",
          {
            type: "example",
            title: "Paying off a $6,000 tax balance",
            rows: [
              {
                label: "12 months, about $530 a month",
                value: "About $358 in interest and penalties",
              },
              {
                label: "36 months, about $195 a month",
                value: "About $1,022 in interest and penalties",
              },
              {
                label: "72 months, about $112 a month",
                value: "About $2,040 in interest and penalties",
              },
            ],
            text: "These are our estimates, not an IRS quote. They assume the 8% rate never changes, a return filed on time, the 0.25% penalty from the first month and equal payments. Add the $29 online setup fee for direct debit. Your real bill will differ.",
          },
          "Stretching the plan from one year to six cuts the payment sharply, but the extra cost is more than five times as high. Pick the largest payment you can reliably make. You can compare payoff speeds with the [[debt payoff calculator|/calculators/debt-payoff-calculator]], though it will not model IRS penalties exactly.",
          {
            type: "subheading",
            text: "Lower fees for low-income taxpayers",
          },
          "If your adjusted gross income is at or below 250% of the federal poverty level, the IRS waives the setup fee on a long-term plan when you agree to direct debit. If you cannot use direct debit, the fee is $43, and you are reimbursed when you complete the agreement. If the IRS did not treat you as low income and you think you qualify, send Form 13844 within 30 days of the date on your acceptance letter.",
        ],
      },
      {
        id: "apply",
        heading: "How to apply for an IRS payment plan",
        body: [
          {
            type: "steps",
            items: [
              {
                title: "File every required return",
                text: "Missing returns block the online application for a monthly plan.",
              },
              {
                title: "Gather your details",
                text: "You need an IRS Online Account, which requires photo identification to create. Have your bank routing and account numbers ready for direct debit. If you just filed and have no notice yet, have the balance due from your return.",
              },
              {
                title: "Use the online tool",
                text: "Apply through the [[Online Payment Agreement page|https://www.irs.gov/payments/online-payment-agreement-application]]. You find out right away whether the plan is approved.",
              },
              {
                title: "Choose an amount and date",
                text: "Offer as much as you can afford each month, and pick a due date that falls after your paycheck.",
              },
              {
                title: "Pay while you wait",
                text: "Sending what you can now lowers the balance that penalties and interest are charged on.",
              },
            ],
          },
          {
            type: "subheading",
            text: "If you cannot or prefer not to apply online",
          },
          "You can call 800-829-1040, use the number on your notice, or mail [[Form 9465|https://www.irs.gov/instructions/i9465]], but setup fees for monthly plans are higher. On the form, you can choose a due date from the 1st through the 28th. If you leave the monthly amount blank, the IRS divides your balance by 72 months. The IRS usually answers within 30 days, though it can take longer for returns filed after March 31. To pay through payroll deduction, use Form 2159 instead.",
        ],
      },
      {
        id: "keep-plan",
        heading: "Refunds, levies and how to avoid default",
        body: [
          "The IRS is generally prohibited from levying, meaning seizing money or property, while your request is pending. It also generally holds off while a plan is in effect, for 30 days after a rejection or termination, and during an appeal.",
          "Your future federal refunds will be applied to the debt until it is paid. A refund does not replace your monthly payment, so keep paying on schedule.",
          {
            type: "subheading",
            text: "Keeping the plan in good standing",
          },
          {
            type: "list",
            ordered: false,
            items: [
              "Make at least the minimum payment on time every month.",
              "File all later returns on time and pay what they show.",
              "If your budget changes, revise the plan before you miss a payment.",
            ],
          },
          "You can change the amount or due date in your online account. An online change costs $6, and the IRS lists no fee for changes to an existing direct debit agreement. By phone, mail or in person, a change costs $89.",
          {
            type: "subheading",
            text: "If you get a CP523 notice",
          },
          "A [[CP523 notice|https://www.irs.gov/individuals/understanding-your-cp523-notice]] means you defaulted and the IRS intends to end the agreement and may levy your wages or bank accounts. Pay before the termination date on the notice, and contact the IRS no later than 30 days from the notice date. Ask about reinstating the plan. If you disagree and a phone call does not settle it, you can appeal.",
        ],
      },
      {
        id: "alternatives",
        heading: "If you cannot afford the monthly payment",
        body: [
          "The IRS has [[other options|https://www.irs.gov/taxtopics/tc202]] when a standard plan does not fit:",
          {
            type: "list",
            ordered: false,
            items: [
              "**Partial payment plan:** for a balance you cannot fully pay before the collection period ends. It requires a financial statement and is reviewed every two years.",
              "**Currently not collectible:** collection may be delayed if paying would keep you from covering basic living expenses. Interest and penalties still grow.",
              "**Offer in compromise:** settles the debt for less than you owe, if you meet strict eligibility rules. You must first file all returns and make required estimated payments.",
            ],
          },
          "You can also ask the IRS to remove or reduce a penalty if you had reasonable cause. Interest generally stays unless the penalty it was charged on is removed.",
          "Borrowing to pay the IRS only helps if the loan costs less in total than the plan. Include origination fees and compare the full repayment amount, using the steps in [[how to get a personal loan|/guides/how-to-get-a-personal-loan]].",
        ],
      },
      {
        id: "next-step",
        heading: "Your next step",
        body: [
          "Start by filing, then pay whatever you can without falling behind on essentials. If you can clear the rest within 180 days, the short-term plan avoids a setup fee. If not, a monthly plan with direct debit is the cheapest way to set one up, and paying it off early limits interest and penalties.",
          "Before you choose an amount, list your other debts and see what your budget can carry with the [[debt payoff calculator|/calculators/debt-payoff-calculator]]. If card balances are part of the squeeze, compare the [[debt snowball and avalanche methods|/guides/debt-snowball-vs-avalanche]].",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there a minimum monthly payment for an IRS payment plan?",
        a: "It depends on your balance and the time available to pay it. If you leave the amount blank on Form 9465, the IRS divides the balance by 72 months.",
      },
      {
        q: "Can I pay off an IRS installment agreement early?",
        a: "You can send extra payments. Paying the balance in full stops future penalties and interest.",
      },
      {
        q: "Will the IRS keep my tax refund if I am on a plan?",
        a: "Yes. Future refunds are applied to the debt until it is paid, and you still have to make your scheduled payments.",
      },
      {
        q: "Can I apply if I owe more than $50,000?",
        a: "Not online for a monthly plan. If you owe less than $100,000, you can still apply online for a short-term plan. Otherwise, call the IRS or apply with Form 9465 and any financial information the IRS asks for.",
      },
      {
        q: "Do penalties stop once my plan is approved?",
        a: "No. The failure-to-pay penalty drops to 0.25% a month if you filed on time, and interest keeps accruing until the balance is paid.",
      },
    ],
    sources: [
      "IRS: Payment plans and installment agreements",
      "IRS: Online Payment Agreement application",
      "IRS: Simple Payment Plans",
      "IRS: Topic no. 202, Tax payment options",
      "IRS: Instructions for Form 9465",
      "IRS: Failure to pay penalty",
      "IRS: Failure to file penalty",
      "IRS: Interest rates for the first quarter of 2027",
      "IRS: Quarterly interest rates",
      "IRS: Understanding your CP523 notice",
    ],
    sourceLinks: {
      "IRS: Payment plans and installment agreements": "https://www.irs.gov/payments/payment-plans-installment-agreements",
      "IRS: Online Payment Agreement application": "https://www.irs.gov/payments/online-payment-agreement-application",
      "IRS: Simple Payment Plans": "https://www.irs.gov/payments/simple-payment-plans-for-individuals-and-businesses",
      "IRS: Topic no. 202, Tax payment options": "https://www.irs.gov/taxtopics/tc202",
      "IRS: Instructions for Form 9465": "https://www.irs.gov/instructions/i9465",
      "IRS: Failure to pay penalty": "https://www.irs.gov/payments/failure-to-pay-penalty",
      "IRS: Failure to file penalty": "https://www.irs.gov/payments/failure-to-file-penalty",
      "IRS: Interest rates for the first quarter of 2027": "https://www.irs.gov/newsroom/interest-rates-increase-for-the-first-quarter-of-2027",
      "IRS: Quarterly interest rates": "https://www.irs.gov/payments/quarterly-interest-rates",
      "IRS: Understanding your CP523 notice": "https://www.irs.gov/individuals/understanding-your-cp523-notice",
    },
    calculators: [
      "debt-payoff-calculator",
      "loan-comparison-calculator",
    ],
    related: [
      "debt-snowball-vs-avalanche",
      "how-to-get-a-personal-loan",
      "debt-validation-letter",
    ],
    terms: [
      "interest",
      "debt",
      "default",
      "lien",
    ],
  },
  {
    slug: "how-long-does-a-wire-transfer-take",
    title: "How Long Does a Wire Transfer Take? Can You Reverse It?",
    excerpt: "How long does a wire transfer take? Often the same business day in the U.S. See cut-off times, fees, cancel rules and what to do if money goes astray.",
    category: "Banking",
    keywords: [
      "how long does a wire transfer take",
      "wire transfer time",
      "can a wire transfer be reversed",
      "wire transfer cut-off time",
      "international wire transfer time",
      "wire transfer fee",
      "cancel a wire transfer",
      "wire recall",
    ],
    readTime: "7 min",
    author: "editorial-team",
    reviewer: "",
    published: "2027-01-01",
    updated: "2027-01-01",
    keyTakeaways: [
      "A domestic wire often arrives the same business day if you send it before your bank's cut-off time.",
      "The receiving bank generally must make the money available by the business day after it receives the wire.",
      "Once your bank has accepted a wire, you usually cannot cancel it unless the bank agrees.",
      "Many international transfers sent by consumers can be canceled for free within 30 minutes of payment.",
      "If a wire went to a scammer, call your bank at once and ask for a wire recall.",
    ],
    sections: [
      {
        id: "short-answer",
        heading: "How Long Does a Wire Transfer Take?",
        body: [
          "How long does a wire transfer take? Within the U.S., it often arrives the **same business day** when you send it before your bank's cut-off time. International wires commonly take longer, often one to several business days.",
          "A [[wire transfer|https://www.consumerfinance.gov/ask-cfpb/what-is-a-wire-transfer-en-1163/]] moves money electronically from one bank account to another, in the U.S. or across borders. Speed is its strength. The catch is that a wire is very hard to take back, so check every detail before you send it.",
          {
            type: "table",
            caption: "Example timing at one large bank",
            columns: [
              "Wire",
              "Usual timing at Bank of America",
            ],
            rows: [
              [
                "Domestic, outgoing",
                "Same business day",
              ],
              [
                "Domestic, incoming",
                "Same business day",
              ],
              [
                "International, outgoing",
                "1 to 5 business days",
              ],
              [
                "International, incoming",
                "1 to 2 business days",
              ],
            ],
            note: "From Bank of America's wire transfer page. These are usual times, not guarantees, and other banks differ.",
          },
          "Even when a wire is slower than usual, federal rules limit how long the receiving bank can wait. Money from an electronic payment, which includes a wire, must be [[available for withdrawal|https://www.law.cornell.edu/cfr/text/12/229.10]] no later than the business day after the banking day the bank received it. The bank has received it once it has both the money and the details of which account to credit and how much. That differs from the longer [[holds allowed on checks|/guides/how-long-can-a-bank-hold-a-check]].",
        ],
      },
      {
        id: "cut-off-times",
        heading: "Cut-Off Times, Weekends and Holidays",
        body: [
          "Many U.S. wires travel over Fedwire, the Federal Reserve's wire system. It [[runs Monday through Friday|https://www.frbservices.org/resources/financial-services/wires/operating-hours.html]], except Federal Reserve holidays. Each business day opens at 9:00 p.m. Eastern the evening before and closes at 7:00 p.m., and customer transfers must be in by 6:45 p.m. Eastern.",
          "Those are the system's hours, not yours. Your bank needs time to review the request, so it sets its own, often earlier, deadline. Bank of America, for example, [[lists 5 p.m. Eastern|https://info.bankofamerica.com/en/digital-banking/wire-transfers]] for outgoing wires.",
          {
            type: "subheading",
            text: "A holiday weekend example",
          },
          "January 1, 2027 is a Friday and a holiday. A wire you request on Thursday, December 31, 2026, after your bank's cut-off would generally wait until Monday, January 4. Requested before the cut-off on Thursday, it could go out the same day.",
          "The Federal Reserve plans to add Sundays and weekday holidays to Fedwire's schedule, but it [[expects that change in 2028 or 2029|https://www.govinfo.gov/content/pkg/FR-2025-11-17/html/2025-19942.htm]]. Saturdays are not part of the plan.",
          {
            type: "subheading",
            text: "What can slow a wire down",
          },
          {
            type: "list",
            ordered: false,
            items: [
              "You sent it after the cut-off, on a weekend or on a holiday.",
              "The account number, routing number or name has a mistake.",
              "Your bank needs to confirm that the request really came from you.",
              "An international wire passes through more than one bank or involves a currency exchange.",
            ],
          },
        ],
      },
      {
        id: "fees",
        heading: "What a Wire Transfer Costs",
        body: [
          "Fees depend on the bank, the account and how you send the money. These are two published examples for personal accounts; your account may waive some charges.",
          {
            type: "table",
            caption: "Published wire fees at two large banks",
            columns: [
              "Wire",
              "Wells Fargo",
              "Bank of America",
            ],
            rows: [
              [
                "Incoming",
                "$0",
                "Up to $15",
              ],
              [
                "Outgoing domestic",
                "$30 digital, $40 at a branch",
                "$30",
              ],
              [
                "Outgoing international in U.S. dollars",
                "$30 digital, $40 at a branch",
                "$45",
              ],
              [
                "Outgoing international in foreign currency",
                "$0 digital",
                "No transfer fee",
              ],
            ],
            note: "From the Wells Fargo fee page (effective September 11, 2026) and Bank of America's wire page. Other banks in the chain may charge their own fees.",
          },
          "A $0 fee on a foreign currency wire does not make it free. The exchange rate can include a markup, so compare how much money actually arrives. Our guide to [[sending money abroad|/guides/send-money-abroad]] covers other options and costs.",
          "If the transfer is not urgent, ask about an [[ACH transfer|https://www.consumerfinance.gov/ask-cfpb/what-is-an-ach-transaction-en-1065/]]. ACH is the network used for direct deposit and many bill payments. It can be same-day, but some payments take a few days.",
        ],
      },
      {
        id: "cancel",
        heading: "Can You Cancel or Reverse a Wire Transfer?",
        body: [
          "Sometimes, but do not count on it. Wires between banks are mainly governed by Article 4A of the Uniform Commercial Code, which states have adopted into their laws. The protections you know from debit cards generally do not apply: the federal electronic transfer rule [[excludes Fedwire and similar wire systems|https://www.law.cornell.edu/cfr/text/12/1005.3]].",
          {
            type: "subheading",
            text: "Domestic wires",
          },
          "Your cancellation works if your bank [[gets it in time to act before accepting the wire|https://www.law.cornell.edu/ucc/4A/4A-211]]. After acceptance, it generally takes the bank's agreement, and the receiving side has to go along. If the recipient's bank has already accepted the payment, cancellation still generally needs agreement and is limited to cases such as an unauthorized order, a duplicate, the wrong recipient or too large an amount.",
          "A Fedwire payment is [[final and irrevocable once it settles|https://www.govinfo.gov/content/pkg/FR-2025-11-17/html/2025-19942.htm]] between the banks. A **recall** is a request to get the money back, not a guarantee.",
          {
            type: "subheading",
            text: "International wires and the 30-minute rule",
          },
          "A consumer sending more than $15 abroad for personal or household use through a covered company has a [[remittance transfer|https://www.law.cornell.edu/cfr/text/12/1005.30]]. You can generally [[cancel within 30 minutes of paying|https://www.law.cornell.edu/cfr/text/12/1005.34]] if the money has not been picked up or deposited. The provider must refund the full amount, including fees and applicable taxes, within three business days of your request.",
          "If you schedule the transfer at least three business days ahead, the rule is different: your request must [[arrive at least three business days before|https://www.law.cornell.edu/cfr/text/12/1005.36]] the transfer date. Companies that send 500 or fewer of these transfers a year generally fall outside the rule.",
        ],
      },
      {
        id: "problems",
        heading: "Wrong Account, Missing Wire or Unauthorized Transfer",
        body: [
          "Call your bank as soon as something looks off. Have the date, amount, recipient details and confirmation number ready, and follow up in writing.",
          {
            type: "subheading",
            text: "You typed the wrong account number",
          },
          "The account number matters more than the name. If they point to different people and the receiving bank does not know it, the bank [[may rely on the number|https://www.law.cornell.edu/ucc/4A/4A-207]]. You may still be protected if your own bank cannot show that you were told, before it accepted your order, that the number alone might be used. Check the wire form or agreement you signed, because that notice is often there.",
          {
            type: "subheading",
            text: "The wire never arrived",
          },
          "Ask your bank to trace it. If a transfer is never completed to the recipient's bank, you generally [[do not owe the money and can get it back with interest|https://www.law.cornell.edu/ucc/4A/4A-402]]. This does not cover money that reached the account you named by mistake or through a scam.",
          {
            type: "subheading",
            text: "You did not authorize the wire",
          },
          "The bank generally [[must refund an unauthorized order|https://www.law.cornell.edu/ucc/4A/4A-204]]. There is a major exception: if you agreed to a [[commercially reasonable security procedure|https://www.law.cornell.edu/ucc/4A/4A-202]] and the bank followed it in good faith, the order can count as yours even though you did not send it.",
          "Report it fast. Waiting more than a reasonable time, which cannot exceed 90 days after you are notified, can cost you the interest on a refund. Separately, if you do not object within [[one year of a notice|https://www.law.cornell.edu/ucc/4A/4A-505]] that identifies the payment, you can lose the right to dispute the bank keeping the money.",
          {
            type: "subheading",
            text: "An international transfer went wrong",
          },
          "For a covered remittance, send an error notice [[within 180 days|https://www.law.cornell.edu/cfr/text/12/1005.33]] of the promised availability date. The provider generally has 90 days to investigate. You can lose the money if you gave a wrong account number and the provider warned you of that risk and meets the rule's other conditions.",
        ],
      },
      {
        id: "scams",
        heading: "How to Avoid Wire Fraud",
        body: [
          "Scammers like wires because the money moves quickly. Homebuyers are a known target: a fake email that looks like it comes from your agent or title company gives new payment instructions just before closing.",
          {
            type: "steps",
            items: [
              {
                title: "Get a trusted phone number early",
                text: "Write down the number of your settlement agent before any money is due.",
              },
              {
                title: "Confirm by phone or in person",
                text: "Check the account name and number using that saved number, never one from an email.",
              },
              {
                title: "Treat changes as a warning",
                text: "Last-minute new instructions are a classic sign of [[closing fraud|https://www.consumerfinance.gov/archive/blog/mortgage-closing-scams-how-protect-yourself-and-your-closing-funds/]].",
              },
              {
                title: "Check again after sending",
                text: "Ask the recipient to confirm the money arrived.",
              },
            ],
          },
          "If you sent money to a scammer, contact your bank or wire company immediately and ask for a recall. Then file a report with the FBI at [[ic3.gov|https://www.ic3.gov/]]. You can also tell the FTC at ReportFraud.ftc.gov. For companies such as Western Union or MoneyGram, the [[FTC says to report it to the company right away|https://consumer.ftc.gov/articles/what-do-if-you-were-scammed]] and ask for a refund.",
        ],
      },
      {
        id: "bottom-line",
        heading: "The Bottom Line",
        body: [
          "Plan around business days and your bank's deadline, not the clock alone. For a payment with a hard due date, such as a home closing, ask your bank a day or more early what its cut-off is, what it charges and how it verifies your request.",
          "Treat the send button as final. A two-minute phone check of the account number is far easier than a recall.",
          "Buying a home? Read our [[first-time buyer mortgage guide|/guides/first-time-buyer-mortgage-guide]] to prepare for closing before you wire any funds.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do wire transfers go through on Saturdays?",
        a: "Fedwire is closed on Saturdays, Sundays and Federal Reserve holidays. A request made then generally waits for the next business day.",
      },
      {
        q: "Is a wire faster than ACH?",
        a: "A domestic wire often arrives the same business day. ACH can also be same-day, but some ACH payments take a few days. Ask your bank what each option costs and when it would arrive.",
      },
      {
        q: "Can my bank reverse a wire after the recipient has the money?",
        a: "It can ask, but recovery is not guaranteed. Once the recipient's bank has accepted the payment, cancellation is allowed only in limited cases and generally needs that bank's agreement.",
      },
      {
        q: "Do I pay a fee to receive a wire?",
        a: "It depends on the bank and account. Wells Fargo lists no incoming wire fee for consumer accounts, while Bank of America lists up to $15.",
      },
      {
        q: "Where can I complain if my bank does not help?",
        a: "You can submit a complaint to the Consumer Financial Protection Bureau after contacting the company and explaining the problem.",
      },
    ],
    sources: [
      "CFPB: What is a wire transfer?",
      "Federal Reserve Financial Services: Fedwire operating hours",
      "Federal Register: Expansion of Fedwire operating days",
      "12 CFR 229.10: Next-day availability",
      "12 CFR 229.2: Regulation CC definitions",
      "UCC 4A-211: Cancellation of payment orders",
      "UCC 4A-207: Misdescription of beneficiary",
      "UCC 4A-202: Authorized and verified payment orders",
      "UCC 4A-204: Refund of unauthorized payment orders",
      "UCC 4A-402: Refund if a transfer is not completed",
      "UCC 4A-505: One-year limit to object",
      "12 CFR 1005.3: Regulation E coverage",
      "12 CFR 1005.30: Remittance transfer definitions",
      "12 CFR 1005.33: Remittance error resolution",
      "12 CFR 1005.34: Remittance cancellation and refunds",
      "12 CFR 1005.36: Scheduled remittance transfers",
      "CFPB: Mortgage closing scams",
      "CFPB: What is an ACH transaction?",
      "FTC: What to do if you were scammed",
      "Bank of America: Wire transfers",
      "Wells Fargo: Service fees",
    ],
    sourceLinks: {
      "CFPB: What is a wire transfer?": "https://www.consumerfinance.gov/ask-cfpb/what-is-a-wire-transfer-en-1163/",
      "Federal Reserve Financial Services: Fedwire operating hours": "https://www.frbservices.org/resources/financial-services/wires/operating-hours.html",
      "Federal Register: Expansion of Fedwire operating days": "https://www.govinfo.gov/content/pkg/FR-2025-11-17/html/2025-19942.htm",
      "12 CFR 229.10: Next-day availability": "https://www.law.cornell.edu/cfr/text/12/229.10",
      "12 CFR 229.2: Regulation CC definitions": "https://www.law.cornell.edu/cfr/text/12/229.2",
      "UCC 4A-211: Cancellation of payment orders": "https://www.law.cornell.edu/ucc/4A/4A-211",
      "UCC 4A-207: Misdescription of beneficiary": "https://www.law.cornell.edu/ucc/4A/4A-207",
      "UCC 4A-202: Authorized and verified payment orders": "https://www.law.cornell.edu/ucc/4A/4A-202",
      "UCC 4A-204: Refund of unauthorized payment orders": "https://www.law.cornell.edu/ucc/4A/4A-204",
      "UCC 4A-402: Refund if a transfer is not completed": "https://www.law.cornell.edu/ucc/4A/4A-402",
      "UCC 4A-505: One-year limit to object": "https://www.law.cornell.edu/ucc/4A/4A-505",
      "12 CFR 1005.3: Regulation E coverage": "https://www.law.cornell.edu/cfr/text/12/1005.3",
      "12 CFR 1005.30: Remittance transfer definitions": "https://www.law.cornell.edu/cfr/text/12/1005.30",
      "12 CFR 1005.33: Remittance error resolution": "https://www.law.cornell.edu/cfr/text/12/1005.33",
      "12 CFR 1005.34: Remittance cancellation and refunds": "https://www.law.cornell.edu/cfr/text/12/1005.34",
      "12 CFR 1005.36: Scheduled remittance transfers": "https://www.law.cornell.edu/cfr/text/12/1005.36",
      "CFPB: Mortgage closing scams": "https://www.consumerfinance.gov/archive/blog/mortgage-closing-scams-how-protect-yourself-and-your-closing-funds/",
      "CFPB: What is an ACH transaction?": "https://www.consumerfinance.gov/ask-cfpb/what-is-an-ach-transaction-en-1065/",
      "FTC: What to do if you were scammed": "https://consumer.ftc.gov/articles/what-do-if-you-were-scammed",
      "Bank of America: Wire transfers": "https://info.bankofamerica.com/en/digital-banking/wire-transfers",
      "Wells Fargo: Service fees": "https://www.wellsfargo.com/mobile-online-banking/service-fees/",
    },
    calculators: [],
    related: [
      "how-long-can-a-bank-hold-a-check",
      "send-money-abroad",
      "first-time-buyer-mortgage-guide",
    ],
    terms: [
      "closing-costs",
      "down-payment",
    ],
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);

/**
 * Guides from newest to oldest by publish date. Guides published the same day
 * keep their order of addition: the one added last to this file counts as newest.
 */
export const guidesNewestFirst = guides
  .map((guide, index) => ({ guide, index }))
  .sort((a, b) => b.guide.published.localeCompare(a.guide.published) || b.index - a.index)
  .map(({ guide }) => guide);