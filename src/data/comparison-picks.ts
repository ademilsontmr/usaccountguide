import type { ProductPick } from "@/data/product-types";
import type { FinancialProduct } from "@/data/product-types";
import { productById, products } from "@/data/products.generated";

/**
 * Editorial picks per comparison page, keyed by hub ("best-banks",
 * "best-credit-cards") or sub-page slug. Every claim here must match the
 * product's published terms in products.generated.ts.
 */
const p = (productId: string, bestFor: string, why: string, goodFor: string, watchOut: string): ProductPick => ({
  productId,
  bestFor,
  why,
  goodFor,
  watchOut,
});

/**
 * Pick built from the product's own researched editorial summary. Returns
 * null (and is filtered out) if the product is missing or has no summary.
 */
const auto = (productId: string, bestFor?: string): ProductPick | null => {
  const e = productById(productId)?.editorial;
  return e ? { productId, ...e, ...(bestFor ? { bestFor } : {}) } : null;
};

const list = (...items: (ProductPick | null)[]): ProductPick[] => items.filter((x): x is ProductPick => Boolean(x));

/**
 * Picks built from every product matching a filter, in research order, with
 * products that publish a rate listed first.
 */
const where = (test: (p: FinancialProduct) => boolean): ProductPick[] =>
  list(
    ...products
      .filter(test)
      .sort((a, b) => Number(b.rate.value !== "Not stated") - Number(a.rate.value !== "Not stated"))
      .map((p) => auto(p.id)),
  );

const mentions = (p: FinancialProduct, word: RegExp) =>
  word.test(p.category ?? "") || p.rateTable.some((r) => word.test(r.label));

const personalLoans = where((p) => p.type === "personal-loan");
const autoLoans = where((p) => p.type === "auto-loan");
const mortgages = where((p) => p.type === "mortgage");

/* ----------------------------- Bank accounts ----------------------------- */

const synchrony = p(
  "synchrony-high-yield-savings",
  "Highest savings APY with no minimum",
  "Synchrony pays one of the highest APYs we found on every balance, with no minimum deposit, no monthly fee and an optional ATM card — unusual for an online savings account.",
  "Savers who want a top rate on an emergency fund without meeting direct-deposit or balance conditions.",
  "The rate is variable. Mobile check deposits are limited to $2,000 a day per account, and there are no branches.",
);
const cit = p(
  "cit-platinum-savings",
  "Top APY for balances of $5,000+",
  "CIT Platinum Savings matches the highest APY we found — but only once your balance reaches $5,000; below that it pays 0.25% on the whole balance.",
  "Savers who will keep at least $5,000 in the account at all times.",
  "Requires a $100 opening deposit, and the top rate disappears entirely if your balance dips under $5,000.",
);
const marcus = p(
  "marcus-online-savings",
  "Strong APY with no conditions",
  "Marcus pays a high APY on any balance with no fees and same-day transfers of up to $100,000 to other banks, backed by 24/7 phone support.",
  "Savers who want a high, condition-free rate and fast transfers.",
  "Online and app only, no checking account, and the page says maximum balance limits apply without stating the amount.",
);
const sofiSavings = p(
  "sofi-checking-and-savings",
  "All-in-one checking and savings",
  "SoFi pairs a high savings APY with a fee-free checking account, no overdraft fees and a large fee-free ATM network.",
  "People who can route their paycheck to SoFi and want checking and savings in one app.",
  "The top savings APY needs eligible direct deposit or $5,000 in qualifying deposits every 31 days; otherwise it is 0.80%. Savings can't be opened without checking.",
);
const varo = p(
  "varo-savings",
  "High APY on smaller balances with direct deposit",
  "Varo pays a top APY on the first $5,000 when you receive $800+ in monthly direct deposits and keep all Varo balances positive.",
  "People building a starter emergency fund who already get paid through Varo.",
  "The top rate only applies up to $5,000 and only in months you meet both conditions; you must open a Varo Bank Account first.",
);
const ally = p(
  "ally-online-savings",
  "Best online bank all-rounder",
  "Ally pays the same APY on every balance with no minimums or monthly fees, and pairs savings with a full online checking account and 24/7 support.",
  "People who want savings and checking with one online bank and dependable customer service.",
  "No cash deposits to savings, a limit of 10 withdrawals per statement cycle and a $20 outgoing wire fee. The rate is variable.",
);
const c1Savings = p(
  "capital-one-360-performance-savings",
  "High-yield savings with branch access",
  "Capital One's 360 Performance Savings has no minimum or monthly fee, and unlike most online savings accounts you can open it or get help at a branch or Café.",
  "Savers who like a high-yield account but still want somewhere to walk in.",
  "You can't withdraw from savings at an ATM — transfer to checking first. The rate is variable.",
);
const amexSavings = p(
  "amex-high-yield-savings",
  "Simple savings from a familiar brand",
  "American Express National Bank offers a no-fee, no-minimum high-yield savings account with 24/7 phone service.",
  "Amex customers who want a straightforward savings account.",
  "No ATM card or checking account on the page we reviewed, and external account linking can take up to two days.",
);
const barclays = p(
  "barclays-online-savings",
  "No-frills high-yield savings",
  "Barclays Online Savings has no minimum to open and no account fees stated.",
  "Savers who move money in and out by ACH only.",
  "No wire transfers or cash deposits are accepted, and deposits can be held for five business days.",
);

