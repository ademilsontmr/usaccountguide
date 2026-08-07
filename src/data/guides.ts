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
  sections: { id: string; heading: string; body: string[] }[];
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
    related: ["apr-vs-interest-rate", "debt-snowball-vs-avalanche"],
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
    related: ["how-loan-interest-works", "credit-score-and-borrowing-costs"],
    terms: ["apr", "interest", "origination-fee"],
  },
  {
    slug: "debt-snowball-vs-avalanche",
    title: "Debt Snowball vs Avalanche: Which Actually Clears Debt Faster?",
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
    related: ["how-loan-interest-works", "credit-score-and-borrowing-costs"],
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
    related: ["how-loan-interest-works", "apr-vs-interest-rate"],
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
    related: ["apr-vs-interest-rate", "debt-snowball-vs-avalanche"],
    terms: ["credit-score", "apr"],
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);