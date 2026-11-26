import type { ComparisonPage, ProductPick } from "@/data/product-types";
import { COMPARISON_PICKS } from "@/data/comparison-picks";

const PUBLISHED = "2026-11-19";
const UPDATED = "2026-11-19";

const picks = (key: string): ProductPick[] => COMPARISON_PICKS[key] ?? [];

const BANK_TEAM = { author: "editorial-team", reviewer: "editorial-team", published: PUBLISHED, updated: UPDATED };
const CARD_TEAM = { author: "editorial-team", reviewer: "editorial-team", published: PUBLISHED, updated: UPDATED };

/** Comparison pages added after the original twelve. Appended to comparisonPages in comparisons.ts. */
export const moreComparisonPages: ComparisonPage[] = [
  {
    hub: "best-banks",
    slug: "cd-rates",
    title: "Best CD Rates (2026): Terms, APYs & Penalties",
    h1: "Best CD Rates",
    description:
      "Certificates of deposit from online banks and credit unions compared by term, APY, minimum deposit and early withdrawal penalty, with official links.",
    keywords: ["best CD rates", "CD rates", "certificate of deposit rates", "1 year CD rates", "no penalty CD", "best CD accounts"],
    ...BANK_TEAM,
    intro: [
      "A certificate of deposit locks in a fixed APY for a set term. In exchange, you agree to leave the money alone until maturity or pay an early withdrawal penalty. That makes the term and the penalty just as important as the headline rate.",
      "The table shows each institution's rate for the term closest to one year; open any product to see its full list of terms, minimum deposit and the penalty exactly as the institution publishes it.",
    ],
    keyTakeaways: [
      "The rate is fixed for the term — it cannot drop, but it will not rise either.",
      "Early withdrawal penalties are usually a set number of days or months of interest and grow with the term.",
      "No-penalty CDs let you withdraw early for free but usually pay less.",
      "CDs at FDIC banks and NCUA credit unions are insured up to $250,000 per depositor, per institution, per ownership category.",
    ],
    picks: picks("cd-rates"),
    sections: [
      {
        id: "how-to-choose",
        heading: "How to choose a CD",
        body: [
          {
            type: "steps",
            items: [
              { title: "Fix the date first", text: "Pick the term that ends when you need the money. A higher rate on a longer term is worth little if you have to break the CD." },
              { title: "Compare APY for that term", text: "Institutions often pay their best rate on one or two specific terms, not the longest." },
              { title: "Read the penalty", text: "Check how many days of interest an early withdrawal costs, and whether partial withdrawals are allowed." },
              { title: "Check the minimum", text: "Some CDs have no minimum; others need $500, $1,000 or more, and credit unions may pay more on larger tiers." },
              { title: "Note the maturity rules", text: "Most CDs renew automatically after a short grace period." },
            ],
          },
        ],
      },
      {
        id: "what-you-earn",
        heading: "What $10,000 earns in a CD",
        body: [
          {
            type: "table",
            caption: "Interest on $10,000 over one year at different APYs",
            columns: ["APY", "Interest after 12 months", "Value at maturity"],
            rows: [
              ["3.50%", "$350", "$10,350"],
              ["4.00%", "$400", "$10,400"],
              ["4.25%", "$425", "$10,425"],
              ["4.50%", "$450", "$10,450"],
            ],
            note: "Arithmetic illustration; each product page shows the institution's actual published rate.",
          },
          "For multi-year terms and regular deposits, use the [[compound interest calculator|/calculators/compound-interest-calculator]].",
        ],
      },
      {
        id: "penalty-vs-no-penalty",
        heading: "Traditional CD or no-penalty CD?",
        body: [
          {
            type: "table",
            caption: "Traditional vs no-penalty CDs",
            columns: ["", "Traditional CD", "No-penalty CD"],
            rows: [
              ["Rate", "Usually higher", "Usually lower"],
              ["Early withdrawal", "Costs days or months of interest", "Free after an initial waiting period, normally for the full balance only"],
              ["Terms offered", "Wide range", "Often a single term around 11–13 months"],
              ["Good for", "Money with a firm date", "Money you might need, or when you expect rates to rise"],
            ],
          },
          {
            type: "example",
            title: "Breaking a $10,000 one-year CD at 4.00% after four months",
            rows: [
              { label: "Interest earned so far", value: "About $132" },
              { label: "90-day interest penalty", value: "$98.63" },
              { label: "180-day interest penalty", value: "$197.26 — more than the interest earned" },
            ],
            text: "With a long penalty and an early exit, part of the penalty comes out of your principal.",
          },
        ],
      },
      {
        id: "ladder",
        heading: "Use a ladder instead of guessing rates",
        body: [
          "Splitting your money across several terms — for example five CDs maturing one year apart — gives you regular access and averages out rate changes. The full method, with a worked $10,000 example, is in our [[CD ladder guide|/guides/cd-ladder-guide]].",
          {
            type: "callout",
            tone: "info",
            title: "Credit unions call them share certificates",
            text: "A share certificate works the same way as a bank CD and is insured by the NCUA rather than the FDIC. You must be eligible to join the credit union first.",
          },
        ],
      },
    ],
    faqs: [
      { q: "Who has the best CD rates?", a: "Online banks and credit unions usually pay the highest CD rates because of their lower overheads. The best rate depends on the term you need — compare the rate table on each product page." },
      { q: "Are CD rates fixed?", a: "Yes. A standard CD's rate is fixed from opening until maturity. Bump-up CDs are the exception, allowing a rate increase under set conditions." },
      { q: "What is the penalty for withdrawing a CD early?", a: "It is set by each institution, typically a number of days or months of interest that increases with the term. Each product page lists the published penalty." },
      { q: "Is a CD better than a high-yield savings account?", a: "A CD is better for money with a known date, because the rate is guaranteed. A [[high-yield savings account|/best-banks/high-yield-savings-accounts]] is better for money you may need at any time." },
      { q: "Is CD interest taxable?", a: "Yes. It is ordinary income in the year it is credited, reported by the bank on Form 1099-INT." },
      { q: "What happens when my CD matures?", a: "You get a short grace period to withdraw or change terms. If you do nothing, most CDs renew automatically for the same term at the then-current rate." },
    ],
    related: [
      { hub: "best-banks", slug: "high-yield-savings-accounts" },
      { hub: "best-banks", slug: "money-market-accounts" },
      { hub: "best-banks", slug: "" },
    ],
  },
  {
    hub: "best-banks",
    slug: "money-market-accounts",
    title: "Best Money Market Accounts (2026): APYs & Access",
    h1: "Best Money Market Accounts",
    description:
      "Money market accounts compared on APY, minimum balance, fees and check or debit card access, with each bank's conditions and official link.",
    keywords: ["best money market accounts", "money market account rates", "money market account", "MMA rates", "money market vs savings"],
    ...BANK_TEAM,
    intro: [
      "A money market account (MMA) is an insured deposit account that blends a savings-style variable APY with some checking-style access, such as checks or a debit card. It suits savings you occasionally need to spend from directly.",
    ],
    keyTakeaways: [
      "Money market accounts are deposits insured by the FDIC or NCUA — not the same thing as money market mutual funds.",
      "Rates are variable and may be tiered by balance.",
      "Check-writing or debit access is the main advantage over a savings account.",
      "Compare the APY against high-yield savings accounts before choosing; either can pay more.",
    ],
    picks: picks("money-market-accounts"),
    sections: [
      {
        id: "mma-vs",
        heading: "Money market account vs savings account vs money market fund",
        body: [
          {
            type: "table",
            caption: "Three products with similar names",
            columns: ["", "Money market account", "High-yield savings", "Money market fund"],
            rows: [
              ["What it is", "Bank or credit union deposit", "Bank or credit union deposit", "Mutual fund holding short-term debt"],
              ["Insured", "FDIC or NCUA", "FDIC or NCUA", "No — SIPC covers the brokerage, not losses"],
              ["Rate", "Variable APY", "Variable APY", "Variable yield"],
              ["Access", "Transfers, often checks or debit card", "Transfers", "Sell shares through a brokerage"],
              ["Typical minimum", "Sometimes higher", "Often $0", "Varies by fund"],
            ],
          },
        ],
      },
      {
        id: "what-to-check",
        heading: "What to check before opening",
        body: [
          {
            type: "list",
            items: [
              "**Balance tiers:** whether the advertised APY applies to your balance or only to larger ones.",
              "**Minimum to open and to avoid fees.**",
              "**Access:** checks, debit card, ATM network and any monthly transaction limits the bank sets.",
              "**Transfer limits** to and from external banks.",
              "**Insurance:** the bank's FDIC membership or the credit union's NCUA coverage.",
            ],
          },
          "Unsure how coverage applies to larger balances? Read [[FDIC insurance explained|/guides/fdic-insurance-explained]].",
        ],
      },
      {
        id: "who-its-for",
        heading: "Who a money market account suits",
        body: [
          {
            type: "list",
            items: [
              "Savers who want to pay an occasional large bill — tuition, taxes, a contractor — straight from savings.",
              "People keeping a home down payment liquid while still earning interest.",
              "Anyone who wants an emergency fund with a debit card or checks attached.",
            ],
          },
          "If you never need direct spending access, compare [[high-yield savings accounts|/best-banks/high-yield-savings-accounts]]; if the money has a fixed date, compare [[CD rates|/best-banks/cd-rates]].",
        ],
      },
    ],
    faqs: [
      { q: "Is a money market account safe?", a: "Yes, when held at an FDIC-insured bank or NCUA-insured credit union: deposits are covered up to $250,000 per depositor, per institution, per ownership category." },
      { q: "Can I write checks from a money market account?", a: "Many money market accounts include checks or a debit card, though some limit the number of transactions per month. Check the account's terms." },
      { q: "Do money market accounts have withdrawal limits?", a: "The federal six-per-month limit was lifted in 2020, but individual banks may still set their own limits and fees." },
      { q: "Is a money market account better than a savings account?", a: "Only if you value the extra access or it pays a higher APY for your balance. Otherwise a high-yield savings account does the same job." },
      { q: "Is money market account interest taxable?", a: "Yes, as ordinary income, reported on Form 1099-INT." },
    ],
    related: [
      { hub: "best-banks", slug: "high-yield-savings-accounts" },
      { hub: "best-banks", slug: "cd-rates" },
      { hub: "best-banks", slug: "online-banks" },
    ],
  },
  {
    hub: "best-banks",
    slug: "banking-apps",
    title: "Best Banking Apps & Neobanks (2026) Compared",
    h1: "Best Banking Apps and Neobanks",
    description:
      "Chime, Current, Varo, Wealthfront and other mobile-first accounts compared on fees, overdraft, ATM access, cash deposits and how FDIC insurance applies.",
    keywords: ["best banking apps", "neobanks", "best neobank", "Chime vs Varo", "mobile banking apps", "fintech bank accounts"],
    ...BANK_TEAM,
    intro: [
      "Mobile-first accounts compete on low fees, early direct deposit and small fee-free overdrafts. Some are chartered banks; many are technology companies whose accounts are held at partner banks. That difference decides how your deposits are insured, so we state it for every product.",
    ],
    keyTakeaways: [
      "Most banking apps charge no monthly fee and no minimum balance.",
      "A fintech company is not a bank: FDIC insurance passes through its partner bank(s).",
      "Fee-free overdraft features usually require qualifying direct deposits and have low limits.",
      "Depositing cash often costs a fee at a retailer.",
    ],
    picks: picks("banking-apps"),
    sections: [
      {
        id: "bank-or-fintech",
        heading: "Bank or fintech: check who holds your money",
        body: [
          {
            type: "steps",
            items: [
              { title: "Find the disclosure", text: "The footer of the app's site says either “Member FDIC” for a bank, or “banking services provided by …” for a fintech company." },
              { title: "Look up the bank", text: "Search the named bank in the FDIC's BankFind tool." },
              { title: "Understand pass-through insurance", text: "It covers you if the partner bank fails, once your money is on deposit there and records identify you as the owner. It does not cover the failure of the fintech company itself." },
              { title: "Keep records", text: "Download statements regularly so you can document your balance." },
            ],
          },
          "More detail in [[FDIC insurance explained|/guides/fdic-insurance-explained]].",
        ],
      },
      {
        id: "features",
        heading: "Features worth comparing",
        body: [
          {
            type: "table",
            caption: "Common banking-app features and their conditions",
            columns: ["Feature", "What it does", "Usual condition"],
            rows: [
              ["Early direct deposit", "Pay arrives up to two days early", "Depends on when your employer sends the file"],
              ["Fee-free overdraft", "Covers small shortfalls without a fee", "Qualifying direct deposits; a limit set by the provider"],
              ["Fee-free ATMs", "Withdrawals at a partner network", "Fees apply outside the network"],
              ["Cash deposit", "Add cash at retailers", "Often a retailer fee per deposit"],
              ["Savings rate boosts", "Higher APY on a linked savings feature", "Direct deposit or balance caps"],
            ],
          },
        ],
      },
      {
        id: "limits",
        heading: "Where banking apps fall short",
        body: [
          {
            type: "list",
            items: [
              "No branches, and support is by chat, phone or email only.",
              "Paper checks, cashier's checks and wire transfers may be unavailable.",
              "Joint accounts are not offered by every app.",
              "Accounts can be frozen during fraud reviews with no branch to visit.",
            ],
          },
          "If any of these matter, compare full-service [[online banks|/best-banks/online-banks]] and [[checking accounts|/best-banks/checking-accounts]].",
        ],
      },
    ],
    faqs: [
      { q: "Are neobanks safe?", a: "Deposits are FDIC insured when they are held at an FDIC member bank — either the neobank itself, if it has a charter, or its partner bank. Check the disclosure and verify the bank." },
      { q: "Is Chime a real bank?", a: "Chime states that it is a financial technology company, not a bank, and that banking services are provided by its partner banks, which are FDIC members." },
      { q: "Can I use a banking app as my main account?", a: "Yes, if your income arrives by direct deposit and you rarely need cash deposits, paper checks or in-person service." },
      { q: "Do banking apps check credit?", a: "Opening a spending account typically does not involve a hard credit inquiry; identity verification is required." },
      { q: "What is the catch with no-fee banking apps?", a: "Providers earn money from card interchange fees and optional paid services. The practical trade-offs are limited cash handling and no branches." },
    ],
    related: [
      { hub: "best-banks", slug: "online-banks" },
      { hub: "best-banks", slug: "no-monthly-fee-banks" },
      { hub: "best-banks", slug: "checking-accounts" },
    ],
  },
  {
    hub: "best-banks",
    slug: "student-checking-accounts",
    title: "Best Student & Teen Checking Accounts (2026)",
    h1: "Best Student and Teen Checking Accounts",
    description:
      "Checking accounts for teens, college students and young adults compared on age rules, monthly fees, overdraft and parental controls, with official links.",
    keywords: ["best student checking accounts", "teen checking account", "student bank account", "bank account for teenager", "college checking account"],
    ...BANK_TEAM,
    intro: [
      "Accounts for teens and students trade interest for low cost: the monthly fee is waived by age or student status, overdraft fees are limited or absent, and teen accounts add parental oversight. The detail to watch is what happens when you age out.",
    ],
    keyTakeaways: [
      "Fee waivers are tied to age or enrollment — note the date they end.",
      "Under-18 accounts are normally joint with a parent or guardian.",
      "Accounts without overdraft fees decline transactions instead of charging.",
      "A debit card does not build credit; a student credit card does.",
    ],
    picks: picks("student-checking-accounts"),
    sections: [
      {
        id: "by-age",
        heading: "Which account by age",
        body: [
          {
            type: "table",
            caption: "Typical account options by age",
            columns: ["Age", "Typical account", "Who owns it"],
            rows: [
              ["Under 13", "Kids' savings or debit account", "Parent, with the child as joint owner or user"],
              ["13–17", "Teen checking with debit card", "Joint with a parent or guardian"],
              ["17–24", "Student or young-adult checking", "The student; some banks require a branch visit under 18"],
              ["25 and over", "Standard checking", "Convert or switch when the waiver ends"],
            ],
            note: "Age bands vary by bank — each product page lists the bank's exact eligibility.",
          },
        ],
      },
      {
        id: "parents",
        heading: "For parents: what to set up",
        body: [
          {
            type: "steps",
            items: [
              { title: "Open the account together", text: "Bring identification for both of you; a Social Security number is normally required." },
              { title: "Turn on alerts", text: "Low-balance and transaction notifications teach the habit of checking the account." },
              { title: "Set card limits", text: "Many teen accounts let a parent cap daily spending and ATM withdrawals, or lock the card." },
              { title: "Automate an allowance or paycheck", text: "Direct deposit from a first job is a good moment to split money between spending and savings." },
              { title: "Plan the handover", text: "Ask what the account converts to at 18 and whether you remain a joint owner." },
            ],
          },
        ],
      },
      {
        id: "after-graduation",
        heading: "When the student waiver ends",
        body: [
          "Put the expiry date in your calendar. When it arrives, either meet the standard waiver (often a direct deposit) or move to an account with no monthly fee — see [[banks with no monthly fees|/best-banks/no-monthly-fee-banks]] and our checklist for [[how to switch banks|/guides/how-to-switch-banks]].",
          {
            type: "callout",
            tone: "tip",
            title: "Start a credit history separately",
            text: "A checking account does not appear on credit reports. To build credit, look at [[first credit cards|/best-credit-cards/first-credit-card]] once you have income.",
          },
        ],
      },
    ],
    faqs: [
      { q: "Can a minor open a bank account alone?", a: "Generally no. Under 18, banks usually require a parent or guardian as joint owner; a few allow 17-year-olds to open an account in a branch." },
      { q: "Do student accounts require proof of enrollment?", a: "Some do, and some simply waive fees by age. Each product page lists the bank's requirement." },
      { q: "Can a teen overdraw a checking account?", a: "Many teen and student accounts decline transactions that exceed the balance instead of charging overdraft fees. Check the overdraft terms for the specific account." },
      { q: "Does a student checking account earn interest?", a: "Most pay little or none. Pair it with a [[high-yield savings account|/best-banks/high-yield-savings-accounts]] for savings." },
      { q: "What happens to a student account after graduation?", a: "It usually converts to a standard checking account, and the monthly fee starts unless you meet the regular waiver." },
    ],
    related: [
      { hub: "best-banks", slug: "checking-accounts" },
      { hub: "best-banks", slug: "no-monthly-fee-banks" },
      { hub: "best-credit-cards", slug: "first-credit-card" },
    ],
  },
  {
    hub: "best-credit-cards",
    slug: "balance-transfer",
    title: "Best Balance Transfer Credit Cards (2026): 0% APR",
    h1: "Best Balance Transfer and 0% APR Credit Cards",
    description:
      "Balance transfer cards compared on 0% intro APR length, transfer fee, transfer deadline and regular APR, with each issuer's terms and official link.",
    keywords: ["best balance transfer credit cards", "0% APR credit cards", "balance transfer cards", "0 interest credit cards", "longest 0% APR card"],
    ...CARD_TEAM,
    intro: [
      "A balance transfer card pauses interest on debt you move from another card, giving every payment full effect on the balance. The three numbers that matter are the length of the 0% period, the transfer fee and the APR that applies afterward.",
      "Each product page shows the introductory offer, the fee and any transfer deadline exactly as the issuer publishes them.",
    ],
    keyTakeaways: [
      "Longer 0% periods help more than rewards when you are paying down debt.",
      "Transfer fees are commonly 3% to 5% of the amount moved.",
      "Intro rates often apply only to transfers completed within a set window after opening.",
      "Divide balance plus fee by the promo months to find the payment that clears the debt in time.",
    ],
    picks: picks("balance-transfer"),
    sections: [
      {
        id: "savings-math",
        heading: "How much a transfer can save",
        body: [
          {
            type: "example",
            title: "$6,000 at 24% APR moved to 0% for 18 months with a 3% fee",
            rows: [
              { label: "Transfer fee", value: "$180" },
              { label: "Payment to clear in 18 months", value: "$343.33 a month" },
              { label: "Interest paying the same amount at 24%", value: "About $1,457 over 22 months" },
              { label: "Saving", value: "About $1,277" },
            ],
            text: "Try your own balance in the [[balance transfer calculator|/calculators/balance-transfer-calculator]].",
          },
          {
            type: "table",
            caption: "Monthly payment needed to clear a transferred balance (3% fee included)",
            columns: ["Balance moved", "12 months", "15 months", "18 months", "21 months"],
            rows: [
              ["$3,000", "$257.50", "$206.00", "$171.67", "$147.14"],
              ["$5,000", "$429.17", "$343.33", "$286.11", "$245.24"],
              ["$8,000", "$686.67", "$549.33", "$457.78", "$392.38"],
              ["$10,000", "$858.33", "$686.67", "$572.22", "$490.48"],
            ],
          },
        ],
      },
      {
        id: "how-to-compare",
        heading: "How to compare balance transfer offers",
        body: [
          {
            type: "list",
            items: [
              "**Intro period on transfers** — and separately on purchases, which is often shorter.",
              "**Transfer fee** — an introductory fee may rise after the first few months.",
              "**Transfer window** — the deadline to complete transfers at the intro rate.",
              "**Regular APR** — what any remaining balance will cost.",
              "**Penalty terms** — whether a late payment ends the promotion.",
              "**Issuer rule** — you generally cannot transfer a balance between cards from the same issuer.",
            ],
          },
          "The whole process, step by step, is in [[how to do a balance transfer|/guides/how-to-do-a-balance-transfer]].",
        ],
      },
      {
        id: "alternatives",
        heading: "If you cannot qualify or need longer",
        body: [
          "The longest 0% offers generally require good to excellent credit. If you need three to five years, a fixed-rate personal loan may fit better — compare with the [[debt consolidation calculator|/calculators/debt-consolidation-calculator]] and the [[debt consolidation loan guide|/guides/debt-consolidation-loan-guide]].",
          {
            type: "callout",
            tone: "warning",
            title: "A transfer does not shrink the debt",
            text: "It only stops the interest. Without a fixed monthly payoff amount — and no new spending — the balance will still be there when the regular APR starts.",
          },
        ],
      },
    ],
    faqs: [
      { q: "What is the best balance transfer card?", a: "The one with the longest 0% period you can qualify for, at the lowest fee, from an issuer you do not already owe. Compare the terms listed for each card above." },
      { q: "How much is a balance transfer fee?", a: "Commonly 3% to 5% of the amount transferred, with a small dollar minimum. It is added to your new balance." },
      { q: "Do balance transfers earn rewards?", a: "No. Transferred balances do not earn rewards or count toward welcome offers." },
      { q: "Will a balance transfer hurt my credit?", a: "The application adds a hard inquiry, which may lower your score slightly at first. Paying the balance down improves utilization over time." },
      { q: "What credit score do I need for a 0% balance transfer card?", a: "Issuers do not publish a minimum, but the longest offers are generally aimed at good to excellent credit. Preapproval tools can show your odds without a hard inquiry." },
      { q: "What happens if I do not pay off the balance in time?", a: "The remaining balance starts accruing interest at the regular APR from the end of the promotion — not retroactively." },
    ],
    related: [
      { hub: "best-credit-cards", slug: "no-annual-fee" },
      { hub: "best-credit-cards", slug: "cash-back" },
      { hub: "best-credit-cards", slug: "" },
    ],
  },
  {
    hub: "best-credit-cards",
    slug: "airline",
    title: "Best Airline Credit Cards (2026) Compared",
    h1: "Best Airline Credit Cards",
    description:
      "Delta, United, American, Southwest, Alaska and JetBlue credit cards compared on annual fee, miles, free checked bags, companion perks and conditions.",
    keywords: ["best airline credit cards", "airline miles credit card", "Delta credit card", "United credit card", "American Airlines credit card", "Southwest credit card"],
    ...CARD_TEAM,
    intro: [
      "An airline co-branded card rewards loyalty to one carrier: miles in that airline's program plus day-of-travel perks such as a free checked bag and priority boarding. If you fly one airline a few times a year and check bags, those perks can be worth more than the miles.",
    ],
    keyTakeaways: [
      "The free checked bag is often the most valuable benefit — count how many bags you check per year.",
      "Miles can only be used in that airline's program and its partners.",
      "Many first-tier airline cards waive the annual fee in year one.",
      "Welcome offers usually exclude people who recently held the same card.",
    ],
    picks: picks("airline"),
    sections: [
      {
        id: "bag-math",
        heading: "The checked-bag math",
        body: [
          {
            type: "formula",
            expression: "Bag savings = bag fee × travelers covered × one-way flights per year",
            legend: [
              { symbol: "Bag fee", meaning: "What the airline charges for a first checked bag, each way" },
              { symbol: "Travelers covered", meaning: "You plus companions on the same reservation, up to the card's limit" },
            ],
          },
          {
            type: "example",
            title: "Two travelers, two round trips a year, $35 first-bag fee",
            rows: [
              { label: "One-way flights", value: "4" },
              { label: "Bags per flight", value: "2" },
              { label: "Fees avoided", value: "$280 a year" },
            ],
            text: "The fee is an illustration; check your airline's current baggage charges. If you travel with carry-on only, this benefit is worth nothing to you.",
          },
        ],
      },
      {
        id: "airline-vs-general",
        heading: "Airline card or general travel card?",
        body: [
          {
            type: "table",
            caption: "Co-branded airline card vs flexible travel card",
            columns: ["", "Airline card", "General travel card"],
            rows: [
              ["Rewards", "One airline's miles", "Flexible points, often transferable to several airlines"],
              ["Bag and boarding perks", "Yes, on that airline", "Rarely"],
              ["Best earning", "Purchases with the airline", "Broad travel and dining categories"],
              ["If you switch airlines", "Value drops", "No impact"],
            ],
          },
          "Frequent flyers often hold both: a flexible card for earning and an airline card for the perks. Compare [[travel credit cards|/best-credit-cards/travel]].",
        ],
      },
      {
        id: "fine-print",
        heading: "Fine print that changes the value",
        body: [
          {
            type: "list",
            items: [
              "**Bag benefits may require paying for the ticket with the card** or adding your loyalty number to the reservation.",
              "**Domestic-only limits** apply to some free-bag benefits.",
              "**Companion certificates** usually require a spending threshold and still incur taxes and fees.",
              "**Spending-based credits** only help if you would reach the threshold anyway.",
              "**Miles can expire** in some programs after a period without activity.",
            ],
          },
          "Learn to value miles in [[how credit card rewards work|/guides/how-credit-card-rewards-work]].",
        ],
      },
    ],
    faqs: [
      { q: "Are airline credit cards worth it?", a: "They are if you fly that airline at least a few times a year and use the perks — especially checked bags. Otherwise a general travel or cash back card usually returns more." },
      { q: "Do I get a free checked bag just by having the card?", a: "Each card sets its own rule. Some require the ticket to be bought with the card; most cover the cardholder and a set number of companions on the same reservation." },
      { q: "Can I have more than one airline card?", a: "Yes, but each adds an annual fee. It only makes sense if you regularly fly both airlines." },
      { q: "Do airline miles expire?", a: "It depends on the program. Several large US programs no longer expire miles; others require account activity within a set period." },
      { q: "Does an airline card give elite status?", a: "Entry-level cards rarely do, though some help you earn toward status through spending." },
    ],
    related: [
      { hub: "best-credit-cards", slug: "travel" },
      { hub: "best-credit-cards", slug: "hotel" },
      { hub: "best-credit-cards", slug: "" },
    ],
  },
  {
    hub: "best-credit-cards",
    slug: "hotel",
    title: "Best Hotel Credit Cards (2026) Compared",
    h1: "Best Hotel Credit Cards",
    description:
      "Marriott, Hilton, Hyatt and IHG credit cards compared on annual fee, points, free night awards, elite status and the conditions behind each perk.",
    keywords: ["best hotel credit cards", "hotel rewards credit card", "Marriott credit card", "Hilton credit card", "Hyatt credit card", "IHG credit card"],
    ...CARD_TEAM,
    intro: [
      "Hotel cards earn points in one chain's loyalty program and add benefits you would otherwise have to earn through stays: automatic elite status and, on many cards with an annual fee, a free night award each year.",
    ],
    keyTakeaways: [
      "An annual free night can outweigh the annual fee if you use it at a hotel you would have paid for.",
      "Hotel points are usually worth less per point than airline miles or bank points, but are earned in larger numbers.",
      "Automatic status brings perks such as late checkout or bonus points; top tiers need more.",
      "Free night awards have a points cap and an expiry date.",
    ],
    picks: picks("hotel"),
    sections: [
      {
        id: "free-night",
        heading: "Is the free night worth the annual fee?",
        body: [
          {
            type: "example",
            title: "A $95-fee card with one free night a year",
            rows: [
              { label: "Cash price of the night you redeem", value: "$180" },
              { label: "Annual fee", value: "$95" },
              { label: "Net benefit from the night alone", value: "$85" },
            ],
            text: "The benefit only counts if you would have paid for that night. A certificate you let expire is worth nothing.",
          },
          {
            type: "list",
            items: [
              "Free night awards are capped at properties up to a set points price.",
              "They are typically issued after your account anniversary and expire about a year later.",
              "Resort fees and taxes may still apply.",
            ],
          },
        ],
      },
      {
        id: "compare-programs",
        heading: "What to compare across hotel cards",
        body: [
          {
            type: "table",
            caption: "Hotel card features and what to ask",
            columns: ["Feature", "What to ask"],
            rows: [
              ["Earning at the chain", "How many points per dollar at the brand's hotels versus elsewhere?"],
              ["Free night", "Is it automatic each year or earned by spending? What is the cap?"],
              ["Elite status", "Which tier is included, and what does it actually provide?"],
              ["Annual fee", "Does the free night or status cover it for your travel pattern?"],
              ["Foreign transaction fee", "Charged on some no-annual-fee versions"],
            ],
          },
          "Do the full fee calculation in [[are annual fee credit cards worth it?|/guides/are-annual-fee-credit-cards-worth-it]]",
        ],
      },
      {
        id: "who-should-skip",
        heading: "Who should choose a different card",
        body: [
          "If you book whichever hotel is cheapest or closest, a single chain's points will be hard to use well. A [[general travel card|/best-credit-cards/travel]] or a [[cash back card|/best-credit-cards/cash-back]] keeps your options open.",
        ],
      },
    ],
    faqs: [
      { q: "Are hotel credit cards worth it?", a: "They are if you stay with one chain several nights a year and will use the annual free night or status benefits. Occasional travelers usually do better with flexible rewards." },
      { q: "How much is a hotel point worth?", a: "It varies by program and property. Calculate it per booking: cash price divided by points required." },
      { q: "Do hotel points expire?", a: "Most programs expire points after a period of inactivity; earning or redeeming points, including with the card, normally resets the clock." },
      { q: "Can I use a free night certificate at any hotel?", a: "No. Certificates are limited to nights priced at or below a set number of points, and availability applies." },
      { q: "Does a hotel card give free breakfast?", a: "Only when the included elite tier provides it, which differs by program. Check the card's status benefit." },
    ],
    related: [
      { hub: "best-credit-cards", slug: "travel" },
      { hub: "best-credit-cards", slug: "airline" },
      { hub: "best-credit-cards", slug: "" },
    ],
  },
  {
    hub: "best-credit-cards",
    slug: "business",
    title: "Best Business Credit Cards (2026) Compared",
    h1: "Best Business Credit Cards",
    description:
      "Small business credit cards from Chase, American Express, Capital One, Bank of America, U.S. Bank and Wells Fargo compared on fees, rewards and terms.",
    keywords: ["best business credit cards", "small business credit cards", "business credit card for LLC", "business cash back card", "business credit card for startups"],
    ...CARD_TEAM,
    intro: [
      "A business credit card keeps company spending separate from personal spending, earns rewards on business categories and can provide employee cards. You do not need a corporation: sole proprietors and freelancers can generally apply using their own name and Social Security number.",
    ],
    keyTakeaways: [
      "Most small business cards require a personal guarantee — you are personally liable for the debt.",
      "Many consumer protections of the CARD Act do not automatically apply to business cards.",
      "Flat-rate cards suit varied spending; category cards suit concentrated spending such as advertising or shipping.",
      "Separate cards make bookkeeping and tax time easier.",
    ],
    picks: picks("business"),
    sections: [
      {
        id: "who-qualifies",
        heading: "Who can get a business credit card",
        body: [
          {
            type: "table",
            caption: "What issuers typically ask for",
            columns: ["Business type", "Tax ID used", "Notes"],
            rows: [
              ["Sole proprietor or freelancer", "Social Security number", "Use your own name as the business name"],
              ["LLC or corporation", "EIN, plus the owner's SSN for the guarantee", "Legal business name and address"],
              ["New business with no revenue yet", "SSN or EIN", "Approval leans on your personal credit and income"],
            ],
          },
          "Issuers ask for annual business revenue, time in business and your personal income. Answer accurately — projected figures should be described as such where the application allows.",
        ],
      },
      {
        id: "personal-vs-business",
        heading: "Business card vs personal card",
        body: [
          {
            type: "table",
            caption: "Key differences",
            columns: ["", "Personal card", "Small business card"],
            rows: [
              ["Liability", "You", "You, through a personal guarantee, and the business"],
              ["CARD Act protections", "Apply", "Not required, though some issuers extend them voluntarily"],
              ["Credit reporting", "Personal credit bureaus", "Business bureaus; personal bureaus mainly if you default, depending on issuer"],
              ["Rewards categories", "Dining, groceries, travel", "Office supplies, advertising, shipping, telecom"],
              ["Employee cards", "Authorized users", "Employee cards with individual limits"],
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "A personal guarantee means personal liability",
            text: "If the business cannot pay, the issuer can pursue you personally, and a default can appear on your personal credit reports.",
          },
        ],
      },
      {
        id: "choose",
        heading: "Choosing by how the business spends",
        body: [
          {
            type: "steps",
            items: [
              { title: "Export last year's expenses by category", text: "Your accounting software or bank can do this." },
              { title: "Find the top two categories", text: "If they make up most of your spending, a category card may earn more." },
              { title: "Otherwise choose a flat rate", text: "One rate on everything is hard to beat for mixed spending." },
              { title: "Decide between a charge card and a credit card", text: "Charge-style cards expect payment in full; credit cards allow a revolving balance at the stated APR." },
              { title: "Check the annual fee against the rewards", text: "Use the break-even method in [[are annual fee credit cards worth it?|/guides/are-annual-fee-credit-cards-worth-it]]" },
            ],
          },
          "Financing equipment or working capital instead? Compare payments with the [[business loan calculator|/calculators/business-loan-calculator]] and [[SBA loan calculator|/calculators/sba-loan-calculator]].",
        ],
      },
    ],
    faqs: [
      { q: "Can I get a business credit card without an LLC?", a: "Yes. Sole proprietors, freelancers and side-business owners can generally apply with their Social Security number." },
      { q: "Does a business credit card affect my personal credit?", a: "The application usually involves a personal credit check. Ongoing reporting varies by issuer; serious delinquency is commonly reported to personal bureaus." },
      { q: "Are business credit card rewards taxable?", a: "Rewards earned on purchases are generally treated as rebates that reduce the cost of the purchase, rather than as income. Ask your tax professional how to record them." },
      { q: "Can I use a business card for personal expenses?", a: "Card agreements normally require business use, and mixing expenses complicates bookkeeping and can weaken liability protection for LLCs and corporations." },
      { q: "Do business credit cards build business credit?", a: "They can when the issuer reports to business credit bureaus. Paying on time is what builds the file." },
      { q: "Are business credit card fees tax-deductible?", a: "Annual fees and interest on business purchases are generally deductible business expenses." },
    ],
    related: [
      { hub: "best-credit-cards", slug: "cash-back" },
      { hub: "best-credit-cards", slug: "travel" },
      { hub: "best-credit-cards", slug: "" },
    ],
  },
  {
    hub: "best-credit-cards",
    slug: "everyday-spending",
    title: "Best Credit Cards for Groceries, Gas & Shopping",
    h1: "Best Credit Cards for Groceries, Gas and Shopping",
    description:
      "Cards for everyday spending compared — Amazon, Costco, Target, Apple, PayPal and category cards — with rewards rates, membership rules and fees.",
    keywords: ["best credit cards for groceries", "best gas credit card", "store credit cards", "Amazon credit card", "Costco credit card", "best credit card for online shopping"],
    ...CARD_TEAM,
    intro: [
      "Most household spending goes to a handful of places: supermarkets, gas stations, a warehouse club and one or two online retailers. A card that pays extra exactly there can out-earn a flat-rate card — as long as you meet its membership or merchant conditions.",
    ],
    keyTakeaways: [
      "Co-branded retail cards pay their best rate at one retailer and a lower rate elsewhere.",
      "Some require a paid membership, such as Prime or Costco.",
      "Warehouse clubs and superstores often do not count as grocery stores on other cards.",
      "Store cards can carry high APRs — pay in full.",
    ],
    picks: picks("everyday-spending"),
    sections: [
      {
        id: "where-you-spend",
        heading: "Start with where you spend",
        body: [
          {
            type: "table",
            caption: "Matching a card type to your main spending",
            columns: ["If most of your spending is…", "Look for", "Check"],
            rows: [
              ["At one online retailer", "That retailer's co-branded card", "Membership requirement and rate without it"],
              ["At a warehouse club", "The club's card", "How and when rewards are paid out"],
              ["At supermarkets", "A card with a grocery bonus", "Annual spending cap; excluded store types"],
              ["On gas", "A gas or choose-your-category card", "Whether warehouse and supermarket fuel counts"],
              ["Spread everywhere", "A flat-rate card", "See [[cash back cards|/best-credit-cards/cash-back]]"],
            ],
          },
        ],
      },
      {
        id: "effective-rate",
        heading: "Work out your effective rewards rate",
        body: [
          {
            type: "example",
            title: "$400 a month at one retailer on a 5% card that pays 1% elsewhere",
            rows: [
              { label: "Retailer: $4,800 × 5%", value: "$240" },
              { label: "Other spending: $14,400 × 1%", value: "$144" },
              { label: "Total", value: "$384 on $19,200 — 2.0% effective" },
            ],
            text: "At that mix the store card only matches a flat 2% card. Pairing — store card at the retailer, flat-rate card elsewhere — would earn $240 + $288 = $528.",
          },
        ],
      },
      {
        id: "store-card-cautions",
        heading: "Store card cautions",
        body: [
          {
            type: "list",
            items: [
              "**Closed-loop vs open-loop:** some store cards work only at that retailer; Visa or Mastercard versions work anywhere.",
              "**Deferred interest:** “no interest if paid in full” promotions charge interest back to the purchase date if any balance remains at the deadline.",
              "**High APRs** are common on retail cards.",
              "**Rewards in store currency** may be redeemable only at that retailer or on a set schedule.",
            ],
          },
          "How deferred interest differs from a true 0% APR is explained in [[how to do a balance transfer|/guides/how-to-do-a-balance-transfer]].",
        ],
      },
    ],
    faqs: [
      { q: "What is the best credit card for groceries?", a: "One that pays a bonus at the type of store where you actually shop. Check whether the card excludes warehouse clubs and superstores and whether the bonus has an annual cap." },
      { q: "Do I need Prime for the Amazon card or a membership for the Costco card?", a: "Each product page lists the issuer's eligibility rule; co-branded cards of this kind are tied to an active membership for their top rate or for approval." },
      { q: "Are store credit cards bad for your credit?", a: "No more than any other card. They report to credit bureaus like other cards; low limits can make utilization look high, so keep balances small." },
      { q: "Is a store card or a cash back card better?", a: "A store card wins only on spending at that store. A flat-rate cash back card is better for everything else, which is why many people pair the two." },
      { q: "Do gas station purchases at supermarkets count as gas?", a: "It depends on how the merchant is coded. Fuel bought at supermarkets and warehouse clubs is often excluded from gas bonuses." },
    ],
    related: [
      { hub: "best-credit-cards", slug: "cash-back" },
      { hub: "best-credit-cards", slug: "no-annual-fee" },
      { hub: "best-credit-cards", slug: "" },
    ],
  },
];