const c1Checking = p(
  "capital-one-360-checking",
  "No-fee checking with branch and ATM access",
  "Capital One 360 Checking has no monthly fee, no minimum and no overdraft fees, with 70,000+ fee-free ATMs and Capital One branches and Cafés for in-person help.",
  "Most people who want free checking without giving up a place to walk in.",
  "Outgoing domestic wires cost $30 and the checking APY is low. Daily card purchase and withdrawal limits apply.",
);
const chase = p(
  "chase-total-checking",
  "Largest branch network",
  "Chase Total Checking gives access to Chase's large branch and ATM network, and the $15 monthly fee is waived with $500+ in qualifying electronic deposits — such as a paycheck — each month.",
  "People who deposit cash or want in-person help and can meet the direct-deposit waiver.",
  "$34 overdraft fee per item (up to 3 a day), $3 for non-Chase ATMs in the U.S. and a 3% foreign exchange fee. Zelle, cash and checks don't count toward the fee waiver.",
);
const allySpending = p(
  "ally-spending-account",
  "Fee-free online checking",
  "Ally's Spending Account has no monthly fee, no minimum and $0 overdraft item fees, 75,000+ no-fee ATMs and up to $10 a month in other banks' ATM fees reimbursed.",
  "Digital-first customers who rarely need a branch.",
  "No branches; foreign transactions can cost up to 1%; outgoing domestic wires are $20.",
);
const schwab = p(
  "schwab-bank-investor-checking",
  "Best for travelers and ATM users",
  "Schwab Bank Investor Checking rebates ATM fees worldwide with no foreign transaction fees on the debit card, and charges no monthly fees or overdraft fees.",
  "Frequent travelers and investors who already use or want a Schwab brokerage account.",
  "Requires a linked Schwab One brokerage account, pays almost no interest and Schwab may change the ATM rebate policy.",
);
const pnc = p(
  "pnc-virtual-wallet",
  "Budgeting tools at a branch bank",
  "PNC Virtual Wallet links a Spend account with optional Reserve and Growth savings accounts and includes budgeting tools; the $7 fee is waived with $500 in monthly direct deposits or a $500 average balance.",
  "Branch-bank customers who want built-in budgeting and savings buckets.",
  "$36 overdraft item fee (max one a day), $3 non-PNC ATM fee and 3% on international purchases. Pricing can vary by market.",
);
const wells = p(
  "wells-fargo-everyday-checking",
  "Widely available branch checking",
  "Wells Fargo Everyday Checking offers branch and ATM access with a fee waivable through $500+ in qualifying electronic deposits, a $1,500 daily balance or being 17–24.",
  "Customers who want a big national branch bank and can meet a waiver.",
  "$15 monthly fee if no waiver is met, $35 overdraft item fee (up to 3 a day) and $3 for non-Wells Fargo ATMs.",
);
const sofiChecking = p(
  "sofi-checking",
  "Checking that earns interest",
  "SoFi Checking pays an APY on checking balances, charges no monthly, overdraft or minimum-balance fees and includes 55,000+ fee-free Allpoint ATMs.",
  "People who want their everyday checking balance to earn something.",
  "Checking can't be opened without savings, cash deposits go through retail partners, and some transfer fees were not shown publicly.",
);
const citiAccess = p(
  "citi-access-checking",
  "No-overdraft checking at a big bank",
  "Citi Access Checking is built to decline transactions that would overdraw the account, so there are no overdraft fees, and the $5 fee is waived with $250 in monthly direct deposits or for owners 23 or younger.",
  "People who want a branch bank that can't hit them with overdraft fees.",
  "Checkless — you can't order checks — and non-Citi ATMs outside the network cost $2.50.",
);

