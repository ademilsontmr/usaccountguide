import type { ChangeNote } from "@/components/editorial-byline";

/** Rich content blocks a guide section can mix with plain paragraphs. Strings support [[label|/path]] links. */
export type GuideBlock =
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
  excerpt: string;
  category: string;
  keywords: string[];
  readTime: string;
  author: string;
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
    category: "Fundamentals",
    keywords: [
      "how loan interest works",
      "loan interest explained",
      "amortization interest",
      "why payments are mostly interest",
      "loan overpayment",
    ],
    readTime: "7 min",
    author: "elena-marsh",
    reviewer: "daniel-okafor",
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
      "Consumer Financial Protection Bureau — Understanding loan options",
      "Federal Reserve — Consumer Credit Statistical Release G.19",
    ],
    calculators: ["loan-calculator", "extra-payment-calculator", "mortgage-calculator"],
    related: ["apr-vs-interest-rate", "debt-snowball-vs-avalanche", "how-to-calculate-loan-payment"],
    terms: ["amortization", "principal", "interest"],
  },
  {
    slug: "apr-vs-interest-rate",
    title: "APR vs Interest Rate: The Difference That Costs You Money",
    excerpt:
      "Two loans quoted at the same rate can cost thousands apart. Here is how to read the number that actually matters.",
    category: "Rates",
    keywords: [
      "APR vs interest rate",
      "APR explained",
      "interest rate vs APR",
      "true cost of borrowing",
      "loan fees APR",
    ],
    readTime: "6 min",
    author: "elena-marsh",
    reviewer: "priya-raman",
    published: "2026-03-04",
    updated: "2026-07-28",
    sections: [
      {
        id: "definitions",
        heading: "What each number measures",
        body: [
          "The interest rate prices the money you borrow. The [[APR|/glossary/apr]] prices the whole transaction: the rate plus mandatory fees, expressed as an annualised percentage. Where there are no fees, the two are identical. Where fees exist, the APR is always higher.",
        ],
      },
      {
        id: "why-it-matters",
        heading: "Why the gap matters",
        body: [
          "Lenders compete on the headline rate because it is the number borrowers shop on. Fees are where margin hides. A 6.00% loan with $6,000 of closing costs can be more expensive than a 6.35% loan with none.",
          "APR normalises this, which is why regulators mandate its disclosure. It is the only rate figure designed for direct comparison — model it with our [[APR calculator|/calculators/apr-calculator]] or [[loan comparison calculator|/calculators/loan-comparison-calculator]].",
        ],
      },
      {
        id: "limits",
        heading: "Where APR breaks down",
        body: [
          "APR assumes you hold the loan for the full term. If you expect to sell, [[refinance|/glossary/refinancing]] or repay early, up-front fees are amortized over a much shorter period and your true cost is higher than the disclosed APR.",
          "For short holding periods, compare the total of payments plus fees at your expected exit date instead.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is APR always higher than the interest rate?",
        a: "It is equal when the loan has no fees, and higher whenever mandatory fees apply. It is never lower.",
      },
      {
        q: "Which should I compare offers on?",
        a: "APR, unless you plan to repay early — in which case compare total payments plus fees up to your expected exit date.",
      },
    ],
    sources: ["Truth in Lending Act (Regulation Z) disclosure requirements"],
    calculators: ["apr-calculator", "loan-comparison-calculator", "personal-loan-calculator"],
    related: ["how-loan-interest-works", "credit-score-and-borrowing-costs", "mortgage-refinance-break-even"],
    terms: ["apr", "interest", "origination-fee"],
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
    author: "priya-raman",
    reviewer: "elena-marsh",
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
    sources: ["Journal of Consumer Research — debt repayment and motivation", "Consumer Financial Protection Bureau"],
    calculators: ["debt-payoff-calculator", "debt-consolidation-calculator", "debt-to-income-calculator"],
    related: ["how-loan-interest-works", "credit-score-and-borrowing-costs", "debt-consolidation-loan-guide", "credit-card-interest-explained"],
    terms: ["debt", "interest"],
  },
  {
    slug: "first-time-buyer-mortgage-guide",
    title: "The First-Time Buyer's Mortgage Guide",
    excerpt:
      "Deposit, DTI, PITI and PMI explained in order, with the numbers lenders actually test you against.",
    category: "Mortgage",
    keywords: [
      "first time home buyer guide",
      "first mortgage guide",
      "home buying checklist",
      "DTI mortgage",
      "PMI down payment",
    ],
    readTime: "10 min",
    author: "daniel-okafor",
    reviewer: "elena-marsh",
    published: "2026-04-16",
    updated: "2026-07-28",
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
    terms: ["pmi", "debt-to-income", "loan-to-value", "amortization"],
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
    author: "priya-raman",
    reviewer: "daniel-okafor",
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
    terms: ["credit-score", "apr"],
  },
  {
    slug: "how-to-calculate-loan-payment",
    title: "How to Calculate a Monthly Loan Payment (Formula + Examples)",
    excerpt:
      "The exact amortization formula lenders use, worked step by step on a $20,000 loan — plus how term length changes what you pay.",
    category: "Fundamentals",
    keywords: [
      "how to calculate loan payment",
      "monthly payment formula",
      "loan payment formula",
      "amortization formula",
      "calculate monthly loan payment",
      "loan payment calculation example",
    ],
    readTime: "8 min",
    author: "elena-marsh",
    reviewer: "priya-raman",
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
      "Consumer Financial Protection Bureau — What is amortization and how could it affect my loan?",
      "Truth in Lending Act (Regulation Z) — payment schedule and finance charge disclosures",
      "Microsoft Support — PMT, IPMT and PPMT function documentation",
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
    author: "daniel-okafor",
    reviewer: "elena-marsh",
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
      "Consumer Financial Protection Bureau — Explore interest rates and loan terms",
      "Fannie Mae Selling Guide — eligible loan terms",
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
    author: "daniel-okafor",
    reviewer: "priya-raman",
    published: "2026-11-18",
    updated: "2026-11-19",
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
    terms: ["debt-to-income", "piti", "down-payment", "pmi", "pre-approval"],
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
    author: "priya-raman",
    reviewer: "daniel-okafor",
    published: "2026-11-17",
    updated: "2026-11-19",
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
      "VA Lenders Handbook (M26-7) — debt-to-income and residual income",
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
    author: "daniel-okafor",
    reviewer: "elena-marsh",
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
      "Consumer Financial Protection Bureau — Refinancing your mortgage",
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
    author: "elena-marsh",
    reviewer: "daniel-okafor",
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
      "Consumer Financial Protection Bureau — Paying extra toward your mortgage",
      "Consumer Financial Protection Bureau — Prepayment penalties",
      "LoanWise365 amortization model (month-by-month simulation, interest compounded monthly)",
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
    author: "priya-raman",
    reviewer: "elena-marsh",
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
    terms: ["debt-consolidation", "origination-fee", "balance-transfer", "credit-utilization", "personal-loan"],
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
    author: "elena-marsh",
    reviewer: "priya-raman",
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
    author: "priya-raman",
    reviewer: "elena-marsh",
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