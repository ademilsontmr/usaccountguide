import { term, type GlossaryEntry } from "./glossary-factory";

/** Extra sections and questions for a term that needs more than the two-section template. */
const withMore = (
  entry: GlossaryEntry,
  more: Pick<GlossaryEntry, "sections" | "faqs">,
): GlossaryEntry => ({
  ...entry,
  sections: [...entry.sections, ...more.sections],
  faqs: [...entry.faqs, ...more.faqs],
});

export const glossaryAdditions = [
  term(
    "escrow",
    "Escrow",
    "Third-party holding of funds",
    "An account where a neutral party holds money and documents until loan conditions are met.",
    "Mortgage",
    ["closing-costs", "property-tax", "homeowners-insurance", "piti"],
    ["mortgage-calculator", "affordability-calculator"],
    "How escrow works in home buying",
    [
      "Escrow protects both buyer and seller during a real estate transaction. A title company or escrow agent holds the buyer's earnest money deposit, coordinates document signing, and disburses funds only when all contract conditions — inspections, appraisal, clear title — are satisfied.",
      "After closing, most mortgage servicers require an escrow account for property taxes and [[homeowners insurance|/glossary/homeowners-insurance]]. Each month you pay one-twelfth of estimated annual bills into escrow; the servicer pays those bills on your behalf. This prevents large lump-sum tax and insurance shocks.",
    ],
    "Escrow analysis and shortages",
    [
      "Servicers perform an annual escrow analysis comparing projected tax and insurance costs to what you paid in. If actual bills exceed collections, you face an escrow shortage — either a lump-sum catch-up or a higher monthly payment going forward.",
      "You may be allowed to waive escrow if you put down 20% or more on a conventional loan, but you then manage tax and insurance timing yourself. Waiving escrow does not remove the obligation to pay those bills; it only shifts responsibility to you.",
    ],
    "On a $350,000 home with $4,200 annual property tax and $1,800 insurance, escrow adds about $500 per month to PITI beyond principal and interest — roughly $6,000 per year held and disbursed by the servicer.",
    [
      "Purchase escrow and post-closing escrow serve different purposes but both use a neutral holder.",
      "Escrow shortages raise your monthly payment even when your mortgage rate is fixed.",
      "Review your annual escrow statement to catch tax assessment jumps early.",
    ],
    [
      {
        q: "Can I choose my own escrow company?",
        a: "In many states the seller or listing agent selects the escrow officer, though buyers can sometimes negotiate. Your lender sets post-closing tax-and-insurance escrow rules.",
      },
      {
        q: "Is money in escrow insured?",
        a: "Escrow balances at regulated institutions are generally protected, but confirm FDIC or equivalent coverage with your closing agent.",
      },
    ],
    ["first-time-buyer-mortgage-guide"],
  ),

  term(
    "closing-costs",
    "Closing Costs",
    "Fees paid at loan closing",
    "The upfront charges borrowers pay to finalize a mortgage or other loan, beyond the down payment.",
    "Mortgage",
    ["escrow", "origination-fee", "discount-points", "appraisal"],
    ["mortgage-calculator", "affordability-calculator", "loan-comparison-calculator"],
    "What closing costs include",
    [
      "Closing costs bundle lender fees, third-party services, prepaid items, and government recording charges. Typical line items include [[origination fees|/glossary/origination-fee]], appraisal, title insurance, attorney fees, transfer taxes, and prepaid interest from closing through month-end.",
      "On a U.S. mortgage, closing costs commonly run 2% to 5% of the loan amount. A $400,000 loan might require $8,000 to $20,000 in closing costs on top of the [[down payment|/glossary/down-payment]]. The Loan Estimate and Closing Disclosure itemize every fee so you can compare offers.",
    ],
    "Negotiating and planning for closing costs",
    [
      "Some fees are negotiable — lender credits, title shop selection, or seller concessions — while recording taxes and prepaid escrows are largely fixed. Shopping multiple lenders often saves more than haggling a single line item.",
      "Borrowers sometimes roll closing costs into the loan by accepting a higher rate in exchange for lender credits, or by choosing a slightly higher loan amount on a refinance. Either approach increases long-term cost; compare [[APR|/glossary/apr]] across scenarios in our [[APR vs interest rate guide|/guides/apr-vs-interest-rate]].",
    ],
    "Buying a $450,000 home with a $360,000 loan and 3% closing costs means roughly $10,800 due at closing in fees alone — plus down payment and prepaid escrow — so cash-to-close planning is essential.",
    [
      "Budget 2–5% of the loan amount for closing costs on typical U.S. mortgages.",
      "Compare Loan Estimates from at least three lenders before choosing.",
      "Seller concessions and lender credits can offset but rarely eliminate all fees.",
    ],
    [
      {
        q: "Are closing costs tax deductible?",
        a: "Some items like prepaid mortgage interest may be deductible; most fees are not. Consult a tax professional for your situation.",
      },
      {
        q: "Can I finance closing costs?",
        a: "On a purchase, you generally pay them in cash unless the seller or lender provides credits. Refinances more often allow rolling fees into the new balance.",
      },
    ],
    ["first-time-buyer-mortgage-guide"],
  ),

  term(
    "down-payment",
    "Down Payment",
    "Upfront cash toward purchase",
    "The portion of a home or asset price paid upfront, reducing the amount financed.",
    "Mortgage",
    ["loan-to-value", "pmi", "equity", "closing-costs"],
    ["mortgage-calculator", "affordability-calculator"],
    "Why down payment size matters",
    [
      "A larger down payment lowers your loan amount, monthly payment, and total interest. It also improves your [[loan-to-value|/glossary/loan-to-value]] ratio, which lenders use to price risk. Putting 20% down on a conventional loan typically avoids [[PMI|/glossary/pmi]].",
      "Smaller down payments keep cash liquid for emergencies, repairs, and moving costs — a trade-off first-time buyers weigh against higher monthly costs and insurance requirements. Government programs like [[FHA loans|/glossary/fha-loan]] allow as little as 3.5% down with mortgage insurance instead.",
    ],
    "Sources and restrictions on down payment funds",
    [
      "Lenders verify that down payment money is yours — bank statements, gift letters, and sourcing rules apply. Large unexplained deposits can delay [[underwriting|/glossary/underwriting]]. Retirement account withdrawals may trigger taxes and penalties even if allowed for housing.",
      "Down payment is separate from closing costs. Many buyers focus on the percentage down but underestimate cash needed for fees, escrows, and reserves that underwriters expect after closing.",
    ],
    "On a $500,000 home, 20% down ($100,000) leaves a $400,000 mortgage; 5% down ($25,000) leaves $475,000 financed — higher payment, PMI likely, and less initial [[equity|/glossary/equity]].",
    [
      "Twenty percent down is the conventional threshold to avoid PMI, not a legal minimum.",
      "Gift funds are allowed on many loans with proper documentation.",
      "Always budget closing costs separately from down payment cash.",
    ],
    [
      {
        q: "Is a bigger down payment always better?",
        a: "Not if it drains all reserves. Lenders want cash left after closing; a moderate down payment with an emergency fund is often smarter.",
      },
      {
        q: "Do VA loans require a down payment?",
        a: "Qualified veterans can often buy with zero down through [[VA loans|/glossary/va-loan]], though funding fees and closing costs still apply.",
      },
    ],
    ["first-time-buyer-mortgage-guide"],
  ),

  term(
    "mortgage-points",
    "Mortgage Points",
    "Optional prepaid interest",
    "Upfront fees paid at closing to buy a lower mortgage interest rate, usually expressed as a percentage of the loan.",
    "Mortgage",
    ["discount-points", "apr", "fixed-rate", "closing-costs"],
    ["mortgage-calculator", "refinancing-calculator", "loan-comparison-calculator"],
    "Discount points explained",
    [
      "One mortgage point equals 1% of the loan amount paid at closing. In exchange, the lender reduces your note rate — often by roughly 0.25% per point, though the exact buy-down varies by market and lender.",
      "Points make sense when you plan to keep the loan long enough for monthly savings to exceed the upfront cost — the break-even period. Our [[refinancing calculator|/calculators/refinancing-calculator]] and [[how loan interest works guide|/guides/how-loan-interest-works]] help model that timeline.",
    ],
    "Points vs lender credits",
    [
      "Negative points, or lender credits, work in reverse: you accept a higher rate in exchange for cash toward [[closing costs|/glossary/closing-costs]]. Credits help cash-tight buyers close but increase lifetime interest.",
      "Points affect [[APR|/glossary/apr]] because they are prepaid finance charges. Compare offers on APR and total interest over your expected holding period, not just the rate after buying points.",
    ],
    "Paying two points ($8,000) on a $400,000 loan to drop the rate from 6.75% to 6.25% saves about $130 per month — break-even near 62 months if you stay that long.",
    [
      "One point = 1% of the loan amount paid upfront.",
      "Calculate break-even months before buying points.",
      "Lender credits trade a higher rate for lower cash at closing.",
    ],
    [
      {
        q: "Are mortgage points tax deductible?",
        a: "Points on a primary residence purchase may be deductible in the year paid; refinance points are usually amortized. Confirm with a tax adviser.",
      },
      {
        q: "Is buying points the same as origination fees?",
        a: "No. Origination fees compensate the lender for processing; discount points specifically buy a lower rate.",
      },
    ],
    ["apr-vs-interest-rate", "how-loan-interest-works"],
  ),

  term(
    "rate-lock",
    "Rate Lock",
    "Guaranteed interest rate period",
    "A lender commitment to hold a quoted mortgage rate for a set number of days while the loan closes.",
    "Mortgage",
    ["fixed-rate", "adjustable-rate-mortgage", "underwriting", "closing-costs"],
    ["mortgage-calculator", "refinancing-calculator"],
    "When and why to lock",
    [
      "Mortgage rates move daily with bond markets. A rate lock freezes the offered rate — and often the associated points — protecting you if rates rise before closing. Locks typically run 30, 45, or 60 days; longer locks may cost extra fees or slightly higher pricing.",
      "Lock too early without a realistic closing date and you may pay extension fees if processing delays. Lock too late and a market spike can blow your budget or [[debt-to-income|/glossary/debt-to-income]] qualification.",
    ],
    "Float-down options and lock risks",
    [
      "Some lenders offer float-down provisions: if rates fall before closing, you can capture the lower rate once. Terms vary and may require a fee.",
      "A lock is not funding. If your credit profile changes, appraisal comes in low, or income documentation fails, the lender may deny the loan or reprice even with a lock in place.",
    ],
    "You lock 6.5% for 45 days on a $320,000 loan; rates jump to 6.875% before closing — your lock saves roughly $70 per month versus the new market rate.",
    [
      "Lock when you are confident in your closing timeline.",
      "Get the lock agreement in writing with expiration date and extension costs.",
      "A rate lock does not guarantee final approval.",
    ],
    [
      {
        q: "Can I change lenders after locking?",
        a: "Yes, but you lose the lock and start over — usually only worth it if another lender offers substantially better terms.",
      },
      {
        q: "What happens if my lock expires?",
        a: "You may pay extension fees or accept the current market rate, which could be higher or lower.",
      },
    ],
    ["first-time-buyer-mortgage-guide"],
  ),

  term(
    "underwriting",
    "Underwriting",
    "Lender risk assessment",
    "The process lenders use to verify borrower information and decide whether to approve a loan.",
    "Loan mechanics",
    ["credit-score", "debt-to-income", "appraisal", "pre-approval"],
    ["debt-to-income-calculator", "affordability-calculator", "loan-calculator"],
    "What underwriters evaluate",
    [
      "Underwriters confirm income, employment, assets, credit history, and collateral value against program guidelines. They calculate [[debt-to-income|/glossary/debt-to-income]], review [[credit reports|/glossary/credit-report]], and order an [[appraisal|/glossary/appraisal]] on secured real estate loans.",
      "Automated systems provide initial decisions; human underwriters handle exceptions, complex income, or prior credit events. Clear documentation speeds approval — missing pages are the most common delay.",
    ],
    "Common underwriting outcomes",
    [
      "Approval clear to close means all conditions are satisfied. Conditional approval lists items still needed — updated pay stubs, letter of explanation for credit inquiries, or proof of gift funds. Suspension or denial means the file does not meet guidelines without structural changes.",
      "Underwriting is distinct from [[pre-qualification|/glossary/pre-qualification]], which is a preliminary estimate. Only full underwriting with verified documents produces a firm commitment.",
    ],
    "Self-employed borrower: underwriter averages two years of tax returns, adds back certain deductions, and requires business bank statements — process often takes two to four weeks longer than W-2 employees.",
    [
      "Underwriting verifies everything you stated on the application.",
      "Respond to document requests within 24–48 hours to avoid delays.",
      "Pre-approval is not final until underwriting clears all conditions.",
    ],
    [
      {
        q: "How long does underwriting take?",
        a: "Often one to three weeks after a complete file is submitted; complex files or high volume can extend timelines.",
      },
      {
        q: "Can underwriting change my rate?",
        a: "Yes, if your credit score, LTV, or loan characteristics differ from the initial quote — or if you lock after pricing moves.",
      },
    ],
    ["first-time-buyer-mortgage-guide", "credit-score-and-borrowing-costs"],
  ),

  term(
    "pre-approval",
    "Pre-Approval",
    "Verified borrowing capacity",
    "A lender letter stating how much you can borrow based on verified credit, income, and assets.",
    "Mortgage",
    ["pre-qualification", "underwriting", "credit-score", "debt-to-income"],
    ["affordability-calculator", "debt-to-income-calculator", "mortgage-calculator"],
    "Pre-approval vs shopping",
    [
      "Pre-approval requires a mortgage application, credit pull, and document review — pay stubs, tax returns, bank statements. The resulting letter tells sellers you are a serious buyer with financing likely to close at a stated amount.",
      "In competitive U.S. housing markets, offers without pre-approval are often ignored. The letter typically lists a maximum loan amount, loan type, and expiration date — usually 60 to 90 days.",
    ],
    "Limits of pre-approval",
    [
      "Pre-approval is conditional. Final approval still depends on property appraisal, clear title, stable employment through closing, and no new debt that raises [[DTI|/glossary/debt-to-income]]. Opening a car loan after pre-approval can kill the deal.",
      "The approved amount is not a spending target. Pair pre-approval with a personal budget and [[affordability calculator|/calculators/affordability-calculator]] to set a comfortable payment, not just the maximum.",
    ],
    "Pre-approved up to $450,000 but comfortable payment analysis suggests $380,000 is sustainable — bidding to the full letter risks being house-rich and cash-poor.",
    [
      "Pre-approval involves verified documents; pre-qualification does not.",
      "Do not take on new credit between pre-approval and closing.",
      "Renew the letter if your home search extends past expiration.",
    ],
    [
      {
        q: "Does pre-approval hurt my credit score?",
        a: "A mortgage inquiry may cause a small temporary dip; multiple mortgage inquiries within a short shopping window are usually counted as one.",
      },
      {
        q: "Can I get pre-approved with multiple lenders?",
        a: "Yes, and comparing letters helps you find better rates — just complete applications within a focused timeframe.",
      },
    ],
    ["first-time-buyer-mortgage-guide"],
  ),

  term(
    "pre-qualification",
    "Pre-Qualification",
    "Informal borrowing estimate",
    "A rough estimate of how much you might borrow based on self-reported financial information.",
    "Mortgage",
    ["pre-approval", "credit-score", "debt-to-income", "down-payment"],
    ["affordability-calculator", "debt-to-income-calculator"],
    "How pre-qualification works",
    [
      "Pre-qualification is an early, lightweight step. You share income, debts, and down payment plans; the lender or website estimates a loan range without verifying documents or pulling full credit in many cases.",
      "It helps you explore price ranges before committing to a full application. Think of it as a conversation starter, not a commitment from either party.",
    ],
    "When to move to pre-approval",
    [
      "Before making offers on a home, upgrade to [[pre-approval|/glossary/pre-approval]], which verifies data and carries weight with sellers. Pre-qualification alone may overstate buying power if debts or income were misstated.",
      "Online calculators and pre-qualification tools are useful for education — see our [[first-time buyer guide|/guides/first-time-buyer-mortgage-guide]] — but major financial decisions need verified numbers.",
    ],
    "Pre-qualified for up to $500,000 based on stated income; after document review for pre-approval, actual limit drops to $430,000 due to documented car payment and student loans.",
    [
      "Pre-qualification uses unverified self-reported data.",
      "Use it early in planning; rely on pre-approval before bidding.",
      "Estimated amounts often exceed what underwriting will approve.",
    ],
    [
      {
        q: "Is pre-qualification binding?",
        a: "No. Neither you nor the lender is committed; terms can change with full underwriting.",
      },
      {
        q: "How long does pre-qualification take?",
        a: "Often minutes online or a short phone call — far faster than pre-approval.",
      },
    ],
    ["first-time-buyer-mortgage-guide"],
  ),

  term(
    "heloc",
    "HELOC",
    "Home Equity Line of Credit",
    "A revolving credit line secured by home equity, with draw and repayment periods.",
    "Mortgage",
    ["home-equity-loan", "equity", "loan-to-value", "variable-rate", "bridge-loan"],
    ["heloc-calculator", "mortgage-calculator"],
    "Structure of a HELOC",
    [
      "A HELOC lets you borrow against [[home equity|/glossary/equity]] up to a lender limit, typically 80–90% combined [[LTV|/glossary/loan-to-value]] with your first mortgage. During the draw period — often 10 years — you access funds as needed and pay interest on the balance used.",
      "Rates are usually variable, tied to the [[prime rate|/glossary/prime-rate]] plus a margin. After the draw period, repayment phase begins: no new draws, and principal plus interest payments amortize the remaining balance.",
    ],
    "Uses and risks",
    [
      "Homeowners use HELOCs for renovations, debt consolidation, or emergency liquidity. Because the line is secured by your home, default can lead to [[foreclosure|/glossary/foreclosure]] — unlike unsecured credit card debt.",
      "Payment shock is real: rising benchmark rates and end of interest-only draw periods can double monthly obligations. Budget for the fully amortized payment, not just the minimum during draw.",
    ],
    "$80,000 HELOC at prime + 1% with $30,000 drawn costs interest on $30,000 only — but if prime rises 2 points, the rate on the entire drawn balance increases immediately.",
    [
      "HELOCs are revolving; home equity loans are lump-sum installment.",
      "Variable rates mean payments can rise without new borrowing.",
      "Default puts your home at risk — not just your credit score.",
    ],
    [
      {
        q: "HELOC vs home equity loan?",
        a: "HELOCs offer flexible draws and variable rates; home equity loans fund once at a fixed rate.",
      },
      {
        q: "Are HELOC interest payments tax deductible?",
        a: "Deductibility depends on use and current tax law; interest on non-home-improvement uses may not qualify.",
      },
    ],
  ),

  term(
    "home-equity-loan",
    "Home Equity Loan",
    "Fixed lump-sum against equity",
    "An installment loan secured by home equity, disbursed as a single amount with fixed payments.",
    "Mortgage",
    ["heloc", "equity", "loan-to-value", "fixed-rate", "bridge-loan"],
    ["heloc-calculator", "loan-calculator", "mortgage-calculator"],
    "How home equity loans differ from HELOCs",
    [
      "A home equity loan delivers one lump sum at closing with a fixed rate and fixed term — often 5 to 20 years. Payments are predictable, similar to a second mortgage, making budgeting easier than a variable [[HELOC|/glossary/heloc]].",
      "Lenders cap combined loan-to-value across first lien and home equity loan. Strong [[credit scores|/glossary/credit-score]] and stable income unlock better rates; the home secures the debt.",
    ],
    "Common uses and trade-offs",
    [
      "Popular for one-time projects with known cost — roof replacement, addition — or [[debt consolidation|/glossary/debt-consolidation]] when the rate beats high-interest cards. You pay interest on the full amount from day one, even if you spend slowly.",
      "Closing costs may apply, though often lower than a first mortgage refinance. Compare total cost against a cash-out refinance or HELOC depending on how much you need and how fast you will repay.",
    ],
    "Borrowing $60,000 via home equity loan at 8% for 15 years yields roughly $573 monthly — fixed — versus a HELOC where the rate and payment could change with market conditions.",
    [
      "Fixed rate and term simplify long-term planning.",
      "Interest accrues on the entire loan amount immediately.",
      "Your home is collateral — same foreclosure risk as a first mortgage.",
    ],
    [
      {
        q: "Can I have a HELOC and a home equity loan?",
        a: "Some lenders allow a HELOC behind a home equity loan or vice versa, but combined LTV limits apply.",
      },
      {
        q: "Does a home equity loan affect refinancing?",
        a: "Yes — the second lien must be paid off or subordinated when you refinance the first mortgage.",
      },
    ],
  ),

  term(
    "fha-loan",
    "FHA Loan",
    "Government-backed mortgage",
    "A mortgage insured by the Federal Housing Administration, designed for lower down payments and flexible credit.",
    "Mortgage",
    ["conventional-loan", "pmi", "down-payment", "loan-to-value"],
    ["mortgage-calculator", "affordability-calculator"],
    "FHA loan features",
    [
      "FHA loans allow down payments as low as 3.5% with qualifying credit and require mortgage insurance premiums (MIP) for most borrowers. They are popular with first-time buyers who cannot reach 20% down on a [[conventional loan|/glossary/conventional-loan]].",
      "Property must meet FHA minimum standards, and loan limits vary by county. The program insures lenders against loss, enabling approvals that conventional guidelines might reject.",
    ],
    "MIP and lifetime costs",
    [
      "Upfront and annual MIP add to borrowing cost. Unlike [[PMI|/glossary/pmi]] on conventional loans, FHA MIP often lasts the life of the loan if you put less than 10% down — removal rules differ from conventional PMI cancellation.",
      "Compare FHA total cost against conventional with PMI over your expected tenure. Sometimes a slightly higher down conventional loan is cheaper long term.",
    ],
    "3.5% down on a $300,000 FHA purchase ($10,500 down) plus upfront MIP financed into the loan increases the starting balance above $290,000 before other fees.",
    [
      "Minimum 3.5% down with qualifying credit score.",
      "MIP is required; cancellation rules differ from conventional PMI.",
      "FHA sets property condition and county loan limits.",
    ],
    [
      {
        q: "Can I use FHA more than once?",
        a: "Yes, though you generally cannot have two FHA loans simultaneously except in specific relocation cases.",
      },
      {
        q: "Are FHA rates lower than conventional?",
        a: "Rates can be competitive, but MIP often makes the all-in cost higher than conventional with PMI for strong-credit borrowers.",
      },
    ],
    ["first-time-buyer-mortgage-guide"],
  ),

  term(
    "va-loan",
    "VA Loan",
    "Veterans Affairs mortgage",
    "A mortgage guaranteed by the U.S. Department of Veterans Affairs for eligible service members and veterans.",
    "Mortgage",
    ["conventional-loan", "down-payment", "closing-costs", "underwriting"],
    ["mortgage-calculator", "affordability-calculator"],
    "VA loan benefits",
    [
      "Qualified borrowers can often purchase with no down payment and no private mortgage insurance. VA guarantees a portion of the loan, reducing lender risk and enabling favorable terms for those who served.",
      "VA loans require a funding fee — unless exempt — which can be financed into the loan. Property must be a primary residence and meet VA minimum property requirements.",
    ],
    "Eligibility and reuse",
    [
      "Certificate of Eligibility confirms entitlement. Entitlement can be restored after paying off a VA loan and selling the property, allowing reuse for another purchase.",
      "VA loans compare well against [[conventional|/glossary/conventional-loan]] and [[FHA|/glossary/fha-loan]] options for eligible buyers, especially when down payment savings are limited.",
    ],
    "Zero-down VA purchase on a $350,000 home avoids PMI that a 5%-down conventional buyer might pay — saving $200+ monthly — though the VA funding fee adds to financed balance.",
    [
      "No down payment required for most eligible full-entitlement uses.",
      "No monthly PMI; funding fee applies instead.",
      "Must occupy as primary residence and meet VA property standards.",
    ],
    [
      {
        q: "Who qualifies for a VA loan?",
        a: "Active duty, veterans, and certain surviving spouses meeting service length and discharge requirements.",
      },
      {
        q: "Can I use a VA loan on a second home?",
        a: "No — VA loans are for primary residences only.",
      },
    ],
    ["first-time-buyer-mortgage-guide"],
  ),

  term(
    "conventional-loan",
    "Conventional Loan",
    "Non-government mortgage",
    "A mortgage not insured or guaranteed by a federal agency, conforming to Fannie Mae or Freddie Mac standards.",
    "Mortgage",
    ["fha-loan", "pmi", "jumbo-loan", "fixed-rate"],
    ["mortgage-calculator", "loan-comparison-calculator"],
    "Conforming conventional loans",
    [
      "Most U.S. mortgages are conventional conforming loans sold to Fannie Mae or Freddie Mac. They follow standardized credit, income, and [[LTV|/glossary/loan-to-value]] rules with loan limits updated annually.",
      "Down payments range from 3% (first-time programs) to 20%+ to avoid [[PMI|/glossary/pmi]]. Rates reward strong [[credit scores|/glossary/credit-score]] and lower LTV.",
    ],
    "Conventional vs government programs",
    [
      "Unlike [[FHA|/glossary/fha-loan]] or [[VA|/glossary/va-loan]] loans, conventional loans lack federal insurance — lenders bear more risk, so pricing reflects your profile directly.",
      "Loans above conforming limits become [[jumbo loans|/glossary/jumbo-loan]] with stricter requirements. PMI cancellation at 80% LTV is a key conventional advantage over long-term FHA MIP.",
    ],
    "740 credit score, 15% down conventional loan may price 0.5% below rate on a comparable FHA file once MIP is included in the comparison.",
    [
      "Conforming limits cap loan size for standard conventional products.",
      "PMI cancellable at 80% LTV on most primary-home loans.",
      "Strong credit unlocks the best conventional pricing.",
    ],
    [
      {
        q: "Is conventional always better than FHA?",
        a: "Not for every borrower. FHA can approve lower scores and smaller down payments; conventional wins for strong credit and PMI removal.",
      },
      {
        q: "Do conventional loans require 20% down?",
        a: "No — programs exist at 3–5% down, but PMI applies below 20%.",
      },
    ],
    ["first-time-buyer-mortgage-guide"],
  ),

  term(
    "jumbo-loan",
    "Jumbo Loan",
    "Above-limit mortgage",
    "A mortgage that exceeds the conforming loan limits set by the FHFA, common in high-cost housing markets.",
    "Mortgage",
    ["conventional-loan", "down-payment", "credit-score", "appraisal", "usda-loan"],
    ["mortgage-calculator", "affordability-calculator"],
    "When jumbo loans apply",
    [
      "Each year the FHFA publishes conforming limits; loans above that threshold in a given county are jumbo. High-cost areas receive elevated limits, but luxury purchases still require jumbo financing.",
      "Lenders hold jumbo loans on balance sheet or sell to private investors — stricter [[underwriting|/glossary/underwriting]], larger down payments (often 10–20%+), and higher reserve requirements are standard.",
    ],
    "Pricing and qualification",
    [
      "Jumbo rates historically varied versus conforming; strong borrowers sometimes see competitive pricing. Expect deeper asset verification, two appraisals in some cases, and lower [[DTI|/glossary/debt-to-income]] caps.",
      "Because jumbo loans are not government-backed, credit events carry more weight. Plan for robust documentation and cash reserves after closing.",
    ],
    "$900,000 purchase in a county with a $766,000 conforming limit requires at least $134,000 financed as jumbo — or a larger down payment to stay conforming on the first lien.",
    [
      "Jumbo = loan amount above local conforming limit.",
      "Expect higher down payment and reserve requirements.",
      "Not eligible for purchase by Fannie Mae or Freddie Mac.",
    ],
    [
      {
        q: "Are jumbo rates higher?",
        a: "Often slightly, but highly qualified borrowers may see rates near conforming levels depending on market conditions.",
      },
      {
        q: "Can I get a jumbo FHA loan?",
        a: "No — FHA loans have their own county limits below jumbo territory.",
      },
    ],
  ),

  term(
    "usda-loan",
    "USDA Loan",
    "Rural housing mortgage",
    "A zero-down mortgage guaranteed by the U.S. Department of Agriculture for eligible rural and suburban properties.",
    "Mortgage",
    ["conventional-loan", "fha-loan", "down-payment", "pmi"],
    ["mortgage-calculator", "affordability-calculator"],
    "USDA eligibility",
    [
      "USDA loans target moderate-income buyers in USDA-eligible geographic areas — many suburban locations qualify, not just farmland. Income limits vary by county and household size.",
      "No down payment is required; guarantee fees function like mortgage insurance. Property must be a primary residence meeting USDA standards.",
    ],
    "Guarantee fees and comparison",
    [
      "Upfront and annual guarantee fees apply, similar in role to FHA MIP. Compare USDA total cost against [[FHA|/glossary/fha-loan]] and low-down [[conventional|/glossary/conventional-loan]] options in your area.",
      "USDA processing can take longer due to agency review. Verify property and income eligibility before writing offers.",
    ],
    "Eligible buyer purchases $250,000 home with zero down USDA loan — versus $8,750 minimum on FHA 3.5% — but guarantee fees add to monthly cost.",
    [
      "Zero down payment for income- and location-eligible buyers.",
      "Property and household income must meet USDA maps and limits.",
      "Guarantee fees replace PMI in the USDA structure.",
    ],
    [
      {
        q: "How do I check USDA eligibility?",
        a: "USDA maps online show eligible addresses; lenders confirm income limits.",
      },
      {
        q: "Can USDA loans be used on investment property?",
        a: "No — primary residence only.",
      },
    ],
    ["first-time-buyer-mortgage-guide"],
  ),

  term(
    "adjustable-rate-mortgage",
    "Adjustable-Rate Mortgage",
    "ARM — rate resets over time",
    "A mortgage whose interest rate changes periodically after an initial fixed period, based on a benchmark plus margin.",
    "Mortgage",
    ["fixed-rate", "index-rate", "margin-rate", "rate-cap"],
    ["mortgage-calculator", "loan-comparison-calculator"],
    "ARM structure",
    [
      "Common ARMs quote as 5/1, 7/1, or 10/1: fixed rate for the first 5, 7, or 10 years, then annual adjustments. The adjusted rate equals the [[index rate|/glossary/index-rate]] plus the lender's [[margin|/glossary/margin-rate]], subject to [[rate caps|/glossary/rate-cap]].",
      "Initial ARM rates are often below [[fixed-rate|/glossary/fixed-rate]] mortgages, rewarding borrowers who plan to sell or refinance before the first reset — but payment shock looms if plans change.",
    ],
    "Evaluating ARM risk",
    [
      "Read the note for adjustment frequency, caps, and the worst-case fully indexed rate scenario. A low teaser rate means little if the index surges after the fixed period.",
      "ARMs suit buyers with high relocation likelihood or expected income growth. Long-term homesteaders often prefer fixed-rate certainty.",
    ],
    "5/1 ARM at 5.75% on $400,000 saves ~$180/month versus 6.25% fixed initially — but if the index jumps 2 points at year six, payment could rise substantially.",
    [
      "Teaser period fixed; thereafter rate adjusts with index + margin.",
      "Rate caps limit how much each adjustment and lifetime increase can be.",
      "Best when you will exit the loan before the first reset.",
    ],
    [
      {
        q: "Are ARMs risky?",
        a: "Reset risk is real if you keep the loan past the fixed period in a rising-rate environment.",
      },
      {
        q: "Can I refinance an ARM to fixed?",
        a: "Yes, if you qualify — many borrowers refinance before the first adjustment.",
      },
    ],
    ["how-loan-interest-works"],
  ),

  term(
    "index-rate",
    "Index Rate",
    "Benchmark for variable pricing",
    "An published interest rate used to set adjustable loan rates, such as SOFR or the prime rate.",
    "Rates",
    ["margin-rate", "adjustable-rate-mortgage", "variable-rate", "benchmark-rate"],
    ["interest-calculator", "mortgage-calculator"],
    "Common U.S. loan indices",
    [
      "Adjustable mortgages and many [[HELOCs|/glossary/heloc]] tie to indices like the Secured Overnight Financing Rate (SOFR) or CMT Treasury yields. Credit cards and lines often use the [[prime rate|/glossary/prime-rate]], which tracks the federal funds target.",
      "When the index rises, variable borrowing costs rise at the next reset date — unless a fixed introductory period still applies.",
    ],
    "Index vs margin",
    [
      "Your contract rate equals index plus [[margin|/glossary/margin-rate]], a fixed spread set at origination based on credit and product. Margin does not change; index movement drives payment changes.",
      "Compare fully indexed rates — index value today plus margin — not just introductory teasers when evaluating [[ARMs|/glossary/adjustable-rate-mortgage]].",
    ],
    "HELOC at prime (8.5%) + 1% margin = 9.5% today; if the Fed pushes prime to 9.5%, your rate becomes 10.5% at the next monthly adjustment.",
    [
      "Index moves with market; margin is fixed for the life of the loan.",
      "Fully indexed rate = current index + margin.",
      "Different products use different indices — read your note.",
    ],
    [
      {
        q: "Can lenders change which index they use?",
        a: "Your note specifies the index; changing it mid-loan would require a contract amendment or refinance.",
      },
      {
        q: "Where is the index published?",
        a: "Financial news, the Federal Reserve, and your loan statement disclose index values at each adjustment.",
      },
    ],
    ["how-loan-interest-works"],
  ),

  term(
    "margin-rate",
    "Margin Rate",
    "Lender spread on index",
    "The fixed percentage a lender adds to an index to determine your variable interest rate.",
    "Rates",
    ["index-rate", "adjustable-rate-mortgage", "prime-rate", "heloc"],
    ["interest-calculator", "heloc-calculator"],
    "How margin is set",
    [
      "At loan origination, the lender quotes margin based on creditworthiness, loan type, and market conditions. A 2.75% margin on a SOFR-based ARM means your rate is SOFR + 2.75% after the fixed period.",
      "Stronger [[credit scores|/glossary/credit-score]] and lower [[LTV|/glossary/loan-to-value]] typically earn smaller margins — the lender's compensation for risk on top of the market index.",
    ],
    "Margin over the life of the loan",
    [
      "Unlike the index, margin generally never changes on a given loan. Negotiating a lower margin at closing permanently reduces your fully indexed rate.",
      "When comparing two variable products, equal index but different margin means different long-term cost — focus on margin and caps, not teaser rate alone.",
    ],
    "Two HELOC offers: prime + 0.5% vs prime + 1.25%. On $50,000 drawn, the lower margin saves $375 per year at every prime level.",
    [
      "Margin is fixed; index floats — together they set your rate.",
      "Lower margin beats a short teaser discount long term.",
      "Negotiate margin at origination; it rarely changes later.",
    ],
    [
      {
        q: "Is margin the same as APR?",
        a: "No. Margin is one component of a variable rate; APR reflects broader borrowing cost including fees.",
      },
      {
        q: "Can margin increase?",
        a: "On most consumer loans margin is locked; credit cards may reprice with risk changes under card agreements.",
      },
    ],
  ),

  term(
    "rate-cap",
    "Rate Cap",
    "Limit on ARM adjustments",
    "Contractual limits on how much an adjustable rate can change per period and over the loan life.",
    "Rates",
    ["adjustable-rate-mortgage", "index-rate", "margin-rate", "variable-rate"],
    ["mortgage-calculator", "loan-comparison-calculator"],
    "Types of caps",
    [
      "Initial cap limits the first adjustment after the fixed period. Periodic cap limits each subsequent adjustment — often 2% per year. Lifetime cap limits total increase from the start rate — commonly 5–6% above the original note rate.",
      "Payment caps limit dollar payment increases but may cause negative amortization if payments do not cover interest — rare on modern qualified mortgages.",
    ],
    "Why caps matter for planning",
    [
      "Caps provide a worst-case ceiling for stress testing. Even with caps, a rising-rate environment can push [[ARM|/glossary/adjustable-rate-mortgage]] payments to unaffordable levels over several adjustments.",
      "Always model the fully indexed rate without assuming caps bind forever — caps protect incrementally, not from sustained high rates.",
    ],
    "ARM starting at 5% with 2/2/5 caps: first reset cannot exceed 7%, each later annual move capped at +2%, lifetime max 10%.",
    [
      "Initial, periodic, and lifetime caps appear in your ARM note.",
      "Caps limit speed of increase, not necessarily affordability.",
      "Compare caps across ARM offers, not just start rates.",
    ],
    [
      {
        q: "Do HELOCs have rate caps?",
        a: "Some do; many HELOCs adjust without periodic caps — check your agreement.",
      },
      {
        q: "Can payments fall if the index drops?",
        a: "Yes, subject to any floor rate in the contract.",
      },
    ],
  ),

  term(
    "grace-period",
    "Grace Period",
    "Extra days before late fee",
    "The window after a payment due date during which a payment can arrive without a late fee or delinquency reporting.",
    "Loan mechanics",
    ["minimum-payment", "delinquency", "loan-servicer", "default"],
    ["loan-calculator", "debt-payoff-calculator"],
    "Grace periods by product",
    [
      "Mortgages often include a 15-day grace period — payment due the first, late fee after the 16th. Credit cards commonly allow 21+ days after statement closing before due date, which is different from post-due grace.",
      "Grace period is not a recommendation to pay late. Interest accrues daily on mortgages; paying on the due date avoids extra interest and protects credit.",
    ],
    "Grace vs delinquency reporting",
    [
      "Mortgage servicers typically do not report 30-day [[delinquency|/glossary/delinquency]] to credit bureaus until payment is a full month overdue. Late fees can still apply inside that window after contractual grace ends.",
      "Student loans and auto loans vary — know your note. Autopay on the due date removes guesswork.",
    ],
    "Mortgage due January 1; payment arrives January 14 — within 15-day grace, no late fee. January 17 payment triggers fee though not yet 30 days delinquent for credit reporting.",
    [
      "Grace period prevents late fees, not always extra interest accrual.",
      "Credit reporting for mortgages usually starts at 30 days past due.",
      "Autopay on the due date is safer than relying on grace.",
    ],
    [
      {
        q: "Does paying within grace affect credit score?",
        a: "Generally no late mark if reported on time; chronic last-minute payments still add interest cost.",
      },
      {
        q: "Do all loans have grace periods?",
        a: "Many do, but amounts vary — verify in your loan agreement.",
      },
    ],
  ),

  term(
    "deferment",
    "Deferment",
    "Temporary payment pause",
    "An authorized period when a borrower may pause loan payments, often on student loans, without immediate delinquency.",
    "Debt",
    ["forbearance", "delinquency", "default", "loan-servicer"],
    ["student-loan-calculator", "debt-payoff-calculator"],
    "How deferment works",
    [
      "On federal student loans, deferment may pause payments for situations like in-school enrollment, unemployment, or economic hardship. Subsidized loans may not accrue interest during deferment; unsubsidized loans usually do.",
      "Deferment is not automatic — you apply through the servicer with documentation. Other loan types rarely offer true deferment; [[forbearance|/glossary/forbearance]] is the more common hardship tool on mortgages.",
    ],
    "Deferment vs forbearance",
    [
      "Forbearance also reduces or pauses payments but interest typically accrues and may capitalize into principal. Deferment on eligible federal student loans can be cheaper when interest subsidy applies.",
      "Neither deferment nor forbearance erases debt. When the period ends, normal payments resume — sometimes on a higher balance if interest capitalized.",
    ],
    "Six-month unemployment deferment on subsidized federal loans pauses payments without new interest; unsubsidized portion still accrues $45/month, capitalizing if unpaid.",
    [
      "Common on federal student loans; rare on mortgages and auto loans.",
      "Interest treatment depends on loan type and program.",
      "Apply before missing payments to protect credit.",
    ],
    [
      {
        q: "Does deferment hurt credit?",
        a: "Approved deferment on federal student loans should not report as delinquency; confirm with your servicer.",
      },
      {
        q: "Can I defer a mortgage?",
        a: "Mortgages use forbearance, not deferment, for hardship — different rules and interest handling.",
      },
    ],
  ),

  term(
    "forbearance",
    "Forbearance",
    "Reduced or paused payments",
    "A lender-approved period allowing lower or suspended payments during hardship, with terms for repayment afterward.",
    "Debt",
    ["deferment", "delinquency", "loan-servicer", "default"],
    ["debt-payoff-calculator", "mortgage-calculator"],
    "Mortgage forbearance",
    [
      "During approved forbearance, monthly payments may be reduced or suspended — common after job loss or disaster. Interest usually continues to accrue; missed amounts may be due as lump sum, payment plan, or loan modification at exit.",
      "Forbearance is not forgiveness. Exit strategies matter: repayment plan spreads arrears; modification changes terms; lump sum demands can strain finances if unplanned.",
    ],
    "Other loan forbearance",
    [
      "Student loan forbearance accrues interest on all types. Auto and personal lenders may offer short forbearance on case-by-case basis.",
      "Enter forbearance before falling 30 days [[delinquent|/glossary/delinquency]] when possible. Communicate with the [[loan servicer|/glossary/loan-servicer]] early — options shrink after default processes start.",
    ],
    "Three-month mortgage forbearance on $2,000 monthly payment pauses $6,000 — which may be due immediately, added to the end, or repaid via higher payments depending on servicer agreement.",
    [
      "Forbearance is temporary relief, not debt cancellation.",
      "Interest often continues accruing during forbearance.",
      "Confirm exit terms before entering an agreement.",
    ],
    [
      {
        q: "Will forbearance affect my credit?",
        a: "COVID-era programs often reported paid-as-agreed; current policies vary — ask your servicer how they will report.",
      },
      {
        q: "Can I sell my home during forbearance?",
        a: "Usually yes, but arrearages must be settled from sale proceeds at closing.",
      },
    ],
  ),

  term(
    "delinquency",
    "Delinquency",
    "Missed payment status",
    "The state of being past due on a loan payment, measured in days or months late.",
    "Credit",
    ["default", "grace-period", "credit-report", "forbearance"],
    ["debt-payoff-calculator", "loan-calculator"],
    "Delinquency stages",
    [
      "A payment one day late is technically delinquent, though credit bureaus typically report mortgage delinquency at 30, 60, 90, and 120 days past due. Each tier does escalating damage to [[credit scores|/glossary/credit-score]].",
      "Credit cards report 30-day lates quickly. Recovery takes time — a single 30-day miss can depress scores for months even after payment.",
    ],
    "From delinquency to default",
    [
      "Extended delinquency leads to [[default|/glossary/default]], collections, [[foreclosure|/glossary/foreclosure]], or [[repossession|/glossary/repossession]] depending on collateral. Early contact with the servicer opens [[forbearance|/glossary/forbearance]] or modification paths.",
      "Priority should go to housing, auto, and utilities before unsecured cards when cash is insufficient — but partial communication beats silent default.",
    ],
    "One 30-day late mortgage payment on an 780 score might drop 60–100 points; curing the payment prevents 60-day reporting but the mark lingers up to seven years.",
    [
      "30-day delinquency is when most serious credit reporting begins.",
      "Contact lenders before multi-month delinquency.",
      "Delinquency is not default — but it is the path without action.",
    ],
    [
      {
        q: "How long do late payments stay on credit reports?",
        a: "Generally seven years from the original delinquency date.",
      },
      {
        q: "Can I remove a legitimate late payment?",
        a: "Accurate lates usually remain; goodwill adjustments are rare but sometimes granted by issuers.",
      },
    ],
    ["credit-score-and-borrowing-costs"],
  ),

  term(
    "charge-off",
    "Charge-Off",
    "Lender write-off of debt",
    "An accounting status when a lender deems a debt unlikely to be collected, usually after prolonged delinquency.",
    "Credit",
    ["delinquency", "default", "credit-report", "debt"],
    ["debt-payoff-calculator", "debt-consolidation-calculator"],
    "What charge-off means",
    [
      "Charge-off typically occurs around 120–180 days past due on credit cards and unsecured loans. The lender removes the asset from performing books and may sell the debt to a collector.",
      "Charge-off does not mean you no longer owe the debt. Collection efforts continue, and the balance may grow with fees and interest depending on state law and original contract.",
    ],
    "Credit impact and resolution",
    [
      "Charge-offs severely damage [[credit scores|/glossary/credit-score]] and remain on [[credit reports|/glossary/credit-report]] for seven years. Settling or paying in full updates status but does not erase history instantly.",
      "Pay-for-delete agreements are uncommon with major banks but sometimes possible with collectors — get promises in writing before paying.",
    ],
    "$8,000 credit card charged off at 180 days may be sold to a collector for pennies on the dollar who then pursues the full balance plus fees.",
    [
      "Charge-off is an accounting term — the debt survives.",
      "Expect collections and continued collection activity.",
      "Paying or settling helps long-term recovery even if the mark remains.",
    ],
    [
      {
        q: "Is a charge-off the same as forgiveness?",
        a: "No. You still owe unless the creditor formally cancels or statute of limitations bars collection.",
      },
      {
        q: "Can I get a mortgage with a charge-off?",
        a: "Difficult while unpaid; lenders often require settlement and seasoning period.",
      },
    ],
    ["credit-score-and-borrowing-costs"],
  ),

  term(
    "secured-loan",
    "Secured Loan",
    "Loan backed by collateral",
    "A loan guaranteed by an asset the lender can seize if the borrower defaults.",
    "Fundamentals",
    ["collateral", "unsecured-loan", "repossession", "foreclosure"],
    ["auto-loan-calculator", "mortgage-calculator", "loan-calculator"],
    "How collateral reduces lender risk",
    [
      "Secured loans tie debt to [[collateral|/glossary/collateral]] — a home, car, or savings account. Lower lender loss in default translates to lower rates versus [[unsecured|/glossary/unsecured-loan]] products.",
      "Mortgages and auto loans are classic secured credit. [[HELOCs|/glossary/heloc]] and home equity loans use home equity; secured credit cards use cash deposits.",
    ],
    "Borrower responsibilities",
    [
      "Default triggers [[foreclosure|/glossary/foreclosure]] or [[repossession|/glossary/repossession]], not just credit damage. Maintaining insurance on pledged assets is often contractually required.",
      "Underwater collateral — loan balance exceeds asset value — limits options in hardship. Refinance and sale both become harder without bringing cash to closing.",
    ],
    "$28,000 auto loan on a car worth $22,000: default risks repossession and a deficiency balance if the lender sells the car for less than owed.",
    [
      "Collateral enables lower rates but puts assets at risk.",
      "Insurance and maintenance on collateral are often required.",
      "Deficiency balances may persist after repossession.",
    ],
    [
      {
        q: "Secured vs unsecured personal loan?",
        a: "Secured versions use savings or other assets; unsecured rely on credit alone at higher rates.",
      },
      {
        q: "Can I use any asset as collateral?",
        a: "Lenders specify acceptable collateral — commonly real estate, vehicles, or cash deposits.",
      },
    ],
  ),

  term(
    "unsecured-loan",
    "Unsecured Loan",
    "Loan without collateral",
    "A loan approved based on creditworthiness alone, with no asset pledged for repossession.",
    "Fundamentals",
    ["secured-loan", "personal-loan", "credit-score", "credit-limit"],
    ["personal-loan-calculator", "loan-calculator", "debt-consolidation-calculator"],
    "Pricing unsecured credit",
    [
      "Without [[collateral|/glossary/collateral]], lenders rely on [[credit scores|/glossary/credit-score]], income, and [[DTI|/glossary/debt-to-income]]. [[Personal loans|/glossary/personal-loan]] and credit cards are common unsecured products — rates span single digits for prime borrowers to 25%+ on cards.",
      "Approval limits reflect perceived default risk. Strong profiles get higher limits and lower APR; subprime borrowers face smaller offers and origination fees.",
    ],
    "Collections without repossession",
    [
      "Default leads to collections, lawsuits, wage garnishment where permitted — not direct asset seizure like [[secured|/glossary/secured-loan]] debt. That does not make default painless; judgments can attach to bank accounts and wages.",
      "[[Debt consolidation|/glossary/debt-consolidation]] via unsecured personal loan works when the new rate beats weighted average card APR and spending discipline prevents re-running balances.",
    ],
    "$15,000 unsecured personal loan at 11% for 5 years beats carrying the same balance on cards at 22% — saving roughly $4,500 in interest if no new card debt accrues.",
    [
      "No collateral means higher rates and reliance on credit profile.",
      "Default triggers legal collection, not repossession.",
      "Consolidation only helps with sustained spending control.",
    ],
    [
      {
        q: "Are student loans unsecured?",
        a: "Most are — which is why rates reflect credit/cosigner status and federal programs, not collateral.",
      },
      {
        q: "Easier to get secured or unsecured?",
        a: "Secured loans approve more readily at lower rates because collateral reduces lender loss.",
      },
    ],
    ["debt-snowball-vs-avalanche"],
  ),

  term(
    "cosigner",
    "Cosigner",
    "Joint credit responsibility",
    "A person who agrees to repay a loan if the primary borrower fails to pay, using their credit to support approval.",
    "Credit",
    ["credit-score", "unsecured-loan", "default", "debt-to-income"],
    ["personal-loan-calculator", "student-loan-calculator", "auto-loan-calculator"],
    "Why cosigners are used",
    [
      "Thin credit files, low income, or past blemishes may block approval alone. A cosigner with strong [[credit|/glossary/credit-score]] adds assurance the lender will be repaid — common on student and auto loans for young borrowers.",
      "Both parties' credit reports show the full debt, affecting [[debt-to-income|/glossary/debt-to-income]] for future borrowing. Late payments hurt both scores.",
    ],
    "Risks for cosigners",
    [
      "Cosigners owe immediately upon primary default — lenders need not exhaust collection against the borrower first. Relationships strain when payments slip.",
      "Release from cosigning requires lender approval after the primary borrower demonstrates payment history and credit strength — not automatic on student loans until requirements met.",
    ],
    "Parent cosigns $35,000 private student loan; if graduate misses payments, parent's credit drops and lender can demand payment from parent directly.",
    [
      "Cosigned debt appears on both credit reports.",
      "Cosigner liability is as real as primary borrower liability.",
      "Cosigner release is possible but not guaranteed — read terms.",
    ],
    [
      {
        q: "Does cosigning affect my ability to borrow?",
        a: "Yes — the full payment counts in your DTI on future mortgage applications.",
      },
      {
        q: "Can I cosign without being on the title?",
        a: "On auto loans, cosigner and title holder roles differ; both still owe the debt.",
      },
    ],
    ["credit-score-and-borrowing-costs"],
  ),

  term(
    "lien",
    "Lien",
    "Legal claim on property",
    "A legal right allowing a creditor to claim an asset, often recorded against real estate, until a debt is satisfied.",
    "Legal",
    ["collateral", "foreclosure", "equity", "heloc"],
    ["mortgage-calculator", "heloc-calculator"],
    "Mortgage and tax liens",
    [
      "A first mortgage is a voluntary lien securing the home loan. Property tax liens and mechanic's liens can attach for unpaid taxes or contractor work — priority rules determine payoff order at sale or [[foreclosure|/glossary/foreclosure]].",
      "Title searches before purchase reveal liens. Buyers expect clear title except the new purchase mortgage.",
    ],
    "Lien priority and release",
    [
      "Senior liens get paid first from sale proceeds. IRS and property tax liens often rank ahead of junior mortgages. Satisfying a loan requires recorded lien release from the creditor.",
      "[[HELOCs|/glossary/heloc]] and second mortgages are subordinate liens — higher risk for the lender, reflected in pricing.",
    ],
    "Home sold for $400,000 with $320,000 first lien and $40,000 second lien: both must be paid from proceeds before seller receives net equity.",
    [
      "Liens secure debts against specific property.",
      "Priority order matters in foreclosure and sale.",
      "Unreleased liens block clean resale — verify at closing.",
    ],
    [
      {
        q: "Can I sell with a lien?",
        a: "Yes, if sale proceeds pay off liens at closing; underwater sales may need short sale approval.",
      },
      {
        q: "Judgment lien vs mortgage lien?",
        a: "Judgment liens arise from lawsuits; mortgage liens arise from voluntary home loans.",
      },
    ],
  ),

  term(
    "foreclosure",
    "Foreclosure",
    "Lender seizure of home",
    "The legal process by which a lender takes ownership of a mortgaged property after sustained default.",
    "Legal",
    ["default", "delinquency", "lien", "short-sale"],
    ["mortgage-calculator", "affordability-calculator"],
    "Foreclosure timeline",
    [
      "After missed payments and loss mitigation failures, the lender accelerates the loan and initiates foreclosure — judicial or non-judicial depending on state. Timelines range from months to over a year.",
      "Borrowers may reinstate by paying arrears plus fees until sale date in some states. Early intervention with the [[loan servicer|/glossary/loan-servicer]] preserves options like modification or sale.",
    ],
    "Consequences",
    [
      "Foreclosure destroys [[credit scores|/glossary/credit-score]], remains on reports seven years, and may leave deficiency judgments if sale proceeds do not cover the balance. Future mortgage waiting periods apply under agency rules.",
      "Alternatives include [[short sale|/glossary/short-sale]], deed-in-lieu, or bankruptcy — each with distinct credit and tax implications requiring professional advice.",
    ],
    "Default at month 4, foreclosure sale month 14, home sells at auction for $50,000 less than owed — lender may pursue deficiency depending on state law.",
    [
      "Foreclosure follows prolonged mortgage default.",
      "State law heavily shapes timeline and borrower rights.",
      "Alternatives may reduce damage versus full foreclosure.",
    ],
    [
      {
        q: "How many missed payments before foreclosure?",
        a: "Often 3–6 months, but policies and state law vary; notices start earlier.",
      },
      {
        q: "Can I stay in the home during foreclosure?",
        a: "Sometimes until sale or eviction order — do not assume without legal guidance.",
      },
    ],
  ),

  term(
    "repossession",
    "Repossession",
    "Lender recovery of collateral",
    "The seizure of financed personal property — usually a vehicle — after default on a secured loan.",
    "Legal",
    ["secured-loan", "default", "delinquency", "collateral"],
    ["auto-loan-calculator", "loan-calculator"],
    "Auto repossession process",
    [
      "After contract default — often one to three missed payments depending on state and lender — the creditor may repossess the vehicle without court order in many jurisdictions, provided no breach of peace occurs.",
      "Lender sells the vehicle at auction; proceeds apply to balance. Borrower may owe a deficiency balance if sale price falls short plus repo fees.",
    ],
    "Avoiding and recovering",
    [
      "Contact the lender before missing payments — voluntary surrender may reduce fees versus surprise repo. Reinstatement rights vary by state and contract.",
      "Repossession severely damages credit, comparable to other major derogatory marks. Rebuilding requires secured card or on-time paid accounts over time.",
    ],
    "$22,000 auto balance, repo and auction at $16,000 plus $1,200 fees leaves roughly $7,200 deficiency the borrower may still owe.",
    [
      "Secured auto loans allow repossession without home-style foreclosure.",
      "Deficiency balances often survive repossession.",
      "Voluntary surrender may cost less in fees than involuntary repo.",
    ],
    [
      {
        q: "Can repo agents enter my garage?",
        a: "Generally not without permission if that breaches peace or trespasses — laws vary by state.",
      },
      {
        q: "Will bankruptcy stop repossession?",
        a: "Automatic stay may pause action temporarily; secured creditors may still pursue relief from stay.",
      },
    ],
  ),

  term(
    "short-sale",
    "Short Sale",
    "Sale below mortgage balance",
    "A home sale where proceeds fall short of the mortgage payoff and the lender agrees to accept less than full balance.",
    "Legal",
    ["foreclosure", "default", "equity", "loan-to-value"],
    ["mortgage-calculator", "affordability-calculator"],
    "When short sales happen",
    [
      "When market value drops below owed balance — negative [[equity|/glossary/equity]] — owners cannot sell conventionally without bringing cash. A short sale requires lender approval to release the [[lien|/glossary/lien]] for less than full payoff.",
      "Borrowers must document hardship — job loss, medical bills, relocation. The process is slower than normal sales; multiple lien holders must consent.",
    ],
    "Credit and tax implications",
    [
      "Short sales less damaging than [[foreclosure|/glossary/foreclosure]] but still hurt [[credit|/glossary/credit-score]]. Forgiven debt may be taxable as cancellation-of-debt income unless insolvency or qualified principal residence exclusion applies.",
      "Deficiency forgiveness varies — some states non-recourse for purchase money; others allow lenders to pursue shortfall. Get release terms in writing.",
    ],
    "Owe $380,000, home sells $340,000: lender approves short sale absorbing $40,000 loss — borrower avoids foreclosure but credit drops 100+ points typically.",
    [
      "Requires lender approval — not simply pricing below loan balance.",
      "Hardship documentation and long timelines are normal.",
      "Tax and deficiency consequences need professional review.",
    ],
    [
      {
        q: "Short sale vs foreclosure?",
        a: "Short sale is voluntary sale with lender consent; foreclosure is lender-driven seizure — usually worse for credit.",
      },
      {
        q: "Can I short sale without missing payments?",
        a: "Some lenders allow — called strategic short sale — but hardship proof still required.",
      },
    ],
  ),

  withMore(
    term(
      "appraisal",
      "Appraisal",
      "Professional property valuation",
      "An independent estimate of a property's market value, required for most mortgage lending.",
      "Mortgage",
      ["loan-to-value", "equity", "underwriting", "closing-costs"],
      ["mortgage-calculator", "affordability-calculator", "heloc-calculator"],
      "Why lenders order an appraisal",
      [
        "The home is the lender's security, so the lender wants an independent opinion of what it would sell for before it funds the loan. The loan is based on the appraised value or the purchase price, whichever is lower. If the appraisal comes in under the price, your [[loan-to-value ratio|/glossary/loan-to-value]] rises even though the price has not changed.",
        "The buyer normally pays the fee as part of the [[closing costs|/glossary/closing-costs]], and a refinance or home equity loan often needs a new appraisal too. Some loans qualify for a waiver, where the lender accepts an automated estimate instead.",
      ],
      "How an appraiser reaches a value",
      [
        "For most homes the appraiser compares recent sales of similar properties nearby, then adjusts for differences such as size, condition, lot and features. Replacement cost and rental income are used as checks, mainly for new or rented homes. Some appraisals are done partly or fully from records instead of a full visit.",
        "An appraisal is not a home inspection. It estimates value and notes obvious problems; it does not test the roof, wiring or plumbing. Buyers usually need both.",
      ],
      "You agree to pay $425,000 and the appraisal says $410,000. With 10% down, the lender will lend 90% of $410,000, or $369,000, instead of $382,500. To keep the same price you would need $13,500 more in cash.",
      [
        "The lender uses the lower of the price and the appraised value.",
        "A low appraisal leaves you four options: renegotiate, pay the gap in cash, challenge the value or walk away if your contract allows it.",
        "An appraisal estimates value; an inspection looks for defects.",
      ],
      [
        {
          q: "Can I challenge a low appraisal?",
          a: "Yes. Ask your lender for a reconsideration of value and give it facts: errors in the report, such as a wrong size or a missing bathroom, or closer recent sales the appraiser did not use. The value may not change, but the lender has to pass on a supported request.",
        },
        {
          q: "Who picks the appraiser?",
          a: "The lender orders the appraisal, often through an appraisal management company. Neither the buyer, the seller nor the loan officer may pressure the appraiser toward a number.",
        },
      ],
      ["first-time-buyer-mortgage-guide"],
    ),
    {
      sections: [
        {
          id: "low-appraisal",
          heading: "What to do if the appraisal is low",
          body: [
            "First read the report and check the facts about the home. Then look at the gap in dollars: the table below shows how much extra cash each size of gap takes. A seller may lower the price, split the difference or refuse, depending on how many other buyers there are.",
            "An appraisal contingency in the contract lets you cancel and keep your deposit if the value comes in short. Without one, leaving can cost you that money, so check the contract before you decide.",
          ],
        },
      ],
      faqs: [
        {
          q: "Do I get a copy of the appraisal?",
          a: "Yes. For a first mortgage on a home, the lender must send you a copy of the appraisal promptly, and at least three business days before closing, even if the loan is denied. You can waive that timing, but not the copy.",
        },
        {
          q: "Is the appraised value the same as the assessed value?",
          a: "No. The appraised value is an estimate of the market price for a loan. The assessed value is set by the local government to calculate [[property tax|/glossary/property-tax]] and is often lower or out of date.",
        },
      ],
    },
  ),

  term(
    "piti",
    "PITI",
    "Principal, interest, taxes, insurance",
    "The four components of a typical monthly mortgage payment: principal, interest, property taxes and homeowners insurance.",
    "Mortgage",
    ["escrow", "property-tax", "homeowners-insurance", "amortization"],
    ["mortgage-calculator", "affordability-calculator"],
    "Breaking down PITI",
    [
      "Principal and interest amortize the loan per the note rate and term. Property [[taxes|/glossary/property-tax]] and [[homeowners insurance|/glossary/homeowners-insurance]] are often collected monthly via [[escrow|/glossary/escrow]] and paid by the servicer annually.",
      "Lenders qualify borrowers using PITI plus HOA and PMI against gross income — not principal and interest alone. Our [[affordability calculator|/calculators/affordability-calculator]] models full housing cost.",
    ],
    "PITI vs total housing cost",
    [
      "PITI excludes [[HOA fees|/glossary/hoa-fees]], [[PMI|/glossary/pmi]], utilities, and maintenance — budget those separately. A payment affordable on P&I alone may strain cash flow once all-in costs apply.",
      "Tax and insurance increases raise escrow portion even on [[fixed-rate|/glossary/fixed-rate]] loans — your total monthly check can rise without rate changes.",
    ],
    "$350,000 loan at 6.5%: P&I ≈ $2,212; add $450 tax and $150 insurance escrow → PITI ≈ $2,812 before PMI and HOA.",
    [
      "PITI is the core mortgage payment lenders use for DTI.",
      "Escrowed tax and insurance can change yearly.",
      "Add PMI, HOA, and maintenance for true affordability.",
    ],
    [
      {
        q: "Is PMI part of PITI?",
        a: "PMI is separate in accounting but counts toward total housing payment for qualification.",
      },
      {
        q: "Can I pay taxes and insurance myself?",
        a: "Sometimes with sufficient equity and lender approval — escrow waiver policies vary.",
      },
    ],
    ["first-time-buyer-mortgage-guide"],
  ),

  term(
    "hoa-fees",
    "HOA Fees",
    "Homeowners association dues",
    "Regular payments to a homeowners association for shared community maintenance and amenities.",
    "Mortgage",
    ["piti", "property-tax", "escrow", "closing-costs"],
    ["affordability-calculator", "mortgage-calculator"],
    "What HOA fees cover",
    [
      "Condominiums, townhomes, and planned communities fund landscaping, pools, exterior maintenance, insurance on common areas, and reserve accounts through monthly or quarterly HOA dues.",
      "Lenders include HOA in [[debt-to-income|/glossary/debt-to-income]] and [[affordability|/calculators/affordability-calculator]] calculations — $400 HOA behaves like $400 mortgage payment for qualification.",
    ],
    "Special assessments and risk",
    [
      "HOAs can levy special assessments for roof replacements or litigation beyond regular dues. Review HOA financials and meeting minutes during due diligence.",
      "High HOA communities may have lower maintenance burden on owners but reduce affordability. FHA and conventional projects must meet agency HOA approval criteria.",
    ],
    "$350,000 condo with $550/month HOA vs $350,000 single-family with $0 HOA: same price, but condo buyer qualifies as if carrying extra $550 debt.",
    [
      "HOA counts in mortgage qualification like any housing payment.",
      "Special assessments can arrive without warning — review reserves.",
      "Not all neighborhoods have HOAs — common in condos and PUDs.",
    ],
    [
      {
        q: "Are HOA fees tax deductible?",
        a: "Personal HOA dues generally are not; rental properties differ.",
      },
      {
        q: "Can HOA fees rise?",
        a: "Yes — boards adjust dues annually; large jumps signal underfunded reserves.",
      },
    ],
    ["first-time-buyer-mortgage-guide"],
  ),

  term(
    "property-tax",
    "Property Tax",
    "Local real estate tax",
    "Annual tax assessed by local government on real property, usually based on assessed value.",
    "Mortgage",
    ["escrow", "piti", "homeowners-insurance", "appraisal"],
    ["mortgage-calculator", "affordability-calculator"],
    "How property tax is calculated",
    [
      "Municipalities apply a mill rate or percentage to assessed value — often below market value. Rates vary widely: high-tax states can add thousands monthly to [[PITI|/glossary/piti]] versus low-tax regions.",
      "Tax bills typically arrive once or twice yearly; escrow spreads collection across mortgage payments. Reassessments after purchase can jump taxes to closer-to-market levels.",
    ],
    "Planning for tax changes",
    [
      "Homestead exemptions and senior credits reduce bills in some jurisdictions. Appeal processes exist if assessment exceeds fair market value.",
      "Investors face different rules than owner-occupants — no homestead cap in many areas. Always verify current tax before buying — listing agents' estimates may reflect prior owner's exemptions.",
    ],
    "1.2% effective rate on $500,000 assessed value = $6,000/year ≈ $500/month in escrow portion of mortgage payment.",
    [
      "Property tax is a major PITI component varying by location.",
      "Post-purchase reassessment can significantly raise taxes.",
      "Escrow adjusts annually when tax bills change.",
    ],
    [
      {
        q: "Are property taxes deductible?",
        a: "State and local tax deduction limits apply under federal rules — consult a tax adviser.",
      },
      {
        q: "What if I disagree with assessment?",
        a: "Most counties offer formal appeal windows with comparable sales evidence.",
      },
    ],
  ),

  term(
    "homeowners-insurance",
    "Homeowners Insurance",
    "Property hazard coverage",
    "Insurance protecting against damage to a home and liability claims, required for mortgaged properties.",
    "Insurance",
    ["escrow", "piti", "property-tax", "collateral"],
    ["mortgage-calculator", "affordability-calculator"],
    "Coverage requirements",
    [
      "Lenders require hazard insurance at least equal to mortgage amount or replacement cost. Premiums depend on location, construction, credit-based insurance scores, and claim history — coastal and wildfire zones pay more.",
      "Premiums are collected through [[escrow|/glossary/escrow]] with [[property tax|/glossary/property-tax]], adding to monthly [[PITI|/glossary/piti]]. Lapse in coverage triggers force-placed insurance at higher cost.",
    ],
    "What standard policies exclude",
    [
      "Flood and earthquake coverage require separate policies — critical in FEMA flood zones. Windstorm deductibles apply in hurricane-prone states.",
      "Personal property, liability, and loss-of-use limits should match assets and risk. Shop carriers annually; loyalty does not always mean lowest premium.",
    ],
    "$2,400 annual premium on $400,000 home adds $200/month to escrow — doubling if moving from inland Midwest to Gulf Coast wind pool.",
    [
      "Required for any mortgaged home; lender tracks continuous coverage.",
      "Flood and earthquake are separate add-ons.",
      "Escrow includes insurance alongside property tax.",
    ],
    [
      {
        q: "Does homeowners insurance cover mortgage payments if disabled?",
        a: "Standard HO policies do not — mortgage disability products are separate optional coverage.",
      },
      {
        q: "Can I choose any insurer?",
        a: "Lender must approve carrier financial strength; you shop within that requirement.",
      },
    ],
    ["first-time-buyer-mortgage-guide"],
  ),

  term(
    "hard-inquiry",
    "Hard Inquiry",
    "Credit check for lending",
    "A credit report pull that occurs when you apply for credit, potentially affecting your score temporarily.",
    "Credit",
    ["soft-inquiry", "credit-score", "credit-report", "pre-approval"],
    ["loan-comparison-calculator", "personal-loan-calculator"],
    "When hard pulls happen",
    [
      "Mortgage, auto, credit card, and [[personal loan|/glossary/personal-loan]] applications trigger hard inquiries visible to other lenders for two years. Each may shave a few points off [[credit scores|/glossary/credit-score]], especially with multiple recent pulls.",
      "Rate-shopping windows help: multiple mortgage or auto inquiries within 14–45 days often count as one for scoring purposes — finish comparison quickly.",
    ],
    "Managing inquiry impact",
    [
      "Avoid applying for cards or furniture financing during mortgage [[underwriting|/glossary/underwriting]] — new debt and inquiries can derail closing.",
      "Hard inquiries hurt less than missed payments or high utilization. They fade in importance within months as score recovers if other behavior stays strong.",
    ],
    "Three mortgage inquiries in two weeks may count as one scoring event; three spread over six months count separately and signal risk to underwriters.",
    [
      "Hard inquiries follow formal credit applications.",
      "Cluster mortgage/auto shopping in a short window.",
      "Avoid new credit applications during home loan process.",
    ],
    [
      {
        q: "How long do hard inquiries stay on reports?",
        a: "Two years visible; scoring impact usually diminishes within months.",
      },
      {
        q: "Does checking my own score create a hard inquiry?",
        a: "No — self-checks are soft inquiries with no score impact.",
      },
    ],
    ["credit-score-and-borrowing-costs"],
  ),

  term(
    "soft-inquiry",
    "Soft Inquiry",
    "Non-lending credit look",
    "A credit check that does not affect your score, used for pre-screens and personal monitoring.",
    "Credit",
    ["hard-inquiry", "credit-report", "credit-score", "pre-qualification"],
    ["loan-comparison-calculator"],
    "Common soft pulls",
    [
      "Employer background checks, insurance quotes, existing creditor account reviews, and your own monitoring apps use soft inquiries. [[Pre-qualification|/glossary/pre-qualification]] may use soft pulls depending on lender.",
      "Soft inquiries appear on consumer copies of [[credit reports|/glossary/credit-report]] but not on versions lenders see for underwriting — no scoring impact.",
    ],
    "Soft vs hard in practice",
    [
      "Promotional credit card mailers use soft data to pre-approve offers — accepting the offer triggers [[hard inquiry|/glossary/hard-inquiry]]. Clarify pull type before applying.",
      "Regular monitoring catches errors without penalty. Dispute inaccurate hard inquiries that resulted from fraud or mistaken identity.",
    ],
    "Checking credit weekly via a monitoring app shows multiple soft inquiries — score unchanged — while one mortgage application hard pull may drop score 5–10 points briefly.",
    [
      "Soft inquiries never lower credit scores.",
      "Pre-qualification tools often use soft pulls — confirm with lender.",
      "Accepting a pre-approved offer converts to hard pull.",
    ],
    [
      {
        q: "Can employers see soft inquiries?",
        a: "Employers see a limited credit report without inquiry details in most cases.",
      },
      {
        q: "Do soft inquiries mean I was denied?",
        a: "No — they are not tied to application outcomes.",
      },
    ],
    ["credit-score-and-borrowing-costs"],
  ),

  term(
    "credit-utilization",
    "Credit Utilization",
    "Balance-to-limit ratio",
    "The percentage of available revolving credit currently in use, a major factor in credit scores.",
    "Credit",
    ["credit-score", "credit-limit", "revolving-credit", "minimum-payment"],
    ["debt-payoff-calculator", "debt-consolidation-calculator"],
    "How utilization is scored",
    [
      "Scoring models weigh overall and per-card utilization. High usage signals stress — carrying $4,500 on $5,000 limits (90%) hurts more than same balance spread across higher limits.",
      "Utilization has no memory month to month: paying down before statement closing drops reported balance and can boost [[credit score|/glossary/credit-score]] quickly.",
    ],
    "Managing utilization",
    [
      "Under 30% is conventional guidance; under 10% on each card optimizes scores before mortgage applications. Business cards may not report utilization to personal bureaus depending on issuer.",
      "Increasing [[credit limits|/glossary/credit-limit]] lowers utilization if spending stays flat — but resist using new headroom. See our [[credit score and borrowing costs guide|/guides/credit-score-and-borrowing-costs]].",
    ],
    "$3,000 balance on $10,000 total limits = 30% utilization; paying to $900 before statement date reports 9% — potential 20+ point score lift.",
    [
      "Lower utilization generally means higher credit scores.",
      "Both overall and per-card ratios matter.",
      "Pay before statement close to control reported utilization.",
    ],
    [
      {
        q: "Does utilization include installment loans?",
        a: "Utilization applies to revolving credit; installment balances affect DTI, not utilization ratio.",
      },
      {
        q: "Will a limit increase hurt my score?",
        a: "Usually helps utilization if spending unchanged; may involve soft or hard pull depending on issuer.",
      },
    ],
    ["credit-score-and-borrowing-costs"],
  ),

  term(
    "credit-report",
    "Credit Report",
    "Borrowing history record",
    "A detailed record of credit accounts, payment history, inquiries, and public records maintained by credit bureaus.",
    "Credit",
    ["credit-score", "hard-inquiry", "delinquency", "credit-utilization"],
    ["loan-comparison-calculator", "debt-to-income-calculator"],
    "What reports contain",
    [
      "Equifax, Experian, and TransUnion each maintain files with account balances, limits, payment status, collections, bankruptcies, and [[hard inquiries|/glossary/hard-inquiry]]. Lenders may pull one or all three.",
      "Errors are common — wrong balances, duplicate accounts, or mis-attributed lates. Dispute with bureau and furnisher using documentation.",
    ],
    "Reports vs scores",
    [
      "Reports are raw data; [[credit scores|/glossary/credit-score]] are model outputs. Free weekly reports at AnnualCreditReport.com — scores may cost extra unless provided by card issuers.",
      "Mortgage lenders often pull tri-merge reports with older FICO versions different from free app scores — surprises at [[pre-approval|/glossary/pre-approval]] mean checking mortgage-specific scores early.",
    ],
    "Duplicate collection entry for same debt inflates DTI perception and depresses score — dispute removes one, raising score 15 points after 30 days.",
    [
      "Three bureaus may report slightly different data.",
      "Review reports annually and before major loan applications.",
      "Dispute errors in writing with evidence.",
    ],
    [
      {
        q: "How long do items stay on reports?",
        a: "Most negatives seven years; bankruptcies up to ten; inquiries two years.",
      },
      {
        q: "Does checking my report hurt score?",
        a: "No — consumer pulls are soft inquiries.",
      },
    ],
    ["credit-score-and-borrowing-costs"],
  ),

  term(
    "minimum-payment",
    "Minimum Payment",
    "Required monthly card payment",
    "The smallest amount a creditor will accept by the due date to keep a revolving account in good standing.",
    "Debt",
    ["revolving-credit", "grace-period", "credit-utilization", "interest"],
    ["debt-payoff-calculator", "debt-consolidation-calculator"],
    "How minimums are calculated",
    [
      "Credit card minimums are often 1–3% of balance plus interest and fees, with a floor around $25–$35. Paying only the minimum keeps account current but barely reduces principal on high-APR balances.",
      "Minimum satisfies [[grace period|/glossary/grace-period]] avoidance of late fees but interest accrues on remainder. Long-term minimum-only payment stretches payoff decades on large balances.",
    ],
    "The minimum trap",
    [
      "A $5,000 balance at 22% APR on a 1%-plus-interest minimum takes about 16 years and $7,700 of interest to clear — see [[how long to pay off a $5,000 credit card|/payments/how-long-to-pay-off-5000-credit-card]]. Our [[debt payoff calculator|/calculators/debt-payoff-calculator]] shows the true cost for your balance.",
      "Pay more than minimum whenever possible — even $50 extra accelerates freedom. [[Balance transfers|/glossary/balance-transfer]] to lower APR help only with a payoff plan.",
    ],
    "$8,000 card at 24%: a 1%-plus-interest minimum is $240 in the first month, of which $160 is interest and only $80 principal. Paying that minimum takes over 20 years and about $14,400 of interest; a fixed $350 a month retires the debt in about 2 years 7 months with roughly $2,800 of interest.",
    [
      "Minimum payments mostly service interest on high-APR cards.",
      "On-time minimum avoids late fees but not interest charges.",
      "Always pay more than minimum when carrying balances.",
    ],
    [
      {
        q: "Does paying minimum hurt credit?",
        a: "On-time minimum keeps payment history positive; high utilization still hurts scores.",
      },
      {
        q: "Can minimum payment increase?",
        a: "Yes — as balance and rates rise, minimum rises proportionally.",
      },
    ],
    ["debt-snowball-vs-avalanche"    ],
  ),

  term(
    "balance-transfer",
    "Balance Transfer",
    "Moving debt to new card",
    "Transferring existing credit card debt to a new account, often with a promotional low or 0% APR.",
    "Debt",
    ["revolving-credit", "credit-utilization", "minimum-payment", "debt-consolidation"],
    ["debt-consolidation-calculator", "debt-payoff-calculator"],
    "How promotional transfers work",
    [
      "Issuers offer 0% intro APR on transfers for 12–21 months with a 3–5% upfront fee. The goal is paying off principal during the promo before standard APR — often 20%+ — applies.",
      "Transfers do not reduce debt; they restructure it. Without a payoff plan, borrowers reach promo expiry with balance still outstanding and higher post-promo rate.",
    ],
    "Pitfalls to avoid",
    [
      "New purchases on the card may accrue interest immediately while payments apply to promo balance first — read allocation rules. Multiple transfers chain fees without solving spending habits.",
      "A [[hard inquiry|/glossary/hard-inquiry]] and new account lower average age slightly — usually outweighed by interest savings if paid off in promo window.",
    ],
    "Transfer $6,000 with 3% fee ($180) at 0% for 18 months: paying $343/month clears debt before 22% APR resumes — saving ~$1,400 versus leaving on old card at 22%.",
    [
      "Balance transfer fees reduce but rarely eliminate savings.",
      "Promo APR is temporary — calendar the expiry date.",
      "Pair transfers with aggressive payoff, not minimum payments.",
    ],
    [
      {
        q: "Can I transfer loan balances to a credit card?",
        a: "Some allow it via convenience checks; personal loan consolidation may be cheaper for large amounts.",
      },
      {
        q: "Does transfer hurt credit?",
        a: "New account and inquiry may dip score briefly; lower utilization after transfer can help.",
      },
    ],
    ["debt-snowball-vs-avalanche"],
  ),

  term(
    "compound-interest",
    "Compound Interest",
    "Interest on interest",
    "Interest calculated on principal plus previously accumulated interest, accelerating balance growth.",
    "Fundamentals",
    ["simple-interest", "interest", "apy", "amortization"],
    ["compound-interest-calculator", "interest-calculator"],
    "Compounding frequency",
    [
      "Credit cards compound daily on average daily balance. Savings accounts compound daily or monthly, reflected in [[APY|/glossary/apy]]. Mortgages compound monthly on remaining [[principal|/glossary/principal]].",
      "More frequent compounding means effective rate exceeds nominal rate — why [[APR|/glossary/apr]] and APY differ from quoted percentages.",
    ],
    "Borrower vs saver impact",
    [
      "Compound interest works against borrowers who carry balances — minimum payments fight exponential growth. It rewards savers who leave earnings untouched.",
      "Our [[how loan interest works guide|/guides/how-loan-interest-works]] contrasts compound borrowing with [[simple interest|/glossary/simple-interest]] scenarios.",
    ],
    "$10,000 at 18% compounded monthly unpaid for one year grows to ~$11,975 — $1,975 interest versus $1,800 simple interest.",
    [
      "Most consumer debt compounds, not simple interest.",
      "Daily compounding on cards makes balances grow fast.",
      "Paying early in the cycle reduces average daily balance.",
    ],
    [
      {
        q: "Do mortgages compound daily?",
        a: "Most U.S. mortgages accrue interest daily but compound monthly on amortizing schedules.",
      },
      {
        q: "Compound vs simple on savings?",
        a: "Savings use compound interest; APY expresses the compounded return.",
      },
    ],
    ["how-loan-interest-works"],
  ),

  term(
    "simple-interest",
    "Simple Interest",
    "Interest on principal only",
    "Interest calculated solely on the original principal amount, without interest-on-interest.",
    "Fundamentals",
    ["compound-interest", "interest", "apr", "principal"],
    ["simple-interest-calculator", "interest-calculator"],
    "Where simple interest appears",
    [
      "Some short-term loans, auto promotions, and educational examples use simple interest: total interest = principal × rate × time. Each period's interest applies only to original principal, not accrued interest.",
      "Most revolving and long-term consumer credit uses [[compound interest|/glossary/compound-interest]] instead — simple interest illustrations understate true card cost.",
    ],
    "Comparing cost",
    [
      "Simple interest loans are easier to predict — total cost is linear with time. For equal nominal rates, simple interest costs less than compound over the same period.",
      "When shopping, verify accrual method in the Truth in Lending disclosure. A 'simple interest' auto loan still may accrue daily on declining balance — terminology varies.",
    ],
    "$5,000 simple interest at 10% for 3 years = $1,500 total interest ($500/year flat). Compound monthly would cost slightly more.",
    [
      "Simple interest ignores interest-on-interest.",
      "Rare on credit cards; more common on some installment promotions.",
      "Declining-balance simple auto loans differ from flat-rate add-on loans.",
    ],
    [
      {
        q: "Is simple interest better for borrowers?",
        a: "Generally yes versus compound at the same nominal rate — but compare APR across products.",
      },
      {
        q: "Are payday loans simple interest?",
        a: "Many use fees framed as flat charges — effective APR is extremely high regardless of method.",
      },
    ],
    ["how-loan-interest-works"],
  ),

  term(
    "prepayment-penalty",
    "Prepayment Penalty",
    "Fee for early payoff",
    "A charge for paying off a loan before maturity or making large extra principal payments.",
    "Loan mechanics",
    ["loan-term", "maturity-date", "refinancing", "amortization"],
    ["early-payoff-calculator", "refinancing-calculator", "extra-payment-calculator"],
    "When penalties apply",
    [
      "Some mortgages, business loans, and subprime auto notes include prepayment penalties — often 2–5% of balance or six months interest — during the first three to five years. Qualified mortgages limit penalty structures.",
      "Penalties protect lender yield when rates fall and borrowers [[refinance|/glossary/refinancing]] early. Always read note Section on prepayment before signing.",
    ],
    "Avoiding penalty cost",
    [
      "Many penalties allow partial prepayment up to 20% annually without fee. Selling the home may trigger penalty unless porting or waiver negotiated.",
      "Our [[early payoff calculator|/calculators/early-payoff-calculator]] should subtract penalty from savings when modeling refinance or lump-sum payoff.",
    ],
    "2% prepayment penalty on $280,000 remaining balance = $5,600 due at refinance — wiping first-year interest savings if not budgeted.",
    [
      "Less common on modern qualified mortgages but still exist.",
      "Penalty windows often expire after 3–5 years.",
      "Factor penalties into refinance break-even math.",
    ],
    [
      {
        q: "Are prepayment penalties legal?",
        a: "Yes in many states with disclosure rules; qualified mortgages face federal restrictions.",
      },
      {
        q: "Do personal loans have prepayment penalties?",
        a: "Most major personal lenders do not — verify before borrowing.",
      },
    ],
    ["how-loan-interest-works"],
  ),

  term(
    "discount-points",
    "Discount Points",
    "Prepaid interest to lower rate",
    "Fees paid at closing equal to 1% of the loan amount per point to reduce the mortgage interest rate.",
    "Mortgage",
    ["mortgage-points", "apr", "closing-costs", "fixed-rate"],
    ["mortgage-calculator", "refinancing-calculator", "loan-comparison-calculator"],
    "Buying down the rate",
    [
      "Each [[discount point|/glossary/mortgage-points]] typically costs 1% of loan amount and may reduce rate ~0.25%, varying by market. Points are prepaid [[interest|/glossary/interest]] — tax treatment may differ from fees.",
      "Break-even equals points cost divided by monthly payment savings. Keep loan past break-even or points waste money.",
    ],
    "Points vs APR",
    [
      "Points lower note rate and raise upfront [[closing costs|/glossary/closing-costs]], affecting [[APR|/glossary/apr]]. Compare total cost over expected hold period using our [[loan comparison calculator|/calculators/loan-comparison-calculator]].",
      "Seller-paid points may help buyers but affect negotiation economics — lender credits in lieu of points reverse the trade-off.",
    ],
    "Two points on $320,000 = $6,400 upfront; 0.5% rate reduction saves ~$95/month — break-even ~67 months.",
    [
      "One point = 1% of loan amount paid at closing.",
      "Calculate break-even before buying points.",
      "Points may be tax-deductible on purchase loans — verify with adviser.",
    ],
    [
      {
        q: "Discount points vs origination fee?",
        a: "Points buy rate down; origination compensates lender processing — both appear on Closing Disclosure.",
      },
      {
        q: "Should I buy points when rates are high?",
        a: "Only if holding period exceeds break-even; high-rate environments make long holds less certain.",
      },
    ],
    ["apr-vs-interest-rate"],
  ),

  term(
    "loan-term",
    "Loan Term",
    "Length of repayment",
    "The scheduled duration over which a loan is repaid, such as 30 years for a mortgage or 5 years for a personal loan.",
    "Loan mechanics",
    ["maturity-date", "amortization", "interest", "installment-loan"],
    ["loan-calculator", "mortgage-calculator", "personal-loan-calculator"],
    "Term and payment trade-off",
    [
      "Longer [[loan term|/glossary/loan-term]] lowers monthly payment but increases total [[interest|/glossary/interest]] — a 30-year mortgage costs far more lifetime than 15-year at the same rate. Shorter terms build equity faster.",
      "Personal and auto loans commonly run 3–7 years; mortgages 15 or 30. Business loans vary with asset life and cash flow.",
    ],
    "Choosing the right term",
    [
      "Match term to asset life — do not finance a vacation over seven years. For homes, term choice interacts with rate: 15-year rates are lower but payments higher.",
      "Prepayment can mimic shorter term without locking obligation — if [[prepayment penalty|/glossary/prepayment-penalty]] absent, extra principal achieves similar savings flexibly.",
    ],
    "$300,000 at 6.5%: 30-year payment ~$1,896 vs 15-year ~$2,613 — but 30-year total interest ~$382,000 vs ~$170,000 on 15-year.",
    [
      "Longer term = lower payment, higher total interest.",
      "Shorter terms often qualify for lower rates.",
      "Extra payments can shorten effective term without refinancing.",
    ],
    [
      {
        q: "Can I change loan term without refinancing?",
        a: "Not formally — but extra payments or recasting after lump sum may adjust amortization on some mortgages.",
      },
      {
        q: "What term is best for personal loans?",
        a: "Shortest affordable term minimizes interest; align with purpose durability.",
      },
    ],
    ["how-loan-interest-works"],
  ),

  term(
    "maturity-date",
    "Maturity Date",
    "Final loan payoff date",
    "The date on which the final payment is due and the loan balance should reach zero if all payments were made as scheduled.",
    "Loan mechanics",
    ["loan-term", "balloon-payment", "amortization", "promissory-note"],
    ["loan-calculator", "early-payoff-calculator", "balloon-payment-calculator"],
    "Maturity on standard loans",
    [
      "Fully amortizing loans reach zero balance at maturity — end of [[loan term|/glossary/loan-term]]. The [[promissory note|/glossary/promissory-note]] states maturity date and payment schedule.",
      "Extra principal payments advance effective maturity — you reach zero balance before contractual date, saving interest.",
    ],
    "Balloon and non-standard maturity",
    [
      "[[Balloon payment|/glossary/balloon-payment]] loans defer large principal to maturity — monthly payments cover interest or partial amortization until lump sum due. Refinance or sale must occur before balloon date.",
      "Interest-only periods push amortization later — maturity unchanged but payment shock arrives when principal repayment begins.",
    ],
    "5-year balloon on $200,000: small payments for 60 months then ~$185,000 lump due — failure to refinance risks default.",
    [
      "Maturity is when remaining balance is contractually due in full.",
      "Balloon loans concentrate risk at maturity date.",
      "Prepayment moves actual payoff before stated maturity.",
    ],
    [
      {
        q: "Does maturity change if I miss payments?",
        a: "Missed payments extend effective payoff unless cured; default accelerates full balance due immediately.",
      },
      {
        q: "Maturity date on revolving credit?",
        a: "Revolving lines have no fixed maturity while open — unlike installment loans.",
      },
    ],
  ),

  term(
    "loan-servicer",
    "Loan Servicer",
    "Payment collection administrator",
    "The company that collects payments, manages escrow, and handles customer service on a loan — often not the original lender.",
    "Loan mechanics",
    ["escrow", "forbearance", "delinquency", "underwriting"],
    ["loan-calculator", "debt-payoff-calculator"],
    "Servicer vs lender",
    [
      "Mortgages are frequently sold after closing; the [[loan servicer|/glossary/loan-servicer]] may change multiple times. You pay the servicer; ownership may sit with investors or other lenders.",
      "Servicers handle [[escrow|/glossary/escrow]], statements, payoff quotes, and loss mitigation. Complaints about payment posting errors should go to servicer first, then CFPB.",
    ],
    "Working with your servicer",
    [
      "Autopay through servicer portal reduces missed payments. Before payoff, request official payoff quote including per-diem interest — third-party estimates may be wrong.",
      "Hardship programs — [[forbearance|/glossary/forbearance]], modification — start with servicer contact. Keep records of every call and confirmation number.",
    ],
    "Loan sold twice in five years: same payment amount, new servicer website — autopay must be re-established or risk missed payment.",
    [
      "Servicer collects payments; investor may own the loan.",
      "Servicer changes do not change loan terms.",
      "Contact servicer immediately for hardship or payoff.",
    ],
    [
      {
        q: "Can I choose my servicer?",
        a: "No — servicing rights are sold among institutions after origination.",
      },
      {
        q: "Why did my servicer send a delinquency notice?",
        a: "Payment mis-posting or mail delays happen — verify payment cleared with bank confirmation.",
      },
    ],
  ),

  term(
    "negative-amortization",
    "Negative Amortization",
    "Growing loan balance",
    "When scheduled payments fail to cover accrued interest, causing outstanding principal to increase.",
    "Loan mechanics",
    ["interest-only-loan", "amortization", "principal", "adjustable-rate-mortgage"],
    ["loan-calculator", "interest-calculator"],
    "How balances grow",
    [
      "Unpaid interest capitalizes — added to principal — so next period's interest calculates on a larger base. Payment caps on some [[ARMs|/glossary/adjustable-rate-mortgage]] historically caused negative amortization.",
      "Qualified mortgage rules limit payment-option products today, but [[interest-only|/glossary/interest-only-loan]] periods and deferred student interest create similar dynamics.",
    ],
    "Borrower risk",
    [
      "Growing balance while owning asset risks underwater position — owing more than value. Payment shock when interest-only period ends can force sale or default.",
      "Track whether payment covers at least monthly interest. Any shortfall accumulates against future wealth.",
    ],
    "Interest-only payment $1,200 on loan accruing $1,450 interest monthly adds $250 to balance each month — $3,000 deeper in one year.",
    [
      "Negative amortization increases principal, not decreases it.",
      "Common during interest-only or underpayment periods.",
      "Capitalized interest is paid eventually — with interest on interest.",
    ],
    [
      {
        q: "Can mortgages still negatively amortize?",
        a: "Rare on new qualified mortgages; some private and legacy loans may allow it.",
      },
      {
        q: "Is income-driven student repayment negative amortization?",
        a: "If payment is below accruing interest, unpaid interest may capitalize depending on plan.",
      },
    ],
    ["how-loan-interest-works"],
  ),

  term(
    "interest-only-loan",
    "Interest-Only Loan",
    "No principal in payment",
    "A loan structure where payments cover only interest for an initial period, delaying principal reduction.",
    "Loan mechanics",
    ["negative-amortization", "balloon-payment", "maturity-date", "heloc"],
    ["interest-calculator", "mortgage-calculator", "heloc-calculator"],
    "Structure and appeal",
    [
      "Interest-only periods — common on some investment property mortgages and [[HELOCs|/glossary/heloc]] during draw phase — minimize early cash outflow. Principal balance unchanged unless extra payments made.",
      "Investors betting on appreciation or short holds use interest-only to maximize leverage cash flow — risky if values fall or refinance unavailable.",
    ],
    "Payment shock at reset",
    [
      "When interest-only ends, payments jump to full [[amortization|/glossary/amortization]] over remaining term — sometimes doubling. Plan reset date years ahead.",
      "If property value drops, refinancing before reset may fail LTV tests — forcing sale or [[default|/glossary/default]].",
    ],
    "$400,000 at 7% interest-only = $2,333/month; after 10-year IO, 20-year amortization raises payment to ~$3,100.",
    [
      "Interest-only delays equity building from principal paydown.",
      "Reset to amortizing payments causes payment shock.",
      "Not the same as negative amortization unless paying below interest due.",
    ],
    [
      {
        q: "Are interest-only mortgages still available?",
        a: "Limited — mostly jumbo or investment property with strict qualification.",
      },
      {
        q: "Can I prepay principal during IO period?",
        a: "Usually yes — reduces balance before amortization begins.",
      },
    ],
  ),

  term(
    "bridge-loan",
    "Bridge Loan",
    "Short-term gap financing",
    "Temporary financing used to cover the period between buying a new property and selling an existing one.",
    "Mortgage",
    ["heloc", "home-equity-loan", "equity", "interest-only-loan"],
    ["heloc-calculator", "mortgage-calculator", "loan-calculator"],
    "Typical bridge structure",
    [
      "Bridge loans use current home [[equity|/glossary/equity]] as collateral for 6–12 month terms with higher rates and fees. Proceeds fund down payment on new home before old home sells.",
      "Some borrowers use [[HELOC|/glossary/heloc]] on departing residence instead of formal bridge product — lower cost if already established.",
    ],
    "Risks",
    [
      "If old home does not sell quickly, you carry two housing payments plus bridge interest — stress on cash flow. Contingency-free offers using bridge leverage buyers in hot markets but magnify loss if market softens.",
      "Exit strategy is sale or refinance into long-term mortgage — not holding bridge debt indefinitely.",
    ],
    "$600,000 new purchase before $450,000 old home sells: $200,000 bridge at 10% for 9 months costs ~$15,000 interest if old home sells on schedule.",
    [
      "Bridge loans are short-term — plan explicit exit via sale or refinance.",
      "Higher rates reflect short duration and dual-home risk.",
      "HELOC alternative may be cheaper if already in place.",
    ],
    [
      {
        q: "Bridge loan vs contingent offer?",
        a: "Bridge enables non-contingent offer strength; contingent offer avoids bridge cost but may lose bidding wars.",
      },
      {
        q: "Are bridge loans available for condos?",
        a: "Yes if sufficient equity and lender appetite — same collateral requirements.",
      },
    ],
  ),

  term(
    "personal-loan",
    "Personal Loan",
    "Unsecured installment credit",
    "A fixed-amount, fixed-term loan for personal use without requiring collateral, repaid in equal installments.",
    "Fundamentals",
    ["unsecured-loan", "installment-loan", "debt-consolidation", "apr"],
    ["personal-loan-calculator", "loan-calculator", "debt-consolidation-calculator"],
    "Common uses",
    [
      "Debt consolidation, medical bills, weddings, and home improvements not tied to mortgage use [[personal loans|/glossary/personal-loan]] at fixed rates over 2–7 years. Approval hinges on [[credit score|/glossary/credit-score]] and [[DTI|/glossary/debt-to-income]].",
      "Rates range from ~7% for excellent credit to 25%+ for subprime — compare [[APR|/glossary/apr]] including [[origination fees|/glossary/origination-fee]].",
    ],
    "Personal loan vs cards",
    [
      "Installment structure forces payoff by maturity unlike revolving [[minimum payments|/glossary/minimum-payment]]. Better discipline for one-time expenses than open-ended card spending.",
      "Not ideal for recurring shortfalls — borrowing for consumption without income fix repeats cycle. See [[debt consolidation|/glossary/debt-consolidation]] strategies in our [[debt snowball vs avalanche guide|/guides/debt-snowball-vs-avalanche]].",
    ],
    "$12,000 personal loan at 10% for 4 years: ~$304/month, ~$2,600 total interest — versus indefinite card minimums at 22%.",
    [
      "Fixed rate and term simplify budgeting.",
      "Unsecured — rates reflect credit risk without collateral.",
      "Origination fees may reduce proceeds — borrow enough to net needs.",
    ],
    [
      {
        q: "Personal loan vs 0% credit card?",
        a: "0% card wins if paid within promo; personal loan wins for longer fixed payoff.",
      },
      {
        q: "Can I use personal loan for down payment?",
        a: "Mortgage underwriters often disallow recently borrowed down payment funds.",
      },
    ],
    ["debt-snowball-vs-avalanche"],
  ),

  term(
    "installment-loan",
    "Installment Loan",
    "Fixed payment loan",
    "A loan repaid over time with a set number of equal periodic payments covering principal and interest.",
    "Fundamentals",
    ["personal-loan", "amortization", "loan-term", "revolving-credit"],
    ["loan-calculator", "auto-loan-calculator", "personal-loan-calculator"],
    "Installment mechanics",
    [
      "Auto, mortgage, student, and personal loans are installment products — each payment reduces [[principal|/glossary/principal]] per [[amortization|/glossary/amortization]] schedule until [[maturity|/glossary/maturity-date]].",
      "Fixed-rate installments offer payment certainty; variable-rate installments exist on some private student loans.",
    ],
    "Installment vs revolving",
    [
      "Installment closes after payoff — unlike [[revolving credit|/glossary/revolving-credit]] which reopens as you pay down. Installment utilization does not affect [[credit utilization|/glossary/credit-utilization]] ratio the same way.",
      "Mix of installment and revolving accounts helps credit mix scoring component moderately.",
    ],
    "$25,000 auto installment at 6% for 60 months: $483/month fixed — balance known at origination, zero balance at month 60.",
    [
      "Equal payments over fixed term until zero balance.",
      "Includes mortgages, auto, personal, and most student loans.",
      "Predictable payoff date aids financial planning.",
    ],
    [
      {
        q: "Open-end vs closed-end credit?",
        a: "Installment is closed-end — cannot re-borrow without new loan; revolving is open-end.",
      },
      {
        q: "Do installment loans have variable payments?",
        a: "Fixed-rate stay constant; variable-rate installments adjust with index.",
      },
    ],
  ),

  term(
    "revolving-credit",
    "Revolving Credit",
    "Reusable credit line",
    "Credit that becomes available again as you pay down the balance, up to an approved limit.",
    "Fundamentals",
    ["line-of-credit", "credit-limit", "credit-utilization", "minimum-payment"],
    ["debt-payoff-calculator", "debt-consolidation-calculator"],
    "Revolving products",
    [
      "Credit cards and [[HELOCs|/glossary/heloc]] are revolving — draw, repay, redraw within limit. [[Minimum payments|/glossary/minimum-payment]] keep account open while interest accrues on carried balances.",
      "High [[utilization|/glossary/credit-utilization]] on revolving lines suppresses [[credit scores|/glossary/credit-score]] faster than installment balances.",
    ],
    "Managing revolving debt",
    [
      "Revolving suits short-term flexibility; long-term balances belong in lower-rate [[installment|/glossary/installment-loan]] consolidation. Autopay full statement balance avoids interest on cards with grace period.",
      "Credit limit increases help utilization math but tempt overspending — raise limits only with discipline.",
    ],
    "$7,000 card balance, pay $3,000 — available credit rises $3,000 immediately; interest accrues on $7,000 until payment posts.",
    [
      "Revolving credit reopens as you pay down balance.",
      "High utilization on revolving hurts scores quickly.",
      "Pay statement balance monthly to avoid card interest.",
    ],
    [
      {
        q: "Is a HELOC revolving?",
        a: "During draw period yes; repayment phase behaves like amortizing installment.",
      },
      {
        q: "Revolving vs installment for credit mix?",
        a: "Healthy files often include both; neither type alone dominates scoring.",
      },
    ],
    ["debt-snowball-vs-avalanche"],
  ),

  term(
    "line-of-credit",
    "Line of Credit",
    "Flexible borrowing limit",
    "An approved maximum borrowing amount from which you can draw as needed, paying interest only on amounts used.",
    "Fundamentals",
    ["revolving-credit", "heloc", "credit-limit", "personal-loan"],
    ["heloc-calculator", "personal-loan-calculator", "loan-calculator"],
    "LOC varieties",
    [
      "Personal lines, business lines, and [[HELOCs|/glossary/heloc]] share draw-and-repay flexibility. Unsecured personal LOCs rate off [[credit score|/glossary/credit-score]]; secured LOCs use cash or property collateral.",
      "Unlike lump-sum [[personal loan|/glossary/personal-loan]], LOC interest applies only to drawn amounts — efficient for irregular expenses.",
    ],
    "LOC discipline",
    [
      "Access to large limit encourages treating LOC as income — dangerous without payoff plan. Many LOCs are variable rate — rising [[prime|/glossary/prime-rate]] increases cost on outstanding draws.",
      "Unused LOC still affects some underwriting — available credit counts in DTI on certain products. Freeze or reduce limit if temptation exceeds need.",
    ],
    "$50,000 LOC with $8,000 drawn at 9% costs interest on $8,000 only — but full $50,000 availability may count in lender DTI calculations.",
    [
      "Pay interest only on drawn portion.",
      "Variable rates common — budget for increases.",
      "Discipline required — easy access can fuel overspending.",
    ],
    [
      {
        q: "Line of credit vs credit card?",
        a: "Both revolving; LOCs often lower APR but lack card rewards and purchase protections.",
      },
      {
        q: "Can LOC be closed by bank?",
        a: "Yes — lenders may reduce or close unused lines in economic stress.",
      },
    ],
  ),

  term(
    "prime-rate",
    "Prime Rate",
    "Bank baseline lending rate",
    "The interest rate banks charge their most creditworthy commercial customers, used as a benchmark for consumer variable rates.",
    "Rates",
    ["benchmark-rate", "index-rate", "margin-rate", "variable-rate"],
    ["interest-calculator", "heloc-calculator"],
    "Prime and the Fed",
    [
      "U.S. prime rate traditionally tracks the federal funds target plus 3%. When the Fed raises rates, prime rises — pulling [[HELOC|/glossary/heloc]], card, and personal LOC rates tied to prime + margin.",
      "Prime is published in Wall Street Journal based on survey of large banks — not set by government directly.",
    ],
    "Prime-based consumer products",
    [
      "Credit cards quote margin above prime; [[variable-rate|/glossary/variable-rate]] loans reference prime or other [[benchmark|/glossary/benchmark-rate]]. Fixed-rate products ignore prime moves after closing.",
      "Monitoring prime helps variable-rate borrowers anticipate payment changes — pair with household budget stress tests.",
    ],
    "Prime rises from 8.5% to 9.5%: HELOC at prime + 1% jumps 1 point on entire drawn balance — $50,000 draw costs $500 more per year.",
    [
      "Prime moves with Fed policy expectations.",
      "Many variable consumer rates = prime + margin.",
      "Fixed-rate loans insulated from prime after closing.",
    ],
    [
      {
        q: "Is prime the same at every bank?",
        a: "Major banks usually align on the same prime; small variations rare.",
      },
      {
        q: "Do mortgages use prime?",
        a: "Most mortgages are fixed or tied to Treasury/SOFR indices — not prime directly.",
      },
    ],
    ["how-loan-interest-works"],
  ),

  term(
    "benchmark-rate",
    "Benchmark Rate",
    "Market reference for pricing",
    "A widely published interest rate used to index variable loan and deposit products.",
    "Rates",
    ["index-rate", "prime-rate", "variable-rate", "adjustable-rate-mortgage"],
    ["interest-calculator", "loan-comparison-calculator"],
    "Major U.S. benchmarks",
    [
      "SOFR replaced LIBOR for many dollar contracts. Treasury yields, federal funds rate, and [[prime|/glossary/prime-rate]] serve as references for ARMs, HELOCs, and business credit.",
      "Benchmark level reflects monetary policy, inflation expectations, and credit market conditions — not individual borrower risk.",
    ],
    "Benchmark plus margin",
    [
      "Your contract rate equals benchmark plus lender [[margin|/glossary/margin-rate]]. When benchmark falls, variable borrowers benefit at reset; when it rises, payments increase.",
      "Compare products on fully indexed rate using current benchmark — not historical average — when choosing [[ARM|/glossary/adjustable-rate-mortgage]] vs fixed.",
    ],
    "5/1 ARM indexed to 1-year CMT at 4.2% + 2.5% margin = 6.7% fully indexed rate after teaser period ends.",
    [
      "Benchmark reflects market; margin reflects your credit and product.",
      "SOFR and Treasuries dominate modern U.S. loan indexing.",
      "Track benchmark trends for variable-rate payment forecasting.",
    ],
    [
      {
        q: "Did LIBOR disappear?",
        a: "U.S. dollar LIBOR ceased for most settings; SOFR is primary replacement.",
      },
      {
        q: "Can benchmark be negative?",
        a: "Rare in U.S. consumer lending recently; floors in contracts prevent negative rates on some products.",
      },
    ],
    ["how-loan-interest-works"],
  ),

  term(
    "yield",
    "Yield",
    "Return on investment",
    "The income return on an investment or savings, expressed as a percentage of cost or current value.",
    "Rates",
    ["apy", "interest", "benchmark-rate", "compound-interest"],
    ["compound-interest-calculator", "interest-calculator"],
    "Yield in lending context",
    [
      "Bond yields move inversely to prices — rising yields mean falling bond prices, influencing mortgage rates through MBS markets. Savers see yield on CDs and bonds; borrowers feel related mortgage pricing indirectly.",
      "[[APY|/glossary/apy]] on deposits is a yield measure after compounding — compare savings yield against loan [[APR|/glossary/apr]] to decide pay-debt vs save trade-offs.",
    ],
    "Nominal vs real yield",
    [
      "Nominal yield ignores inflation; real yield subtracts inflation — 5% yield with 3% inflation ≈ 2% real. High-yield savings marketing emphasizes nominal figures.",
      "Taxable yield requires after-tax comparison — municipal bond yield equivalence calculations matter for high earners, separate from consumer loan decisions.",
    ],
    "4.5% high-yield savings APY on $20,000 earns $900/year — less than carrying $20,000 card debt at 22% ($4,400 interest) — payoff dominates.",
    [
      "Higher bond yields often mean higher mortgage rates follow.",
      "Compare after-tax yield on savings to loan APR for surplus cash.",
      "APY is the depositor's yield; APR is the borrower's cost.",
    ],
    [
      {
        q: "Yield vs interest rate?",
        a: "On savings they overlap; yield often implies total return including compounding or price change.",
      },
      {
        q: "Does dividend yield relate to loans?",
        a: "Stock dividend yield is equity investing — separate from loan pricing unless using investments as collateral.",
      },
    ],
  ),

  term(
    "promissory-note",
    "Promissory Note",
    "Written loan promise",
    "A legal document in which a borrower promises to repay a specified amount under stated terms.",
    "Legal",
    ["loan-term", "maturity-date", "interest", "default"],
    ["loan-calculator", "personal-loan-calculator"],
    "Note contents",
    [
      "Notes specify principal, [[interest|/glossary/interest]] rate, [[loan term|/glossary/loan-term]], payment schedule, [[maturity date|/glossary/maturity-date]], late fees, and [[default|/glossary/default]] remedies. Mortgage notes pair with security instrument (deed of trust) pledging property.",
      "Private loans between family members should still use written notes — IRS and state law require proper documentation for enforceability and tax treatment.",
    ],
    "Enforcement",
    [
      "Holder of note can assign to another party — common in mortgage secondary market. Default triggers acceleration — full balance due — per note language.",
      "Read prepayment, variable-rate adjustment, and balloon clauses before signing — note governs over marketing materials.",
    ],
    "Informal $30,000 family loan without note: dispute over 5-year vs 10-year term — written promissory note prevents costly litigation.",
    [
      "Note is the core contract governing repayment.",
      "Mortgage note plus deed of trust secure real estate loans.",
      "Always get personal loans in writing — even between family.",
    ],
    [
      {
        q: "Promissory note vs loan agreement?",
        a: "Note is borrower's promise; broader loan agreement may add covenants especially in business lending.",
      },
      {
        q: "Can note terms be modified?",
        a: "Only with written agreement — verbal modifications hard to enforce.",
      },
    ],
  ),

  term(
    "debt-consolidation",
    "Debt Consolidation",
    "Combining multiple debts",
    "Replacing several debts with one new loan or plan, ideally at lower cost or simpler payment structure.",
    "Debt",
    ["personal-loan", "balance-transfer", "unsecured-loan", "debt-to-income"],
    ["debt-consolidation-calculator", "personal-loan-calculator", "debt-payoff-calculator"],
    "Consolidation methods",
    [
      "[[Personal loan|/glossary/personal-loan]] at fixed rate pays off cards; [[balance transfer|/glossary/balance-transfer]] moves to 0% promo; [[home equity|/glossary/home-equity-loan]] secures lowest rate but puts home at risk.",
      "Success requires weighted average APR reduction and stopped new card spending — otherwise balances refill while installment remains.",
    ],
    "When consolidation makes sense",
    [
      "Good credit unlocks personal loan rates below card APR — our [[debt consolidation calculator|/calculators/debt-consolidation-calculator]] compares scenarios. Poor credit may offer no savings.",
      "Consolidation simplifies cash flow — one due date — but extends term if not careful. Pair with [[debt snowball vs avalanche|/guides/debt-snowball-vs-avalanche]] payoff strategy.",
    ],
    "Four cards totaling $18,000 at 22% average → $18,000 personal loan at 11% for 5 years saves ~$6,000 interest if cards stay at zero balance.",
    [
      "Consolidation reorganizes debt — does not erase it.",
      "Stop using cards after consolidation or problem returns worse.",
      "Secured consolidation (home equity) adds foreclosure risk.",
    ],
    [
      {
        q: "Debt consolidation vs settlement?",
        a: "Consolidation pays creditors in full via new loan; settlement negotiates partial pay with credit damage.",
      },
      {
        q: "Will consolidation hurt credit?",
        a: "New inquiry and account may dip briefly; lower utilization and on-time pay help medium term.",
      },
    ],
    ["debt-snowball-vs-avalanche"],
  ),

  term(
    "credit-limit",
    "Credit Limit",
    "Maximum revolving balance",
    "The highest outstanding balance allowed on a revolving credit account such as a credit card or line of credit.",
    "Credit",
    ["revolving-credit", "credit-utilization", "line-of-credit", "credit-score"],
    ["debt-payoff-calculator", "debt-consolidation-calculator"],
    "How limits are set",
    [
      "Issuers set [[credit limits|/glossary/credit-limit]] from income, [[credit score|/glossary/credit-score]], existing debt, and relationship history. Limits can rise with good behavior or fall after delinquency or income drop.",
      "Total limits across cards determine utilization denominator — many small limits hurt if balances concentrated.",
    ],
    "Managing limits",
    [
      "Request increase after income rise for utilization benefit — may trigger [[hard inquiry|/glossary/hard-inquiry]]. Decline increase if overspending risk.",
      "Over-limit spending may decline or incur fees depending on issuer opt-in rules — post-CARD Act protections apply.",
    ],
    "$4,000 balance across $5,000 total limits = 80% utilization — requesting increase to $10,000 drops utilization to 40% if balance unchanged.",
    [
      "Higher limits lower utilization if spending held constant.",
      "Issuer can reduce limits without borrower consent in many cases.",
      "Multiple cards sum for total revolving limit in scoring.",
    ],
    [
      {
        q: "Does unused high limit hurt mortgage approval?",
        a: "Available credit may count in DTI on some underwriter worksheets — pay down before applying.",
      },
      {
        q: "Credit limit vs cash advance limit?",
        a: "Cash advance sub-limit is often lower than purchase limit with higher APR.",
      },
    ],
    ["credit-score-and-borrowing-costs"],
  ),

  term(
    "28-36-rule",
    "28/36 Rule",
    "Housing and debt affordability guideline",
    "A rule of thumb that keeps housing costs at or below 28% of gross monthly income and all debt payments, housing included, at or below 36%.",
    "Mortgage",
    ["debt-to-income", "piti", "pre-approval", "down-payment"],
    ["affordability-calculator", "debt-to-income-calculator", "mortgage-calculator"],
    "How the 28/36 rule works",
    [
      "The first number is the front-end ratio: your full housing payment ([[PITI|/glossary/piti]], meaning principal, interest, property taxes and insurance, plus HOA dues and mortgage insurance) divided by gross monthly income. The second is the back-end ratio, or total [[debt-to-income ratio|/glossary/debt-to-income]]: housing plus car, student loan, credit card minimums and other debts.",
      "It is a planning guideline, not a law or a single lender rule. Fannie Mae's own limit for manually underwritten loans is 36% total DTI, rising to 45% with strong credit and reserves and 50% through its automated system, and FHA has used 31% and 43% benchmarks. Lenders may approve more than 28/36; the rule tells you what tends to stay comfortable.",
    ],
    "Using it to set a budget",
    [
      "Multiply gross monthly income by 0.28 for the housing ceiling and by 0.36 for the total-debt ceiling, then subtract your other debts from the second figure. The lower of the two results is the payment the rule supports.",
      "Taxes, insurance and HOA dues come out of that payment before principal and interest, so in high-tax areas the rule supports a smaller loan. Our [[how much house can I afford|/guides/how-much-house-can-i-afford]] guide converts the payment into a loan amount.",
    ],
    "Gross income of $7,500 a month: 28% allows $2,100 for housing and 36% allows $2,700 for all debts. With a $400 car payment, the back-end limit leaves $2,300, so the 28% figure of $2,100 is the binding one.",
    [
      "28% caps housing costs; 36% caps all monthly debt payments.",
      "Both ratios use gross (pre-tax) income.",
      "Lenders often allow higher ratios, but the rule leaves room for saving and repairs.",
    ],
    [
      { q: "Is the 28/36 rule based on gross or net income?", a: "Gross monthly income, before taxes and deductions. If your take-home pay is unusually low compared with gross, aim below 28/36." },
      { q: "Can I get a mortgage above 36% DTI?", a: "Often, yes. Fannie Mae allows up to 45% with strong credit and reserves on manually underwritten loans and up to 50% through Desktop Underwriter, and FHA can go higher with compensating factors." },
    ],
    ["how-much-house-can-i-afford", "debt-to-income-ratio-explained"],
  ),

  term(
    "assumable-mortgage",
    "Assumable Mortgage",
    "A home loan a buyer can take over",
    "A mortgage that a qualified buyer can take over from the seller, keeping the existing interest rate, remaining balance and term.",
    "Mortgage",
    ["va-loan", "fha-loan", "conventional-loan", "down-payment"],
    ["mortgage-calculator", "va-loan-calculator", "fha-loan-calculator"],
    "Which mortgages can be assumed",
    [
      "Government-backed loans are the main assumable loans. VA says \"you don't have to be a Veteran to assume a VA-backed home loan\", but the buyer must meet VA credit and income requirements and pays a 0.5% funding fee. FHA rules require a creditworthiness review of the buyer before a loan is assumed.",
      "Most [[conventional loans|/glossary/conventional-loan]] are not assumable: they contain a due-on-sale clause, and Fannie Mae's guide states that conventional fixed-rate loans \"are not assumable as of the note date.\" Federal law (the Garn–St Germain Act) still bars lenders from enforcing that clause in certain transfers, such as to a spouse or children, after a death or in a divorce.",
    ],
    "Benefits and catches",
    [
      "Taking over a loan with a rate well below today's can cut the monthly payment sharply. The catch is the seller's equity: the buyer must pay the difference between the price and the loan balance in cash or with a second loan, often a large sum.",
      "For VA sellers, approval of the assumption releases them from liability, but VA notes it \"doesn't automatically restore\" their entitlement. That happens only if the buyer is an eligible Veteran who substitutes their own entitlement; otherwise it stays tied to the loan until it is paid off.",
    ],
    "A seller owes $300,000 at 3% on a home selling for $400,000. The buyer who assumes it pays $1,264.81 a month in principal and interest on the $300,000 for the remaining 30-year schedule, but needs $100,000 to cover the seller's equity.",
    [
      "VA and FHA loans can generally be assumed by a qualified buyer.",
      "Most conventional loans have a due-on-sale clause and cannot be assumed.",
      "The buyer must pay the seller's equity, often the biggest hurdle.",
    ],
    [
      { q: "Can a non-veteran assume a VA loan?", a: "Yes. VA says you don't have to be a Veteran to assume a VA-backed loan, but you must meet its credit and income requirements, and the seller's entitlement stays tied to the loan unless an eligible Veteran substitutes theirs." },
      { q: "Are conventional loans assumable?", a: "Generally no. Fannie Mae says conventional fixed-rate loans are not assumable, though federal law allows transfers to a spouse or children, after a death or in a divorce without triggering the due-on-sale clause." },
    ],
    ["types-of-mortgage-loans", "first-time-buyer-mortgage-guide"],
  ),

  term(
    "home-equity-investment",
    "Home Equity Investment",
    "Cash now for a share of your home's future value",
    "An agreement, also called a home equity contract or shared-equity agreement, in which a company pays a homeowner cash today in exchange for a lump-sum repayment later tied to the home's value.",
    "Mortgage",
    ["equity", "heloc", "home-equity-loan", "balloon-payment"],
    ["heloc-calculator", "loan-calculator"],
    "How a home equity investment works",
    [
      "The company gives you a lump sum and records a claim against the home. There are no monthly payments. According to the CFPB, \"repayment is due by the end of the term (usually 10 to 30 years)\", or earlier when you sell, and you generally cannot repay in parts.",
      "What you owe depends on the home's value at the end, multiplied by a percentage set in the contract. Companies often limit how fast that amount can grow with caps, but some also discount the home's starting value, which raises what you owe.",
    ],
    "Costs and risks the CFPB highlights",
    [
      "In its January 2025 report the CFPB found upfront fees of roughly 3% to 5% and estimated that the repayment can grow about 19.5% to 22% a year in the early years, far more than a typical [[HELOC|/glossary/heloc]] or [[home equity loan|/glossary/home-equity-loan]].",
      "Because the full amount comes due at once, homeowners who cannot pay or refinance may have to sell, and the CFPB warns of the risk of foreclosure. Compare the total repayment under several home-price scenarios before signing.",
    ],
    "A homeowner takes $50,000 under a contract that settles for 15% of the home's value. If the home is worth $600,000 when the contract ends, the payoff is $90,000; at $750,000 it is $112,500.",
    [
      "No monthly payments, but one large repayment at sale or the end of the term.",
      "The payoff rises with the home's value and contract terms such as multipliers.",
      "The CFPB estimates early-year costs far above typical home equity loans.",
    ],
    [
      { q: "Is a home equity investment a loan?", a: "Companies market it as an investment rather than a loan, but you still owe a lump sum secured by your home. The CFPB has argued in court that these contracts are credit and residential mortgage loans." },
      { q: "Is a home equity investment better than a HELOC?", a: "It avoids monthly payments, which can help if your income is tight, but the CFPB's estimates put its cost far above a typical HELOC or home equity loan. If you can afford monthly payments, a HELOC usually costs less." },
    ],
    ["what-is-a-heloc", "what-is-a-bridge-loan"],
  ),

  term(
    "gross-vs-net-pay",
    "Gross Pay vs. Net Pay",
    "What you earn versus what you take home",
    "Gross pay is your total earnings before any deductions; net pay is the amount you actually receive after taxes, benefits and other deductions are taken out.",
    "Fundamentals",
    ["debt-to-income", "interest", "principal", "debt"],
    ["affordability-calculator", "debt-to-income-calculator"],
    "What comes out of gross pay",
    [
      "Federal income tax withholding is set by the Form W-4 you give your employer. Social Security tax takes 6.2% of wages up to the yearly limit, which the IRS puts at $192,300 for 2027, and Medicare takes 1.45% of all wages, plus an Additional Medicare Tax of 0.9% on wages above $200,000.",
      "State and local income taxes, health insurance premiums, retirement contributions such as a 401(k), and any wage garnishments also come out. What is left is net pay, the amount deposited in your account.",
    ],
    "Why the difference matters for borrowing",
    [
      "Lenders measure your [[debt-to-income ratio|/glossary/debt-to-income]] against gross income, so a 36% DTI can be a much larger share of your take-home pay. Budget your payments against net pay to see what you can really afford.",
      "Pre-tax deductions, such as traditional 401(k) contributions, lower your taxable income but not your gross pay for lending purposes. Check both figures on your pay stub before applying for a loan.",
    ],
    "A $6,000 monthly gross salary loses $372 to Social Security (6.2%) and $87 to Medicare (1.45%) before income taxes, benefits and retirement contributions. If those take another $1,200, net pay is about $4,341, and a $2,160 payment that is 36% of gross is nearly 50% of take-home pay.",
    [
      "Gross pay is total earnings; net pay is what reaches your account.",
      "Payroll taxes, income tax withholding and benefits make up the gap.",
      "Lenders use gross pay, so budget with net pay.",
    ],
    [
      { q: "What is the difference between gross pay and net pay?", a: "Gross pay is your total earnings before deductions. Net pay is what you receive after federal and state income tax withholding, Social Security and Medicare taxes, benefits and retirement contributions." },
      { q: "Do mortgage lenders use gross or net income?", a: "Gross income. Debt-to-income ratios and rules of thumb such as 28/36 are calculated on pre-tax monthly income." },
    ],
    ["how-much-house-can-i-afford", "taxes-for-immigrants"],
  ),
];