/* ------------------------------ Credit cards ----------------------------- */

const activeCash = p(
  "wells-fargo-active-cash",
  "Best flat-rate cash back",
  "Wells Fargo Active Cash earns an unlimited 2% on purchases with no categories or activation, no annual fee and a 0% intro APR for 12 months on purchases and qualifying balance transfers.",
  "Anyone who wants top flat-rate cash back on everything without tracking categories.",
  "3% foreign transaction fee; the welcome bonus and intro APR may not apply if you've had the card in the past 48 months.",
);
const doubleCash = p(
  "citi-double-cash",
  "Best for balance transfers with 2% back",
  "Citi Double Cash earns 2% back — 1% when you buy and 1% as you pay — with no annual fee and a 0% intro APR on balance transfers for 18 months.",
  "People paying down an existing balance who still want 2% on new purchases.",
  "The intro APR covers balance transfers only, not purchases; 3% foreign transaction fee; some credit lines may start at $500.",
);
const cfu = p(
  "chase-freedom-unlimited",
  "Best for dining and drugstores with no fee",
  "Chase Freedom Unlimited earns 3% on dining and drugstores and 1.5% on everything else, with no annual fee and 0% intro APR for 15 months on purchases and balance transfers.",
  "Everyday spenders who eat out often and want one no-fee card.",
  "3% foreign transaction fee, and you can't get the bonus if you received one for this card in the past 24 months.",
);
const flex = p(
  "chase-freedom-flex",
  "Best rotating categories without a foreign fee",
  "Chase Freedom Flex pays 5% on up to $1,500 a quarter in rotating categories you activate, 3% on dining and drugstores, no annual fee — and now no foreign transaction fee.",
  "Organized spenders who will activate categories each quarter.",
  "The 5% categories require quarterly activation and change each quarter; everything else earns 1%.",
);
const quicksilver = p(
  "capital-one-quicksilver",
  "Simple 1.5% with no foreign fee",
  "Capital One Quicksilver earns an unlimited 1.5% on every purchase, has no annual fee or foreign transaction fee and offers 0% intro APR for 15 months on purchases and balance transfers.",
  "People who want simple cash back that also works abroad.",
  "Capital One labels it for excellent credit; the 5% rates apply only to bookings through Capital One Travel and Entertainment.",
);
const discover = p(
  "discover-it-cash-back",
  "Best first-year value from category rewards",
  "Discover it Cash Back earns 5% on rotating quarterly categories (up to $1,500 a quarter when activated) and matches all cash back earned in the first year, with no annual fee or foreign transaction fee listed.",
  "Spenders who will activate categories and want the first-year Cashback Match.",
  "Categories need activation every quarter and 5% purchases must be with U.S. merchants. Discover cards are now issued under Capital One.",
);
const bcp = p(
  "amex-blue-cash-preferred",
  "Best for groceries and streaming",
  "Blue Cash Preferred earns 6% at U.S. supermarkets on up to $6,000 a year and 6% on select U.S. streaming, plus 3% on transit and U.S. gas.",
  "Households that spend roughly $3,000+ a year at supermarkets — enough to cover the annual fee.",
  "$0 intro annual fee for the first year, then $95; superstores and warehouse clubs don't count as supermarkets; 2.7% foreign transaction fee.",
);
const bce = p(
  "amex-blue-cash-everyday",
  "Best no-fee card for groceries and gas",
  "Blue Cash Everyday earns 3% at U.S. supermarkets, U.S. online retail and U.S. gas stations (each on up to $6,000 a year) with no annual fee.",
  "Families who want category rewards without paying an annual fee.",
  "Each 3% category is capped at $6,000 a year; 2.7% foreign transaction fee.",
);
const customizedCash = p(
  "bofa-customized-cash-rewards",
  "Best choose-your-category card",
  "Bank of America Customized Cash lets you pick a 3% category — such as gas, online shopping, dining or travel — with 6% in the first year, plus 2% at grocery stores and wholesale clubs.",
  "People whose biggest spending category may change over time, and Bank of America customers.",
  "Bonus rates apply to the first $2,500 in combined category purchases each quarter; 3% foreign transaction fee.",
);

