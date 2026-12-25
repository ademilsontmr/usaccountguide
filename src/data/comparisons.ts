import { SITE_YEAR } from "@/data/year";
import type { ComparisonHub, ComparisonPage, ProductPick } from "@/data/product-types";
import { COMPARISON_PICKS } from "@/data/comparison-picks";
import { moreComparisonPages } from "@/data/comparisons-more";
import { loanComparisonPages } from "@/data/comparisons-loans";
import { COMPARISON_EXTRAS } from "@/data/comparison-extras";

const PUBLISHED = "2026-11-19";
const UPDATED = "2026-12-15";

const picks = (key: string): ProductPick[] => COMPARISON_PICKS[key] ?? [];

const BANK_TEAM = { author: "editorial-team", reviewer: "editorial-team" };
const CARD_TEAM = { author: "editorial-team", reviewer: "editorial-team" };

const basePages: ComparisonPage[] = [
  {
    hub: "best-banks",
    slug: "",
    title: `Best Banks in the USA (${SITE_YEAR}): Accounts Compared`,
    h1: `Best Banks in the USA (${SITE_YEAR})`,
    description:
      "We compare savings and checking accounts from major US banks and online banks on APY, fees, minimums, access and conditions — with official links.",
    keywords: ["best banks in the USA", `best banks ${SITE_YEAR}`, "best bank accounts", "best US banks", "top banks in America"],
    ...BANK_TEAM,
    published: PUBLISHED,
    updated: UPDATED,
    intro: [
      "The best bank is the one whose accounts match how you actually use money. Someone parking an emergency fund needs a high, reliable APY and no fees; someone paid by direct deposit who wants cash and branch help needs a checking account with an easy fee waiver and a big ATM network.",
      "Below are our picks across the main needs, each with its APY, fees, minimums, eligibility and the conditions that are easy to miss. Every figure was copied from the bank's own site — use the official link to confirm before you open an account.",
    ],
    keyTakeaways: [
      "Online banks usually pay far higher savings APYs than big branch banks, with no monthly fees.",
      "Big branch banks win on in-person service and cash deposits, but most charge a monthly fee unless you meet a waiver.",
      "Deposits at FDIC-insured banks are protected up to $250,000 per depositor, per bank, per ownership category.",
      "Savings APYs are variable — they can change at any time after you open the account.",
    ],
    picks: picks("best-banks"),
    sections: [
      {
        id: "how-we-picked",
        heading: "How we picked the best banks",
        body: [
          "We compared each account on the factors that change what you actually pay or earn, using only the terms each bank publishes:",
          {
            type: "list",
            items: [
              "**Earnings:** the current APY and whether it requires a minimum balance, direct deposit or other conditions.",
              "**Cost:** monthly fees and how realistic the waiver is, plus overdraft, ATM and wire fees.",
              "**Access:** branches, ATM network size and fee reimbursement, mobile app features and cash deposits.",
              "**Safety:** FDIC insurance through the bank itself or a named partner bank.",
              "**Barriers:** minimum opening deposits, eligibility rules and restrictions.",
            ],
          },
          "No bank pays to appear here. Read the full [[methodology|/how-we-compare]].",
        ],
      },
      {
        id: "online-vs-branch",
        heading: "Online bank or branch bank?",
        body: [
          {
            type: "table",
            caption: "Online banks vs traditional banks — what usually differs",
            columns: ["", "Online banks", "Traditional banks"],
            rows: [
              ["Savings APY", "Usually much higher", "Often near zero on standard savings"],
              ["Monthly fees", "Usually none", "Common, with waiver conditions"],
              ["Branches", "None", "Large networks"],
              ["Cash deposits", "Limited — often via retail partners", "At any branch or deposit ATM"],
              ["Best for", "Savers and digital-first users", "Cash users and in-person help"],
            ],
          },
          "Many people use both: a checking account at a branch bank and a high-yield savings account online. Compare in detail in [[online banks vs traditional banks|/best-banks/online-vs-traditional-banks]].",
        ],
      },
      {
        id: "fdic",
        heading: "Is your money safe at an online bank?",
        body: [
          "Yes, if the bank is FDIC-insured. Deposit insurance covers up to $250,000 per depositor, per insured bank, for each ownership category — for example, individual and joint accounts are counted separately. Fintech apps that are not banks rely on a partner bank for insurance, and coverage only applies once your money reaches that bank.",
          {
            type: "callout",
            tone: "tip",
            title: "Check before you deposit",
            text: "Search the bank on the FDIC's BankFind tool, and for fintech apps confirm the named partner bank in the account agreement.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is the best bank in the USA?",
        a: "It depends on what you need. Online banks usually win for savings rates and no fees; big branch banks win for in-person service and cash. Our picks above are grouped by need.",
      },
      {
        q: "Should I keep my checking and savings at the same bank?",
        a: "Not necessarily. Many people keep checking at a convenient bank and savings at an online bank with a higher APY; transfers between them usually take one to three business days.",
      },
      {
        q: "How much money is FDIC insured?",
        a: "Up to $250,000 per depositor, per FDIC-insured bank, for each account ownership category.",
      },
    ],
    related: [
      { hub: "best-banks", slug: "high-yield-savings-accounts" },
      { hub: "best-banks", slug: "checking-accounts" },
      { hub: "best-credit-cards", slug: "" },
    ],
  },
  {
    hub: "best-banks",
    slug: "online-banks",
    title: `Best Online Banks in America (${SITE_YEAR})`,
    h1: "Best Online Banks in America",
    description:
      "Online banks compared on savings APY, checking features, fees, ATM access and cash deposits — with each bank's conditions and official link.",
    keywords: ["best online banks", "online banks", `best online bank ${SITE_YEAR}`, "digital banks USA", "online bank accounts"],
    ...BANK_TEAM,
    published: PUBLISHED,
    updated: UPDATED,
    intro: [
      "Online banks skip the branch network and pass part of the savings on as higher APYs and fewer fees. The trade-offs are cash handling and in-person help, so the right choice depends on how often you deposit cash and how you like to get support.",
    ],
    keyTakeaways: [
      "Most online banks charge no monthly fee and no minimum to open.",
      "Cash deposits are the main weak point — check retail deposit options before you switch.",
      "Look for ATM fee reimbursement or a large fee-free ATM network.",
    ],
    picks: picks("online-banks"),
    sections: [
      {
        id: "what-to-check",
        heading: "What to check before choosing an online bank",
        body: [
          {
            type: "steps",
            items: [
              { title: "Savings APY and conditions", text: "Is the rate paid on every balance, or only with direct deposit or above a minimum?" },
              { title: "Getting cash in and out", text: "How many fee-free ATMs, any reimbursement, and whether cash deposits are possible." },
              { title: "Transfers", text: "Zelle, external transfer limits and how fast transfers to other banks arrive." },
              { title: "Support", text: "Phone and chat hours — there is no branch to walk into." },
              { title: "Insurance", text: "FDIC insurance directly or through a named partner bank." },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Are online banks safe?",
        a: "Online banks that are FDIC members insure deposits exactly like branch banks, up to $250,000 per depositor, per bank, per ownership category.",
      },
      {
        q: "How do I deposit cash with an online bank?",
        a: "Options vary: some accept cash at partner retailers for a fee, some at in-network ATMs, and some not at all. If you handle cash regularly, keep a branch account or choose a bank with a cash deposit network.",
      },
    ],
    related: [
      { hub: "best-banks", slug: "online-vs-traditional-banks" },
      { hub: "best-banks", slug: "high-yield-savings-accounts" },
    ],
  },
  {
    hub: "best-banks",
    slug: "high-yield-savings-accounts",
    title: `Best High-Yield Savings Accounts (${SITE_YEAR}): APYs Compared`,
    h1: "Best High-Yield Savings Accounts",
    description:
      "High-yield savings accounts compared on APY, minimums, fees and conditions, with what each rate requires and a link to the bank's official page.",
    keywords: ["best high yield savings accounts", "high yield savings account", "best savings account rates", "HYSA", "online savings account"],
    ...BANK_TEAM,
    published: PUBLISHED,
    updated: UPDATED,
    intro: [
      "A high-yield savings account (HYSA) pays a variable APY that is typically many times the rate on a standard big-bank savings account. It is the natural home for an emergency fund or money you will need within a few years.",
    ],
    keyTakeaways: [
      "APYs are variable and can change after you open the account; promotional rates can end.",
      "Watch for conditions — some top rates need direct deposit or a minimum balance.",
      "Compare on the rate you will actually get, then on fees, transfer speed and insurance.",
    ],
    picks: picks("high-yield-savings-accounts"),
    sections: [
      {
        id: "apy",
        heading: "How much a higher APY is worth",
        body: [
          "APY includes compounding, so it is the rate to compare. On $10,000 kept for a year, every percentage point of APY is worth about $100 — the difference between a near-zero big-bank savings rate and a competitive HYSA can be several hundred dollars a year. Model your own balance in the [[compound interest calculator|/calculators/compound-interest-calculator]].",
          {
            type: "callout",
            tone: "warning",
            title: "Rates move with the Fed",
            text: "Savings APYs generally follow the federal funds rate. A rate that leads today can fall later, so revisit your account at least once or twice a year.",
          },
        ],
      },
      {
        id: "hysa-vs",
        heading: "HYSA vs money market vs CD",
        body: [
          {
            type: "table",
            caption: "Where to keep savings",
            columns: ["", "High-yield savings", "Money market account", "Certificate of deposit (CD)"],
            rows: [
              ["Rate", "Variable", "Variable", "Fixed for the term"],
              ["Access", "Anytime transfers", "Often checks/debit card", "Penalty for early withdrawal"],
              ["Best for", "Emergency fund", "Savings you may spend", "Money you won't touch for the term"],
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is a high-yield savings account worth it?",
        a: "For cash you need to keep safe and accessible, usually yes: deposits are FDIC-insured and the APY is typically much higher than a standard savings account.",
      },
      {
        q: "Do high-yield savings rates change?",
        a: "Yes. They are variable and can change at any time, usually following moves in the federal funds rate.",
      },
      {
        q: "Is interest on a savings account taxable?",
        a: "Yes. Interest is taxable income in the year it is credited; banks send a Form 1099-INT when you earn $10 or more.",
      },
    ],
    related: [
      { hub: "best-banks", slug: "online-banks" },
      { hub: "best-banks", slug: "" },
    ],
  },
  {
    hub: "best-banks",
    slug: "checking-accounts",
    title: `Best Checking Accounts (${SITE_YEAR}): Fees and Features`,
    h1: "Best Checking Accounts",
    description:
      "Checking accounts from national and online banks compared on monthly fees and waivers, overdraft policy, ATM access and minimum deposits.",
    keywords: ["best checking accounts", "checking account", `best checking account ${SITE_YEAR}`, "free checking account", "checking account comparison"],
    ...BANK_TEAM,
    published: PUBLISHED,
    updated: UPDATED,
    intro: [
      "A checking account is where your paycheck lands and your bills go out, so fees and access matter more than interest. The best choice is the one you can keep free without changing your habits, with ATMs where you need them and an overdraft policy that won't surprise you.",
    ],
    keyTakeaways: [
      "Many big-bank checking accounts charge a monthly fee unless you meet a direct deposit or balance requirement.",
      "Several banks have dropped or reduced overdraft fees — check the policy before you open.",
      "ATM network size and out-of-network fee reimbursement can matter more than APY.",
    ],
    picks: picks("checking-accounts"),
    sections: [
      {
        id: "fee-waivers",
        heading: "How monthly fee waivers usually work",
        body: [
          "Most branch banks waive the monthly fee if you meet one of a few conditions each statement cycle — typically a minimum amount of electronic deposits (direct deposit), a minimum daily balance, or being a student or young customer. Our picks list each bank's exact waiver options.",
          {
            type: "callout",
            tone: "tip",
            title: "Pick the waiver you already meet",
            text: "If your paycheck already arrives by direct deposit, an account waived by direct deposit costs you nothing extra. Don't tie up a large balance just to avoid a fee.",
          },
        ],
      },
      {
        id: "overdraft",
        heading: "Overdraft: the fee that matters most",
        body: [
          "An overdraft happens when a transaction is approved without enough money in the account. Policies range from no overdraft fees at all to a fee per item, sometimes with a daily cap. Turning off overdraft coverage for debit cards means those purchases are simply declined instead.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the best checking account?",
        a: "One with no monthly fee you would actually pay, overdraft terms you are comfortable with and ATM access where you live. Online banks are usually cheapest; branch banks are better if you deposit cash.",
      },
      {
        q: "Can I open a checking account with bad credit?",
        a: "Usually yes — banks generally check banking history (for example through ChexSystems) rather than your credit score. Some offer 'second chance' or checkless accounts if you have a past banking issue.",
      },
    ],
    related: [
      { hub: "best-banks", slug: "no-monthly-fee-banks" },
      { hub: "best-banks", slug: "" },
    ],
  },
  {
    hub: "best-banks",
    slug: "no-monthly-fee-banks",
    title: `Best Banks with No Monthly Fees (${SITE_YEAR})`,
    h1: "Best Banks with No Monthly Fees",
    description:
      "Banks and accounts with no monthly maintenance fee compared, including other fees that still apply, minimum deposits and access.",
    keywords: ["banks with no monthly fees", "no fee bank account", "free checking", "no monthly fee checking", "fee free banks"],
    ...BANK_TEAM,
    published: PUBLISHED,
    updated: UPDATED,
    intro: [
      "A $12 monthly fee costs $144 a year for nothing. Many accounts charge no monthly fee at all — but 'no monthly fee' doesn't mean 'no fees', so we also list the other charges that still apply, such as out-of-network ATM, wire and overdraft fees.",
    ],
    keyTakeaways: [
      "Online banks are the most reliable source of truly fee-free accounts.",
      "Some branch-bank accounts are fee-free only for students or only with a waiver — read the conditions.",
      "Check ATM, wire and overdraft fees as well as the monthly fee.",
    ],
    picks: picks("no-monthly-fee-banks"),
    sections: [
      {
        id: "hidden-fees",
        heading: "Fees that can still apply",
        body: [
          {
            type: "list",
            items: [
              "Out-of-network ATM fees — from your bank and from the ATM owner.",
              "Outgoing wire transfers, especially international wires.",
              "Overdraft or returned-item fees, if the account allows overdrafts.",
              "Paper statements, cashier's checks and stop-payment requests.",
              "Foreign transaction fees on debit card purchases abroad.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Which banks have no monthly fees?",
        a: "Most online banks charge none on their standard checking and savings accounts, and some branch banks offer a no-fee account. Our list shows each account's remaining fees and conditions.",
      },
    ],
    related: [
      { hub: "best-banks", slug: "checking-accounts" },
      { hub: "best-banks", slug: "online-banks" },
    ],
  },
  {
    hub: "best-banks",
    slug: "online-vs-traditional-banks",
    title: "Online Banks vs Traditional Banks: Pros, Cons and Costs",
    h1: "Online Banks vs. Traditional Banks",
    description:
      "How online banks and traditional branch banks differ on rates, fees, cash access, service and safety — and how to decide which fits you.",
    keywords: ["online banks vs traditional banks", "online bank vs brick and mortar", "online vs traditional banking", "pros and cons of online banks"],
    ...BANK_TEAM,
    published: PUBLISHED,
    updated: UPDATED,
    intro: [
      "Online banks operate without branches; traditional banks run branch and ATM networks. Both can be FDIC-insured and equally safe — the real differences are in rates, fees, cash handling and how you get help.",
    ],
    keyTakeaways: [
      "Online banks generally pay higher savings APYs and charge fewer fees.",
      "Traditional banks are better for cash deposits, in-person help, notary and cashier's checks.",
      "Many households use one of each.",
    ],
    picks: picks("online-vs-traditional-banks"),
    sections: [
      {
        id: "comparison",
        heading: "Side-by-side comparison",
        body: [
          {
            type: "table",
            caption: "Online vs traditional banks",
            columns: ["Factor", "Online banks", "Traditional banks"],
            rows: [
              ["Savings rates", "Typically high", "Typically low on standard savings"],
              ["Monthly fees", "Rare", "Common, waivable"],
              ["Cash deposits", "Limited", "Easy at branches and deposit ATMs"],
              ["In-person help", "No", "Yes"],
              ["Loans and mortgages", "Some", "Usually a full range"],
              ["Deposit insurance", "FDIC (if a member bank)", "FDIC"],
            ],
          },
        ],
      },
      {
        id: "decide",
        heading: "How to decide",
        body: [
          {
            type: "list",
            items: [
              "**Choose online** if you are paid by direct deposit, rarely handle cash and want the highest savings rate.",
              "**Choose traditional** if you deposit cash often, value in-person help or want all products under one roof.",
              "**Use both** to keep convenient checking at a branch bank and savings online — see the [[best high-yield savings accounts|/best-banks/high-yield-savings-accounts]].",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Are online banks better than traditional banks?",
        a: "For savings rates and fees, usually yes. For cash and in-person service, traditional banks are better. The best choice depends on how you bank.",
      },
    ],
    related: [
      { hub: "best-banks", slug: "online-banks" },
      { hub: "best-banks", slug: "" },
    ],
  },
  {
    hub: "best-credit-cards",
    slug: "",
    title: `Best Credit Cards in America (${SITE_YEAR}): Compared`,
    h1: `Best Credit Cards in America (${SITE_YEAR})`,
    description:
      "We compare US credit cards on APR, annual fee, rewards, welcome offers, credit needed and eligibility — with each issuer's official link.",
    keywords: ["best credit cards", `best credit cards ${SITE_YEAR}`, "best credit cards in America", "credit card comparison", "top credit cards"],
    ...CARD_TEAM,
    published: PUBLISHED,
    updated: UPDATED,
    intro: [
      "The best credit card is the one that fits how you spend and pay. If you pay in full every month, rewards and perks matter most. If you sometimes carry a balance, a low APR or an intro 0% offer will save far more than any rewards.",
      "Our picks below cover cash back, travel, no-annual-fee and credit-building cards. For each we show the APR, annual fee, rewards, credit the issuer looks for, eligibility and the conditions behind the headline offer.",
    ],
    keyTakeaways: [
      "If you carry a balance, card interest usually outweighs rewards — see [[how credit card interest works|/guides/credit-card-interest-explained]].",
      "Flat-rate cash back is simplest; category cards pay more only if your spending matches.",
      "Travel cards can be worth their annual fee if you use the credits and transfer partners.",
      "Welcome offers often have spending requirements and rules that exclude past cardholders.",
    ],
    picks: picks("best-credit-cards"),
    sections: [
      {
        id: "how-we-picked",
        heading: "How we picked the best credit cards",
        body: [
          {
            type: "list",
            items: [
              "**Ongoing value:** earn rates and how easy they are to use, net of the annual fee.",
              "**Cost of borrowing:** regular APR range and any intro APR on purchases or balance transfers.",
              "**Fees:** annual, foreign transaction, balance transfer and late fees.",
              "**Access:** the credit level the issuer looks for and eligibility rules.",
              "**Conditions:** caps, rotating categories, enrollment and welcome-offer restrictions.",
            ],
          },
          "No issuer pays for placement. Read our [[methodology|/how-we-compare]].",
        ],
      },
      {
        id: "by-type",
        heading: "Which type of card fits you",
        body: [
          {
            type: "table",
            caption: "Credit card types",
            columns: ["Type", "Best for", "Watch out for"],
            rows: [
              ["[[Cash back|/best-credit-cards/cash-back]]", "Simple rewards on everyday spending", "Caps and rotating categories"],
              ["[[Travel|/best-credit-cards/travel]]", "Frequent travelers who use perks", "Annual fees and point valuations"],
              ["[[No annual fee|/best-credit-cards/no-annual-fee]]", "Keeping a card long-term at no cost", "Lower rewards rates"],
              ["[[Secured|/best-credit-cards/secured]]", "Building or rebuilding credit", "A refundable deposit is required"],
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is the best credit card to have?",
        a: "For most people paying in full each month, a no-annual-fee cash back card is a strong first choice. Frequent travelers may get more from a travel card; people building credit should start with a secured or starter card.",
      },
      {
        q: "What credit score do I need for a good credit card?",
        a: "Many rewards cards are aimed at good to excellent credit. Issuers set their own criteria and also consider income, existing debt and recent applications.",
      },
      {
        q: "Do credit card applications hurt my credit?",
        a: "An application usually causes a hard inquiry, which can lower your score slightly for a short time. Many issuers offer pre-qualification with a soft inquiry first.",
      },
    ],
    related: [
      { hub: "best-credit-cards", slug: "cash-back" },
      { hub: "best-credit-cards", slug: "travel" },
      { hub: "best-banks", slug: "" },
    ],
  },
  {
    hub: "best-credit-cards",
    slug: "cash-back",
    title: `Best Cash Back Credit Cards (${SITE_YEAR})`,
    h1: "Best Cash Back Credit Cards",
    description:
      "Cash back credit cards compared on earn rates, caps, annual fees, APR, welcome offers and credit needed — flat-rate and category cards.",
    keywords: ["best cash back credit cards", "cash back credit card", "2% cash back card", `best cash back card ${SITE_YEAR}`, "flat rate cash back"],
    ...CARD_TEAM,
    published: PUBLISHED,
    updated: UPDATED,
    intro: [
      "Cash back cards return a percentage of what you spend. Flat-rate cards pay the same on everything; category cards pay more on groceries, gas or dining, usually up to a cap. The best one is the card whose structure matches your actual spending.",
    ],
    keyTakeaways: [
      "Flat-rate cards are the easiest way to earn on every purchase with no tracking.",
      "Category cards beat flat-rate only where you spend heavily in the bonus categories — check the caps.",
      "Pairing a flat-rate card with one category card often earns the most.",
    ],
    picks: picks("cash-back"),
    sections: [
      {
        id: "flat-vs-category",
        heading: "Flat-rate or category cash back?",
        body: [
          {
            type: "example",
            title: "$2,000 a month of spending: $500 groceries, $200 gas, $1,300 other",
            rows: [
              { label: "Flat 2% on everything", value: "$480 a year" },
              { label: "6% groceries (to cap), 3% gas, 1% other", value: "Depends on caps — often more if groceries are high" },
            ],
            text: "Run your own categories through each card's earn rates and caps listed below; the right answer depends on where your money goes.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is the best cash back credit card?",
        a: "For simplicity, a flat-rate card that pays the same on every purchase with no annual fee. If your grocery or gas spending is high, a category card may earn more.",
      },
      {
        q: "Is cash back taxable?",
        a: "Generally no — the IRS has treated credit card rewards earned on purchases as a rebate rather than income. Bonuses paid without a purchase requirement can be different.",
      },
    ],
    related: [
      { hub: "best-credit-cards", slug: "no-annual-fee" },
      { hub: "best-credit-cards", slug: "" },
    ],
  },
  {
    hub: "best-credit-cards",
    slug: "travel",
    title: `Best Travel Rewards Credit Cards (${SITE_YEAR})`,
    h1: "Best Travel Rewards Credit Cards",
    description:
      "Travel credit cards compared on earn rates, annual fees and credits, welcome bonuses, transfer partners, foreign transaction fees and APR.",
    keywords: ["best travel credit cards", "travel rewards credit card", `best travel card ${SITE_YEAR}`, "airline miles credit card", "no foreign transaction fee card"],
    ...CARD_TEAM,
    published: PUBLISHED,
    updated: UPDATED,
    intro: [
      "Travel cards earn points or miles that can be worth more than cash back when redeemed for travel or transferred to airline and hotel partners. Many carry annual fees offset by travel credits — but only if you would use those credits anyway.",
    ],
    keyTakeaways: [
      "Count only the credits and perks you would actually use when judging an annual fee.",
      "Choose a card with no foreign transaction fee for purchases abroad.",
      "Welcome bonuses have spending requirements and eligibility rules — read them before applying.",
    ],
    picks: picks("travel"),
    sections: [
      {
        id: "annual-fee-math",
        heading: "Is the annual fee worth it?",
        body: [
          {
            type: "steps",
            items: [
              { title: "Start with the fee", text: "The full annual fee you will pay each year." },
              { title: "Subtract credits you will use", text: "Only the statement credits you would spend money on anyway." },
              { title: "Add your extra rewards", text: "Points earned beyond what a no-fee card would earn on the same spending." },
              { title: "Compare", text: "If the result is positive, the card pays for itself for you." },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Are travel credit cards worth it?",
        a: "They can be for people who travel regularly and use the card's credits and partners. If you travel rarely, a cash back card is usually simpler and more valuable.",
      },
      {
        q: "What does 'no foreign transaction fee' mean?",
        a: "The card doesn't add a percentage charge to purchases made in a foreign currency or processed abroad. Cards without this benefit commonly charge around 3%.",
      },
    ],
    related: [
      { hub: "best-credit-cards", slug: "cash-back" },
      { hub: "best-credit-cards", slug: "" },
    ],
  },
  {
    hub: "best-credit-cards",
    slug: "no-annual-fee",
    title: `Best Credit Cards with No Annual Fee (${SITE_YEAR})`,
    h1: "Best Credit Cards with No Annual Fee",
    description:
      "No-annual-fee credit cards compared on rewards, intro APR offers, regular APR, foreign transaction fees and credit needed.",
    keywords: ["best no annual fee credit cards", "no annual fee credit card", "free credit card", "best credit card no annual fee", "0 annual fee card"],
    ...CARD_TEAM,
    published: PUBLISHED,
    updated: UPDATED,
    intro: [
      "A card with no annual fee costs nothing to keep open, which also helps your credit history grow over time. Many still offer strong cash back, intro 0% APR periods and welcome bonuses.",
    ],
    keyTakeaways: [
      "No-fee cards are ideal as a long-term 'keeper' that ages your credit history.",
      "Intro 0% APR offers can help finance a large purchase — have a payoff plan before the promo ends.",
      "Some no-fee cards still charge foreign transaction fees.",
    ],
    picks: picks("no-annual-fee"),
    sections: [
      {
        id: "intro-apr",
        heading: "Using an intro 0% APR wisely",
        body: [
          "Divide the purchase by the number of promo months to find the payment that clears it before interest starts. For balance transfers, add the transfer fee and model it in the [[balance transfer calculator|/calculators/balance-transfer-calculator]].",
        ],
      },
    ],
    faqs: [
      {
        q: "Are no-annual-fee credit cards worth it?",
        a: "Yes for most people — you keep all the rewards you earn and can hold the card for years at no cost, which helps your credit age and utilization.",
      },
    ],
    related: [
      { hub: "best-credit-cards", slug: "cash-back" },
      { hub: "best-credit-cards", slug: "first-credit-card" },
    ],
  },
  {
    hub: "best-credit-cards",
    slug: "secured",
    title: `Best Secured Credit Cards (${SITE_YEAR}): Build Credit`,
    h1: "Best Secured Credit Cards",
    description:
      "Secured credit cards compared on security deposit, annual fee, APR, credit bureau reporting, upgrade path to an unsecured card and eligibility.",
    keywords: ["best secured credit cards", "secured credit card", "credit card to build credit", "secured card no annual fee", "rebuild credit card"],
    ...CARD_TEAM,
    published: PUBLISHED,
    updated: UPDATED,
    intro: [
      "A secured card works like a regular credit card, but you put down a refundable security deposit that usually sets your credit limit. Used carefully — small purchases, paid in full and on time — it builds a credit history that can qualify you for unsecured cards and better loan rates.",
    ],
    keyTakeaways: [
      "Choose a card that reports to all three credit bureaus; otherwise it won't build your credit everywhere.",
      "Look for no annual fee and a clear path to upgrade and get your deposit back.",
      "Keep utilization low — a small balance relative to the limit — and pay in full every month.",
    ],
    picks: picks("secured"),
    sections: [
      {
        id: "how-to-use",
        heading: "How to build credit with a secured card",
        body: [
          {
            type: "steps",
            items: [
              { title: "Use it lightly", text: "One or two small recurring charges a month is enough." },
              { title: "Pay in full, on time", text: "Payment history is the biggest factor in FICO scores." },
              { title: "Keep utilization low", text: "Aim to keep the reported balance well below the limit." },
              { title: "Ask about upgrading", text: "After several months of on-time payments, many issuers review accounts for an unsecured upgrade." },
            ],
          },
          "See how scores affect borrowing costs in [[credit score and borrowing costs|/guides/credit-score-and-borrowing-costs]].",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you get your deposit back on a secured card?",
        a: "Generally yes, when you close the account in good standing or the issuer upgrades you to an unsecured card — the exact terms are listed for each card above.",
      },
      {
        q: "How long does it take to build credit with a secured card?",
        a: "A new account generally needs about six months of reported activity before a FICO score can be generated if you had no file before.",
      },
    ],
    related: [
      { hub: "best-credit-cards", slug: "first-credit-card" },
      { hub: "best-credit-cards", slug: "" },
    ],
  },
  {
    hub: "best-credit-cards",
    slug: "first-credit-card",
    title: "How to Choose Your First Credit Card",
    h1: "How to Choose Your First Credit Card",
    description:
      "A step-by-step guide to choosing your first credit card: what issuers check, starter, student and secured options, fees to avoid and habits that build credit.",
    keywords: ["how to choose your first credit card", "first credit card", "best first credit card", "credit card for beginners", "starter credit card"],
    ...CARD_TEAM,
    published: PUBLISHED,
    updated: UPDATED,
    intro: [
      "Your first card matters less for its rewards than for the credit history it starts. The goal is a card you can get approved for, that costs little or nothing to keep, and that you can pay in full every month.",
    ],
    keyTakeaways: [
      "If you are under 21, issuers must see independent income (or a co-signer, where offered) under the CARD Act.",
      "With no credit history, starter, student or secured cards are the realistic options.",
      "Avoid annual fees on a first card and pay the full statement balance every month.",
    ],
    picks: picks("first-credit-card"),
    sections: [
      {
        id: "steps",
        heading: "Choosing your first card, step by step",
        body: [
          {
            type: "steps",
            items: [
              { title: "Check your starting point", text: "Get your free credit reports at AnnualCreditReport.com to see whether you have a file." },
              { title: "Pick the right type", text: "Student cards if you're enrolled, starter cards for limited history, secured cards if you've been declined." },
              { title: "Use pre-qualification", text: "Many issuers show your approval odds with a soft inquiry that doesn't affect your score." },
              { title: "Compare the costs", text: "No annual fee, the APR you'd pay if you ever carry a balance, and foreign transaction fees if you travel." },
              { title: "Set up autopay", text: "At least the minimum payment, so you never miss a due date — then pay the rest in full." },
            ],
          },
        ],
      },
      {
        id: "habits",
        heading: "Habits that build good credit",
        body: [
          {
            type: "table",
            caption: "What drives a FICO score",
            columns: ["Factor", "Weight", "What to do"],
            rows: [
              ["Payment history", "35%", "Never miss a payment"],
              ["Amounts owed", "30%", "Keep balances low relative to limits"],
              ["Length of history", "15%", "Keep your first no-fee card open"],
              ["New credit", "10%", "Space out applications"],
              ["Credit mix", "10%", "Not worth chasing early on"],
            ],
            note: "General FICO weightings for the overall population.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What credit score do I need for my first credit card?",
        a: "You may not have a score yet. Starter, student and secured cards are designed for limited or no credit history.",
      },
      {
        q: "Can I get a credit card at 18?",
        a: "Yes, but under the CARD Act applicants under 21 must show independent income or ability to pay, or have a co-signer where the issuer allows one.",
      },
    ],
    related: [
      { hub: "best-credit-cards", slug: "student-credit-cards" },
      { hub: "best-credit-cards", slug: "secured" },
      { hub: "best-credit-cards", slug: "no-annual-fee" },
    ],
  },
];

/** Base pages with the deeper sections and FAQs from comparison-extras appended. */
/** Research-dependent pages are published only once they have at least three products to compare. */
const readyLoanPages = loanComparisonPages.filter((page) => page.picks.length >= 3);

export const comparisonPages: ComparisonPage[] = [...basePages, ...moreComparisonPages, ...readyLoanPages].map((page) => {
  const extra = COMPARISON_EXTRAS[`${page.hub}/${page.slug}`];
  return extra
    ? { ...page, sections: [...page.sections, ...extra.sections], faqs: [...page.faqs, ...extra.faqs] }
    : page;
});

export const comparisonPath = (p: { hub: ComparisonHub; slug: string }) => (p.slug ? `/${p.hub}/${p.slug}` : `/${p.hub}`);

export const pageBy = (hub: ComparisonHub, slug: string) =>
  comparisonPages.find((p) => p.hub === hub && p.slug === slug);

export const comparisonsInHub = (hub: ComparisonHub) => comparisonPages.filter((p) => p.hub === hub);
