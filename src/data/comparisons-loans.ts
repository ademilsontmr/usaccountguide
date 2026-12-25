import { SITE_YEAR } from "@/data/year";
import type { ComparisonPage, ProductPick } from "@/data/product-types";
import { COMPARISON_PICKS } from "@/data/comparison-picks";

const PUBLISHED = "2026-11-19";
const UPDATED = "2026-12-15";

const picks = (key: string): ProductPick[] => COMPARISON_PICKS[key] ?? [];

const LOAN_TEAM = { author: "editorial-team", reviewer: "editorial-team", published: PUBLISHED, updated: UPDATED };
const HOME_TEAM = { author: "editorial-team", reviewer: "editorial-team", published: PUBLISHED, updated: UPDATED };
const BANK_TEAM = { author: "editorial-team", reviewer: "editorial-team", published: PUBLISHED, updated: UPDATED };

/**
 * Loan comparisons (hub "best-loans") plus the bank pages that depend on the
 * second research batch. Pages whose picks are empty are dropped in
 * comparisons.ts so we never publish a comparison with nothing to compare.
 */
export const loanComparisonPages: ComparisonPage[] = [
  {
    hub: "best-loans",
    slug: "",
    title: `Best Loans in the USA (${SITE_YEAR}): Lenders Compared`,
    h1: `Best Loans in the USA (${SITE_YEAR})`,
    description:
      "Personal loans, auto loans and mortgage lenders compared on APR, loan amounts, terms, fees and requirements, using each lender's published terms.",
    keywords: ["best loans", "best lenders", "compare loans", "loan rates", "best loan companies USA"],
    ...LOAN_TEAM,
    intro: [
      "A loan's cost is set by four things: the APR, the term, the fees and how much you borrow. Lenders advertise their lowest rate, which only the strongest applicants receive, so the range and the conditions matter more than the headline.",
      "We list what each lender itself publishes — APR range, amounts, terms, fees and stated requirements — and link to the official page. Use the calculators to turn any quote into a monthly payment and a total cost before you apply.",
    ],
    keyTakeaways: [
      "Compare APR, not the interest rate: APR includes mandatory fees.",
      "Prequalify with a soft credit check where offered — it does not affect your score.",
      "A longer term lowers the payment and raises the total interest.",
      "Credit unions often publish lower rates but require membership.",
    ],
    picks: picks("best-loans"),
    sections: [
      {
        id: "loan-types",
        heading: "Which loan fits which purpose",
        body: [
          {
            type: "table",
            caption: "Common consumer loans compared",
            columns: ["Loan", "Secured by", "Typical term", "Used for"],
            rows: [
              ["Personal loan", "Nothing (unsecured)", "2–7 years", "Debt consolidation, large purchases, emergencies"],
              ["Auto loan", "The vehicle", "3–7 years", "Buying or refinancing a car"],
              ["Mortgage", "The home", "15–30 years", "Buying or refinancing a home"],
              ["Home equity loan or HELOC", "Home equity", "5–30 years", "Renovations, large expenses"],
              ["Small business loan", "Varies", "Varies", "Working capital, equipment, expansion"],
            ],
          },
          "Compare each type: [[personal loans|/best-loans/personal-loans]], [[auto loans|/best-loans/auto-loans]] and [[mortgage lenders|/best-loans/mortgage-lenders]].",
        ],
      },
      {
        id: "apr-vs-rate",
        heading: "Why APR is the number to compare",
        body: [
          "The interest rate is the cost of borrowing the principal. The [[APR|/glossary/apr]] adds mandatory charges such as an origination fee and expresses the whole cost as a yearly rate, which is why federal law requires lenders to disclose it. Two loans with the same rate can have very different APRs.",
          {
            type: "example",
            title: "$15,000 for 3 years at a 10% interest rate",
            rows: [
              { label: "No origination fee", value: "APR 10.0% · you receive $15,000" },
              { label: "5% origination fee ($750 deducted)", value: "APR about 13.6% · you receive $14,250" },
              { label: "Monthly payment in both cases", value: "$484.01" },
            ],
            text: "Read more in [[APR vs interest rate|/guides/apr-vs-interest-rate]] or use the [[APR calculator|/calculators/apr-calculator]].",
          },
        ],
      },
      {
        id: "how-to-shop",
        heading: "How to shop for any loan",
        body: [
          {
            type: "steps",
            items: [
              { title: "Check your credit reports and score", text: "Fix errors first; your score band largely decides your rate." },
              { title: "Work out the payment you can afford", text: "Use your [[debt-to-income ratio|/calculators/debt-to-income-calculator]] as a guide." },
              { title: "Prequalify with several lenders", text: "Include at least one bank, one credit union and one online lender." },
              { title: "Compare APR, term, fees and total cost", text: "The [[loan comparison calculator|/calculators/loan-comparison-calculator]] puts two offers side by side." },
              { title: "Read the agreement before signing", text: "Look for prepayment penalties, late fees and automatic-payment conditions attached to the rate." },
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: "Which lender has the lowest loan rates?", a: "It depends on the loan type and your credit profile. Lenders publish ranges; the lowest rate goes to applicants with excellent credit, often with an autopay discount. Prequalify to see your own rate." },
      { q: "Does prequalifying hurt my credit?", a: "No, when the lender uses a soft inquiry, which most prequalification tools do. A hard inquiry happens only when you submit a full application." },
      { q: "What credit score do I need for a loan?", a: "Requirements vary by lender and loan type; some publish a minimum and many do not. Where a lender states one, we list it on its page." },
      { q: "Is it better to borrow from a bank, a credit union or an online lender?", a: "Banks may give discounts to existing customers, credit unions often post lower rates for members, and online lenders tend to be fastest. Compare all three." },
      { q: "Can I pay a loan off early?", a: "Most consumer loans allow it without a penalty, but check the agreement. Paying early reduces the interest you pay." },
    ],
    related: [
      { hub: "best-banks", slug: "" },
      { hub: "best-credit-cards", slug: "" },
    ],
  },
  {
    hub: "best-loans",
    slug: "personal-loans",
    title: `Best Personal Loans in the USA (${SITE_YEAR}) Compared`,
    h1: "Best Personal Loans in the USA",
    description:
      "Personal loan lenders compared on APR range, loan amounts, terms, origination fees, funding time and stated credit requirements, with official links.",
    keywords: ["best personal loans", "personal loan rates", "personal loans USA", "debt consolidation loans", "low interest personal loans", "personal loan lenders"],
    ...LOAN_TEAM,
    intro: [
      "A personal loan is an unsecured, fixed-rate installment loan: you receive a lump sum and repay it in equal monthly payments over a set term. Because nothing secures it, the rate depends heavily on your credit and income.",
      "The table lists each lender's published APR range, loan amounts and terms. Open a lender to see its fees, discounts, restrictions and who it suits.",
    ],
    keyTakeaways: [
      "Origination fees, where charged, are deducted from the money you receive and are included in the APR.",
      "The lowest advertised APR usually includes an autopay discount and requires excellent credit.",
      "Some bank lenders serve existing customers only.",
      "Personal loans generally cost less than credit cards for debt you need years to repay.",
    ],
    picks: picks("personal-loans"),
    sections: [
      {
        id: "payment-table",
        heading: "What a personal loan costs per month",
        body: [
          {
            type: "table",
            caption: "Monthly payment on a 5-year personal loan",
            columns: ["Amount", "8% APR", "12% APR", "18% APR", "24% APR"],
            rows: [
              ["$5,000", "$101.38", "$111.22", "$126.97", "$143.84"],
              ["$10,000", "$202.76", "$222.44", "$253.93", "$287.68"],
              ["$20,000", "$405.53", "$444.89", "$507.87", "$575.36"],
              ["$35,000", "$709.67", "$778.56", "$888.77", "$1,006.88"],
            ],
            note: "Payments assume no origination fee. Use the [[personal loan calculator|/calculators/personal-loan-calculator]] for other terms.",
          },
        ],
      },
      {
        id: "fees",
        heading: "Fees that change the real cost",
        body: [
          {
            type: "table",
            caption: "Personal loan fees",
            columns: ["Fee", "How it works", "How to avoid it"],
            rows: [
              ["Origination fee", "A percentage of the loan, deducted before funding", "Choose a no-fee lender, or compare by APR"],
              ["Late fee", "Charged when a payment is missed", "Autopay"],
              ["Prepayment penalty", "A charge for paying early; uncommon on personal loans", "Confirm the lender charges none"],
              ["Returned payment fee", "Charged when a payment bounces", "Keep a buffer in the linked account"],
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Borrow enough to cover the fee",
            text: "If you need $10,000 and the lender deducts a 6% origination fee, a $10,000 loan delivers only $9,400. You would need to borrow about $10,640 to net $10,000.",
          },
        ],
      },
      {
        id: "consolidation",
        heading: "Using a personal loan to consolidate debt",
        body: [
          {
            type: "example",
            title: "$12,000 of card debt at 24% APR vs a 4-year loan at 12% APR",
            rows: [
              { label: "Card payment needed to finish in 4 years", value: "$391.22 a month · $6,779 interest" },
              { label: "Loan payment", value: "$316.01 a month · $3,168 interest" },
              { label: "Saving", value: "$75.21 a month · about $3,610" },
            ],
            text: "The saving disappears if the cards are run up again. See the [[debt consolidation loan guide|/guides/debt-consolidation-loan-guide]] and [[debt consolidation calculator|/calculators/debt-consolidation-calculator]]; if you can repay within about 18 months, compare [[balance transfer cards|/best-credit-cards/balance-transfer]].",
          },
        ],
      },
      {
        id: "qualify",
        heading: "What lenders look at",
        body: [
          {
            type: "list",
            items: [
              "**Credit score and history** — payment record, utilization and recent inquiries.",
              "**Income and employment** — pay stubs, tax returns or bank statements.",
              "**Debt-to-income ratio** — check yours with the [[DTI calculator|/calculators/debt-to-income-calculator]].",
              "**Loan purpose** — some lenders restrict uses such as tuition or business expenses.",
              "**A co-borrower**, where the lender allows joint applications, can improve approval odds or the rate.",
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: "What is a good APR for a personal loan?", a: "It depends on your credit. Lenders publish wide ranges; applicants with excellent credit receive rates near the bottom of the range and those with fair credit near the top." },
      { q: "How fast can I get a personal loan?", a: "Online lenders often fund within one to a few business days after approval, and some state that same-day funding is possible. Each lender's stated timing is on its page." },
      { q: "Does a personal loan hurt my credit score?", a: "The application adds a hard inquiry and a new account, which may lower your score slightly at first. On-time payments and lower card balances usually help over time." },
      { q: "Can I get a personal loan with bad credit?", a: "Some lenders accept lower scores at higher APRs, and credit unions may be more flexible for members. Compare the APR with alternatives before accepting." },
      { q: "What can I use a personal loan for?", a: "Most lawful personal purposes, such as consolidation, home improvement, medical bills or major purchases. Lenders commonly exclude college tuition, investing and business use." },
      { q: "Is personal loan interest tax-deductible?", a: "Generally not for personal expenses." },
    ],
    related: [
      { hub: "best-loans", slug: "personal-loans-for-bad-credit" },
      { hub: "best-credit-cards", slug: "balance-transfer" },
      { hub: "best-loans", slug: "auto-loans" },
    ],
  },
  {
    hub: "best-loans",
    slug: "auto-loans",
    title: `Best Auto Loan Rates (${SITE_YEAR}): Lenders Compared`,
    h1: "Best Auto Loan Rates",
    description:
      "Auto loans from banks, credit unions and online lenders compared on published APRs for new, used and refinance loans, terms, limits and requirements.",
    keywords: ["best auto loan rates", "auto loan rates", "car loan rates", "best car loans", "new car financing", "credit union auto loans"],
    ...LOAN_TEAM,
    intro: [
      "Auto loan rates vary with your credit, the loan term and whether the car is new or used. Getting preapproved by a bank or credit union before you visit a dealer gives you a rate to beat and keeps the negotiation on the car's price.",
      "The table shows each lender's published rate; open a lender for its separate new, used and refinance rates, vehicle limits and membership rules.",
    ],
    keyTakeaways: [
      "New-car loans usually carry lower APRs than used-car loans.",
      "Credit unions frequently publish the lowest starting rates, for members.",
      "Advertised starting rates assume excellent credit and often a short term or autopay.",
      "Keep rate shopping within about two weeks so inquiries count as one.",
    ],
    picks: picks("auto-loans"),
    sections: [
      {
        id: "payment-table",
        heading: "What each APR means per month",
        body: [
          {
            type: "table",
            caption: "Monthly payment on a $30,000 auto loan",
            columns: ["APR", "48 months", "60 months", "72 months", "Interest over 60 months"],
            rows: [
              ["5%", "$690.88", "$566.14", "$483.15", "$3,968"],
              ["7%", "$718.39", "$594.04", "$511.47", "$5,642"],
              ["9%", "$746.55", "$622.75", "$540.77", "$7,365"],
              ["12%", "$790.02", "$667.33", "$586.51", "$10,040"],
            ],
            note: "Try your own figures in the [[auto loan calculator|/calculators/auto-loan-calculator]].",
          },
        ],
      },
      {
        id: "where-to-borrow",
        heading: "Bank, credit union, online lender or dealer?",
        body: [
          {
            type: "table",
            caption: "Where to get an auto loan",
            columns: ["Source", "Strengths", "Watch for"],
            rows: [
              ["Credit union", "Often the lowest published rates", "Membership required"],
              ["Bank", "Relationship discounts; branches", "Some lend only through dealers or to existing customers"],
              ["Online lender", "Fast decisions; private-party and refinance options", "Vehicle and state restrictions"],
              ["Dealer-arranged", "Convenience; manufacturer promotions on new cars", "The rate may include a dealer mark-up"],
            ],
          },
          "More on the differences in [[new vs used car financing|/guides/new-vs-used-car-financing]] and [[car loan interest rates|/guides/car-loan-interest-rates]].",
        ],
      },
      {
        id: "new-used-refi",
        heading: "New car financing, used car loans and refinancing",
        body: [
          {
            type: "list",
            items: [
              "**New car financing:** lowest rates and longest terms; manufacturer finance arms sometimes run 0% or low-rate promotions for strong credit.",
              "**Used car loans:** higher APRs, and lenders set maximum vehicle age and mileage. Compare in [[used car loans|/best-loans/used-car-loans]].",
              "**Auto loan refinance:** replaces an existing loan, ideally at a lower APR. Compare in [[auto loan refinance|/best-loans/auto-loan-refinance]] and read [[how to refinance an auto loan|/guides/how-to-refinance-an-auto-loan]].",
              "**Private-party and lease-buyout loans:** offered by some lenders only; check each lender's page.",
            ],
          },
          {
            type: "callout",
            tone: "tip",
            title: "Check affordability first",
            text: "A common guideline is at least 20% down, a term of four years or less and total car costs under 10% of gross income. See what price that implies with the [[car affordability calculator|/calculators/car-affordability-calculator]].",
          },
        ],
      },
    ],
    faqs: [
      { q: "What is a good auto loan rate?", a: "It depends on your credit, the term and whether the car is new or used. Compare lenders' published starting rates, then prequalify to see the rate for your profile." },
      { q: "Who has the lowest auto loan rates?", a: "Credit unions often publish the lowest starting APRs. Banks may match them for existing customers, and manufacturers sometimes offer promotional rates on new cars." },
      { q: "Should I get preapproved before going to the dealer?", a: "Yes. A preapproval tells you your rate and budget, and gives the dealer a number to beat." },
      { q: "Is a 72-month car loan a bad idea?", a: "It lowers the payment but adds interest and keeps you owing more than the car is worth for longer. Choose the shortest term you can comfortably afford." },
      { q: "Do I need a down payment?", a: "Not always, but putting money down lowers the payment, the interest and the risk of negative equity." },
      { q: "Can I get an auto loan from a credit union I do not belong to?", a: "You must join first. Many credit unions have broad eligibility — each lender's membership rule is on its page." },
    ],
    related: [
      { hub: "best-loans", slug: "auto-loan-refinance" },
      { hub: "best-loans", slug: "used-car-loans" },
      { hub: "best-loans", slug: "" },
    ],
  },
  {
    hub: "best-loans",
    slug: "used-car-loans",
    title: `Best Used Car Loans (${SITE_YEAR}): Rates & Limits`,
    h1: "Best Used Car Loans",
    description:
      "Used car loans compared on published APRs, vehicle age and mileage limits, terms and private-party options, with each lender's rules and official link.",
    keywords: ["used car loans", "used car loan rates", "best used car loans", "used auto loan", "private party auto loan"],
    ...LOAN_TEAM,
    intro: [
      "Used-car loans cost more than new-car loans and come with more conditions: lenders cap the vehicle's age and mileage, and often the loan term. Check those limits before you choose a car.",
    ],
    keyTakeaways: [
      "Expect a higher APR than for a new car, rising with the vehicle's age.",
      "Lenders set maximum vehicle age and mileage.",
      "Private-party purchases are financed by some lenders only.",
      "A shorter term keeps the balance below the car's falling value.",
    ],
    picks: picks("used-car-loans"),
    sections: [
      {
        id: "limits",
        heading: "Limits to check before you choose a car",
        body: [
          {
            type: "table",
            caption: "Common used-car loan conditions",
            columns: ["Condition", "Why it matters"],
            rows: [
              ["Maximum vehicle age", "Older cars may be ineligible or priced higher"],
              ["Maximum mileage", "High-mileage cars are often excluded"],
              ["Minimum loan amount", "Very cheap cars may fall below it"],
              ["Loan-to-value cap", "Limits how much above the car's value you can borrow"],
              ["Seller type", "Dealer purchases are widely financed; private sales less so"],
              ["Title status", "Salvage or rebuilt titles are commonly excluded"],
            ],
          },
          "Each lender's published limits are on its page.",
        ],
      },
      {
        id: "cost",
        heading: "What a used car loan costs",
        body: [
          {
            type: "example",
            title: "$22,500 financed at 9% APR",
            rows: [
              { label: "48 months", value: "$559.91 a month · $4,376 interest" },
              { label: "60 months", value: "$467.06 a month · $5,524 interest" },
              { label: "Cost of the extra year", value: "$1,148" },
            ],
            text: "Illustrative rate. Run your own in the [[auto loan calculator|/calculators/auto-loan-calculator]].",
          },
        ],
      },
      {
        id: "before-you-buy",
        heading: "Before you buy a used car",
        body: [
          {
            type: "steps",
            items: [
              { title: "Get preapproved", text: "Know your rate and maximum before you negotiate." },
              { title: "Check the vehicle history", text: "Look for accidents, title problems and odometer inconsistencies." },
              { title: "Have it inspected", text: "An independent mechanic's inspection is cheap insurance." },
              { title: "Read the Buyers Guide", text: "Dealers must display one stating whether the car is sold with a warranty or as is." },
              { title: "Compare the out-the-door price", text: "Include taxes, registration and dealer fees." },
            ],
          },
          "Decide between new and used with [[new vs used car financing|/guides/new-vs-used-car-financing]].",
        ],
      },
    ],
    faqs: [
      { q: "Are used car loan rates higher than new?", a: "Usually, because older vehicles are riskier collateral. The gap grows with the car's age." },
      { q: "How old a car can I finance?", a: "Each lender sets its own maximum age and mileage; many will not finance cars beyond about ten years or a set odometer reading. Check the lender's page." },
      { q: "Can I get a loan to buy from a private seller?", a: "Some banks, credit unions and online lenders offer private-party loans. The lender usually pays the seller or lienholder directly." },
      { q: "How long can a used car loan be?", a: "Commonly up to 72 months for newer used cars and less for older ones. Shorter terms cost less." },
      { q: "Is certified pre-owned financing cheaper?", a: "Sometimes. Manufacturers' finance arms occasionally offer promotional rates on certified vehicles." },
    ],
    related: [
      { hub: "best-loans", slug: "auto-loans" },
      { hub: "best-loans", slug: "auto-loan-refinance" },
    ],
  },
  {
    hub: "best-loans",
    slug: "auto-loan-refinance",
    title: `Best Auto Loan Refinance Rates (${SITE_YEAR})`,
    h1: "Best Auto Loan Refinance Lenders",
    description:
      "Auto refinance lenders compared on published refinance APRs, minimum balances, vehicle limits and fees, with what each requires and official links.",
    keywords: ["auto loan refinance", "refinance car loan", "auto refinance rates", "best auto refinance", "refinance auto loan rates"],
    ...LOAN_TEAM,
    intro: [
      "Refinancing replaces your current car loan with a new one from a different lender. It pays when you can get a lower APR — typically because your credit has improved, rates have fallen or the original loan was marked up by a dealer.",
    ],
    keyTakeaways: [
      "The saving comes from a lower APR; a longer term alone only spreads the cost.",
      "Lenders set limits on vehicle age, mileage and remaining balance.",
      "Title and lien fees vary by state.",
      "Refinancing a loan with under a year left rarely pays.",
    ],
    picks: picks("auto-loan-refinance"),
    sections: [
      {
        id: "saving",
        heading: "How much refinancing can save",
        body: [
          {
            type: "example",
            title: "$22,000 balance, 48 months left, 11% APR refinanced to 7%",
            rows: [
              { label: "Current loan", value: "$568.60 a month · $5,293 interest left" },
              { label: "New loan, 48 months", value: "$526.82 a month · $3,287 interest" },
              { label: "Saving", value: "$41.78 a month · $2,006 total" },
            ],
            text: "Test your loan in the [[refinancing calculator|/calculators/refinancing-calculator]], and follow the steps in [[how to refinance an auto loan|/guides/how-to-refinance-an-auto-loan]].",
          },
        ],
      },
      {
        id: "requirements",
        heading: "Typical refinance requirements",
        body: [
          {
            type: "list",
            items: [
              "A vehicle within the lender's age and mileage limits.",
              "A remaining balance within the lender's minimum and maximum.",
              "A loan balance not too far above the car's value.",
              "A record of on-time payments on the current loan.",
              "Proof of income, insurance and registration.",
            ],
          },
          {
            type: "callout",
            tone: "info",
            title: "Same lender?",
            text: "Many lenders do not refinance their own auto loans, so expect to move to a different institution.",
          },
        ],
      },
    ],
    faqs: [
      { q: "When should I refinance my car loan?", a: "When you can qualify for a meaningfully lower APR and have enough time left on the loan for the saving to exceed any fees." },
      { q: "Does refinancing extend my loan?", a: "Only if you choose a longer term. Matching or shortening your remaining term maximizes the saving." },
      { q: "Are there fees to refinance a car?", a: "State title and lien fees usually apply, and some lenders charge a processing fee. Check your current contract for a prepayment penalty." },
      { q: "Can I refinance a car loan with bad credit?", a: "It is possible, but a lower rate is unlikely unless your credit has improved since the original loan." },
      { q: "Can I take cash out when refinancing a car?", a: "Some lenders offer cash-out auto refinancing against the vehicle's equity. It increases what you owe on a depreciating asset." },
    ],
    related: [
      { hub: "best-loans", slug: "auto-loans" },
      { hub: "best-loans", slug: "used-car-loans" },
    ],
  },
  {
    hub: "best-loans",
    slug: "mortgage-lenders",
    title: `Best Mortgage Lenders in America (${SITE_YEAR})`,
    h1: "Best Mortgage Lenders in America",
    description:
      "Mortgage lenders compared on loan types, minimum down payment, stated credit requirements, assistance programs and how each publishes its rates.",
    keywords: ["best mortgage lenders", "mortgage lenders", "best home loan lenders", "mortgage companies", "FHA lenders", "VA loan lenders"],
    ...HOME_TEAM,
    intro: [
      "Mortgage rates are personalized: they depend on your credit score, down payment, loan type, property and the day you lock. That is why many lenders show sample rates or none at all. What you can compare in advance is which loans each lender offers, its stated minimums, assistance programs and how you apply.",
      "The table shows what each lender publishes. For an actual rate, request Loan Estimates from at least three lenders on the same day.",
    ],
    keyTakeaways: [
      "Get Loan Estimates from several lenders — the form is standardized so offers can be compared line by line.",
      "Compare APR and lender fees (section A of the Loan Estimate), not just the rate.",
      "Some lenders offer down payment or closing-cost grants with income or location limits.",
      "Credit unions and military lenders have membership or service requirements.",
    ],
    picks: picks("mortgage-lenders"),
    sections: [
      {
        id: "loan-types",
        heading: "Loan types and their minimums",
        body: [
          {
            type: "table",
            caption: "Main mortgage programs",
            columns: ["Loan", "Minimum down payment", "Who it suits", "Extra cost"],
            rows: [
              ["Conventional", "3% on some programs; 20% avoids PMI", "Borrowers with good credit", "PMI below 20% down"],
              ["FHA", "3.5% with a credit score of 580 or higher", "Lower scores or smaller down payments", "Upfront and annual mortgage insurance"],
              ["VA", "0%", "Eligible veterans, service members and some spouses", "Funding fee unless exempt"],
              ["USDA", "0%", "Eligible rural and suburban areas, with income limits", "Guarantee fees"],
              ["Jumbo", "Often 10–20%", "Loan amounts above the conforming limit", "Stricter credit and reserve requirements"],
            ],
            note: "Program minimums as set by the agencies; individual lenders may require more.",
          },
          "Estimate each: [[mortgage calculator|/calculators/mortgage-calculator]], [[FHA loan calculator|/calculators/fha-loan-calculator]], [[VA loan calculator|/calculators/va-loan-calculator]] and [[PMI calculator|/calculators/pmi-calculator]].",
        ],
      },
      {
        id: "compare-offers",
        heading: "How to compare mortgage offers",
        body: [
          {
            type: "steps",
            items: [
              { title: "Get preapproved", text: "A preapproval letter shows sellers you can finance the purchase and tells you your budget." },
              { title: "Request Loan Estimates on the same day", text: "Rates move daily, so same-day quotes are comparable." },
              { title: "Compare page 2, section A", text: "Origination charges are the lender's own fees — the part that truly differs between lenders." },
              { title: "Check points and credits", text: "A lower rate bought with points is not a better offer unless you keep the loan long enough — use the [[mortgage points calculator|/calculators/mortgage-points-calculator]]." },
              { title: "Ask about the rate lock", text: "How long it lasts and what an extension costs." },
            ],
          },
          {
            type: "example",
            title: "A quarter-point on a $350,000 30-year fixed loan",
            rows: [
              { label: "Payment at 6.50%", value: "$2,212.24" },
              { label: "Payment at 6.25%", value: "$2,155.01" },
              { label: "Difference", value: "$57.23 a month · about $20,600 over 30 years" },
            ],
          },
        ],
      },
      {
        id: "lender-types",
        heading: "Types of mortgage lender",
        body: [
          {
            type: "table",
            caption: "Where to get a mortgage",
            columns: ["Type", "Strengths", "Trade-offs"],
            rows: [
              ["Large bank", "Branches, relationship discounts, grants in some markets", "Can be slower; stricter overlays"],
              ["Online or non-bank lender", "Fast digital process, wide program range", "No branches; servicing is often sold"],
              ["Credit union", "Competitive fees for members", "Membership required"],
              ["Military-focused lender", "VA loan expertise", "Eligibility limited to the military community"],
              ["Mortgage broker", "Shops many wholesale lenders for you", "Broker compensation is part of the cost"],
            ],
          },
          "First home? Start with the [[first-time buyer mortgage guide|/guides/first-time-buyer-mortgage-guide]] and [[how much house can I afford|/guides/how-much-house-can-i-afford]]; see local costs in our [[state mortgage calculators|/calculators/mortgage-calculator]].",
        ],
      },
    ],
    faqs: [
      { q: "Who is the best mortgage lender?", a: "The one that gives you the lowest total cost for the loan type you need and closes on time. That differs by borrower, so compare Loan Estimates from at least three lenders." },
      { q: "Why do lenders not publish one mortgage rate?", a: "Rates depend on your credit score, down payment, loan type, property, points and the lock date. Published rates are samples with stated assumptions." },
      { q: "Does shopping for a mortgage hurt my credit?", a: "Mortgage inquiries made within a short window — 14 to 45 days depending on the scoring model — count as a single inquiry." },
      { q: "What credit score do I need for a mortgage?", a: "Conventional loans commonly require around 620; FHA allows 580 with 3.5% down, or 500 with 10% down. Lenders may set higher minimums." },
      { q: "Should I use a bank or an online lender?", a: "Compare both. Banks may offer relationship discounts or grants; online lenders may be faster. The Loan Estimate shows which is cheaper for you." },
      { q: "What is the difference between preapproval and prequalification?", a: "Prequalification is an estimate from self-reported information. Preapproval involves a credit check and document review and carries more weight with sellers." },
    ],
    related: [
      { hub: "best-loans", slug: "" },
      { hub: "best-loans", slug: "personal-loans" },
    ],
  },
  {
    hub: "best-loans",
    slug: "personal-loans-for-bad-credit",
    title: `Personal Loans for Bad or Fair Credit (${SITE_YEAR}) Compared`,
    h1: "Personal Loans for Bad and Fair Credit",
    description:
      "Lenders that publish their credit cutoffs, accept co-applicants or offer secured personal loans, compared on APR, fees and amounts — plus options to avoid.",
    keywords: [
      "personal loans for bad credit",
      "personal loan bad credit",
      "fair credit personal loans",
      "personal loan with 600 credit score",
      "secured personal loan",
      "debt consolidation loan bad credit",
    ],
    ...LOAN_TEAM,
    published: "2026-12-15",
    intro: [
      "With a lower credit score you can still borrow, but the price climbs fast: several lenders below top out at 35.99% APR and deduct an origination fee of up to 9.99% or more before you receive the money. The levers that actually lower that cost are a co-applicant, collateral, or a few months of credit repair before you apply.",
      "We list lenders that say who they lend to — a published minimum score, joint applications or a secured option — using each lender's own pages. Approval and the rate you get depend on your full profile.",
    ],
    keyTakeaways: [
      "Few lenders publish a minimum score: Prosper states 600 and Happy Money 620; Upgrade says there is no single minimum.",
      "Checking your rate is a soft inquiry at these lenders; the full application is a hard inquiry.",
      "A co-applicant or collateral (a car, home fixtures or savings) is the most direct way to a lower APR.",
      "Origination fees come out of the loan, so borrow enough to cover them only if you truly need the full amount.",
      "A payday loan with a $15 fee per $100 equals an APR of almost 400%, per the CFPB.",
    ],
    picks: picks("personal-loans-for-bad-credit"),
    sections: [
      {
        id: "options",
        heading: "Ways to qualify, and what each costs you",
        body: [
          {
            type: "table",
            caption: "Options for borrowers with bad or fair credit",
            columns: ["Option", "How it helps", "The trade-off", "Lenders here that offer it"],
            rows: [
              ["Co-applicant", "Lender weighs a second income and credit history", "They are fully responsible for the debt", "Upgrade, Prosper, U.S. Bank, Navy Federal"],
              ["Car-secured loan", "Collateral lowers the lender's risk", "Miss payments and the car can be repossessed", "Upgrade"],
              ["Home-fixture secured loan", "Collateral for homeowners", "Lien on fixtures in your home", "Best Egg"],
              ["Savings-secured loan", "Borrow against your own savings; builds payment history", "Savings are held until the loan is repaid", "Navy Federal"],
              ["Unsecured loan, fair credit", "No collateral", "Highest APRs and origination fees", "Prosper (600+), Happy Money (620+), Avant, Upgrade, Best Egg"],
            ],
            note: "As stated on each lender's pages in December 2026. Open a lender for its full terms and official links.",
          },
        ],
      },
      {
        id: "true-cost",
        heading: "What a high APR and fee really cost",
        body: [
          "On a $10,000 loan over 3 years, the gap between fair and excellent credit is thousands of dollars. An origination fee also means you receive less than you borrow, while paying interest on the full amount.",
          {
            type: "table",
            caption: "$10,000 over 36 months",
            columns: ["APR", "Monthly payment", "Total interest"],
            rows: [
              ["12%", "$332.14", "$1,957"],
              ["20%", "$371.64", "$3,379"],
              ["28%", "$413.64", "$4,891"],
              ["35.99%", "$457.98", "$6,487"],
            ],
            note: "Fixed-rate amortization; a 9.99% origination fee would also cut the money you receive to $9,001. Run your own numbers in the [[personal loan calculator|/calculators/personal-loan-calculator]].",
          },
        ],
      },
      {
        id: "before-you-apply",
        heading: "Before you apply",
        body: [
          {
            type: "steps",
            items: [
              { title: "Check your credit reports", text: "Dispute errors at the bureaus first — a corrected report can move you into a better tier. See [[how to build your credit score|/guides/how-to-build-credit-score]]." },
              { title: "Know your debt-to-income ratio", text: "The CFPB defines DTI as your monthly debt payments divided by gross monthly income; work it out with the [[debt-to-income calculator|/calculators/debt-to-income-calculator]]." },
              { title: "Prequalify with several lenders", text: "Rate checks at these lenders use a soft inquiry, so compare offers before you submit a full application." },
              { title: "Compare APR, not the payment", text: "A longer term lowers the payment but raises total interest." },
              { title: "Borrow only what you need", text: "Remember the origination fee is deducted from what you receive." },
            ],
          },
          {
            type: "callout",
            tone: "warning",
            title: "Red flags of a loan scam",
            text: "The [[FTC warns|https://consumer.ftc.gov/articles/what-know-about-advance-fee-loans]] that legitimate lenders won't guarantee a loan before you apply or ask for an upfront fee to release it. \"Bad credit? No problem\" ads and unsolicited loan calls are common signs of advance-fee scams.",
          },
        ],
      },
      {
        id: "avoid",
        heading: "Options to avoid or use with caution",
        body: [
          {
            type: "list",
            items: [
              "**Payday loans**: the [[CFPB notes|https://www.consumerfinance.gov/ask-cfpb/what-is-a-payday-loan-en-1567/]] that a typical two-week loan with a $15 per $100 fee equals an APR of almost 400%.",
              "**Car title loans**: short-term loans that put your vehicle at risk if you cannot repay in one payment.",
              "**Servicemembers**: the [[Military Lending Act|https://www.consumerfinance.gov/consumer-tools/military-financial-lifecycle/military-lending-act-mla/]] caps most consumer credit at a 36% Military Annual Percentage Rate.",
              "**Alternatives**: a credit union loan, a [[secured credit card|/best-credit-cards/secured]] to rebuild, or a [[balance transfer card|/best-credit-cards/balance-transfer]] if you can qualify.",
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: "Can I get a personal loan with a 600 credit score?", a: "Possibly. Prosper states a minimum score of 600, and Upgrade says it has no single minimum. Expect APRs toward the top of each lender's range unless you add a co-applicant or collateral." },
      { q: "Does checking my rate hurt my credit?", a: "Not at the lenders listed here: each says checking your rate does not affect your credit score. Submitting the full application triggers a hard inquiry." },
      { q: "Is a secured personal loan easier to get?", a: "Usually, because collateral lowers the lender's risk, and it can bring a lower rate. The cost is that you can lose the car, savings or home fixtures you pledged if you default." },
      { q: "Will a co-applicant get me a lower rate?", a: "It can, if their credit and income are stronger. They become equally responsible for repaying the loan, and late payments affect both credit reports." },
      { q: "Are bad-credit loans worth it for debt consolidation?", a: "Only if the new APR, including the origination fee, is lower than what you pay now. Compare the totals in the [[debt consolidation calculator|/calculators/debt-consolidation-calculator]]." },
    ],
    related: [
      { hub: "best-loans", slug: "personal-loans" },
      { hub: "best-credit-cards", slug: "secured" },
      { hub: "best-credit-cards", slug: "balance-transfer" },
    ],
  },
  {
    hub: "best-banks",
    slug: "credit-unions",
    title: `Best Credit Unions in the USA (${SITE_YEAR}) Compared`,
    h1: "Best Credit Unions",
    description:
      "Credit unions anyone can join compared on membership rules, checking and savings rates, fees, shared branches and ATM networks, with official links.",
    keywords: ["best credit unions", "credit unions anyone can join", "credit union vs bank", "best credit union accounts", "Navy Federal", "PenFed", "Alliant"],
    ...BANK_TEAM,
    intro: [
      "A credit union is a member-owned, not-for-profit cooperative. Earnings go back to members as lower loan rates, higher savings rates and fewer fees. The catch is membership: you must qualify to join — though several large credit unions are open to almost anyone.",
    ],
    keyTakeaways: [
      "Deposits are insured by the NCUA up to $250,000 per member, per institution, per ownership category.",
      "You join by opening a share (savings) account, usually with a small deposit.",
      "Many credit unions share branches and ATMs through national co-op networks.",
      "Credit unions often post lower auto-loan and card rates than banks.",
    ],
    picks: picks("credit-unions"),
    sections: [
      {
        id: "cu-vs-bank",
        heading: "Credit union vs bank",
        body: [
          {
            type: "table",
            caption: "How credit unions and banks differ",
            columns: ["", "Credit union", "Bank"],
            rows: [
              ["Owned by", "Members", "Shareholders"],
              ["Profit", "Not-for-profit", "For-profit"],
              ["Insurance", "NCUA, up to $250,000", "FDIC, up to $250,000"],
              ["Who can join", "People who meet the field of membership", "Anyone"],
              ["Loan rates", "Often lower", "Often higher"],
              ["Technology and branches", "Varies; shared networks help", "Large banks lead on apps and reach"],
            ],
          },
        ],
      },
      {
        id: "how-to-join",
        heading: "How membership works",
        body: [
          {
            type: "steps",
            items: [
              { title: "Check the field of membership", text: "Employer, location, military service, family ties — or membership in a partner association." },
              { title: "Join an association if needed", text: "Some credit unions let anyone qualify by joining a partner organization, sometimes for a small one-time fee or donation." },
              { title: "Open a share account", text: "A small deposit buys your membership share; keep it to stay a member." },
              { title: "Add checking, cards or loans", text: "Once a member, you can usually keep membership for life." },
            ],
          },
          "Each credit union's exact eligibility rule is on its page. Credit unions also appear in our [[CD rates|/best-banks/cd-rates]] and [[auto loan|/best-loans/auto-loans]] comparisons.",
        ],
      },
      {
        id: "access",
        heading: "Branches and ATMs away from home",
        body: [
          "Many credit unions belong to shared-branching and surcharge-free ATM networks, which let you use other credit unions' branches and ATMs as if they were your own. Check the locator before relying on it — participation varies.",
          {
            type: "callout",
            tone: "info",
            title: "Insurance check",
            text: "Federally insured credit unions display the NCUA sign. A small number of state-chartered credit unions use private insurance instead — confirm in the NCUA's Credit Union Locator. More in [[FDIC insurance explained|/guides/fdic-insurance-explained]].",
          },
        ],
      },
    ],
    faqs: [
      { q: "Are credit unions safe?", a: "Federally insured credit unions are covered by the NCUA's Share Insurance Fund up to $250,000 per member, per institution, per ownership category — the same limit as FDIC insurance." },
      { q: "Can anyone join a credit union?", a: "You must meet the credit union's membership rules, but several large ones are open to nearly anyone, sometimes through joining a partner association." },
      { q: "Are credit unions better than banks?", a: "They often have lower loan rates and fees. Large banks usually offer more branches and more advanced apps. Many people use both." },
      { q: "What is a share account?", a: "It is a credit union savings account. Your deposit represents your ownership share, and keeping it open maintains your membership." },
      { q: "Do credit unions affect my credit differently?", a: "No. Loans and cards from credit unions are reported to the credit bureaus like any other." },
    ],
    related: [
      { hub: "best-banks", slug: "online-vs-traditional-banks" },
      { hub: "best-banks", slug: "cd-rates" },
      { hub: "best-banks", slug: "" },
    ],
  },
  {
    hub: "best-banks",
    slug: "small-business-banks",
    title: `Best Banks for Small Businesses (${SITE_YEAR})`,
    h1: "Best Banks for Small Businesses",
    description:
      "Small business checking accounts compared on monthly fee, waiver, free transactions, cash deposit limits and tools, with each bank's published terms.",
    keywords: ["best banks for small businesses", "best business checking account", "small business bank account", "free business checking", "business bank account for LLC"],
    ...BANK_TEAM,
    intro: [
      "A business checking account keeps company money separate from personal money — essential for clean bookkeeping, and for LLCs and corporations to preserve liability protection. The costs to compare are different from personal checking: transaction limits and cash-deposit limits matter as much as the monthly fee.",
    ],
    keyTakeaways: [
      "Check the number of free transactions and the fee for each one above it.",
      "Cash-heavy businesses should compare monthly free cash-deposit limits.",
      "Online business accounts often have no monthly fee but limited cash handling.",
      "Deposits are FDIC insured per business entity, separately from the owner's personal accounts for corporations and LLCs.",
    ],
    picks: picks("small-business-banks"),
    sections: [
      {
        id: "what-to-compare",
        heading: "What to compare in a business checking account",
        body: [
          {
            type: "table",
            caption: "Business checking terms that drive the cost",
            columns: ["Term", "Why it matters"],
            rows: [
              ["Monthly fee and waiver", "Waivers usually depend on balance, card spending or merchant services"],
              ["Free transactions per month", "Deposits, checks and debits may count; excess items are charged each"],
              ["Free cash deposits per month", "Above the limit, banks charge per $100 or $1,000 deposited"],
              ["Wire and ACH fees", "Important if you pay suppliers or payroll electronically"],
              ["Integrations", "Accounting software, invoicing and card-processing links"],
              ["Branch access", "Needed for cash, change orders and cashier's checks"],
            ],
          },
        ],
      },
      {
        id: "documents",
        heading: "What you need to open one",
        body: [
          {
            type: "table",
            caption: "Typical documents by business type",
            columns: ["Business type", "Usually required"],
            rows: [
              ["Sole proprietor", "Photo ID, SSN or EIN, business name registration (DBA) if used"],
              ["LLC", "Articles of organization, EIN, operating agreement, IDs of owners"],
              ["Corporation", "Articles of incorporation, EIN, bylaws or resolution, IDs of officers"],
              ["Partnership", "Partnership agreement, EIN, IDs of partners"],
            ],
            note: "Banks must also collect beneficial-owner information for most legal entities.",
          },
        ],
      },
      {
        id: "next-steps",
        heading: "Beyond the checking account",
        body: [
          {
            type: "list",
            items: [
              "A [[business credit card|/best-credit-cards/business]] separates expenses and earns rewards.",
              "For equipment or working capital, estimate payments with the [[business loan calculator|/calculators/business-loan-calculator]] or [[SBA loan calculator|/calculators/sba-loan-calculator]].",
              "Hold tax reserves in a business savings account so they are not spent.",
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: "Do I need a business bank account as a sole proprietor?", a: "It is not legally required, but it separates business and personal transactions, simplifies taxes and looks more professional to clients." },
      { q: "Can I open a business account online?", a: "Many banks and online providers allow it for common business types. Complex ownership structures may need a branch visit." },
      { q: "Is free business checking really free?", a: "The monthly fee may be $0, but transaction, cash-deposit and wire limits still apply. Check the fee schedule against how your business operates." },
      { q: "Are business deposits FDIC insured?", a: "Yes, up to $250,000 per legal entity at each insured bank. A sole proprietorship's deposits are combined with the owner's personal single accounts." },
      { q: "Do I need an EIN to open a business account?", a: "LLCs, corporations and partnerships do. Sole proprietors without employees can usually use their Social Security number." },
    ],
    related: [
      { hub: "best-credit-cards", slug: "business" },
      { hub: "best-banks", slug: "checking-accounts" },
      { hub: "best-banks", slug: "" },
    ],
  },
  {
    hub: "best-banks",
    slug: "banks-for-foreigners",
    title: `Best Banks for Foreigners in the USA (${SITE_YEAR})`,
    h1: "Best Banks for Foreigners and Newcomers in the USA",
    description:
      "How non-citizens, international students and new arrivals can open a US bank account: accepted IDs, ITIN and passport rules at major banks, and fees.",
    keywords: ["best banks for foreigners in the USA", "open US bank account non resident", "bank account without SSN", "bank account for immigrants", "ITIN bank account", "international student bank account"],
    ...BANK_TEAM,
    intro: [
      "You do not need to be a US citizen to open a bank account, and federal rules do not require a Social Security number. Banks must verify your identity, and each sets its own list of acceptable documents — which is where they differ.",
      "Below is what each bank itself states about opening an account as a non-citizen or new arrival. Requirements can vary by branch and by your situation, so confirm before you go.",
    ],
    keyTakeaways: [
      "Banks must collect your name, date of birth, address and an identification number — for non-US persons that can be a passport number or ITIN instead of an SSN.",
      "Most banks require non-citizens without an SSN to apply in person at a branch.",
      "Proof of a US address is commonly required.",
      "A bank account does not build credit; a secured card can, and many issuers accept an ITIN.",
    ],
    picks: picks("banks-for-foreigners"),
    sections: [
      {
        id: "documents",
        heading: "Documents banks typically ask for",
        body: [
          {
            type: "table",
            caption: "Common identification requirements for non-citizens",
            columns: ["Requirement", "Examples"],
            rows: [
              ["Primary photo ID", "Foreign passport; some banks accept a consular ID card"],
              ["Identification number", "SSN, ITIN, or passport number and country of issuance"],
              ["Secondary ID", "Visa, employment authorization card, foreign driver's license, student ID"],
              ["Proof of US address", "Lease, utility bill, or a letter from a university or employer"],
              ["Immigration or student documents", "Form I-20 or DS-2019 for students; I-94 record"],
            ],
            note: "Federal Customer Identification Program rules set the minimum; each bank decides which documents it accepts.",
          },
        ],
      },
      {
        id: "steps",
        heading: "Step by step for new arrivals",
        body: [
          {
            type: "steps",
            items: [
              { title: "Choose a bank with a branch near you", text: "Applying without an SSN usually has to be done in person." },
              { title: "Call ahead", text: "Ask which documents that branch accepts for non-US citizens and whether an appointment is needed." },
              { title: "Bring originals", text: "Passport, visa or immigration document, proof of address and any secondary ID." },
              { title: "Start with a basic checking account", text: "Look for a low monthly fee with a simple waiver, or a student account if you are enrolled." },
              { title: "Add an ITIN or SSN later", text: "Update the bank when you receive one; interest reporting and credit products depend on it." },
            ],
          },
          {
            type: "callout",
            tone: "info",
            title: "ITIN vs SSN",
            text: "An Individual Taxpayer Identification Number is issued by the IRS to people who need a US tax ID but are not eligible for a Social Security number. You apply with Form W-7.",
          },
        ],
      },
      {
        id: "money-in",
        heading: "Getting money into the account and building credit",
        body: [
          {
            type: "list",
            items: [
              "**International wires** are the standard way to bring funds in; both the sending and receiving bank may charge a fee, and the exchange rate includes a margin.",
              "**Interest you earn** is reportable; non-resident aliens generally certify their status on Form W-8BEN.",
              "**Credit history starts from zero** in the US. See [[how to build your credit score|/guides/how-to-build-credit-score]] and compare [[secured credit cards|/best-credit-cards/secured]].",
              "**Students** should read our [[guide to banking for international students|/best-banks/international-students]] and compare [[student checking accounts|/best-banks/student-checking-accounts]].",
            ],
          },
          "Deposits are insured regardless of citizenship — see [[FDIC insurance explained|/guides/fdic-insurance-explained]].",
        ],
      },
    ],
    faqs: [
      { q: "Can a foreigner open a bank account in the USA?", a: "Yes. Citizenship is not required. You need to satisfy the bank's identity verification, usually with a passport, a second ID and proof of a US address." },
      { q: "Can I open a US bank account without an SSN?", a: "Yes at many banks, using an ITIN or a passport number, usually by applying in person at a branch." },
      { q: "Can I open a US bank account from abroad?", a: "It is difficult with most retail banks, which want a US address and an in-person visit. A few banks with international programs allow account opening before arrival." },
      { q: "Is my money insured if I am not a US citizen?", a: "Yes. FDIC insurance covers depositors regardless of citizenship or residency, up to $250,000 per depositor, per bank, per ownership category." },
      { q: "Do tourists qualify for a US bank account?", a: "Rarely. Most banks require a US residential address, which visitors normally cannot document." },
      { q: "Does opening a bank account build credit?", a: "No. Deposit accounts are not reported to the credit bureaus." },
    ],
    related: [
      { hub: "best-banks", slug: "international-students" },
      { hub: "best-banks", slug: "student-checking-accounts" },
      { hub: "best-credit-cards", slug: "secured" },
    ],
  },
];