const csp = p(
  "chase-sapphire-preferred",
  "Best starter travel card",
  "Chase Sapphire Preferred has a $95 annual fee, earns up to 5x on Chase Travel and 3x on dining, has no foreign transaction fee and includes a $100 annual Chase Travel hotel credit.",
  "Travelers moving up from cash back who want flexible points without a premium fee.",
  "The 5x rate and hotel credit apply only through Chase Travel; the bonus may not be available if you've held the card or received its bonus before.",
);
const csr = p(
  "chase-sapphire-reserve",
  "Premium Chase travel card",
  "Chase Sapphire Reserve earns 8x through Chase Travel and 4x on flights and hotels booked direct, with a $300 annual travel credit and other partner credits.",
  "Frequent travelers who will use most of the credits every year.",
  "$795 annual fee (plus $195 per authorized user); many credits are partner-specific or require activation.",
);
const venture = p(
  "capital-one-venture",
  "Best flat-rate travel miles",
  "Capital One Venture earns an unlimited 2X miles on every purchase for a $95 annual fee, with no foreign transaction fee.",
  "Travelers who want simple miles without tracking categories.",
  "Capital One labels it for excellent credit; 5X only on Capital One Travel bookings; bonus excluded if you got a Venture or Venture X bonus in the last 48 months.",
);
const ventureX = p(
  "capital-one-venture-x",
  "Best value premium travel card",
  "Venture X has a $395 annual fee, a $300 annual Capital One Travel credit and 10,000 bonus miles each anniversary, plus 2X on everything.",
  "Travelers who book through Capital One Travel and can use the annual credit.",
  "The $300 credit only works on Capital One Travel bookings; lounge access depends on space; Capital One labels it for excellent credit.",
);
const ventureOne = p(
  "capital-one-ventureone",
  "No-annual-fee travel miles",
  "VentureOne earns 1.25X miles on every purchase with no annual fee or foreign transaction fee and a 0% intro APR for 15 months.",
  "Occasional travelers who want miles without an annual fee.",
  "Lower earn rate than Venture; Capital One labels it for excellent credit.",
);
const gold = p(
  "amex-gold",
  "Best for dining and U.S. supermarkets",
  "The American Express Gold Card earns 4X at restaurants worldwide (up to $50,000 a year) and 4X at U.S. supermarkets (up to $25,000 a year), with dining and Uber credits.",
  "Big food spenders who will use the monthly credits.",
  "$325 annual fee; monthly credits are use-it-or-lose-it and some need enrollment; the welcome offer is personalized and only shown after you apply.",
);
const platinum = p(
  "amex-platinum",
  "Most premium travel perks",
  "The Platinum Card earns 5X on flights booked directly or through Amex Travel (up to $500,000 a year) and on prepaid hotels, and carries a long list of travel and lifestyle credits.",
  "Frequent flyers who value lounges and will use many of the credits.",
  "$895 annual fee; most credits are monthly, merchant-specific or require enrollment; welcome offer is personalized.",
);
const strata = p(
  "citi-strata-premier",
  "Best broad 3x categories",
  "Citi Strata Premier earns 3x on air travel and hotels, restaurants, supermarkets and gas/EV charging for a $95 annual fee, with no foreign transaction fee and a $100 annual hotel benefit.",
  "Households with spending spread across food, gas and travel.",
  "The 10x rate and hotel benefit require booking through cititravel.com (hotel benefit on a single $500+ stay); Citi's page didn't display the current welcome bonus.",
);
const bofaTravel = p(
  "bofa-travel-rewards",
  "Simple no-fee travel rewards",
  "Bank of America Travel Rewards earns an unlimited 1.5 points per dollar, redeemable as statement credits for travel and dining, with no annual fee or foreign transaction fee.",
  "Occasional travelers, especially Bank of America customers, who want simple redemptions.",
  "Redemptions only cover qualifying travel and dining purchases from the prior 12 months.",
);
const autograph = p(
  "wells-fargo-autograph",
  "No-fee card with 3x on everyday categories",
  "Wells Fargo Autograph earns 3X on restaurants, travel, gas and transit, popular streaming and phone plans with no annual fee or foreign transaction fee, plus cell phone protection.",
  "People who want travel-friendly rewards without an annual fee.",
  "We couldn't load Wells Fargo's full credit terms page, so check the balance transfer and late fee terms on the official page.",
);

