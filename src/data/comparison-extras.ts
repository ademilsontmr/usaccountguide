import type { ComparisonPage } from "@/data/product-types";

type Extra = Pick<ComparisonPage, "sections" | "faqs">;

/**
 * Deeper editorial sections and FAQs appended to each comparison page, keyed
 * by "<hub>/<slug>". Kept apart from comparisons.ts so the page definitions
 * stay readable. Only general, regulation-level facts and arithmetic examples
 * live here — product rates and fees come from products.generated.ts.
 */
export const COMPARISON_EXTRAS: Record<string, Extra> = {
  "best-banks/": {
    sections: [
      {
        id: "account-types",
        heading: "Which type of account do you need?",
        body: [
          "Most households end up with two or three accounts that do different jobs. Matching the job to the account type matters more than picking a famous brand.",
          {
            type: "table",
            caption: "Bank account types and what each is for",
            columns: ["Account", "Best for", "Typical trade-off"],
            rows: [
              ["Checking", "Paychecks, bills, debit card, Zelle", "Little or no interest; watch monthly and overdraft fees"],
              ["High-yield savings", "Emergency fund and short-term goals", "Variable rate; transfers out take 1–3 business days"],
              ["Money market account", "Savings with check or debit access", "Higher minimums are common"],
              ["Certificate of deposit (CD)", "Money you will not touch for a fixed term", "Early withdrawal penalty"],
            ],
          },
          "Go deeper on each: [[high-yield savings accounts|/best-banks/high-yield-savings-accounts]], [[checking accounts|/best-banks/checking-accounts]], [[CD rates|/best-banks/cd-rates]], [[money market accounts|/best-banks/money-market-accounts]] and [[credit unions|/best-banks/credit-unions]].",
        ],
      },
      {
        id: "cost-of-wrong-account",
        heading: "What the wrong account costs in a year",
        body: [
          "Fees and low rates are easy to ignore month to month, so it helps to add them up over a year.",
          {
            type: "example",
            title: "$10,000 emergency fund plus one everyday checking account",
            rows: [
              { label: "Savings at 0.01% APY", value: "$1 interest per year" },
              { label: "Savings at 4.00% APY", value: "$400 interest per year" },
              { label: "$12 monthly checking fee, not waived", value: "−$144 per year" },
              { label: "Difference between the two setups", value: "$543 per year" },
            ],
            text: "The rates are illustrative, not offers. Run your own numbers with the [[compound interest calculator|/calculators/compound-interest-calculator]].",
          },
        ],
      },
      {
        id: "how-to-switch",
        heading: "How to switch banks without missing a payment",
        body: [
          {
            type: "steps",
            items: [
              { title: "Open the new account first", text: "Keep the old one open and funded while you move things over." },
              { title: "List every automatic payment and deposit", text: "Scan three months of statements for direct deposits, bills, subscriptions and transfers." },
              { title: "Move your direct deposit", text: "Give your employer the new routing and account numbers; allow one or two pay cycles." },
              { title: "Update bills one by one", text: "Leave a cushion in the old account until each payment has cleared from the new one." },
              { title: "Close the old account in writing", text: "Ask for confirmation that the account is closed with a zero balance to avoid dormant-account fees." },
            ],
          },
          "The full checklist is in our guide on [[how to switch banks|/guides/how-to-switch-banks]].",
        ],
      },
      {
        id: "by-institution",
        heading: "Compare by institution",
        body: [
          "Prefer to start from a bank you already know? Our [[institution pages|/institutions]] list every account and card we cover from each bank, side by side, with links to the official pages.",
          {
            type: "callout",
            tone: "info",
            title: "Credit unions are insured too",
            text: "Federally insured credit unions are covered by the NCUA's Share Insurance Fund up to $250,000 per member, per institution, per ownership category — the same limit the FDIC applies to banks.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is it bad to have accounts at several banks?",
        a: "No. Opening a deposit account does not affect your credit score, and spreading money across banks can raise your total deposit insurance coverage. The cost is more logins and statements to track.",
      },
      {
        q: "Does opening a bank account affect my credit score?",
        a: "Usually not. Banks typically screen new customers with a banking-history report such as ChexSystems rather than a hard credit inquiry, although some may use a soft credit check.",
      },
      {
        q: "What do I need to open a bank account in the US?",
        a: "Typically a government-issued photo ID, a Social Security number or ITIN, a US address and an opening deposit if the account requires one. Requirements for non-residents vary by bank.",
      },
      {
        q: "Are credit unions safer than banks?",
        a: "Neither is safer by design. Federally insured credit unions carry NCUA insurance and FDIC member banks carry FDIC insurance, both up to $250,000 per depositor, per institution, per ownership category.",
      },
    ],
  },

  "best-banks/online-banks": {
    sections: [
      {
        id: "how-online-banks-work",
        heading: "How online banks work",
        body: [
          "An online bank holds a bank charter and FDIC membership like any other bank; it simply has no branches. You open the account in an app or browser, fund it by transfer or mobile check deposit, and use a debit card at partner ATM networks.",
          "A **fintech app** is different. Companies such as neobanks are not banks themselves: your deposits sit at one or more partner banks, and FDIC insurance applies through those banks once the money arrives there. The app's disclosures name the partner bank — read them before depositing a large balance. We cover these separately in [[banking apps and neobanks|/best-banks/banking-apps]].",
          {
            type: "table",
            caption: "Online bank vs fintech app",
            columns: ["", "Online bank", "Fintech banking app"],
            rows: [
              ["Bank charter", "Yes", "No — partners with chartered banks"],
              ["FDIC insurance", "Direct", "Pass-through via partner bank"],
              ["Product range", "Often savings, checking, CDs, loans", "Usually spending and savings accounts"],
              ["Where to verify", "FDIC BankFind", "Account agreement names the partner bank"],
            ],
          },
        ],
      },
      {
        id: "moving-money",
        heading: "Moving money in and out",
        body: [
          {
            type: "table",
            caption: "Common ways to move money with an online bank",
            columns: ["Method", "Typical speed", "Good to know"],
            rows: [
              ["ACH transfer to a linked bank", "1–3 business days", "Usually free; daily and monthly limits apply"],
              ["Direct deposit", "On payday, sometimes earlier", "Some banks post pay up to two days early"],
              ["Mobile check deposit", "Next business day or later", "Holds are common on new accounts"],
              ["Zelle", "Minutes", "Not offered by every online bank; hard to reverse"],
              ["Wire transfer", "Same day", "Often carries a fee"],
              ["Cash deposit", "Varies", "Only at partner ATMs or retailers, sometimes with a fee"],
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Test the cash path first",
            text: "If you are paid in cash or tips, confirm exactly where you can deposit it and what it costs before you move your main account.",
          },
        ],
      },
      {
        id: "who-should-skip",
        heading: "Who should not go online-only",
        body: [
          {
            type: "list",
            items: [
              "You deposit cash every week and have no fee-free deposit option nearby.",
              "You regularly need cashier's checks, medallion signature guarantees or a safe deposit box.",
              "You run a cash-heavy small business from a personal account.",
              "You strongly prefer to resolve problems face to face.",
            ],
          },
          "In those cases a hybrid setup works well: branch-bank checking plus online savings. See [[online vs traditional banks|/best-banks/online-vs-traditional-banks]].",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I use an online bank as my only bank?",
        a: "Yes, many people do. It works best if your income arrives by direct deposit, you rarely handle cash and you are comfortable with app, chat and phone support.",
      },
      {
        q: "What happens if an online bank fails?",
        a: "If it is an FDIC member, the FDIC protects insured deposits up to $250,000 per depositor, per bank, per ownership category, and historically has made insured funds available within days.",
      },
      {
        q: "Do online banks have ATMs?",
        a: "They rarely own ATMs but join large networks such as Allpoint or MoneyPass, and some reimburse fees charged by other ATM owners up to a monthly limit.",
      },
      {
        q: "Can I get a cashier's check from an online bank?",
        a: "Some online banks mail cashier's checks on request, which takes days. If you need one the same day — for a home closing, for example — plan ahead or keep an account at a branch bank.",
      },
    ],
  },

  "best-banks/high-yield-savings-accounts": {
    sections: [
      {
        id: "apy-math",
        heading: "How much interest will you actually earn?",
        body: [
          "APY already includes compounding, so for a balance you leave untouched for a year the estimate is simply balance × APY.",
          {
            type: "formula",
            expression: "APY = (1 + r ÷ n)ⁿ − 1",
            legend: [
              { symbol: "r", meaning: "Stated annual interest rate" },
              { symbol: "n", meaning: "Compounding periods per year (365 for daily)" },
            ],
          },
          {
            type: "table",
            caption: "One year of interest at different APYs (no deposits or withdrawals)",
            columns: ["Balance", "0.01% APY", "0.50% APY", "4.00% APY", "4.50% APY"],
            rows: [
              ["$1,000", "$0.10", "$5", "$40", "$45"],
              ["$5,000", "$0.50", "$25", "$200", "$225"],
              ["$10,000", "$1", "$50", "$400", "$450"],
              ["$25,000", "$2.50", "$125", "$1,000", "$1,125"],
              ["$50,000", "$5", "$250", "$2,000", "$2,250"],
            ],
            note: "Illustrative rates, not current offers. Savings rates are variable.",
          },
          "Model monthly deposits with the [[compound interest calculator|/calculators/compound-interest-calculator]].",
        ],
      },
      {
        id: "rate-conditions",
        heading: "Rate conditions that change the headline APY",
        body: [
          {
            type: "list",
            items: [
              "**Balance tiers:** the top rate may apply only above or below a set balance.",
              "**Direct deposit or activity requirements:** some accounts pay the best rate only when you receive qualifying deposits each month.",
              "**Introductory or promotional rates:** a bonus rate that expires after a few months.",
              "**New-money rules:** a promotion that applies only to funds from outside the bank.",
              "**Bundling:** the rate requires a linked checking account at the same bank.",
            ],
          },
          "Every product page on this site lists the conditions exactly as the bank states them, next to the rate.",
        ],
      },
      {
        id: "withdrawal-limits",
        heading: "Withdrawal limits and access",
        body: [
          "Until April 2020 a federal rule, Regulation D, capped certain savings withdrawals at six per month. The Federal Reserve removed that requirement, but banks may still set their own limits and charge an excess-withdrawal fee — check the account's fee schedule.",
          {
            type: "callout",
            tone: "tip",
            title: "Keep a small buffer in checking",
            text: "Transfers from an online savings account to another bank usually take one to three business days. Keep a few hundred dollars in checking for true same-day emergencies.",
          },
        ],
      },
      {
        id: "how-much-to-keep",
        heading: "How much to keep in high-yield savings",
        body: [
          {
            type: "steps",
            items: [
              { title: "Starter buffer", text: "One month of essential expenses, built as fast as you can." },
              { title: "Full emergency fund", text: "Three to six months of essential expenses; more if your income is irregular." },
              { title: "Named short-term goals", text: "Money you will need within about three years — a down payment, a car, tuition." },
              { title: "Beyond that", text: "Consider [[CDs|/best-banks/cd-rates]] for fixed dates, and long-term investing for goals more than five years away." },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Can you lose money in a high-yield savings account?",
        a: "Not through market losses. At an FDIC-insured bank or NCUA-insured credit union your balance is protected up to $250,000 per depositor, per institution, per ownership category. Inflation can still reduce purchasing power if the rate is lower than inflation.",
      },
      {
        q: "How often is savings interest paid?",
        a: "Most high-yield savings accounts compound daily and credit interest monthly.",
      },
      {
        q: "Will I get a tax form for savings interest?",
        a: "Banks send Form 1099-INT when you earn $10 or more in interest in a year, but all interest is taxable income whether or not you receive the form.",
      },
      {
        q: "High-yield savings or money market account?",
        a: "Both are insured deposit accounts with variable rates. Money market accounts more often include checks or a debit card and may require a higher minimum; compare the APY and access you need.",
      },
      {
        q: "High-yield savings or CD?",
        a: "Use savings for money you may need at any time. A CD fixes the rate for a term but charges a penalty for early withdrawal, so it suits money with a known date.",
      },
    ],
  },

  "best-banks/checking-accounts": {
    sections: [
      {
        id: "fee-map",
        heading: "The checking fees that matter",
        body: [
          {
            type: "table",
            caption: "Common checking account fees and how to avoid them",
            columns: ["Fee", "When it is charged", "How to avoid it"],
            rows: [
              ["Monthly maintenance", "Every statement cycle", "Meet the waiver (direct deposit or balance) or choose a no-fee account"],
              ["Overdraft", "A payment exceeds your balance and the bank pays it", "Decline overdraft coverage, link savings, set low-balance alerts"],
              ["Non-sufficient funds (NSF)", "The bank returns a payment unpaid", "Many large banks have dropped it; check the fee schedule"],
              ["Out-of-network ATM", "You use another bank's ATM", "Use the bank's network or an account with reimbursements"],
              ["Wire transfer", "Sending, and sometimes receiving, a wire", "Use ACH or Zelle when speed is not critical"],
              ["Paper statement", "You receive statements by mail", "Switch to e-statements"],
            ],
          },
        ],
      },
      {
        id: "overdraft-rights",
        heading: "Your rights on overdraft and fraud",
        body: [
          "Under federal Regulation E a bank cannot charge an overdraft fee on an ATM withdrawal or one-time debit card purchase unless you have **opted in** to that coverage. If you never opted in, those transactions are simply declined at no cost. Checks and recurring payments are treated differently and can still overdraw the account.",
          {
            type: "table",
            caption: "Debit card fraud: your maximum liability depends on how fast you report it",
            columns: ["When you report", "Maximum loss"],
            rows: [
              ["Before any unauthorized use", "$0"],
              ["Within 2 business days of learning of the loss", "$50"],
              ["After 2 business days, within 60 days of the statement", "$500"],
              ["More than 60 days after the statement", "Potentially unlimited"],
            ],
            note: "Limits under the Electronic Fund Transfer Act (Regulation E). Many banks voluntarily offer zero-liability policies.",
          },
        ],
      },
      {
        id: "chexsystems",
        heading: "Denied a checking account? Check your banking report",
        body: [
          "Banks screen applicants with consumer reporting agencies such as ChexSystems, which record unpaid overdrafts and accounts closed for cause, generally for up to five years. You are entitled to a free copy of your report and can dispute errors.",
          {
            type: "steps",
            items: [
              { title: "Request your report", text: "Ask ChexSystems for your free consumer disclosure." },
              { title: "Pay or settle what you owe", text: "Ask the bank to update the record as paid." },
              { title: "Dispute anything inaccurate", text: "The agency must investigate." },
              { title: "Consider a second-chance account", text: "Some banks and credit unions offer checking designed for people rebuilding their banking history." },
            ],
          },
        ],
      },
      {
        id: "student-checking",
        heading: "Students and teens",
        body: [
          "Many banks waive the monthly fee for students and offer joint accounts for teens with parental controls. We compare them in [[student and teen checking accounts|/best-banks/student-checking-accounts]].",
        ],
      },
    ],
    faqs: [
      {
        q: "How many checking accounts should I have?",
        a: "One is enough for most people. Some add a second for shared household bills or to separate spending money from bill money.",
      },
      {
        q: "What is early direct deposit?",
        a: "Some banks make your paycheck available up to two days before the scheduled payday, as soon as they receive the payment file from your employer. Timing depends on when the employer sends it.",
      },
      {
        q: "Is a checking account FDIC insured?",
        a: "Yes, at FDIC member banks, up to $250,000 per depositor, per bank, per ownership category — combined with your other deposits in the same category at that bank.",
      },
      {
        q: "Can a bank close my checking account?",
        a: "Yes. Account agreements generally allow the bank to close an account at any time, commonly for long inactivity, repeated overdrafts or suspected fraud. The bank must return your remaining balance.",
      },
    ],
  },

  "best-banks/no-monthly-fee-banks": {
    sections: [
      {
        id: "free-vs-waivable",
        heading: "No monthly fee vs waivable fee",
        body: [
          "An account with **no monthly fee** costs nothing regardless of your balance or deposits. An account with a **waivable fee** is free only in months when you meet a condition — and charges you in the months you miss it.",
          {
            type: "example",
            title: "A $12 fee waived by $500 in monthly direct deposits",
            rows: [
              { label: "Months the waiver is met", value: "9" },
              { label: "Months missed (job change, leave, gap)", value: "3" },
              { label: "Fees paid that year", value: "$36" },
            ],
            text: "If your income is irregular, a truly no-fee account removes the risk altogether.",
          },
        ],
      },
      {
        id: "typical-waivers",
        heading: "The most common ways banks waive a fee",
        body: [
          {
            type: "list",
            items: [
              "A minimum amount of electronic or direct deposits each statement cycle.",
              "A minimum daily or average balance in the account.",
              "A combined balance across linked accounts at the same bank.",
              "Age or status: students, young adults, seniors or military members.",
              "Being enrolled in a relationship or rewards tier.",
            ],
          },
          "The exact waiver for each account is listed on its product page, as published by the bank.",
        ],
      },
      {
        id: "audit-your-fees",
        heading: "Audit your own bank fees in ten minutes",
        body: [
          {
            type: "steps",
            items: [
              { title: "Download twelve months of statements", text: "Or use your bank's year-end summary if it offers one." },
              { title: "Search for the word “fee”", text: "Add up maintenance, overdraft, ATM and paper-statement fees." },
              { title: "Compare with the interest you earned", text: "If fees exceed interest, the account is costing you money to hold." },
              { title: "Ask for a refund or a switch", text: "Banks often reverse a first overdraft fee on request, or can move you to a cheaper account type." },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Are free checking accounts really free?",
        a: "The monthly maintenance fee is $0, but other charges can still apply — out-of-network ATMs, wires, overdrafts at some banks, or expedited card replacement. Check the full fee schedule.",
      },
      {
        q: "Why do banks charge monthly fees?",
        a: "Branch networks and staffed service are expensive, and monthly fees help cover accounts with low balances. Online banks have lower overhead, which is why most do not charge them.",
      },
      {
        q: "Can I get a monthly fee refunded?",
        a: "Often, yes, for a first occurrence. Call the bank, explain what happened and ask for a courtesy refund; there is no obligation, but it is commonly granted.",
      },
      {
        q: "Do credit unions charge monthly fees?",
        a: "Many credit unions offer checking with no monthly fee, though some charge for inactivity or paper statements.",
      },
    ],
  },

  "best-banks/online-vs-traditional-banks": {
    sections: [
      {
        id: "detailed-comparison",
        heading: "Service by service: who does it better",
        body: [
          {
            type: "table",
            caption: "Everyday banking tasks compared",
            columns: ["Task", "Online bank", "Traditional bank"],
            rows: [
              ["Depositing a check", "Mobile deposit", "Mobile, ATM or teller"],
              ["Depositing cash", "Partner ATMs or retailers, where offered", "Any branch or deposit ATM"],
              ["Cashier's check today", "Rarely possible", "At a branch"],
              ["Notary or medallion guarantee", "No", "Often available"],
              ["Mortgage and business lending", "Limited at many", "Full range"],
              ["Savings rate", "Typically far higher", "Typically low on standard savings"],
              ["Customer support", "Phone and chat, often extended hours", "Branch, phone and chat"],
              ["International wires and currency", "Varies", "Widely available, for a fee"],
            ],
          },
        ],
      },
      {
        id: "hybrid",
        heading: "The hybrid setup most people land on",
        body: [
          {
            type: "steps",
            items: [
              { title: "Keep checking where it is convenient", text: "A branch bank or credit union with an easy fee waiver, or a no-fee online checking account." },
              { title: "Open online savings", text: "Hold the emergency fund where the APY is competitive and there is no monthly fee." },
              { title: "Link the two", text: "Verify the external account once; transfers then take one to three business days." },
              { title: "Automate", text: "Schedule a transfer the day after payday so saving happens before spending." },
            ],
          },
          {
            type: "callout",
            tone: "info",
            title: "A third option: credit unions",
            text: "Credit unions are member-owned, often combine branches with lower fees, and many share branch and ATM networks nationally.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Why do online banks pay higher interest?",
        a: "Without branches to staff and maintain, their operating costs are lower, and they compete for deposits mainly on rate.",
      },
      {
        q: "Is my money safer at a big bank?",
        a: "Deposit insurance is identical. FDIC coverage is $250,000 per depositor, per bank, per ownership category whether the bank has five thousand branches or none.",
      },
      {
        q: "Can I have both an online and a traditional bank?",
        a: "Yes, and it is the most common arrangement: everyday checking at one, high-yield savings at the other, linked for transfers.",
      },
      {
        q: "Are neobanks the same as online banks?",
        a: "No. An online bank holds its own charter. A neobank or fintech app provides the interface while partner banks hold the deposits and supply the FDIC insurance.",
      },
    ],
  },

  "best-credit-cards/": {
    sections: [
      {
        id: "match-to-credit",
        heading: "Match the card to your credit profile",
        body: [
          {
            type: "table",
            caption: "Which cards to consider at each credit level",
            columns: ["FICO range", "Label", "Cards to consider"],
            rows: [
              ["No history", "New to credit", "Secured, student and starter cards"],
              ["300–579", "Poor", "Secured cards"],
              ["580–669", "Fair", "Secured and fair-credit cards"],
              ["670–739", "Good", "Most cash back and no-annual-fee cards"],
              ["740–799", "Very good", "Premium rewards and long 0% intro APR offers"],
              ["800–850", "Exceptional", "Any card; approval still depends on income and existing accounts"],
            ],
            note: "Ranges follow FICO's published score categories. Issuers set their own approval criteria and do not guarantee approval at any score.",
          },
          "Starting out? See [[first credit cards|/best-credit-cards/first-credit-card]] and [[secured cards|/best-credit-cards/secured]].",
        ],
      },
      {
        id: "how-interest-works",
        heading: "How credit card interest and the grace period work",
        body: [
          "If you pay the full statement balance by the due date, purchases do not accrue interest — that interest-free window is the grace period, and federal law requires statements to be delivered at least 21 days before the due date. Carry any part of the balance and interest is charged daily on the average daily balance, and new purchases usually lose the grace period until you pay in full again.",
          {
            type: "example",
            title: "$3,000 balance at 24% APR, paying $100 a month",
            rows: [
              { label: "Time to pay off", value: "About 47 months" },
              { label: "Total interest", value: "About $1,630" },
              { label: "Paying $200 a month instead", value: "About 19 months, about $600 interest" },
            ],
            text: "Estimates assume no new purchases. Try your own balance in the [[credit card payoff calculator|/calculators/credit-card-payoff-calculator]] and read [[how credit card interest works|/guides/credit-card-interest-explained]].",
          },
        ],
      },
      {
        id: "application-rules",
        heading: "Before you apply",
        body: [
          {
            type: "steps",
            items: [
              { title: "Check your credit reports", text: "They are free from each bureau at AnnualCreditReport.com. Fix errors first." },
              { title: "Use preapproval tools", text: "Most large issuers offer a soft-inquiry check that does not affect your score." },
              { title: "Read the Schumer box", text: "The standardized table in every card's terms shows APRs, fees and the grace period." },
              { title: "Apply for one card at a time", text: "Each application normally adds a hard inquiry, which can stay on your report for two years." },
              { title: "Plan for the welcome offer", text: "Only pursue a bonus you can earn with spending you already planned." },
            ],
          },
        ],
      },
      {
        id: "more-categories",
        heading: "More ways to compare cards",
        body: [
          {
            type: "list",
            items: [
              "[[Balance transfer and 0% APR cards|/best-credit-cards/balance-transfer]] — for paying down existing debt.",
              "[[Airline credit cards|/best-credit-cards/airline]] and [[hotel credit cards|/best-credit-cards/hotel]] — for loyalty to one brand.",
              "[[Business credit cards|/best-credit-cards/business]] — for owners and freelancers.",
              "[[Grocery, gas and store cards|/best-credit-cards/everyday-spending]] — for the categories you spend most on.",
              "[[Cards by issuer|/institutions]] — every card we cover from each bank.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How many credit cards should I have?",
        a: "There is no ideal number. One or two well-managed cards are enough to build strong credit; more cards can add rewards but also more due dates and fees to track.",
      },
      {
        q: "What is a good APR for a credit card?",
        a: "Card APRs are high compared with other loans, so the best APR is the one you never pay: clear the statement balance every month. If you expect to carry a balance, prioritize a low ongoing APR or a 0% introductory offer over rewards.",
      },
      {
        q: "What is my liability if my credit card is stolen?",
        a: "Federal law caps your liability for unauthorized credit card charges at $50, and the major networks and most issuers offer zero-liability policies.",
      },
      {
        q: "Does closing a credit card hurt my score?",
        a: "It can. Closing a card removes its limit from your available credit, which may raise your utilization ratio. Positive closed accounts can remain on your reports for up to ten years.",
      },
      {
        q: "Can I be approved with no credit history?",
        a: "Yes — secured, student and some starter cards are designed for people with no credit file.",
      },
    ],
  },

  "best-credit-cards/cash-back": {
    sections: [
      {
        id: "structures",
        heading: "The four cash back structures",
        body: [
          {
            type: "table",
            caption: "How cash back cards pay rewards",
            columns: ["Structure", "How it works", "Suits"],
            rows: [
              ["Flat rate", "The same percentage on every purchase", "People who want one card and no tracking"],
              ["Fixed bonus categories", "Higher rates on set categories such as dining or groceries", "Predictable spending in those categories"],
              ["Rotating categories", "A high rate on categories that change each quarter, usually capped and requiring activation", "People willing to track a calendar"],
              ["Choose-your-category", "You pick the bonus category, sometimes monthly", "Spending that shifts through the year"],
            ],
          },
        ],
      },
      {
        id: "flat-vs-bonus-math",
        heading: "Flat 2% or bonus categories? Do the math",
        body: [
          {
            type: "example",
            title: "$2,000 monthly spending, $600 of it on groceries",
            rows: [
              { label: "Flat 2% on everything", value: "$480 a year" },
              { label: "3% on groceries + 1% on the rest", value: "$216 + $168 = $384 a year" },
              { label: "Both cards, each used where it earns more", value: "$216 + $336 = $552 a year" },
            ],
            text: "Rates are illustrative. A category card beats a flat card only when a large share of your spending falls in its bonus category — or when you pair the two.",
          },
          {
            type: "callout",
            tone: "warning",
            title: "Rewards never beat interest",
            text: "A card paying 2% back while charging 24% APR on a carried balance costs far more than it returns. Rewards cards only pay off when you clear the statement balance each month.",
          },
        ],
      },
      {
        id: "redeeming",
        heading: "Redeeming cash back",
        body: [
          {
            type: "list",
            items: [
              "**Statement credit or bank deposit** normally gives full value.",
              "**Minimum redemption amounts** apply on some cards.",
              "**Gift cards and merchandise** can be worth less per dollar than cash.",
              "**Expiration:** rewards usually last while the account is open and in good standing, but can be forfeited if the account closes.",
            ],
          },
          "More on valuing rewards in [[how credit card rewards work|/guides/how-credit-card-rewards-work]].",
        ],
      },
    ],
    faqs: [
      {
        q: "Is 2% cash back good?",
        a: "Yes. An unlimited flat 2% on every purchase is a strong baseline; higher rates normally apply only to limited categories or capped spending.",
      },
      {
        q: "Do cash back rewards expire?",
        a: "On most major cards they do not expire while the account stays open and in good standing. Check the rewards terms — some programs expire rewards after a period of inactivity.",
      },
      {
        q: "Is cash back better than points?",
        a: "Cash back is simpler and has a fixed value. Points can be worth more when transferred to airline or hotel partners, but require effort and flexibility.",
      },
      {
        q: "Do I get cash back on balance transfers or cash advances?",
        a: "No. Rewards are normally earned on purchases only; balance transfers, cash advances and fees do not earn rewards.",
      },
    ],
  },

  "best-credit-cards/travel": {
    sections: [
      {
        id: "types-of-travel-cards",
        heading: "Three kinds of travel card",
        body: [
          {
            type: "table",
            caption: "Travel card types compared",
            columns: ["Type", "Rewards currency", "Strength", "Weakness"],
            rows: [
              ["General travel", "Flexible bank points or miles", "Use across many airlines and hotels; transfer partners", "Fewer brand-specific perks"],
              ["Airline co-branded", "One airline's miles", "Free checked bags, priority boarding", "Value tied to one airline"],
              ["Hotel co-branded", "One hotel group's points", "Elite status, free night certificates", "Value tied to one chain"],
            ],
          },
          "Compare the brand-specific options in [[airline credit cards|/best-credit-cards/airline]] and [[hotel credit cards|/best-credit-cards/hotel]].",
        ],
      },
      {
        id: "point-value",
        heading: "What is a point worth?",
        body: [
          {
            type: "formula",
            expression: "Cents per point = (cash price − taxes and fees paid) × 100 ÷ points used",
            legend: [
              { symbol: "Cash price", meaning: "What the same flight or room costs in dollars" },
              { symbol: "Points used", meaning: "Points or miles charged for the award" },
            ],
          },
          {
            type: "example",
            title: "A $450 flight offered for 30,000 points plus $20 in taxes",
            rows: [
              { label: "Value received", value: "$430" },
              { label: "Cents per point", value: "1.43¢" },
            ],
            text: "Compare this with the card's cash redemption rate to decide whether to use points or pay cash.",
          },
        ],
      },
      {
        id: "abroad",
        heading: "Using a card abroad",
        body: [
          {
            type: "list",
            items: [
              "**Foreign transaction fees** are commonly around 3% of each purchase on cards that charge them; most travel cards waive them.",
              "**Pay in the local currency.** Declining the merchant's offer to charge you in dollars avoids dynamic currency conversion mark-ups.",
              "**Carry a backup card** on a different network.",
              "**Avoid cash advances**, which normally carry a fee and interest from day one.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is the difference between points and miles?",
        a: "They are both rewards currencies. “Miles” is usually used by airline programs and some bank cards, “points” by bank and hotel programs. What matters is where they can be redeemed and for how much.",
      },
      {
        q: "Do travel points expire?",
        a: "Bank points generally last while the card is open. Airline and hotel programs each set their own rules; some expire miles after a period of inactivity.",
      },
      {
        q: "Is travel insurance on a credit card enough?",
        a: "Card protections such as trip delay or rental car coverage have limits and exclusions and usually apply only when you pay with the card. Read the benefits guide before relying on them.",
      },
      {
        q: "Should I get a travel card if I travel once a year?",
        a: "Probably a no-annual-fee card or a cash back card is a better fit. Annual-fee travel cards pay off when you use their credits and perks regularly.",
      },
    ],
  },

  "best-credit-cards/no-annual-fee": {
    sections: [
      {
        id: "what-you-give-up",
        heading: "What you give up without an annual fee",
        body: [
          {
            type: "table",
            caption: "No-annual-fee vs annual-fee cards — typical differences",
            columns: ["Feature", "No annual fee", "Annual fee"],
            rows: [
              ["Rewards rates", "Solid baseline", "Higher in travel and dining on many cards"],
              ["Welcome offer", "Smaller", "Larger, with higher spending requirements"],
              ["Travel credits and lounge access", "Rare", "Common on premium cards"],
              ["Foreign transaction fee", "Charged on many", "Usually waived"],
              ["Cost of keeping it long term", "$0", "Recurring"],
            ],
          },
        ],
      },
      {
        id: "break-even",
        heading: "When does an annual fee pay for itself?",
        body: [
          {
            type: "formula",
            expression: "Break-even spending = annual fee ÷ (fee card rate − no-fee card rate)",
            legend: [
              { symbol: "Fee card rate", meaning: "Rewards rate on the spending you would move to the annual-fee card" },
              { symbol: "No-fee card rate", meaning: "Rate you would earn on the same spending without a fee" },
            ],
          },
          {
            type: "example",
            title: "$95 fee, 3% on dining and travel vs 2% flat",
            rows: [
              { label: "Extra rewards per dollar", value: "1%" },
              { label: "Break-even spending in those categories", value: "$9,500 a year" },
              { label: "That is", value: "About $792 a month" },
            ],
            text: "Credits you would genuinely use lower the break-even. Full walkthrough: [[are annual fee credit cards worth it?|/guides/are-annual-fee-credit-cards-worth-it]]",
          },
        ],
      },
      {
        id: "keep-it-open",
        heading: "Why a no-annual-fee card is worth keeping open",
        body: [
          "A card with no annual fee costs nothing to keep, and its age and credit limit keep helping your score: it lengthens your average account age and lowers your overall utilization. Put a small recurring charge on it and set up autopay so the issuer does not close it for inactivity.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do no-annual-fee cards have other fees?",
        a: "Yes. Late payment fees, balance transfer fees, cash advance fees and often a foreign transaction fee still apply. They are listed in the card's rates and fees table.",
      },
      {
        q: "Can I downgrade an annual-fee card to a no-fee card?",
        a: "Many issuers allow a product change to a no-annual-fee card in the same family, which keeps the account history. Ask the issuer; you normally will not receive a new welcome offer.",
      },
      {
        q: "Do no-annual-fee cards build credit?",
        a: "Yes. Issuers report payment history to the credit bureaus regardless of the annual fee.",
      },
    ],
  },

  "best-credit-cards/secured": {
    sections: [
      {
        id: "how-secured-works",
        heading: "How a secured card works, step by step",
        body: [
          {
            type: "steps",
            items: [
              { title: "You apply and are approved", text: "Issuers still check identity, income and often your credit report." },
              { title: "You pay a refundable security deposit", text: "The deposit usually sets your credit limit." },
              { title: "You use it like any credit card", text: "Purchases are not taken from the deposit; you receive a monthly bill." },
              { title: "The issuer reports your payments", text: "On-time payments build your credit file at the bureaus the issuer reports to." },
              { title: "You graduate or close", text: "The deposit is returned when you are upgraded to an unsecured card or close the account with a zero balance." },
            ],
          },
        ],
      },
      {
        id: "secured-vs-alternatives",
        heading: "Secured card vs other ways to build credit",
        body: [
          {
            type: "table",
            caption: "Credit-building options compared",
            columns: ["Option", "Upfront cost", "Builds your credit file", "Main risk"],
            rows: [
              ["Secured credit card", "Refundable deposit", "Yes, if the issuer reports", "Interest if you carry a balance"],
              ["Credit-builder loan", "Monthly payments into a locked account", "Yes", "Fees and interest; missed payments hurt"],
              ["Authorized user on someone's card", "None", "Often, depending on issuer reporting", "The primary cardholder's missteps affect you"],
              ["Prepaid debit card", "Load amount", "No", "No credit benefit at all"],
              ["Unsecured subprime card", "None, but high fees are common", "Yes", "Annual, monthly and setup fees"],
            ],
          },
        ],
      },
      {
        id: "utilization",
        heading: "Keep utilization low on a small limit",
        body: [
          {
            type: "example",
            title: "A $200 credit limit",
            rows: [
              { label: "$20 statement balance", value: "10% utilization" },
              { label: "$60 statement balance", value: "30% utilization" },
              { label: "$180 statement balance", value: "90% utilization" },
            ],
            text: "With a low limit, one tank of gas can push utilization high. Pay before the statement closes or keep charges small, and always pay the statement in full.",
          },
          "See how scores affect what you pay in [[credit score and borrowing costs|/guides/credit-score-and-borrowing-costs]].",
        ],
      },
    ],
    faqs: [
      {
        q: "Is a secured card the same as a prepaid card?",
        a: "No. A secured card is a real line of credit that is reported to credit bureaus. A prepaid card spends money you loaded and does not build credit.",
      },
      {
        q: "Can I be denied for a secured card?",
        a: "Yes. Issuers can decline for reasons such as a recent bankruptcy, insufficient income or unpaid debts to that issuer.",
      },
      {
        q: "Does a secured card earn interest on the deposit?",
        a: "Usually not, though a few issuers hold the deposit in an interest-bearing account. Check the card's terms.",
      },
      {
        q: "How much should I deposit?",
        a: "Enough that your normal monthly charges stay well under 30% of the limit, and no more than you can leave untouched for a year or longer.",
      },
    ],
  },

  "best-credit-cards/first-credit-card": {
    sections: [
      {
        id: "score-factors",
        heading: "What builds a credit score",
        body: [
          {
            type: "table",
            caption: "FICO score factors and what a new cardholder can do",
            columns: ["Factor", "Weight", "What to do"],
            rows: [
              ["Payment history", "35%", "Pay at least the minimum on time, every time — set up autopay"],
              ["Amounts owed", "30%", "Keep balances low relative to your limit"],
              ["Length of credit history", "15%", "Keep your first card open"],
              ["New credit", "10%", "Avoid several applications in a short period"],
              ["Credit mix", "10%", "Comes with time; do not borrow just for this"],
            ],
            note: "Weights are FICO's published general breakdown; they vary by individual profile.",
          },
        ],
      },
      {
        id: "first-year-plan",
        heading: "A first-year plan",
        body: [
          {
            type: "steps",
            items: [
              { title: "Month 1", text: "Activate the card, set up autopay for the full statement balance and add a due-date alert." },
              { title: "Months 1–6", text: "Put one or two regular expenses on the card and pay in full. A score typically appears after about six months of reported activity." },
              { title: "Month 6", text: "Check your free credit reports for errors." },
              { title: "Months 7–12", text: "Ask about a credit limit increase or, for a secured card, graduation to unsecured." },
              { title: "After a year", text: "Consider a second card with better rewards — and keep the first one open." },
            ],
          },
        ],
      },
      {
        id: "terms-to-know",
        heading: "Card terms worth knowing before you sign",
        body: [
          {
            type: "list",
            items: [
              "**Statement balance:** what you owed on the closing date. Pay this in full to avoid interest.",
              "**Minimum payment:** the least you can pay to stay current — paying only this is expensive.",
              "**Grace period:** the interest-free window on purchases when you pay in full.",
              "**Credit limit:** the most you can borrow; aim to use only a small part.",
              "**Penalty APR and late fee:** what a missed payment can trigger.",
            ],
          },
          "Each term is explained with examples in [[how credit card interest works|/guides/credit-card-interest-explained]].",
        ],
      },
    ],
    faqs: [
      {
        q: "Should my first card be secured or unsecured?",
        a: "If you can be approved for an unsecured student or starter card with no annual fee, that avoids a deposit. If not, a secured card with no annual fee does the same credit-building job.",
      },
      {
        q: "How long until I have a credit score?",
        a: "FICO generally needs at least one account open for six months and activity reported in the past six months. Other scoring models can produce a score sooner.",
      },
      {
        q: "Should I carry a balance to build credit?",
        a: "No. Carrying a balance costs interest and does not help your score. Use the card and pay the statement balance in full.",
      },
      {
        q: "Can being an authorized user help?",
        a: "Often. If the primary cardholder pays on time and the issuer reports authorized users, that account's history can appear on your reports.",
      },
    ],
  },
};