const platinumSecured = p(
  "capital-one-platinum-secured",
  "Lowest secured deposit",
  "Capital One Platinum Secured can start with a $49, $99 or $200 refundable deposit for at least a $200 line, has no annual fee, reports to all three bureaus and can upgrade to an unsecured card.",
  "People rebuilding credit who can't tie up a large deposit.",
  "29.49% variable APR — pay in full each month. Deposit must be paid electronically within 35 days of approval.",
);
const quicksilverSecured = p(
  "capital-one-quicksilver-secured",
  "Secured card that earns cash back",
  "Quicksilver Secured earns an unlimited 1.5% cash back on a $200+ refundable deposit, with no annual fee and reporting to all three bureaus.",
  "People with fair credit who want rewards while building history.",
  "29.49% variable APR, and it requires at least $200 down.",
);
const chime = p(
  "chime-card-secured",
  "No credit check and no interest",
  "The Chime Card has no credit check, no annual fee and no interest — you spend money you move into its secured account — and Chime says it reports to all three bureaus.",
  "People starting from scratch who already bank with Chime.",
  "Requires a Chime Checking Account; it's a secured charge card, so the balance is due in full. Cash back tiers require Chime Plus or Prime direct deposits.",
);
const c1Platinum = p(
  "capital-one-platinum",
  "Unsecured starter card, no deposit",
  "Capital One Platinum needs no deposit and no annual fee, and Capital One automatically reviews you for a higher line in as little as six months.",
  "People with fair or limited credit who want a basic card without a deposit.",
  "No rewards and a 29.49% variable APR — treat it as a credit-building tool and pay in full.",
);
const savorStudent = p(
  "capital-one-savor-student",
  "Best student card for food and fun",
  "Savor Student earns an unlimited 3% at grocery stores, on dining, entertainment and popular streaming, with no annual fee and no foreign transaction fee.",
  "Students who spend on groceries, food and entertainment.",
  "Must be enrolled (or admitted and enrolling within three months); APR is 18.99%–28.99% variable.",
);
const quicksilverStudent = p(
  "capital-one-quicksilver-student",
  "Simplest student card",
  "Quicksilver Student earns an unlimited 1.5% on every purchase with no annual fee or foreign transaction fee.",
  "Students who want one flat rate on everything.",
  "Student enrollment required; APR is 18.99%–28.99% variable.",
);
const bofaStudent = p(
  "bank-of-america-customized-cash-rewards-students",
  "Best student card for a sign-up bonus",
  "Bank of America's student card offers a $200 online bonus after $1,000 in purchases in the first 90 days, 6% cash back in a category you choose for the first year (3% after) and 2% at grocery stores and wholesale clubs.",
  "Students who will hit the spending requirement and want to pick their own bonus category.",
  "Bonus categories are capped at $2,500 in combined purchases each quarter, a 3% foreign transaction fee applies, and the APR is 17.74%–27.74% variable after the intro period.",
);
const bofaSecured = p(
  "bank-of-america-customized-cash-rewards-secured",
  "Secured card with category cash back",
  "This secured card keeps the same 6%-first-year (then 3%) choice category and 2% at grocery stores and wholesale clubs, with no annual fee and periodic reviews for returning your deposit.",
  "Anyone who was declined for a student card but wants rewards while building credit.",
  "Requires a $200 minimum refundable deposit, charges a 27.74% variable APR and a 3% foreign transaction fee, and is not eligible for the new account bonus.",
);
const discoverStudent = p(
  "discover-it-student-cash-back",
  "Best first-year student rewards",
  "Discover it Student Cash Back earns 5% in rotating quarterly categories (when activated) and matches all cash back in the first year, with a 0% intro APR for 6 months on purchases.",
  "Students willing to track categories who want to maximize year one.",
  "Requires income and usually proof of enrollment; categories need activation each quarter. Now part of Capital One.",
);

export const COMPARISON_PICKS: Record<string, ProductPick[]> = {
  "best-banks": [synchrony, ally, c1Checking, chase, schwab, marcus],
  "online-banks": [ally, synchrony, marcus, sofiSavings, allySpending, varo],
  "high-yield-savings-accounts": [
    synchrony, cit, marcus, sofiSavings, varo, ally, c1Savings, amexSavings, barclays,
    ...list(auto("everbank-performance-savings"), auto("openbank-high-yield-savings"), auto("axos-one-savings"), auto("ufb-direct-portfolio-savings"), auto("citizens-access-savings")),
  ],
  "checking-accounts": [c1Checking, allySpending, schwab, chase, citiAccess, pnc, wells, sofiChecking],
  "no-monthly-fee-banks": [c1Checking, allySpending, schwab, sofiChecking, ally, synchrony],
  "online-vs-traditional-banks": [allySpending, c1Checking, chase],
  "best-credit-cards": [activeCash, csp, bcp, flex, ventureX, platinumSecured],
  "cash-back": [activeCash, doubleCash, cfu, flex, bcp, bce, discover, quicksilver, customizedCash],
  travel: [csp, venture, ventureX, gold, strata, csr, platinum, autograph, bofaTravel, ventureOne, ...list(auto("us-bank-altitude-connect-visa-signature"), auto("citi-strata-card"))],
  "no-annual-fee": [activeCash, cfu, flex, bce, quicksilver, autograph, bofaTravel, ventureOne],
  secured: [platinumSecured, quicksilverSecured, chime],
  "cd-rates": list(...["marcus-high-yield-cd", "ally-high-yield-cd", "barclays-online-cd", "capital-one-360-cd", "synchrony-cd", "alliant-certificate", "navy-federal-standard-certificate", "cit-bank-term-cd", "american-express-cd", "marcus-no-penalty-cd", "cit-bank-no-penalty-cd", "ally-no-penalty-cd"].map((id) => auto(id))),
  "money-market-accounts": list(...["sallie-mae-money-market", "ally-money-market", "cit-bank-money-market"].map((id) => auto(id))),
  "banking-apps": list(...["chime-checking-account", "varo-bank-account", "current-account", "wealthfront-cash-account"].map((id) => auto(id))),
  "student-checking-accounts": list(...["chase-secure-banking-young-adult", "bofa-advantage-safebalance-under-25", "us-bank-smartly-checking-student", "chase-high-school-checking", "capital-one-money-teen-checking"].map((id) => auto(id))),
  "teen-checking-accounts": list(...["capital-one-money-teen-checking", "chase-high-school-checking", "us-bank-teen-checking", "huntington-teen-banking-checking", "wells-fargo-clear-access-banking", "bofa-advantage-safebalance-under-25"].map((id) => auto(id))),
  "balance-transfer": list(...["wells-fargo-reflect-card", "citi-diamond-preferred-card", "chase-slate-card", "citi-simplicity-card", "us-bank-shield-visa-card", "bankamericard-credit-card", "discover-it-balance-transfer", "navy-federal-platinum-card"].map((id) => auto(id))),
  airline: list(...["delta-skymiles-gold-amex", "chase-united-explorer", "citi-aadvantage-platinum-select", "chase-southwest-rapid-rewards-plus", "atmos-rewards-ascent-visa-signature", "barclays-jetblue-plus"].map((id) => auto(id))),
  hotel: list(...["chase-marriott-bonvoy-boundless", "amex-hilton-honors", "amex-hilton-honors-surpass", "chase-world-of-hyatt", "chase-ihg-one-rewards-premier"].map((id) => auto(id))),
  business: list(...["chase-ink-business-unlimited", "chase-ink-business-cash", "chase-ink-business-preferred", "amex-blue-business-plus", "amex-blue-business-cash", "amex-business-gold", "capital-one-spark-cash-plus", "capital-one-spark-cash-select", "bofa-business-advantage-unlimited-cash-rewards", "us-bank-triple-cash-rewards-business", "wells-fargo-signify-business-cash"].map((id) => auto(id))),
  "everyday-spending": list(...["prime-visa", "costco-anywhere-visa-by-citi", "apple-card", "target-circle-card-credit", "paypal-cashback-mastercard", "capital-one-savor-cash-rewards", "us-bank-cash-plus-visa-signature", "bilt-blue-card"].map((id) => auto(id))),
  "best-loans": [...personalLoans.slice(0, 3), ...autoLoans.slice(0, 3), ...mortgages.slice(0, 3)],
  "personal-loans": personalLoans,
  "auto-loans": autoLoans,
  "used-car-loans": where((p) => p.type === "auto-loan" && mentions(p, /used/i)),
  "auto-loan-refinance": where((p) => p.type === "auto-loan" && mentions(p, /refinanc/i)),
  "mortgage-lenders": mortgages,
  "credit-unions": where((p) => p.category === "credit-union" && (p.type === "checking" || p.type === "savings")),
  "small-business-banks": where((p) => p.category === "business" && p.type !== "credit-card"),
  "banks-for-foreigners": where((p) => p.category === "newcomer"),
  "personal-loans-for-bad-credit": [
    p(
      "upgrade-personal-loan",
      "Best for fair credit with a joint or car-secured option",
      "Upgrade says there is no single minimum credit score, accepts joint applications on many offers and offers a loan secured by your car. APRs run 7.74% to 35.99%, with terms up to 84 months.",
      "Borrowers with fair credit who can add a co-applicant or a vehicle to get a better offer.",
      "The 1.85% to 9.99% origination fee is deducted from the proceeds, and joint applications are not available on every offer.",
    ),
    p(
      "best-egg-personal-loan",
      "Best secured option using home fixtures",
      "Best Egg offers unsecured loans at 7.99% to 35.99% APR and a secured loan backed by a lien on fixtures in your home, which can lower the rate for homeowners with weaker credit.",
      "Homeowners who would rather pledge collateral than pay a top-of-range APR.",
      "The origination fee is 0.99% to 9.99% and at least 4.99% on terms of four years or longer; a secured loan puts a lien on your home's fixtures.",
    ),
    p(
      "prosper-personal-loan",
      "Published minimum score of 600",
      "Prosper states that applicants need a credit score of 600 or higher, accepts co-applicants and lends $2,000 to $50,000 at 8.99% to 35.99% APR.",
      "Borrowers with scores in the 600s who want a clear published cutoff before applying.",
      "Origination fees of 1% to 9.99% apply, and the loans are unsecured only.",
    ),
    p(
      "happy-money-personal-loan",
      "Credit card payoff loan for scores of 620+",
      "Happy Money's Payoff Loan is built for paying off credit card balances, states a minimum FICO Score of 620 and lends $5,000 to $50,000 for 24 to 84 months.",
      "Borrowers with fair credit consolidating at least $5,000 of card debt.",
      "Origination fees run 2% to 12%, among the highest here, and the top APR is 35.99%.",
    ),
    p(
      "avant-personal-loan",
      "Fast funding on smaller loans",
      "Avant lends $2,000 to $35,000 at 9.95% to 35.99% APR and can fund the next business day when approved by 4:30 p.m. CT. Checking your options does not affect your credit score.",
      "Borrowers who need a smaller amount quickly.",
      "An administration fee of up to 9.99% applies, loans are unsecured only, and the minimum amount varies by state.",
    ),
    p(
      "navy-federal-personal-loan",
      "Savings-secured loans for members",
      "Navy Federal members can borrow against their own savings or share certificate at the account rate plus 2.00%, and unsecured loans top out at 18.00% APR with no origination fee.",
      "Military members, veterans and their families who can secure a loan with savings to build credit.",
      "Membership is required, and loans over $50,000 need a qualified co-applicant.",
    ),
  ],
  "first-credit-card": [c1Platinum, savorStudent, quicksilverStudent, discoverStudent, platinumSecured, chime],
  "student-credit-cards": [savorStudent, quicksilverStudent, discoverStudent, bofaStudent, platinumSecured, bofaSecured],
  "international-students": list(
    auto("bank-of-america-advantage-banking-newcomer", "No SSN required to open"),
    auto("chase-total-checking-newcomer", "Accepts the I-20 as secondary ID"),
    auto("wells-fargo-everyday-checking-newcomer"),
    auto("chase-secure-banking-young-adult", "Low-cost account for students 17–24"),
    auto("bofa-advantage-safebalance-under-25", "No overdraft fees for under-25s"),
    auto("us-bank-smartly-checking-student"),
    auto("hsbc-premier-checking-newcomer"),
  ),
};
