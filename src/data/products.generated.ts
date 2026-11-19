/**
 * Real bank accounts and credit cards, with terms copied from each
 * institution's official pages (see sourceUrls / asOf). Generated — do not
 * hand-edit. Update data/product-research/*.json and run:
 *   python3 scripts/generate-products.py data/product-research src/data/products.generated.ts
 */
import type { FinancialProduct } from "@/data/product-types";

export const PRODUCTS_CHECKED = "November 2026";

export const products: FinancialProduct[] = [
  {
    "id": "chase-total-checking",
    "institution": "Chase",
    "product": "Chase Total Checking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "none",
      "conditions": "Fee schedule states the account does not earn interest"
    },
    "category": null,
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$15",
    "monthlyFeeWaiver": "$0 with any ONE per monthly statement period: $500+ in qualifying electronic deposits (ACH, RTP, FedNow, or Visa/Mastercard push-to-card payments such as payroll or government benefits; Zelle, cash, checks, wires and interest do not count); OR $1,500+ balance at the beginning of each day; OR $5,000+ average beginning-day balance in this account or combined with linked qualifying Chase deposits/investments; OR link to a qualifying primary checking account (e.g., Chase Premier Plus, Sapphire, Private Client Checking).",
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": "$34 Overdraft Fee per transaction, max 3 per business day ($102). No fee if overdrawn by $50 or less at end of business day, or if brought back to $50-or-less overdrawn by end of next business day (Chase Overdraft Assist); no fee on transactions of $5 or less, on returned checks/ACH, or on declined debit/ATM transactions.",
    "foreignTransactionFee": null,
    "insurance": "FDIC member (JPMorgan Chase Bank, N.A.)",
    "access": "Chase branches; product page cites 14,000+ Chase ATMs; online and mobile banking. No reimbursement of non-Chase ATM fees on this account.",
    "creditRequirement": null,
    "rewards": "New-customer offer: $400 bonus after opening a new Total Checking account and receiving direct deposits totaling $1,000+ within 90 days of coupon enrollment (paycheck, pension or government benefits; Zelle, mobile/branch deposits, transfers, tax refunds etc. excluded). Not available to existing Chase checking customers or those with accounts closed within 90 days or closed with a negative balance in the last 3 years; one new-checking bonus every two years. Paid within 15 days. Expiration date not shown on the offer page.",
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Account subject to approval (no other age/residency criteria stated on the pages opened).",
    "perks": [],
    "otherFees": [
      "Non-Chase ATM: $3 per withdrawal in the U.S./territories; $5 outside the U.S. (plus ATM owner surcharges)",
      "Foreign Exchange Rate Adjustment: 3% of the converted amount on non-USD card purchases and ATM withdrawals",
      "Non-ATM cash at another bank: greater of 3% or $5",
      "Rush debit card replacement: $15"
    ],
    "restrictions": [
      "Monthly fee applies unless a waiver is met",
      "Does not earn interest",
      "Bonus excludes current Chase checking customers"
    ],
    "highlights": [
      "$50 overdraft cushion via Chase Overdraft Assist",
      "Multiple ways to waive the $15 fee, including $500 in electronic deposits",
      "Large branch and ATM network"
    ],
    "sourceUrls": [
      "https://www.chase.com/personal/checking/total-checking",
      "https://www.chase.com/content/dam/chase-ux/documents/personal/checking/ABSF-en.pdf",
      "https://www.chase.com/personal/offers/chase-total-checking-account-offer"
    ],
    "officialUrl": "https://www.chase.com/personal/checking/total-checking",
    "asOf": "Additional Banking Services and Fees effective 11/15/2026; pages checked 2026-11-19"
  },
  {
    "id": "bank-of-america-advantage-plus-banking",
    "institution": "Bank of America",
    "product": "Bank of America Advantage Plus Banking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "none",
      "conditions": "Non-interest bearing account"
    },
    "category": null,
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$12 (rising to $15 effective February 19, 2027)",
    "monthlyFeeWaiver": "Waived with ONE per statement cycle: at least one qualifying direct deposit of $250+ (regular income from employer or other payer); OR minimum daily balance of $1,500+ (lowest balance in the cycle); OR an account owner enrolled in BofA Rewards at the Preferred Plus, Preferred Honors or Premier tier.",
    "minimumDeposit": "$100",
    "minimumBalanceForRate": null,
    "overdraft": "Overdraft Item Fee $10 per item (rising to $15 effective February 19, 2027), max 2 per day. No fee on everyday non-recurring debit card or ATM transactions, on items of $1 or less or that overdraw by $1 or less, on items authorized with sufficient funds, on declined/returned items, or on ACH items labeled RETRY PYMT/REDEPCHECK. Premier-tier BofA Rewards clients have Overdraft Item Fees waived.",
    "foreignTransactionFee": null,
    "insurance": "FDIC member (Bank of America, N.A.)",
    "access": "Bank of America financial centers and ATMs (no fee at BofA ATMs); online and mobile banking. BofA Rewards Preferred Plus and higher tiers get some non-BofA ATM fee waivers/refunds.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [],
    "otherFees": [
      "Non-Bank of America ATM (U.S.): $2.50 per withdrawal/transfer (rising to $3.00 effective Feb 19, 2027), plus operator fees",
      "Non-Bank of America ATM in a foreign country: $5.00 each",
      "International Transaction Fee: 3% of the USD amount on foreign-currency debit/ATM card transactions (waived for Premier tier)"
    ],
    "restrictions": [
      "Monthly fee and overdraft fee both increase on February 19, 2027",
      "Non-interest bearing"
    ],
    "highlights": [
      "$250 direct deposit waives the monthly fee",
      "Low $10 overdraft item fee (until Feb 19, 2027) with 2-per-day cap",
      "Paper checks available (unlike SafeBalance)"
    ],
    "sourceUrls": [
      "https://www.bankofamerica.com/salesservices/deposits/resources/personal-schedule-fees/"
    ],
    "officialUrl": "https://www.bankofamerica.com/deposits/checking/advantage-banking/",
    "asOf": "Personal Schedule of Fees effective November 13, 2026; checked 2026-11-19"
  },
  {
    "id": "bank-of-america-advantage-safebalance-banking",
    "institution": "Bank of America",
    "product": "Bank of America Advantage SafeBalance Banking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "none",
      "conditions": "Non-interest bearing account"
    },
    "category": null,
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$4.95",
    "monthlyFeeWaiver": "Waived with ONE per statement cycle: an owner is under age 25 (fiduciary accounts excluded); OR minimum daily balance of $500+; OR an account owner enrolled in BofA Rewards at the Preferred Plus, Preferred Honors or Premier tier.",
    "minimumDeposit": "$25",
    "minimumBalanceForRate": null,
    "overdraft": "No Overdraft Item Fees. Account is set to the Decline All Overdraft Setting (cannot be changed); items without sufficient funds are declined or returned unpaid (merchant may charge a fee). Balance Connect overdraft protection not available.",
    "foreignTransactionFee": null,
    "insurance": "FDIC member (Bank of America, N.A.)",
    "access": "Bank of America financial centers and ATMs; debit card, Zelle, ACH, wires and Online/Mobile Bill Pay.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Sole ownership for ages 16+ (per fee schedule).",
    "perks": [],
    "otherFees": [
      "Non-Bank of America ATM (U.S.): $2.50 per withdrawal/transfer (rising to $3.00 effective Feb 19, 2027)",
      "Non-Bank of America ATM in a foreign country: $5.00 each",
      "International Transaction Fee: 3% of the USD amount on foreign-currency card transactions"
    ],
    "restrictions": [
      "No paper checks; checks presented will not be paid",
      "Decline All Overdraft Setting cannot be changed",
      "No Balance Connect overdraft protection"
    ],
    "highlights": [
      "No overdraft fees",
      "Low $4.95 fee, waived for owners under 25",
      "$25 to open"
    ],
    "sourceUrls": [
      "https://www.bankofamerica.com/salesservices/deposits/resources/personal-schedule-fees/"
    ],
    "officialUrl": "https://www.bankofamerica.com/deposits/checking/advantage-banking/",
    "asOf": "Personal Schedule of Fees effective November 13, 2026; checked 2026-11-19"
  },
  {
    "id": "wells-fargo-everyday-checking",
    "institution": "Wells Fargo",
    "product": "Wells Fargo Everyday Checking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "none",
      "conditions": "No interest stated on product page or fee summary"
    },
    "category": null,
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$15",
    "monthlyFeeWaiver": "Avoid with ONE each fee period: $500+ in total qualifying electronic deposits; OR $1,500 minimum daily balance; OR $5,000+ in qualifying linked deposit and/or investment balances; OR primary account owner is 17-24 years old; OR a qualifying monthly non-civilian military direct deposit (Worldwide Military Banking).",
    "minimumDeposit": "$25",
    "minimumBalanceForRate": null,
    "overdraft": "$35 per overdraft item, max 3 per business day. No fee on items of $10 or less, or if both ending daily and available balances are overdrawn by $10 or less; no fee on items returned for non-sufficient funds. ATM and everyday debit card transactions are declined at no charge unless you enroll in Debit Card Overdraft Service. Overdraft Protection transfers/advances: $0.",
    "foreignTransactionFee": null,
    "insurance": "FDIC member (Wells Fargo Bank, N.A.)",
    "access": "Wells Fargo branches and ATMs ($0 at Wells Fargo ATMs); online and mobile banking. No out-of-network ATM fee reimbursement stated.",
    "creditRequirement": null,
    "rewards": "$325 new-checking bonus: open with bonus offer code by January 13, 2027 and receive $1,000+ in qualifying electronic deposits within 90 days; paid within 30 days. Excludes customers who received a Wells Fargo consumer checking bonus in the past 12 months, employees, and W-8 non-resident aliens.",
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Must be 17+ to open; online applicants must be 18+ (17-year-olds open in branch). Requires SSN or ITIN, U.S. physical address and mobile number online; non-permanent U.S. residents must apply in branch.",
    "perks": [],
    "otherFees": [
      "Non-Wells Fargo ATM: $3.00 per withdrawal in the U.S./territories; $5.00 outside the U.S. (plus operator fees)",
      "International purchase transaction fee: 3% of the USD amount on foreign-currency debit purchases"
    ],
    "restrictions": [
      "Debit card overdrafts only with opt-in Debit Card Overdraft Service",
      "Bonus requires offer code"
    ],
    "highlights": [
      "Age 17-24 waives the monthly fee",
      "No overdraft fee on items of $10 or less",
      "$25 to open"
    ],
    "sourceUrls": [
      "https://www.wellsfargo.com/checking/everyday/",
      "https://www.wellsfargo.com/checking/everyday/account-fees-summary/",
      "https://www.wellsfargo.com/help/checking-savings/open-close-account-faqs/",
      "https://accountoffers.wellsfargo.com/checkingoffer/"
    ],
    "officialUrl": "https://www.wellsfargo.com/checking/everyday/",
    "asOf": "Account fees summary CNS2016ED effective 7/28/2026; checked 2026-11-19"
  },
  {
    "id": "wells-fargo-clear-access-banking",
    "institution": "Wells Fargo",
    "product": "Wells Fargo Clear Access Banking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "none",
      "conditions": "No interest stated"
    },
    "category": null,
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$5",
    "monthlyFeeWaiver": "Avoid with ONE each fee period: primary owner is 13-24 years old; OR $250+ in total qualifying electronic deposits; OR a qualifying monthly non-civilian military direct deposit (Worldwide Military Banking).",
    "minimumDeposit": "$25",
    "minimumBalanceForRate": null,
    "overdraft": "No overdraft fees; standard overdraft coverage, Overdraft Protection and Debit Card Overdraft Service are not available. Insufficient-funds transactions are declined; the account can still go negative (e.g., tip adjustments, returned deposits) and must be repaid promptly.",
    "foreignTransactionFee": null,
    "insurance": "FDIC member (Wells Fargo Bank, N.A.)",
    "access": "More than 10,000 Wells Fargo ATMs ($0) and branches; mobile app.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Age 13+. Ages 13-17 must open in a branch; ages 13-16 need an adult co-owner; online applicants must be 18+. Also offered as second-chance banking for those who can't open a standard account due to past credit or banking history.",
    "perks": [],
    "otherFees": [
      "Non-Wells Fargo ATM: $3.00 per withdrawal in the U.S./territories; $5.00 outside the U.S.",
      "International purchase transaction fee: 3% of the USD amount",
      "Cashier's check $10; money order $5; stop payment $30"
    ],
    "restrictions": [
      "Checkless account (no check writing)",
      "Second-chance accounts can't convert to another account for the first 365 days"
    ],
    "highlights": [
      "No overdraft fees",
      "Low $5 fee, waived for ages 13-24",
      "Second-chance banking option"
    ],
    "sourceUrls": [
      "https://www.wellsfargo.com/checking/clear-access-banking/",
      "https://www.wellsfargo.com/checking/clear-access-banking/account-fees-summary/",
      "https://www.wellsfargo.com/help/checking-savings/open-close-account-faqs/"
    ],
    "officialUrl": "https://www.wellsfargo.com/checking/clear-access-banking/",
    "asOf": "Account fees summary CNS2020CL effective 7/28/2026; checked 2026-11-19"
  },
  {
    "id": "citi-regular-checking",
    "institution": "Citi",
    "product": "Citi Regular Checking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "none",
      "conditions": "No checking interest stated on product page"
    },
    "category": null,
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$15",
    "monthlyFeeWaiver": "Waived in months you are in a Relationship Tier (Citi Priority, Citigold, Citigold Private Client) OR receive $250+ in Direct Deposits or other qualifying transactions. Starting January 1, 2027 the non-tier threshold rises to $1,000+ per month.",
    "minimumDeposit": "$0",
    "minimumBalanceForRate": null,
    "overdraft": "Citi does not charge overdraft or returned item fees. Optional Checking Plus (credit line, subject to approval) and Safety Check (transfers from savings).",
    "foreignTransactionFee": null,
    "insurance": "FDIC member (Citibank, N.A.)",
    "access": "65,000+ fee-free ATMs (Citibank ATMs plus select Target/CVS/Walgreens/Duane Reade and MoneyPass ATMs); Citibank branches; online and mobile.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "U.S. citizen or resident alien, 18+, with U.S. physical address, date of birth and ID (e.g., SSN or ITIN).",
    "perks": [],
    "otherFees": [
      "Non-Citi ATM withdrawal outside the surcharge-free network: $2.50 (waived for Citi Priority/Citigold/Citigold Private Client)",
      "Foreign exchange fee: 3% on international debit card purchases/ATM withdrawals in non-USD currency outside the U.S. (waived for Relationship Tiers)"
    ],
    "restrictions": [
      "Zero-balance accounts subject to closure after 90 days",
      "Waiver threshold increases to $1,000 on Jan 1, 2027"
    ],
    "highlights": [
      "No overdraft or returned item fees",
      "No minimum opening deposit",
      "Paper checks included"
    ],
    "sourceUrls": [
      "https://www.citi.com/banking/checking-account",
      "https://www.citi.com/content/dam/cfs/mobile/assets/JRS/popups/ao/CDAA.pdf"
    ],
    "officialUrl": "https://www.citi.com/banking/checking-account",
    "asOf": "Consumer Deposit Account Agreement effective November 20, 2025 with amendments through November 10, 2026; checked 2026-11-19"
  },
  {
    "id": "citi-access-checking",
    "institution": "Citi",
    "product": "Citi Access Checking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "none",
      "conditions": "No checking interest stated"
    },
    "category": null,
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$5",
    "monthlyFeeWaiver": "Waived in a month with $250+ in Direct Deposits or other qualifying transactions; OR any owner is age 23 or younger; OR in a Relationship Tier (Citi Priority, Citigold, Citigold Private Client).",
    "minimumDeposit": "$0",
    "minimumBalanceForRate": null,
    "overdraft": "No overdraft fees; account is designed so transactions that would overdraw are not authorized. Checking Plus and Safety Check not available.",
    "foreignTransactionFee": null,
    "insurance": "FDIC member (Citibank, N.A.)",
    "access": "65,000+ fee-free ATMs (Citibank, select retail locations, MoneyPass); Citibank branches; online and mobile.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "U.S. citizen or resident alien, 18+, with U.S. physical address, date of birth and ID (SSN or ITIN).",
    "perks": [],
    "otherFees": [
      "Non-Citi ATM withdrawal outside the surcharge-free network: $2.50",
      "Foreign exchange fee: 3% on international non-USD debit card purchases/ATM withdrawals (waived for Relationship Tiers)"
    ],
    "restrictions": [
      "Checkless account: checks cannot be ordered",
      "Not eligible for Citi Premium Boost",
      "Zero-balance accounts subject to closure after 90 days"
    ],
    "highlights": [
      "No overdraft fees",
      "$5 fee waived for owners 23 or younger",
      "No minimum opening deposit"
    ],
    "sourceUrls": [
      "https://www.citi.com/banking/access-checking",
      "https://www.citi.com/banking/checking-account",
      "https://www.citi.com/content/dam/cfs/mobile/assets/JRS/popups/ao/CDAA.pdf"
    ],
    "officialUrl": "https://www.citi.com/banking/access-checking",
    "asOf": "Consumer Deposit Account Agreement effective November 20, 2025 with amendments (Access Checking waiver terms effective July 18, 2026); checked 2026-11-19"
  },
  {
    "id": "us-bank-smartly-checking",
    "institution": "U.S. Bank",
    "product": "U.S. Bank Smartly Checking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "0.001%-0.005%",
      "conditions": "Variable; product page shows 0.001% APY on $0-$24,999.99 and 0.005% APY on $25,000+, rates stated 'effective as of 11/24/2025'"
    },
    "category": null,
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$12",
    "monthlyFeeWaiver": "Waived for the first 2 statement periods; then with ONE of: combined monthly direct deposits of $1,500+; OR average account balance of $1,500+; OR account owner on a U.S. Bank Smartly Visa Signature card; OR account owner on an eligible U.S. Bank small business checking account; OR Smart Rewards Gold tier or higher ($25,000+ combined balances). Product page also lists automatic waivers for ages 13-24, 65+, military, Workplace-Financial Wellness Program and Global Transition Solutions clients, and State Farm Alliance customers with an eligible State Farm credit card.",
    "minimumDeposit": "$25",
    "minimumBalanceForRate": null,
    "overdraft": "Overdraft Paid Fee $36 per item on items of $5.01+, only when the end-of-day available balance is overdrawn by $50.01 or more; max 3 per day. Overdraft Fee Forgiven: fees waived if available balance is brought to $0 or more by 11 p.m. ET the business day the fee is charged (qualifying deposits). Overdraft protection transfers from linked deposit accounts are free.",
    "foreignTransactionFee": null,
    "insurance": "FDIC member (U.S. Bank National Association)",
    "access": "U.S. Bank branches and 4,000+ no-fee U.S. Bank ATMs; MoneyPass participation (U.S. Bank transaction fee may still apply); Smart Rewards Silver+ tiers get non-U.S. Bank ATM fee waivers and surcharge reimbursements.",
    "creditRequirement": null,
    "rewards": "Product page advertises 'Earn up to $450' new-checking bonus valid through Dec. 30, 2026; required activities are listed only on the offer details page (not verified).",
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Individual or joint; teen (13-17) and young adult (18-24) versions offered. Government ID required in branch.",
    "perks": [],
    "otherFees": [
      "Non-U.S. Bank ATM transaction: $3.00 (domestic or international), plus operator surcharge; Smart Rewards tiers waive some",
      "International processing fee: 3% of transaction (USD or foreign currency)",
      "Debit card cash advance: $2.00"
    ],
    "restrictions": [
      "Account closes automatically after four consecutive months with zero balance and no activity",
      "Bonus terms not verified"
    ],
    "highlights": [
      "$50 overdraft cushion plus same-day fee forgiveness",
      "Many fee-waiver routes including age-based waivers",
      "Tiered Smart Rewards ATM benefits"
    ],
    "sourceUrls": [
      "https://www.usbank.com/bank-accounts/checking-accounts/bank-smartly-checking.html",
      "https://www.usbank.com/content/dam/usbank/en/documents/pdfs/disclosures/consumer-pricing-information.pdf"
    ],
    "officialUrl": "https://www.usbank.com/bank-accounts/checking-accounts/bank-smartly-checking.html",
    "asOf": "Consumer Pricing Information effective August 10, 2026; product page rates dated 11/24/2025; checked 2026-11-19"
  },
  {
    "id": "pnc-virtual-wallet",
    "institution": "PNC Bank",
    "product": "PNC Virtual Wallet (Spend account)",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "none",
      "conditions": "Spend balance does not earn interest; optional Reserve and Growth accounts earn interest (rates by phone)"
    },
    "category": null,
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$7",
    "monthlyFeeWaiver": "No charge with ONE of: $500 combined average monthly balance in Spend and/or Reserve; OR $500 in qualifying monthly direct deposits to Spend during the statement period; OR account holder is age 62 or over; OR account holder is a PNC employee.",
    "minimumDeposit": "$25 ($0 if opened online)",
    "minimumBalanceForRate": null,
    "overdraft": "Overdraft Item fee $36 per item, max 1 per day. Fees refunded automatically if overdrawn by $5.00 or less after posting. Extra Time: no fee if available balance is brought to at least $0 before the Extra Time period expires (at least 24 hours, per product page). No returned item (NSF) fee; overdraft protection transfers free.",
    "foreignTransactionFee": null,
    "insurance": "FDIC member (PNC Bank, N.A.)",
    "access": "PNC branches and ATMs; product page says no ATM fees at PNC and partner ATMs; online and mobile with Low Cash Mode budgeting tools.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [],
    "otherFees": [
      "Non-PNC ATM: $3.00 each in U.S./Canada/PR/USVI; $5.00 each in other countries; other banks' surcharges not reimbursed",
      "International purchases and cash advances: 3% of transaction",
      "Debit card cash advance at other institutions: $5.00"
    ],
    "restrictions": [
      "Linked-account benefits require you to direct PNC to link accounts",
      "Products and prices may vary by market"
    ],
    "highlights": [
      "Overdraft fees capped at 1 per day with $5 threshold and Extra Time",
      "$0 to open online",
      "Fee waived for age 62+"
    ],
    "sourceUrls": [
      "https://www.pnc.com/en/personal-banking/banking/checking/virtual-wallet.html",
      "https://www.pnc.com/content/dam/pnc-com/pdf/personal/Checking/fees-vw-A.pdf"
    ],
    "officialUrl": "https://www.pnc.com/en/personal-banking/banking/checking/virtual-wallet.html",
    "asOf": "Virtual Wallet Features and Fees RDAOPC12-1026 effective October 25, 2026; checked 2026-11-19"
  },
  {
    "id": "capital-one-360-checking",
    "institution": "Capital One",
    "product": "Capital One 360 Checking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "0.10%",
      "conditions": "Variable; same rate for all balance tiers ($0 to $100,000+); effective as of 11/19/2026 per rendered product page"
    },
    "category": null,
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$0",
    "minimumBalanceForRate": null,
    "overdraft": "No overdraft fees. Options: Auto-Decline (default), Free Savings Transfer, or opt-in No-Fee Overdraft (requires regular deposits of at least $250 in two of the previous three calendar months). Negative balance for 56 consecutive days may lead to closure.",
    "foreignTransactionFee": null,
    "insurance": "FDIC member (Capital One, N.A.)",
    "access": "70,000+ fee-free Capital One, Allpoint and MoneyPass ATMs; Capital One branches and Cafés (Cafés offer limited services); cash deposits at participating retailers.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "18+, U.S. citizen or lawful permanent resident with U.S. physical address (50 states/DC) or APO/FPO, valid SSN or ITIN, U.S. mobile number, linked account at a U.S. bank, paperless with valid email; up to three 360 Checking accounts.",
    "perks": [],
    "otherFees": [
      "Cashier's check $10 at branch / $20 online expedited",
      "Outgoing domestic wire $30",
      "Non-Capital One ATM owners may charge a fee (Capital One charges none)"
    ],
    "restrictions": [
      "Must fund within 60 days of approval",
      "Daily limits: $5,000 card purchases/withdrawals"
    ],
    "highlights": [
      "No monthly fees, minimums or overdraft fees",
      "Earns interest on all balances",
      "Large fee-free ATM network plus branches/Cafés"
    ],
    "sourceUrls": [
      "https://www.capitalone.com/bank/checking-accounts/online-checking-account/",
      "https://www.capitalone.com/bank/checking-accounts/online-checking-account/disclosures/",
      "https://www.capitalone.com/updates/discover/checking/"
    ],
    "officialUrl": "https://www.capitalone.com/bank/checking-accounts/online-checking-account/",
    "asOf": "Rates effective 11/19/2026 (rendered product page); disclosure dated 11/17/2026"
  },
  {
    "id": "ally-spending-account",
    "institution": "Ally Bank",
    "product": "Ally Bank Spending Account",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "0.10%-0.25%",
      "conditions": "Variable; 0.10% APY on balances under $15,000, 0.25% APY on $15,000+; as of 11/18/26"
    },
    "category": null,
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$0",
    "minimumBalanceForRate": null,
    "overdraft": "$0 overdraft item fee. Optional CoverDraft (opt-in; typically after 30 days and $100 total deposits) covers up to $100, or up to $250 with qualifying direct deposits, at no charge; transactions beyond the limit are declined with no fee.",
    "foreignTransactionFee": null,
    "insurance": "FDIC member (Ally Bank)",
    "access": "Online/mobile only, no branches; 75,000+ no-fee ATMs nationwide; up to $10 per statement cycle reimbursed for other banks' ATM fees.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Not formally stated; opening requires personal info including address and SSN.",
    "perks": [],
    "otherFees": [
      "International transactions: up to 1%",
      "Expedited debit card delivery $15",
      "Outgoing domestic wire $20",
      "Stop payment $15"
    ],
    "restrictions": [
      "No branches",
      "CoverDraft requires opt-in and is not guaranteed"
    ],
    "highlights": [
      "No monthly fees or minimums",
      "Earns interest",
      "$10/month out-of-network ATM reimbursement"
    ],
    "sourceUrls": [
      "https://www.ally.com/bank/interest-checking-account/"
    ],
    "officialUrl": "https://www.ally.com/bank/interest-checking-account/",
    "asOf": "Rates as of 11/18/2026; checked 2026-11-19"
  },
  {
    "id": "schwab-bank-investor-checking",
    "institution": "Charles Schwab Bank",
    "product": "Schwab Bank Investor Checking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "0.01%",
      "conditions": "Variable; 0.01% APY shown on Schwab cash-investments page, accurate as of 11/19/2026 with $0.01 minimum balance"
    },
    "category": null,
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$0",
    "minimumBalanceForRate": null,
    "overdraft": "No overdraft fees and no fees for checks returned for insufficient funds. Overdraft protection from the linked Schwab One brokerage account (margin sources may create a margin loan with interest).",
    "foreignTransactionFee": null,
    "insurance": "FDIC member (Charles Schwab Bank, SSB); linked Schwab One brokerage account is not FDIC-insured",
    "access": "Unlimited ATM fee rebates on cash withdrawals worldwide with the Schwab Bank Visa Platinum Debit Card; no bank branches stated (Schwab locations via 'Find a Branch'); online and mobile.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Available only as a linked account with a new or existing Schwab One brokerage account (no minimum balance or funding requirement for Schwab One).",
    "perks": [],
    "otherFees": [
      "No foreign transaction fees on debit card",
      "Outgoing domestic wire $25",
      "Custom checks fee varies"
    ],
    "restrictions": [
      "Requires linked Schwab One brokerage account",
      "Rebates exclude balance inquiry and dynamic currency conversion fees",
      "Schwab may modify or discontinue ATM rebates"
    ],
    "highlights": [
      "Unlimited worldwide ATM fee rebates",
      "No foreign transaction fees",
      "No monthly or overdraft fees"
    ],
    "sourceUrls": [
      "https://www.schwab.com/checking",
      "https://www.schwab.com/cash-investments",
      "https://disclosures.schwab.com/SchwabDashboard/62667/REG30608.pdf"
    ],
    "officialUrl": "https://www.schwab.com/checking",
    "asOf": "Pricing Guide dated January 2026; APY as of 11/19/2026; checked 2026-11-19"
  },
  {
    "id": "sofi-checking",
    "institution": "SoFi Bank",
    "product": "SoFi Checking (SoFi Checking and Savings)",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "0.50%",
      "conditions": "Variable; on checking balances, no minimum balance; rates current as of 10/20/26"
    },
    "category": null,
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$0",
    "minimumBalanceForRate": null,
    "overdraft": "No overdraft fees. Overdraft Coverage up to $50 on debit card purchases only, for members receiving $1,000+ in eligible direct deposits within a rolling 31-day period; not for P2P, bill pay or checks; at SoFi's discretion.",
    "foreignTransactionFee": null,
    "insurance": "FDIC member (SoFi Bank, N.A.); access to up to $3M FDIC coverage via program banks",
    "access": "Online/mobile only; 55,000+ fee-free Allpoint ATMs.",
    "creditRequirement": null,
    "rewards": "Direct Deposit Bonus for members who have never set up direct deposit with SoFi: $50 for $1,000-$4,999.99 or $400 for $5,000+ in eligible direct deposits within 25 days of the first eligible direct deposit, which must be received by 12/31/27; paid within 7 business days.",
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "18+, with SSN or ITIN, primary home address, email and phone; government ID may be required. Checking opens together with a SoFi Savings account (no standalone checking).",
    "perks": [],
    "otherFees": [
      "Transaction fees for outgoing wires, Instant Transfers and global remittance transfers (amounts not verified)",
      "Third-party fees may apply at out-of-network ATMs"
    ],
    "restrictions": [
      "No standalone checking account",
      "Overdraft Coverage limited to debit card purchases"
    ],
    "highlights": [
      "0.50% APY on checking with no conditions",
      "No account fees",
      "Up to $400 direct deposit bonus"
    ],
    "sourceUrls": [
      "https://www.sofi.com/banking/checking-account/"
    ],
    "officialUrl": "https://www.sofi.com/banking/checking-account/",
    "asOf": "Rates current as of 10/20/2026; checked 2026-11-19"
  },
  {
    "id": "ally-online-savings",
    "institution": "Ally Bank",
    "product": "Online Savings Account",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "3.20%",
      "conditions": "Same APY on all balance tiers (under $5,000; $5,000-$24,999.99; $25,000+). Variable; may change after opening. Interest compounded daily."
    },
    "category": null,
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$0",
    "minimumBalanceForRate": "$0",
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Ally Bank, Member FDIC (cert # not shown on product page)",
    "access": "Online/mobile only, no branches. Deposits via online transfer, mobile check deposit, direct deposit, wire, mailed check. No cash deposits to savings (cash deposits only to Ally Spending Account via Walmart). 24/7 customer support.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Not stated on product page beyond needing personal info including address and Social Security number to open.",
    "perks": [],
    "otherFees": [
      "Outgoing domestic wire: $20",
      "Expedited delivery: $15",
      "Excessive transaction fee: $0 (but Ally may close the account if the limit is exceeded more than occasionally)",
      "Overdraft item, ACH, incoming wire, official check: $0"
    ],
    "restrictions": [
      "Variable rate",
      "10 limited withdrawals/transfers per statement cycle",
      "No cash deposits to savings"
    ],
    "highlights": [
      "No monthly fee and no minimum deposit",
      "Savings buckets for goal-based saving",
      "Round Ups, recurring transfers and Surprise Savings tools",
      "Interest compounded daily"
    ],
    "sourceUrls": [
      "https://www.ally.com/bank/online-savings-account/"
    ],
    "officialUrl": "https://www.ally.com/bank/online-savings-account/",
    "asOf": "11/18/2026 (rate 'correct as of 11/18/26'; page checked 2026-11-19)"
  },
  {
    "id": "marcus-online-savings",
    "institution": "Goldman Sachs Bank USA (Marcus by Goldman Sachs)",
    "product": "Online Savings Account (High-Yield Savings)",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "3.50%",
      "conditions": "Variable; may change at any time before or after opening. Maximum balance limits apply (limit not stated on page)."
    },
    "category": null,
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$0",
    "minimumBalanceForRate": "$0",
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Goldman Sachs Bank USA, Salt Lake City Branch, Member FDIC",
    "access": "Online and Marcus app only. Fund via linked external account transfer, direct deposit, mailed check, or domestic wire. Same-day transfers of $100,000 or less to/from other banks. 24/7 phone support; chat for logged-in customers.",
    "creditRequirement": "Marcus states no credit check is required to open.",
    "rewards": "Refer-a-friend: referrer and new customer each can get a 1.00% APY boost for 3 months on top of standard APY; up to 5 referrals. Terms apply.",
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [],
    "otherFees": [
      "Marcus charges no fees for transfers to/from the account (external bank may charge)"
    ],
    "restrictions": [
      "Variable rate",
      "Maximum balance limits apply",
      "Referral boost lasts 3 months, then reverts to standard APY"
    ],
    "highlights": [
      "No fees and no minimum deposit",
      "No limit on number of withdrawals/transfers (per FAQ)",
      "Same-day transfers up to $100,000",
      "24/7 phone support"
    ],
    "sourceUrls": [
      "https://www.marcus.com/us/en/savings/high-yield-savings"
    ],
    "officialUrl": "https://www.marcus.com/us/en/savings/high-yield-savings",
    "asOf": "November 19, 2026 (APY as of date shown on page)"
  },
  {
    "id": "amex-high-yield-savings",
    "institution": "American Express National Bank",
    "product": "High Yield Savings Account",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "3.20%",
      "conditions": "Variable; subject to change at any time without notice before and after opening. No minimum balance to obtain the APY."
    },
    "category": null,
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$0",
    "minimumBalanceForRate": "$0",
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "American Express National Bank, Member FDIC (insured to at least $250,000 per depositor, per insured bank, per ownership category)",
    "access": "Online and phone; fund by linking an external bank account (linking can take up to 2 days) or mailing a check. 24/7 phone customer service. Transfers after 7:00 PM ET or on non-business days process next business day.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [],
    "otherFees": [],
    "restrictions": [
      "Variable rate",
      "Funds deposited may be subject to holds"
    ],
    "highlights": [
      "No monthly fees and no minimum balance",
      "24/7 customer service by phone",
      "Backed by American Express National Bank, Member FDIC"
    ],
    "sourceUrls": [
      "https://www.americanexpress.com/en-us/banking/online-savings/account/",
      "https://www.americanexpress.com/en-us/banking/online-savings/support/"
    ],
    "officialUrl": "https://www.americanexpress.com/en-us/banking/online-savings/account/",
    "asOf": "11/19/2026 (APY 'accurate as of 11/19/2026' on page)"
  },
  {
    "id": "capital-one-360-performance-savings",
    "institution": "Capital One, N.A.",
    "product": "360 Performance Savings",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "3.20%",
      "conditions": "Applies to all account balances (not tiered). Variable; subject to change any time before or after opening. Interest accrues daily, compounds monthly."
    },
    "category": null,
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$0",
    "minimumBalanceForRate": "$0",
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Capital One, N.A., Member FDIC. Capital One or Discover Bank deposit accounts opened on or after May 18, 2025 are counted together for FDIC coverage.",
    "access": "Online, Capital One Mobile app, branches and Capital One Cafés (can open in person). Withdraw online or at a branch, not by ATM (transfer to a checking account first). Mobile check deposit. Transfers to linked Capital One or external accounts.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Need personal info, SSN or ITIN and citizenship information; may be denied based on varied factors; must fund within 60 days of approval.",
    "perks": [],
    "otherFees": [
      "No fees to open or maintain (page states); other transaction fees not listed"
    ],
    "restrictions": [
      "Variable rate",
      "No ATM withdrawals directly from savings",
      "Must fund within 60 days of approval"
    ],
    "highlights": [
      "No fees or minimums",
      "Branch and Café access in addition to app",
      "Up to 10 payable-on-death beneficiaries"
    ],
    "sourceUrls": [
      "https://www.capitalone.com/bank/savings-accounts/online-performance-savings-account/"
    ],
    "officialUrl": "https://www.capitalone.com/bank/savings-accounts/online-performance-savings-account/",
    "asOf": "11/19/2026 (page: 'effective 19/11/2026'; an earlier load the same day showed 11/18/2026)"
  },
  {
    "id": "synchrony-high-yield-savings",
    "institution": "Synchrony Bank",
    "product": "High Yield Savings",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "3.75%",
      "conditions": "No minimum balance. Rate may change after account is opened; APY subject to change without notice. Personal non-IRA accounts."
    },
    "category": null,
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$0",
    "minimumBalanceForRate": "$0",
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Synchrony Bank, Member FDIC (up to $250,000 per depositor, per insured bank, per ownership category)",
    "access": "Online and Synchrony Bank app; optional ATM card usable at Plus/Accel ATMs in U.S. and overseas. Deposits by internal/external transfer, mobile check deposit ($2,000 daily limit per account), direct deposit, incoming wire, mailed check.",
    "creditRequirement": null,
    "rewards": "Perks Rewards Program (Diamond status gives unlimited ATM fee refunds); no sign-up bonus shown.",
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "SSN or Tax ID needed to apply; no other criteria stated.",
    "perks": [],
    "otherFees": [
      "Synchrony charges no ATM fee; ATM owner fees may apply; domestic ATM fees from other institutions refunded up to $5.00 per statement cycle (unlimited for Perks Diamond status)",
      "Charges for specific services may reduce earnings (not itemized on page)"
    ],
    "restrictions": [
      "Variable rate"
    ],
    "highlights": [
      "Optional ATM card with domestic ATM fee refunds up to $5 per cycle",
      "No minimum deposit or balance",
      "No monthly fees"
    ],
    "sourceUrls": [
      "https://www.synchronybank.com/banking/high-yield-savings/",
      "https://www.synchrony.com/banking/products/high-yield-savings"
    ],
    "officialUrl": "https://www.synchrony.com/banking/products/high-yield-savings",
    "asOf": "11/19/2026 ('All APYs are accurate as of 11/19/2026')"
  },
  {
    "id": "sofi-checking-and-savings",
    "institution": "SoFi Bank, N.A.",
    "product": "SoFi Checking and Savings (Savings)",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "3.30%",
      "conditions": "3.30% APY on savings and Vaults with Eligible Direct Deposit or $5,000+ in qualifying deposits every 31 days; otherwise 0.80% APY. Checking earns 0.50% APY. No current cap on balance. New members can add a 1.10% APY Boost (up to 4.40%) for up to 6 months: open first account 10/20/2026-12/31/2027 and get eligible direct deposit or $5,000 qualifying deposits within 60 days, maintained every 31 days. SoFi Plus balances earn 4.70% APY (boost not combinable). Rates variable."
    },
    "category": null,
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$0",
    "minimumBalanceForRate": "$0 (rate depends on direct deposit or $5,000 deposits every 31 days, not balance)",
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "SoFi Bank, N.A., Member FDIC: $250,000 per depositor per ownership category; up to $3M via opt-in SoFi Insured Deposit Program (participating banks)",
    "access": "Online/app only, no branches. Fee-free withdrawals at 55,000+ Allpoint ATMs; cash deposits at retail locations offering Green Dot services. Checking and savings opened together (no standalone savings). No limits on savings withdrawals or transfers.",
    "creditRequirement": null,
    "rewards": "Direct Deposit Bonus: $50 for $1,000-$4,999.99 or $400 for $5,000+ in eligible direct deposits within 25 days of first eligible direct deposit; first DD must be received by 12/31/2027 (promotion 5/15/2026-12/31/2027); members who have never set up DD with SoFi. Plus 1.10% APY Boost for new members (see rate).",
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Age 18+ for individual or joint accounts; name, home address and SSN required; ID documents may be requested.",
    "perks": [],
    "otherFees": [
      "Transaction fees for outgoing wire transfers, Instant Transfers, and global remittance transfers (amounts on SoFi fee sheet, not opened)",
      "No overdraft, minimum-balance, dormancy or maintenance fees",
      "Third-party fees possible at out-of-network ATMs"
    ],
    "restrictions": [
      "Top APY requires eligible direct deposit or $5,000 qualifying deposits every 31 days",
      "Base savings APY 0.80% without qualifying activity",
      "APY Boost is promotional, up to 6 months, ends for new openings 12/31/2027",
      "Rates variable",
      "Savings only available bundled with checking"
    ],
    "highlights": [
      "Up to $3M FDIC coverage through opt-in sweep program",
      "Cash bonus up to $400 with direct deposit",
      "Allpoint ATM access and cash deposits",
      "No account fees"
    ],
    "sourceUrls": [
      "https://www.sofi.com/banking/"
    ],
    "officialUrl": "https://www.sofi.com/banking/",
    "asOf": "10/20/2026 (rates 'current as of 10/20/26'; page checked 2026-11-19)"
  },
  {
    "id": "barclays-online-savings",
    "institution": "Barclays Bank Delaware",
    "product": "Online Savings",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "3.20%",
      "conditions": "Rates may change any time before or after opening. No minimum to open, but balance must earn at least $0.01 for interest to post. Interest compounded daily, credited monthly."
    },
    "category": null,
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$0",
    "minimumBalanceForRate": "$0",
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Barclays Bank Delaware, Member FDIC (insured up to the maximum allowed by law)",
    "access": "Online and Barclays US App only. Deposits via ACH transfer, mobile check deposit (max $5,000 per check, $10,000 per day), direct deposit, mailed check. No cash deposits, foreign or third-party checks. Withdrawals by transfer to external account (2-3 business days) or mailed check by phone request. Phone support 8am-8pm ET 7 days. 5-business-day hold on check/electronic deposits.",
    "creditRequirement": null,
    "rewards": "None on Online Savings. Separate product (Barclays Tiered Savings) has a $200 bonus for new customers depositing $25,000 within 30 days and keeping it 120 days, open by 01/31/2027.",
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [],
    "otherFees": [
      "No account fees stated",
      "Barclays does not accept wire transfers"
    ],
    "restrictions": [
      "Variable rate",
      "No wire transfers accepted",
      "No cash deposits",
      "5-business-day hold on deposits"
    ],
    "highlights": [
      "No limit on number of withdrawals/transfers",
      "No monthly fees or opening minimum",
      "Mobile check deposit"
    ],
    "sourceUrls": [
      "https://banking.barclaysus.com/online-savings.html",
      "https://banking.us.barclays/online-savings.html",
      "https://banking.us.barclays/"
    ],
    "officialUrl": "https://banking.us.barclays/online-savings.html",
    "asOf": "10/07/2026 (APY 'accurate as of 10/07/2026'; page checked 2026-11-19)"
  },
  {
    "id": "cit-platinum-savings",
    "institution": "CIT Bank (a division of First Citizens Bank)",
    "product": "Platinum Savings",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "3.75%",
      "conditions": "Tiered: 3.75% APY on balances of $5,000.00 or more; 0.25% APY on $0.01-$4,999.99. Rate for tier applies to entire balance based on end-of-day balance. Variable; may change without notice."
    },
    "category": null,
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$100",
    "minimumBalanceForRate": "$5,000",
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "First Citizens Bank and Trust Company, Member FDIC; up to $250,000 per depositor per ownership category; deposits at CIT and other FCB divisions are combined (not separately insured)",
    "access": "Online and mobile app only. Fund by electronic transfer, mail-in check or wire.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "SSN or ITIN required; Zelle use requires a U.S. bank account. No other criteria stated.",
    "perks": [],
    "otherFees": [
      "Outgoing domestic wire (minimum $1,000): $10 if available balance under $25,000; free at $25,000+",
      "Incoming wire, online transfer/ACH, mail check from bank, overdraft/NSF, return deposit item: $0",
      "Legal process: $40/hour plus $0.25 per copy"
    ],
    "restrictions": [
      "Top APY only on balances of $5,000+; 0.25% below",
      "Variable rate",
      "$100 minimum opening deposit"
    ],
    "highlights": [
      "3.75% APY at $5,000+",
      "No monthly service fees",
      "Free outgoing wires with $25,000+ balance"
    ],
    "sourceUrls": [
      "https://www.cit.com/cit-bank/platinum-savings",
      "https://www.cit.com/cit-bank/resources/schedule-of-fees"
    ],
    "officialUrl": "https://www.cit.com/cit-bank/platinum-savings",
    "asOf": "October 19, 2026 (APYs 'accurate as of October 19, 2026'; fee schedule dated August 2026; checked 2026-11-19)"
  },
  {
    "id": "varo-savings",
    "institution": "Varo Bank, N.A.",
    "product": "Varo Savings Account",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "3.75%",
      "conditions": "3.75% APY on balances up to $5,000 starting the next month if you receive direct deposits totaling $800+ in the month AND end the month with a positive balance in all Varo accounts; otherwise 1.00% APY. Balances above $5,000 earn 1.00%. Qualifying deposits: paychecks, pension, government benefits (excludes tax refunds, stimulus, P2P, Varo routing-number deposits). Rates subject to change."
    },
    "category": null,
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": "$0",
    "monthlyFee": "$0",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$0",
    "minimumBalanceForRate": "$0 (top rate requires $800+ monthly direct deposits; capped at $5,000 balance)",
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Varo Bank, N.A., Member FDIC (up to $250,000)",
    "access": "App only. Requires a Varo Bank Account. Fee-free U.S. Allpoint ATMs; cash deposits at stand-alone CVS locations ($20-$500 per transaction).",
    "creditRequirement": "Varo states applying requires no hard credit check and won't impact credit score.",
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Age 18+, U.S. citizen or permanent resident with physical address in the 50 states or D.C., device that runs the app, active email, identity verification. One individually owned account per customer; no joint accounts.",
    "perks": [],
    "otherFees": [
      "Out-of-network and international ATM cash withdrawals: $3.50 (plus possible third-party fees)",
      "Cash deposits at some retail locations may incur a fee",
      "Loans and optional services have fees"
    ],
    "restrictions": [
      "Top APY requires $800+ monthly direct deposits and positive month-end balances in all Varo accounts",
      "Top APY capped at $5,000 balance",
      "Must open Varo Bank Account first",
      "No joint accounts"
    ],
    "highlights": [
      "3.75% APY on first $5,000 with qualifying direct deposit",
      "No monthly fees or minimums",
      "Allpoint ATMs and CVS cash deposits"
    ],
    "sourceUrls": [
      "https://www.varomoney.com/savings-account/"
    ],
    "officialUrl": "https://www.varomoney.com/savings-account/",
    "asOf": "October 5, 2026 (APY 'accurate as of October 5, 2026'; checked 2026-11-19)"
  },
  {
    "id": "citi-double-cash",
    "institution": "Citi",
    "product": "Citi Double Cash Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.49%–28.74% variable",
      "conditions": "Purchase APR based on creditworthiness; Prime (7.0%) + 11.49% to 21.74%. Cash advance APR 29.99% variable. Penalty APR up to 29.99% (late or returned payment), may apply indefinitely."
    },
    "category": "cash-back",
    "introApr": "Balance transfers only: 0% intro APR for 18 months from date of account opening on transfers completed within 4 months of account opening; then 18.49%–28.74% variable. No intro APR on purchases.",
    "balanceTransferFee": "Intro fee of either $5 or 3% of each transfer (whichever is greater) for transfers made within 4 months of account opening; after that, either $5 or 5% (whichever is greater).",
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "3% of each purchase transaction in U.S. dollars",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "Earn 2% cash back on purchases: 1 ThankYou Point per $1 spent on purchases plus 1 ThankYou Point per $1 paid on the purchase balance (Purchase Tracker). Additional 3 ThankYou Points per $1 on hotels, car rentals and attractions booked with Citi Travel (5 total). No caps, no category enrollment. Balance transfers do not earn cash back.",
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Bonus ThankYou Points are not available if you have received a new account bonus for a Citi Double Cash account in the past 48 months or if you converted another Citi card on which you earned a new account bonus in the last 48 months into a Citi Double Cash account. New accounts only; must be 18+ (21+ in Puerto Rico).",
    "perks": [],
    "otherFees": [
      "Late payment: up to $41",
      "Returned payment: up to $41",
      "Cash advance: either $10 or 5% of each cash advance, whichever is greater",
      "Minimum interest charge: $0.50",
      "Citi Flex Pay plan fee: up to 1.72% monthly"
    ],
    "restrictions": [
      "Intro APR does not apply to purchases",
      "Cannot transfer balances from other Citi/affiliate accounts",
      "Loss of intro APR and Penalty APR may apply after a late payment",
      "Some credit limits may be as low as $500"
    ],
    "highlights": [
      "Flat 2% cash back with no caps or categories",
      "0% intro APR on balance transfers for 18 months",
      "No annual fee"
    ],
    "sourceUrls": [
      "https://www.citi.com/credit-cards/citi-double-cash-credit-card",
      "https://online.citi.com/US/nga/cards/displayterms?app=UNSOL"
    ],
    "officialUrl": "https://www.citi.com/credit-cards/citi-double-cash-credit-card",
    "asOf": "2026-11-19 (checked; terms page shows rates based on 7.0% Prime Rate, no effective date shown)"
  },
  {
    "id": "chase-freedom-unlimited",
    "institution": "Chase",
    "product": "Chase Freedom Unlimited",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.49%–27.99% variable",
      "conditions": "After intro period, based on creditworthiness and other factors; varies with Prime Rate (7.00% as of 9/22/2026). Cash advance APR 28.74% variable. Penalty APR up to 29.99%, may remain in effect indefinitely."
    },
    "category": "cash-back",
    "introApr": "0% intro APR for 15 months from account opening on purchases and balance transfers",
    "balanceTransferFee": "Intro fee of either $5 or 3% of each transfer (whichever is greater) on transfers made within 60 days of account opening; after that, either $5 or 5% (whichever is greater).",
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "3% of each transaction in U.S. dollars",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "5% on travel purchased through Chase Travel; 3% on dining at restaurants (including takeout and eligible delivery services); 3% on drugstore purchases; 1.5% on all other purchases.",
    "welcomeBonus": "$200 bonus after you spend $500 on purchases in the first 3 months from account opening",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "This product is available to you if you do not have this card and have not received a new cardmember bonus for this card in the past 24 months.",
    "perks": [],
    "otherFees": [
      "Late payment: up to $40",
      "Returned payment: up to $40",
      "Cash advance: either $10 or 5% of each transaction, whichever is greater"
    ],
    "restrictions": [
      "Balance transfers limited to the lesser of available credit or $15,000; account may not be eligible for balance transfers",
      "Missing a minimum payment by 60 days ends the intro APR"
    ],
    "highlights": [
      "1.5% base cash back with 3% dining and drugstore categories",
      "0% intro APR for 15 months on purchases and balance transfers",
      "No annual fee"
    ],
    "sourceUrls": [
      "https://creditcards.chase.com/cash-back-credit-cards/freedom/unlimited",
      "https://sites.chase.com/services/creatives/pricingandterms.html/content/dam/pricingandterms/LGC65873.html"
    ],
    "officialUrl": "https://creditcards.chase.com/cash-back-credit-cards/freedom/unlimited",
    "asOf": "2026-09-22 (pricing accurate-as-of date on Chase terms); card page checked 2026-11-19"
  },
  {
    "id": "chase-freedom-flex",
    "institution": "Chase",
    "product": "Chase Freedom Flex",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.49%–27.99% variable",
      "conditions": "After intro period, based on creditworthiness and other factors; varies with Prime Rate. Cash advance APR 28.74% variable. Penalty APR up to 29.99%, may remain in effect indefinitely."
    },
    "category": "cash-back",
    "introApr": "0% intro APR for 15 months from account opening on purchases and balance transfers",
    "balanceTransferFee": "Intro fee of either $5 or 3% of each transfer (whichever is greater) on transfers made within 60 days of account opening; after that, either $5 or 5% (whichever is greater).",
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "5% cash back on up to $1,500 in combined purchases in rotating quarterly bonus categories each quarter you activate (then 1%); 5% on travel purchased through Chase Travel; 3% on dining at restaurants (including takeout and eligible delivery services); 3% on drugstore purchases; 1% on all other purchases. Oct–Dec 2026 categories shown: Grocery Stores (excluding Walmart and Target), Dining, and American Red Cross.",
    "welcomeBonus": "$200 bonus after you spend $500 on purchases in the first 3 months from account opening",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "This product is available to you if you do not have this card and have not received a new cardmember bonus for this card in the past 24 months.",
    "perks": [],
    "otherFees": [
      "Late payment: up to $40",
      "Returned payment: up to $40",
      "Cash advance: either $10 or 5% of each transaction, whichever is greater"
    ],
    "restrictions": [
      "5% quarterly categories require activation each quarter and are capped at $1,500 in combined purchases per quarter",
      "Account may not be eligible for balance transfers"
    ],
    "highlights": [
      "5% rotating quarterly categories (with activation)",
      "No foreign transaction fee (per current Chase pricing)",
      "0% intro APR for 15 months on purchases and balance transfers",
      "No annual fee"
    ],
    "sourceUrls": [
      "https://creditcards.chase.com/cash-back-credit-cards/freedom/flex",
      "https://sites.chase.com/services/creatives/pricingandterms.html/content/dam/pricingandterms/LGC60938.html"
    ],
    "officialUrl": "https://creditcards.chase.com/cash-back-credit-cards/freedom/flex",
    "asOf": "2026-11-03 (pricing accurate-as-of date on Chase terms); card page checked 2026-11-19"
  },
  {
    "id": "wells-fargo-active-cash",
    "institution": "Wells Fargo",
    "product": "Wells Fargo Active Cash Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.74%, 24.74% or 28.74% variable",
      "conditions": "After intro period, one of three tiers based on creditworthiness; varies with the U.S. Prime Rate. Cash advance APR 29.74% variable."
    },
    "category": "cash-back",
    "introApr": "0% intro APR for 12 months from account opening on purchases and qualifying balance transfers; balance transfer requests must be made within 120 days of account opening to qualify",
    "balanceTransferFee": "Introductory fee of either $5 or 3% of each balance transfer (whichever is greater) for 120 days from account opening; after that, up to 5% for each balance transfer, with a minimum of $5.",
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "3% of each transaction converted to U.S. dollars",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "Unlimited 2% cash rewards on purchases. No categories or activation; rewards don't expire while account is open. Balance transfers do not earn rewards.",
    "welcomeBonus": "$100 cash rewards bonus when you spend $500 in purchases in the first 3 months",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "You may not be eligible for introductory APRs, fees and/or rewards bonus offers if you have the Active Cash card or opened one within the last 48 months, even if closed with a $0 balance. You may not qualify for another Wells Fargo-branded consumer credit card if you opened one in the last 4 months. Offers may differ by marketing channel.",
    "perks": [],
    "otherFees": [
      "Late payment: up to $40",
      "Cash advance: either $10 or 5% of each advance, whichever is greater",
      "Minimum interest charge: $1.00"
    ],
    "restrictions": [
      "Bonus requires $500 in net purchases posted within 3 months; cash advances, balance transfers, fees, and gambling transactions excluded",
      "Cannot transfer balances from Wells Fargo or affiliate accounts"
    ],
    "highlights": [
      "Flat unlimited 2% cash rewards",
      "0% intro APR for 12 months on purchases and qualifying balance transfers",
      "No annual fee",
      "Cell phone protection (up to $600 per claim, $25 deductible) when bill paid with card"
    ],
    "sourceUrls": [
      "https://creditcards.wellsfargo.com/active-cash-credit-card/",
      "https://www.wellsfargo.com/credit-cards/documents/active-cash-terms/"
    ],
    "officialUrl": "https://creditcards.wellsfargo.com/active-cash-credit-card/",
    "asOf": "September 2026 (terms page states rates/fees correct as of September 2026); checked 2026-11-19"
  },
  {
    "id": "capital-one-quicksilver",
    "institution": "Capital One",
    "product": "Capital One Quicksilver Cash Rewards",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.74%–28.74% variable",
      "conditions": "After intro period, terms show tiers of 18.74%, 24.74% or 28.74% based on creditworthiness; varies with Prime Rate. Cash advance APR 28.74% variable."
    },
    "category": "cash-back",
    "introApr": "0% intro APR for 15 months on purchases and balance transfers",
    "balanceTransferFee": "Intro fee of 3% of each transferred balance posting in the first 15 months; 4% for transfers at a promotional APR offered later; none for transfers at the purchase APR after the first 15 months.",
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": "Excellent credit",
    "rewards": "Unlimited 1.5% cash back on every purchase; 5% cash back on hotels, vacation rentals and rental cars booked through Capital One Travel; 5% cash back on Capital One Entertainment ticket purchases.",
    "welcomeBonus": "One-time $200 cash bonus once you spend $500 on purchases within 3 months from account opening",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Existing or previous cardmembers are not eligible for the bonus if they have received a new cardmember bonus for this product in the past 48 months. Bonus available by applying through the card page.",
    "perks": [],
    "otherFees": [
      "Late payment: up to $40",
      "Cash advance: either $5 or 5% of each cash advance, whichever is greater"
    ],
    "restrictions": [
      "5% travel rate applies only to bookings made through Capital One Travel",
      "5% entertainment rate applies only to tickets bought on Capital One Entertainment"
    ],
    "highlights": [
      "Unlimited 1.5% cash back",
      "No annual or foreign transaction fees",
      "0% intro APR for 15 months on purchases and balance transfers"
    ],
    "sourceUrls": [
      "https://www.capitalone.com/credit-cards/quicksilver/"
    ],
    "officialUrl": "https://www.capitalone.com/credit-cards/quicksilver/",
    "asOf": "2026-11-19 (checked; no date shown on page or rate & fee table)"
  },
  {
    "id": "discover-it-cash-back",
    "institution": "Discover (Capital One)",
    "product": "Discover it Cash Back",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.74%–28.74% variable",
      "conditions": "After intro period, terms show tiers of 18.74%, 23.74%, 26.74% or 28.74% based on creditworthiness (Prime + 11.74% to 21.74%). Cash advance APR 28.74% variable."
    },
    "category": "cash-back",
    "introApr": "0% intro APR for 15 months on purchases and balance transfers",
    "balanceTransferFee": "Intro fee of 3% of each transferred balance posting in the first 15 months; 5% for transfers at a promotional APR offered later; none for transfers at the purchase APR after the first 15 months.",
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None listed (application terms list only transfer and cash advance transaction fees)",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "5% cash back on everyday purchases at different places each quarter (rotating categories), on up to $1,500 in purchases per quarter when you activate, then 1%; 1% on all other purchases; 5% on hotels, vacation rentals, rental cars and activities booked on Capital One Travel; 5% on Capital One Entertainment purchases. Oct–Dec 2026 category: Restaurants, Entertainment and Utilities. Plus Cashback Match: all cash back earned in the first 365 days matched dollar-for-dollar (new cardholders).",
    "welcomeBonus": "$200 bonus statement credit when you spend $500 in the first 3 months, in addition to first-year Cashback Match",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Existing or previous cardmembers may not be eligible for the bonus if they have received a new cardmember bonus for this product in the past 48 months. Cashback Match is exclusively for new cardholders. Bonus available by applying through the card page.",
    "perks": [],
    "otherFees": [
      "Late payment: none the first time; after that, up to $41",
      "Returned payment: up to $30",
      "Cash advance: either $10 or 5% of each cash advance, whichever is greater"
    ],
    "restrictions": [
      "5% categories require quarterly activation and are capped at $1,500 per quarter",
      "5% category purchases must be made with U.S. merchants",
      "Cashback Match excludes rewards on closed accounts and statement credits"
    ],
    "highlights": [
      "Rotating 5% quarterly categories",
      "First-year Cashback Match plus $200 bonus",
      "No annual fee",
      "0% intro APR for 15 months"
    ],
    "sourceUrls": [
      "https://www.discover.com/credit-cards/cash-back/it-card/",
      "https://www.discover.com/credit-cards/cash-back/cashback-calendar.html"
    ],
    "officialUrl": "https://www.discover.com/credit-cards/cash-back/it-card/",
    "asOf": "2026-11-19 (checked; no date on terms)"
  },
  {
    "id": "amex-blue-cash-preferred",
    "institution": "American Express",
    "product": "Blue Cash Preferred Card from American Express",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.74%–28.74% variable",
      "conditions": "After intro period, based on creditworthiness and other factors; varies with Prime Rate. Cash advance APR 28.99% variable. Penalty APR 29.99%, applies at least 6 months."
    },
    "category": "cash-back",
    "introApr": "0% intro APR for 6 to 18 months from account opening on purchases and on balance transfers requested within 60 days of account opening; duration set by creditworthiness and other factors, and you may not be eligible for an offer",
    "balanceTransferFee": "Either $5 or 3% of the amount of each transfer, whichever is greater",
    "annualFee": "$0 intro annual fee for the first year, then $95",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "2.7% of each transaction after conversion to US dollars",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "6% cash back at U.S. supermarkets on the first $6,000 of eligible purchases per calendar year (then 1%); 6% on select U.S. streaming subscriptions; 3% on transit (taxis/rideshare, parking, tolls, trains, buses, etc.); 3% at U.S. gas stations; 1% on other eligible purchases. Cash back is received as Reward Dollars.",
    "welcomeBonus": "$250 cash back after you spend $3,000 in eligible purchases within the first 6 months of Card Membership",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "You may not be eligible for the welcome offer, intro APR and intro plan fee offer if you have or have had this Card, the Morgan Stanley Blue Cash Preferred Card, or previous versions; eligibility may also depend on balance transfer history, Amex history, and number of cards opened/closed. Amex notifies you before processing if ineligible. 0% intro APRs not available to applicants who have or have had this Card.",
    "perks": [],
    "otherFees": [
      "Late payment: up to $40",
      "Returned payment: up to $40",
      "Cash advance: either $10 or 5% of each cash advance, whichever is greater",
      "Plan It plan fee: 0% intro during intro period, then up to 1.33% per plan"
    ],
    "restrictions": [
      "Superstores, convenience stores, warehouse clubs and meal-kit services do not count as supermarkets",
      "Superstores/supermarkets/warehouse clubs selling gas do not count as gas stations",
      "Airfare, car rentals and cruises are not transit"
    ],
    "highlights": [
      "6% at U.S. supermarkets (up to $6,000/yr) and on select streaming",
      "$0 intro annual fee first year",
      "Up to $120/yr Disney streaming credit (enrollment required)"
    ],
    "sourceUrls": [
      "https://www.americanexpress.com/us/credit-cards/card/blue-cash-preferred/",
      "https://www.americanexpress.com/en-us/credit-cards/apply/terms/personal/blue-cash-preferred-credit-card/25201-10-0?introAprVariant=var-b"
    ],
    "officialUrl": "https://www.americanexpress.com/us/credit-cards/card/blue-cash-preferred/",
    "asOf": "2026-11-19 (terms state 'Variable APRs are accurate as of 11/19/26')"
  },
  {
    "id": "amex-blue-cash-everyday",
    "institution": "American Express",
    "product": "Blue Cash Everyday Card from American Express",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.74%–28.74% variable",
      "conditions": "After intro period, based on creditworthiness and other factors; varies with Prime Rate. Cash advance APR 28.99% variable. Penalty APR 29.99%."
    },
    "category": "cash-back",
    "introApr": "0% intro APR for 6 to 18 months from account opening on purchases and on balance transfers requested within 60 days of account opening; duration set by creditworthiness and other factors, and you may not be eligible for an offer",
    "balanceTransferFee": "Either $5 or 3% of the amount of each transfer, whichever is greater",
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "2.7% of each transaction after conversion to US dollars",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "3% cash back at U.S. supermarkets on up to $6,000 per year (then 1%); 3% on U.S. online retail purchases on up to $6,000 per year (then 1%); 3% at U.S. gas stations on up to $6,000 per year (then 1%); 1% on other eligible purchases. Cash back is received as Reward Dollars.",
    "welcomeBonus": "$150 cash back after you spend $2,000 in eligible purchases within the first 6 months of Card Membership",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "You may not be eligible for the welcome offer, intro APR and intro plan fee offer if you have or have had this Card, the Cash Magnet Card, the Blue Cash Preferred Card, the Morgan Stanley Blue Cash Preferred Card, or previous versions; eligibility may also depend on balance transfer history, Amex history, and number of cards opened/closed.",
    "perks": [],
    "otherFees": [
      "Late payment: up to $40",
      "Returned payment: up to $40",
      "Cash advance: either $10 or 5% of each cash advance, whichever is greater"
    ],
    "restrictions": [
      "Each 3% category capped at $6,000 in purchases per year, then 1%",
      "No Reward Dollars for a billing period if the minimum due is not paid by the due date"
    ],
    "highlights": [
      "3% at U.S. supermarkets, U.S. online retail and U.S. gas (each up to $6,000/yr)",
      "No annual fee",
      "Up to $84/yr Disney streaming credit (enrollment required)"
    ],
    "sourceUrls": [
      "https://www.americanexpress.com/us/credit-cards/card/blue-cash-everyday/",
      "https://www.americanexpress.com/en-us/credit-cards/apply/terms/personal/blue-cash-everyday-credit-card/25201-10-0?introAprVariant=var-b"
    ],
    "officialUrl": "https://www.americanexpress.com/us/credit-cards/card/blue-cash-everyday/",
    "asOf": "2026-11-19 (terms state variable APRs accurate as of 11/19/26)"
  },
  {
    "id": "bofa-customized-cash-rewards",
    "institution": "Bank of America",
    "product": "Bank of America Customized Cash Rewards",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "17.74%–27.74% variable",
      "conditions": "After intro period, based on creditworthiness; varies with Prime Rate (index 7.0% as of 10/31/2026). Cash advance APR 20.74%–28.74% (direct deposit/check) or 29.49% (bank cash advances). Penalty APR up to 29.99%, applies indefinitely."
    },
    "category": "cash-back",
    "introApr": "0% intro APR for the first 15 billing cycles (statement closing dates) for purchases, and for balance transfers made within the first 60 days of account opening",
    "balanceTransferFee": "Intro fee of 3% of each transaction for transfers made within 60 days of account opening; after that, 5% of each transaction.",
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "3% of the U.S. dollar amount of each transaction made in a foreign currency",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "3% cash back in a choice category (gas and EV charging; online shopping incl. cable, internet, phone plans and streaming; dining; travel; drug stores and pharmacies; or home improvement and furnishings) plus a 3% first-year bonus (6% in year one); 2% at grocery stores and wholesale clubs; 3%/6% and 2% apply to the first $2,500 in combined choice-category and grocery/wholesale purchases each quarter, then 1%; 1% on all other purchases. Choice category can be changed once per calendar month.",
    "welcomeBonus": "$200 online cash rewards bonus after making at least $1,000 in purchases in the first 90 days of account opening",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Limit one bonus per new account; limited to customers opening a new account in response to this offer; does not apply to conversions of existing accounts. Applicant must be 18+ (21+ in Puerto Rico) and reside in the U.S. or listed territories.",
    "perks": [],
    "otherFees": [
      "Late payment: $30 first occurrence, $41 for subsequent occurrences within 6 billing cycles (up to $41); no late fee if balance is $100 or less",
      "Cash advance: 5% of each transaction",
      "Custom Pay Plan fee: up to 1.72% monthly"
    ],
    "restrictions": [
      "Bonus-rate purchases capped at $2,500 combined per quarter",
      "Balance transfers cannot pay any Bank of America account",
      "Bonus offer may not be available if you leave the page"
    ],
    "highlights": [
      "6% in a chosen category for the first year (3% after)",
      "0% intro APR for 15 billing cycles",
      "No annual fee"
    ],
    "sourceUrls": [
      "https://www.bankofamerica.com/credit-cards/products/cash-back-credit-card/",
      "https://www.bankofamerica.com/credit-cards/terms-and-conditions/?campaignid=4079537&productoffercode=8H&locale=en_US"
    ],
    "officialUrl": "https://www.bankofamerica.com/credit-cards/products/cash-back-credit-card/",
    "asOf": "2026-11-19 (checked; terms cite Prime index as of 10/31/2026)"
  },
  {
    "id": "discover-it-secured-cash-back",
    "institution": "Discover (a Capital One company)",
    "product": "Discover it Secured Cash Back Credit Card (formerly Discover it Secured)",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "Not stated",
      "conditions": "Purchase APR not shown on the official page; the 'Rates And Fees Information' section was empty in the fetched page"
    },
    "category": "secured",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": "Refundable deposit of $49, $99, or $200 based on creditworthiness; deposits must be at least $20 in whole-dollar increments, paid within 35 days of approval via electronic funds transfer from a bank account (no cash/checks). Maximum credit limit assigned at approval, $1,000 to $3,000 based on creditworthiness.",
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": null,
    "creditRequirement": "No credit score required to apply (Discover may use credit scores if available)",
    "rewards": "5% cash back on everyday purchases at different places each quarter up to the quarterly maximum when you activate; 1% cash back on all other purchases",
    "welcomeBonus": "Unlimited Cashback Match: dollar-for-dollar match of all cash back earned in the first year (first 365 days), new cardholders only; no purchase minimums",
    "graduation": "When you establish a positive track record, you earn your deposit back and upgrade to the Discover it Cash Back Credit Card; deposit returned and account unsecured. No review timeline stated.",
    "reportsToBureaus": "We report your credit standing to the three major credit bureaus",
    "eligibility": "Deposit must be funded from a bank account by electronic funds transfer within 35 days of approval",
    "perks": [],
    "otherFees": [],
    "restrictions": [
      "Deposit cannot be paid in cash, check, or money transfer services",
      "5% categories require quarterly activation and are capped at a quarterly maximum (amount not stated on page)"
    ],
    "highlights": [
      "$0 annual fee",
      "Rewards card that earns cash back while building credit",
      "First-year Cashback Match for new cardholders",
      "Path to the unsecured Discover it Cash Back card"
    ],
    "sourceUrls": [
      "https://www.discover.com/credit-cards/secured/"
    ],
    "officialUrl": "https://www.discover.com/credit-cards/secured/",
    "asOf": "2026-11-19 (checked)"
  },
  {
    "id": "capital-one-platinum-secured",
    "institution": "Capital One",
    "product": "Capital One Platinum Secured Credit Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "29.24% variable",
      "conditions": "Purchase APR as shown on product page"
    },
    "category": "secured",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$49, $99, or $200 minimum refundable deposit based on creditworthiness for an initial credit line of at least $200; deposits at least $20 in whole-dollar increments. Deposit more (within 35 days of approval and before activation) to raise the initial line, up to $1,000. Funded by electronic funds transfer from a bank account.",
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": "Rebuilding Credit (Capital One label); no credit score is required to apply",
    "rewards": null,
    "welcomeBonus": null,
    "graduation": "With responsible use you can earn your deposit back by moving up to an unsecured card; you may earn credit line increases based on payment history and creditworthiness with no additional deposit. Deposit also refunded when you close the account and pay the balance in full.",
    "reportsToBureaus": "Card status regularly reported to the three major credit bureaus",
    "eligibility": "Deposit due within 35 days of approval; account will not open if deposit is not made in time",
    "perks": [],
    "otherFees": [],
    "restrictions": [
      "Deposit must be paid via electronic funds transfer; cash and checks not accepted",
      "Deposit does not cover monthly minimum payments"
    ],
    "highlights": [
      "$0 annual fee",
      "Deposit as low as $49 for a $200+ line",
      "No foreign transaction fee",
      "Reports to all three major bureaus"
    ],
    "sourceUrls": [
      "https://www.capitalone.com/credit-cards/platinum-secured/",
      "https://www.capitalone.com/credit-cards/compare/"
    ],
    "officialUrl": "https://www.capitalone.com/credit-cards/platinum-secured/",
    "asOf": "2026-11-19 (checked)"
  },
  {
    "id": "capital-one-quicksilver-secured",
    "institution": "Capital One",
    "product": "Capital One Quicksilver Secured Cash Rewards Credit Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "29.24% variable",
      "conditions": "Purchase APR as shown on product page"
    },
    "category": "secured",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$200 minimum refundable deposit for an initial credit line of at least $200; deposit more before activation to raise the line up to a maximum assigned at approval ($1,000 to $3,000 based on creditworthiness). No interest paid on the deposit.",
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": "Fair (Capital One label)",
    "rewards": "Unlimited 1.5% cash back on every purchase",
    "welcomeBonus": null,
    "graduation": "With responsible use, such as on-time payments, you could earn back your deposit and upgrade to an unsecured Quicksilver card; deposit returned and account unsecured. Deposit also refunded on closing with balance paid in full.",
    "reportsToBureaus": "Card status regularly reported to the three major credit bureaus",
    "eligibility": "Check eligibility with no credit score impact; deposit can be paid all at once or over time via link in approval email/letter",
    "perks": [],
    "otherFees": [
      "No replacement card fee",
      "No authorized user fee"
    ],
    "restrictions": [
      "Statement credits cannot be used to meet minimum payments"
    ],
    "highlights": [
      "$0 annual fee",
      "1.5% cash back on every purchase",
      "No foreign transaction fee",
      "Upgrade path to unsecured Quicksilver"
    ],
    "sourceUrls": [
      "https://www.capitalone.com/credit-cards/quicksilver-secured/",
      "https://www.capitalone.com/credit-cards/compare/"
    ],
    "officialUrl": "https://www.capitalone.com/credit-cards/quicksilver-secured/",
    "asOf": "2026-11-19 (checked)"
  },
  {
    "id": "bank-of-america-customized-cash-rewards-secured",
    "institution": "Bank of America",
    "product": "Bank of America Customized Cash Rewards Secured Credit Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "27.49% variable",
      "conditions": "Standard purchase APR; no introductory APR on secured cards"
    },
    "category": "secured",
    "introApr": null,
    "balanceTransferFee": "5% of each transaction",
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": "Minimum $200, maximum $5,000 security deposit; maximum credit limit determined by deposit amount, income and ability to pay",
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "Choose one 3% category (gas & EV charging, online shopping incl. cable/internet/phone/streaming, dining, travel, drug stores & pharmacies, or home improvement & furnishings), boosted to 6% in the first year; automatic 2% at grocery stores and wholesale clubs; 1% on all other purchases. 6%/3% and 2% apply to the first $2,500 in combined choice-category/grocery/wholesale club purchases each quarter, then 1%.",
    "welcomeBonus": "None (secured cards not eligible for new account bonus; first-year 6% category bonus applies)",
    "graduation": "Bank of America periodically reviews the account and you may qualify to have your security deposit returned; not all customers will qualify",
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [],
    "otherFees": [],
    "restrictions": [
      "Quarterly $2,500 cap on 6%/3% and 2% combined"
    ],
    "highlights": [
      "$0 annual fee",
      "Category cash back on a secured card",
      "Deposit up to $5,000",
      "Periodic reviews for deposit return"
    ],
    "sourceUrls": [
      "https://www.bankofamerica.com/credit-cards/products/cash-back-secured-credit-card/"
    ],
    "officialUrl": "https://www.bankofamerica.com/credit-cards/products/cash-back-secured-credit-card/",
    "asOf": "2026-11-19 (checked)"
  },
  {
    "id": "chime-card-secured",
    "institution": "Chime (issued by Stride Bank, N.A. or The Bancorp Bank, N.A.)",
    "product": "Chime Card (Secured Chime Visa Credit Card; formerly Chime Credit Builder Secured Visa)",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "None (no interest)",
      "conditions": "Agreement describes it as a Secured Charge Card: balance due in full by the Payment Due Date, no interest rate or minimum payment"
    },
    "category": "secured",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": "No minimum security deposit; money moved into the Chime secured deposit account is held as collateral and is the amount you can spend. Initial credit limit is $0 per agreement.",
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None (per Stride Bank cardholder agreement)",
    "insurance": null,
    "access": null,
    "creditRequirement": "No credit check to apply",
    "rewards": "5% cash back for Chime Prime members, 2% for Chime Plus members, on up to $1,500 of eligible secured Chime Visa Credit Card purchases (as stated)",
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": "Chime reports activities, as applicable, to TransUnion, Experian and Equifax; utilization is not reported",
    "eligibility": "Must open/have a Chime Checking Account in good standing. Rewards tiers require qualifying direct deposits: Prime = $3,000+ in past 34 days; Plus = single $200+ or $400+ cumulative in past 34 days.",
    "perks": [],
    "otherFees": [
      "$2.50 per over-the-counter cash withdrawal and out-of-network ATM withdrawal (no fee at Allpoint ATMs)",
      "No late fee, but unpaid balance is a default; card paused if statement balance unpaid 24 days after due date"
    ],
    "restrictions": [
      "Requires Chime Checking Account",
      "Daily cash advance limit lesser of $1,015 or available amount",
      "Issuer (Stride or Bancorp) shown on back of card"
    ],
    "highlights": [
      "No annual fee or interest",
      "No credit check",
      "No minimum deposit",
      "Reports to all three bureaus"
    ],
    "sourceUrls": [
      "https://www.chime.com/credit-builder/",
      "https://www.chime.com/policies/stride/chime-card-agreement/"
    ],
    "officialUrl": "https://www.chime.com/credit-builder/",
    "asOf": "Agreement Rev. 02/2026; page checked 2026-11-19"
  },
  {
    "id": "us-bank-altitude-go-secured",
    "institution": "U.S. Bank",
    "product": "U.S. Bank Altitude Go Secured Visa Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "Not stated",
      "conditions": "Purchase APR not rendered on product page"
    },
    "category": "secured",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": "$0 (FAQ: no annual membership fee)",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": "Refundable security deposit of $300 to $5,000; credit limit $300 to $5,000",
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": null,
    "creditRequirement": "Designed for people looking to build or rebuild credit (no score stated)",
    "rewards": "4X points on dining, takeout and restaurant delivery on the first $2,000 each quarter; 2X at grocery stores, grocery delivery, gas/EV charging (excluding discount stores, supercenters, wholesale clubs) and streaming services; 1X on all other eligible purchases",
    "welcomeBonus": null,
    "graduation": "You may automatically graduate to the U.S. Bank Altitude Go Visa Signature Card; upon graduation the security deposit is returned",
    "reportsToBureaus": "Regularly report your card status to the three major credit bureaus",
    "eligibility": "U.S. residents only",
    "perks": [],
    "otherFees": [],
    "restrictions": [
      "4X capped at first $2,000 dining each quarter",
      "Account must be open and in good standing to earn/redeem rewards"
    ],
    "highlights": [
      "No annual fee",
      "Up to 4X points on dining",
      "Automatic graduation path",
      "Reports to three bureaus"
    ],
    "sourceUrls": [
      "https://www.usbank.com/credit-cards/altitude-go-secured-visa-credit-card.html",
      "https://www.usbank.com/credit-cards/secured-credit-cards.html"
    ],
    "officialUrl": "https://www.usbank.com/credit-cards/altitude-go-secured-visa-credit-card.html",
    "asOf": "2026-11-19 (checked)"
  },
  {
    "id": "us-bank-cash-plus-secured",
    "institution": "U.S. Bank",
    "product": "U.S. Bank Cash+ Secured Visa Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "Not stated",
      "conditions": "Purchase APR not rendered on product page"
    },
    "category": "secured",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": "Refundable security deposit of $300 to $5,000; deposit becomes credit limit",
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": null,
    "creditRequirement": "Designed for building or rebuilding credit (no score stated)",
    "rewards": "5% cash back on first $2,000 in combined eligible purchases each quarter in two categories you choose (then 1%); 5% on prepaid air, hotel and car booked in the Travel Center; 2% on one everyday category (grocery stores/delivery, restaurants, or gas/EV charging); 1% on all other eligible purchases. Categories must be chosen/activated each quarter.",
    "welcomeBonus": null,
    "graduation": "You may be able to automatically graduate to the U.S. Bank Cash+ Visa Signature Card; upon graduation the security deposit is returned",
    "reportsToBureaus": "Regularly report your card status to the three major credit bureaus",
    "eligibility": "U.S. residents only",
    "perks": [],
    "otherFees": [],
    "restrictions": [
      "Must choose categories each quarter or earn max 1%",
      "Cash rewards expire 36 months after the billing cycle earned"
    ],
    "highlights": [
      "Up to 5% cash back in chosen categories",
      "Automatic graduation path",
      "Reports to three bureaus"
    ],
    "sourceUrls": [
      "https://www.usbank.com/credit-cards/cash-plus-secured-visa-credit-card.html",
      "https://www.usbank.com/credit-cards/secured-credit-cards.html"
    ],
    "officialUrl": "https://www.usbank.com/credit-cards/cash-plus-secured-visa-credit-card.html",
    "asOf": "2026-11-19 (checked)"
  },
  {
    "id": "capital-one-platinum",
    "institution": "Capital One",
    "product": "Capital One Platinum Credit Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "29.24% variable",
      "conditions": "Purchase APR as shown on product page"
    },
    "category": "starter",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": "Fair Credit (Capital One label); no credit score is required to apply",
    "rewards": null,
    "welcomeBonus": null,
    "graduation": "Automatically considered for a higher credit line in as little as 6 months",
    "reportsToBureaus": null,
    "eligibility": "Check eligibility in as little as 90 seconds with no credit score impact",
    "perks": [],
    "otherFees": [],
    "restrictions": [],
    "highlights": [
      "$0 annual fee",
      "No foreign transaction fee",
      "Credit line review in as little as 6 months",
      "No security deposit"
    ],
    "sourceUrls": [
      "https://www.capitalone.com/credit-cards/platinum/",
      "https://www.capitalone.com/credit-cards/compare/"
    ],
    "officialUrl": "https://www.capitalone.com/credit-cards/platinum/",
    "asOf": "2026-11-19 (checked)"
  },
  {
    "id": "capital-one-savor-student",
    "institution": "Capital One",
    "product": "Capital One Savor Student Cash Rewards (Savor Rewards for Students)",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.74% - 28.74% variable",
      "conditions": "Based on creditworthiness"
    },
    "category": "student",
    "introApr": null,
    "balanceTransferFee": "Balance transfer fee applies (amount not stated on page)",
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": "Fair Credit (Capital One label); no credit score is required to apply",
    "rewards": "Unlimited 3% cash back at grocery stores, on dining, entertainment and popular streaming services; 1% on all other purchases",
    "welcomeBonus": "One-time $50 cash bonus after spending $100 on purchases within 3 months from account opening",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Student = currently enrolled or admitted and planning to enroll in the next three months",
    "perks": [],
    "otherFees": [],
    "restrictions": [],
    "highlights": [
      "$0 annual fee",
      "3% on dining, grocery, entertainment, streaming",
      "No foreign transaction fee",
      "$50 bonus"
    ],
    "sourceUrls": [
      "https://www.capitalone.com/credit-cards/savor-student/",
      "https://www.capitalone.com/credit-cards/students/"
    ],
    "officialUrl": "https://www.capitalone.com/credit-cards/savor-student/",
    "asOf": "2026-11-19 (checked)"
  },
  {
    "id": "capital-one-quicksilver-student",
    "institution": "Capital One",
    "product": "Capital One Quicksilver Student Cash Rewards (Quicksilver Rewards for Students)",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.74% - 28.74% variable",
      "conditions": "Based on creditworthiness"
    },
    "category": "student",
    "introApr": null,
    "balanceTransferFee": "Balance transfer fee applies (amount not stated on page)",
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": "Fair Credit (Capital One students page label)",
    "rewards": "Unlimited 1.5% cash back on every purchase; rewards don't expire for life of account",
    "welcomeBonus": "One-time $50 cash bonus after spending $100 on purchases within 3 months from account opening",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Student = currently enrolled, or admitted and planning to enroll in the next 3 months, at an accredited higher education institution",
    "perks": [],
    "otherFees": [],
    "restrictions": [
      "Statement credits cannot be used to meet minimum payments"
    ],
    "highlights": [
      "$0 annual fee",
      "Flat 1.5% cash back",
      "No foreign transaction fee",
      "$50 bonus"
    ],
    "sourceUrls": [
      "https://www.capitalone.com/credit-cards/quicksilver-student/",
      "https://www.capitalone.com/credit-cards/students/"
    ],
    "officialUrl": "https://www.capitalone.com/credit-cards/quicksilver-student/",
    "asOf": "2026-11-19 (checked)"
  },
  {
    "id": "discover-it-student-cash-back",
    "institution": "Discover (a Capital One company)",
    "product": "Discover it Student Cash Back",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "16.74% - 25.74% variable",
      "conditions": "After intro period"
    },
    "category": "student",
    "introApr": "0% intro APR for 6 months on purchases",
    "balanceTransferFee": "No fee at the standard transfer APR (16.74% - 25.74% variable); 5% fee for transfers at a promotional APR Discover may offer",
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": null,
    "creditRequirement": "No credit score required to apply (Discover may use scores if available)",
    "rewards": "5% cash back on everyday purchases at different places each quarter (activation/quarterly max); 1% on all other purchases",
    "welcomeBonus": "Unlimited Cashback Match: dollar-for-dollar match of all cash back earned in the first year, new cardholders only",
    "graduation": null,
    "reportsToBureaus": "Discover reports your credit card account activity to the three major credit bureaus",
    "eligibility": "At least 18 and meet income requirements; applicants typically need proof of enrollment",
    "perks": [],
    "otherFees": [
      "Cash advance APR 28.74% variable",
      "Cash advance fee: $10 or 5% of each advance, whichever is greater"
    ],
    "restrictions": [
      "Cashback Match may not be available in the future"
    ],
    "highlights": [
      "$0 annual fee",
      "0% intro APR for 6 months on purchases",
      "First-year Cashback Match",
      "No credit score required"
    ],
    "sourceUrls": [
      "https://www.discover.com/credit-cards/student/"
    ],
    "officialUrl": "https://www.discover.com/credit-cards/student/",
    "asOf": "2026-11-19 (checked)"
  },
  {
    "id": "bank-of-america-customized-cash-rewards-students",
    "institution": "Bank of America",
    "product": "Bank of America Customized Cash Rewards Credit Card for Students",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "17.49% - 27.49% variable",
      "conditions": "Standard APR after intro period"
    },
    "category": "student",
    "introApr": "0% intro APR for first 15 billing cycles on purchases and on balance transfers made within the first 60 days",
    "balanceTransferFee": "3% intro fee for first 60 days, then 5%",
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "6% in chosen category first year (3% after), 2% at grocery stores and wholesale clubs, 1% on other purchases; 6%/3% and 2% on first $2,500 combined each quarter, then 1%",
    "welcomeBonus": "$200 online cash rewards bonus after at least $1,000 in purchases in the first 90 days",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Marketed to students; specific requirements in Terms and Conditions (not retrieved)",
    "perks": [],
    "otherFees": [],
    "restrictions": [
      "Quarterly $2,500 cap on bonus categories"
    ],
    "highlights": [
      "$0 annual fee",
      "0% intro APR for 15 billing cycles",
      "$200 bonus",
      "Choice of 3% category"
    ],
    "sourceUrls": [
      "https://www.bankofamerica.com/credit-cards/products/student-cash-back-credit-card/",
      "https://www.bankofamerica.com/credit-cards/student-credit-cards/"
    ],
    "officialUrl": "https://www.bankofamerica.com/credit-cards/products/student-cash-back-credit-card/",
    "asOf": "2026-11-19 (checked)"
  },
  {
    "id": "chase-sapphire-preferred",
    "institution": "Chase",
    "product": "Chase Sapphire Preferred Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.49%–27.74% variable",
      "conditions": "Purchase and balance transfer APR, based on creditworthiness; cash advance APR 28.74%; penalty APR up to 29.99%. Prime rate 7.00% as of 9/22/2026."
    },
    "category": "travel",
    "introApr": null,
    "balanceTransferFee": "Either $5 or 5% of the amount of each transfer, whichever is greater",
    "annualFee": "$95",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "Chase Ultimate Rewards points: 5x on Chase Travel purchases; 3x on dining; 3x on gas stations, EV charging and vacation homes at top brands; 3x on top streaming services and online grocery (exclusions apply); 2x on all other travel; 1x on all other purchases.",
    "welcomeBonus": "75,000 points after $5,000 in purchases in the first 3 months from account opening",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Card is unavailable if you currently have this card open. The new cardmember bonus may not be available if you previously held this card or received a new cardmember bonus for this card. Chase may also consider the number of cards you have opened and closed.",
    "perks": [
      "$100 annual Chase Travel hotel credit (hotel purchases through Chase Travel)",
      "Global Entry, TSA PreCheck or NEXUS application fee credit up to $120 once every four years",
      "Complimentary DoorDash DashPass (stated value $120 for 12 months) plus $10 monthly DoorDash promo",
      "Complimentary Apple TV for a year (stated value $180; activate by 12/31/2026)"
    ],
    "otherFees": [
      "Late payment fee up to $40",
      "Returned payment fee up to $40",
      "Cash advance fee: either $10 or 5% of each transaction, whichever is greater"
    ],
    "restrictions": [
      "5x travel rate applies only to bookings through Chase Travel",
      "Hotel credit only for hotel purchases made through Chase Travel",
      "Several partner perks (Apple TV, DashPass, Lyft, Peloton) are time-limited promotions with activation deadlines"
    ],
    "highlights": [
      "$95 annual fee with no foreign transaction fees",
      "Points transfer to 14 named airline and hotel partners (incl. United, Southwest, Air Canada Aeroplan, World of Hyatt, Marriott Bonvoy)",
      "3x on dining, gas/EV charging, streaming and online grocery"
    ],
    "sourceUrls": [
      "https://creditcards.chase.com/rewards-credit-cards/sapphire/preferred",
      "https://sites.chase.com/services/creatives/pricingandterms.html/content/dam/pricingandterms/LGC65358.html"
    ],
    "officialUrl": "https://creditcards.chase.com/rewards-credit-cards/sapphire/preferred",
    "asOf": "Pricing & terms accurate as of 9/22/2026; card page checked 2026-11-19"
  },
  {
    "id": "chase-sapphire-reserve",
    "institution": "Chase",
    "product": "Chase Sapphire Reserve",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.74%–28.24% variable",
      "conditions": "Purchase and balance transfer APR, based on creditworthiness; cash advance APR 28.74%; penalty APR up to 29.99%."
    },
    "category": "travel",
    "introApr": null,
    "balanceTransferFee": "Either $5 or 5% of the amount of each transfer, whichever is greater",
    "annualFee": "$795",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "Chase Ultimate Rewards points: 8x on all purchases through Chase Travel (including The Edit); 4x on flights booked direct; 4x on hotels booked direct; 3x on dining worldwide; 1x on all other purchases.",
    "welcomeBonus": "100,000 points after $6,000 in purchases in the first 3 months from account opening (Chase states this is a $2,000 value for select flights and hotels through Chase Travel)",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Card is unavailable if you currently have this card open. The new cardmember bonus may not be available if you previously held this card or received a new cardmember bonus for this card. Chase may also consider the number of cards you have opened and closed.",
    "perks": [
      "$300 annual travel credit",
      "Up to $500 in credits for prepaid stays with The Edit ($250 per prepaid booking)",
      "$300 dining credit (OpenTable / Sapphire Reserve Exclusive Tables), $300 StubHub credits, $120 Lyft credits, $120 Peloton credits, $324 Apple TV+/Apple Music value, $120 DashPass",
      "Lounge access: Priority Pass and Chase Sapphire Lounges (stated $850+ value); Global Entry/TSA PreCheck/NEXUS credit up to $120 every four years"
    ],
    "otherFees": [
      "$195 annual fee for each authorized user",
      "Late payment fee up to $40",
      "Returned payment fee up to $40",
      "Cash advance fee: either $10 or 5% of each transaction, whichever is greater"
    ],
    "restrictions": [
      "8x rate only on purchases through Chase Travel",
      "The Edit credit applies only to prepaid bookings ($250 per booking)",
      "Many credits are partner-specific and require activation; some (e.g., IHG Platinum status) run through 12/31/2027",
      "Additional status and credits require $75,000 annual spend"
    ],
    "highlights": [
      "Chase states $3,000+ in annual value from travel and lifestyle benefits",
      "8x on Chase Travel and 4x on flights/hotels booked direct",
      "Points transfer to airline and hotel loyalty programs",
      "No foreign transaction fees"
    ],
    "sourceUrls": [
      "https://creditcards.chase.com/rewards-credit-cards/sapphire/reserve",
      "https://sites.chase.com/services/creatives/pricingandterms.html/content/dam/pricingandterms/LGC64842.html"
    ],
    "officialUrl": "https://creditcards.chase.com/rewards-credit-cards/sapphire/reserve",
    "asOf": "Pricing & terms accurate as of 9/22/2026; card page checked 2026-11-19"
  },
  {
    "id": "capital-one-venture",
    "institution": "Capital One",
    "product": "Capital One Venture Rewards",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.74%, 24.74% or 28.74% variable",
      "conditions": "Purchase and transfer APR based on creditworthiness (Prime + 12.74%, 17.74% or 21.74%); cash advance APR 28.74%."
    },
    "category": "travel",
    "introApr": null,
    "balanceTransferFee": "None for balances transferred at the Transfer APR; 4% of each transferred balance posting at a promotional APR Capital One may offer",
    "annualFee": "$95",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": "Excellent credit (as labeled by Capital One)",
    "rewards": "Capital One miles: unlimited 2X miles on every purchase; 5X miles on hotels, vacation rentals and rental cars booked through Capital One Travel; 5X miles on Capital One Entertainment purchases.",
    "welcomeBonus": "Limited-time: 75,000 bonus miles after $4,000 in purchases within the first 3 months from account opening, plus $300 to use on hotel and vacation rental bookings through Capital One Travel in the first cardholder year",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Not eligible for the bonus if you have received a new cardmember bonus for the Capital One Venture card or the Capital One Venture X card in the past 48 months. Offer may not be available if you navigate away from the page.",
    "perks": [
      "$300 Capital One Travel credit for hotel/vacation rental bookings in first cardholder year (part of the limited-time offer)",
      "$50 experience credit per Lifestyle Collection stay",
      "Up to $120 credit for Global Entry or TSA PreCheck",
      "Hertz Five Star status"
    ],
    "otherFees": [
      "Late payment penalty fee up to $40",
      "Cash advance fee: either $5 or 5% of each cash advance, whichever is greater"
    ],
    "restrictions": [
      "5X rate only on Capital One Travel bookings (hotels, vacation rentals, rental cars) and Capital One Entertainment",
      "$300 travel credit only in first cardholder year and only for Capital One Travel hotel/vacation rental bookings"
    ],
    "highlights": [
      "Flat 2X miles on every purchase",
      "Miles transfer to 15+ travel loyalty programs",
      "No foreign transaction fees",
      "Miles don't expire for the life of the account"
    ],
    "sourceUrls": [
      "https://www.capitalone.com/credit-cards/venture/",
      "Capital One Application Terms ('Important disclosures' modal on https://www.capitalone.com/credit-cards/venture/)"
    ],
    "officialUrl": "https://www.capitalone.com/credit-cards/venture/",
    "asOf": "checked 2026-11-19"
  },
  {
    "id": "capital-one-venture-x",
    "institution": "Capital One",
    "product": "Capital One Venture X Rewards",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.74%, 24.74% or 28.74% variable",
      "conditions": "Purchase and transfer APR based on creditworthiness; cash advance APR 28.74%."
    },
    "category": "travel",
    "introApr": null,
    "balanceTransferFee": "None for balances transferred at the Transfer APR; 4% of each transferred balance posting at a promotional APR Capital One may offer",
    "annualFee": "$395",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": "Excellent credit (as labeled by Capital One)",
    "rewards": "Capital One miles: 10X on hotels and rental cars booked through Capital One Travel; 5X on flights and vacation rentals booked through Capital One Travel; 5X on Capital One Entertainment purchases; 2X on all other purchases.",
    "welcomeBonus": "75,000 bonus miles after $4,000 in purchases within the first 3 months from account opening",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Existing or previous cardmembers are not eligible for this product if they have received a new cardmember bonus for this product in the past 48 months. Offer may not be available if you navigate away from the page.",
    "perks": [
      "$300 annual Capital One Travel credit (hotels, flights, vacation rentals and more via Capital One Travel)",
      "10,000 bonus miles every year starting at first anniversary (stated as equal to $100 toward travel)",
      "Up to $120 Global Entry or TSA PreCheck credit",
      "Capital One Lounges and 1,300+ Priority Pass lounges (enrollment required); Premier/Lifestyle Collection experience credits ($100/$50)"
    ],
    "otherFees": [
      "Late payment penalty fee up to $40",
      "Cash advance fee: either $5 or 5% of each cash advance, whichever is greater"
    ],
    "restrictions": [
      "$300 travel credit only for purchases through Capital One Travel; expires each account anniversary",
      "Lounge access depends on space availability; page states lounge access applies to primary cardholders",
      "Enhanced 10X/5X rates only on Capital One Travel bookings"
    ],
    "highlights": [
      "$300 travel credit plus 10,000 anniversary miles can offset much of the $395 fee",
      "Miles transfer to 15+ travel loyalty programs",
      "Lounge access including Priority Pass",
      "2X miles on everyday purchases"
    ],
    "sourceUrls": [
      "https://www.capitalone.com/credit-cards/venture-x/",
      "Capital One Application Terms ('View important rates and disclosures' modal on https://www.capitalone.com/credit-cards/venture-x/)"
    ],
    "officialUrl": "https://www.capitalone.com/credit-cards/venture-x/",
    "asOf": "checked 2026-11-19"
  },
  {
    "id": "capital-one-ventureone",
    "institution": "Capital One",
    "product": "Capital One VentureOne Rewards",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.74%, 24.74% or 28.74% variable",
      "conditions": "After intro period; based on creditworthiness; cash advance APR 28.74%."
    },
    "category": "travel",
    "introApr": "0% intro APR for the first 15 months on purchases and balance transfers",
    "balanceTransferFee": "Intro fee of 3% on balances transferred during the first 15 months; after that, 4% on balances posting at a promotional APR; none at the Purchase APR after the first 15 months",
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": "Excellent credit (as labeled by Capital One)",
    "rewards": "Capital One miles: unlimited 1.25X miles on every purchase; 5X miles on hotels, vacation rentals and rental cars booked through Capital One Travel; 5X miles on Capital One Entertainment purchases.",
    "welcomeBonus": "20,000 bonus miles after spending $500 on purchases within the first 3 months of account opening",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Not eligible for this product if you have received a new cardmember bonus for the Capital One VentureOne, Venture, or Venture X card in the past 48 months.",
    "perks": [
      "No annual fee",
      "No foreign transaction fees",
      "Miles don't expire for the life of the account"
    ],
    "otherFees": [
      "Late payment penalty fee up to $40",
      "Cash advance fee: either $5 or 5% of each cash advance, whichever is greater"
    ],
    "restrictions": [
      "5X rate only on Capital One Travel bookings and Capital One Entertainment",
      "Travel-purchase reimbursements must be redeemed within 90 days of the purchase posting"
    ],
    "highlights": [
      "$0 annual fee with no foreign transaction fees",
      "0% intro APR for 15 months on purchases and balance transfers",
      "Low $500 spend requirement for bonus"
    ],
    "sourceUrls": [
      "https://www.capitalone.com/credit-cards/ventureone/",
      "Capital One Application Terms (disclosure modal on https://www.capitalone.com/credit-cards/ventureone/)"
    ],
    "officialUrl": "https://www.capitalone.com/credit-cards/ventureone/",
    "asOf": "checked 2026-11-19"
  },
  {
    "id": "amex-gold",
    "institution": "American Express",
    "product": "American Express Gold Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.74% to 28.74% variable (Pay Over Time APR)",
      "conditions": "Charge card with Pay Over Time feature; APR based on creditworthiness; cash advance APR 28.99%; penalty APR 29.99%. Plan fee up to 1.33% monthly for Plan It purchases."
    },
    "category": "travel",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": "$325",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "Membership Rewards points: 4X at restaurants worldwide (up to $50,000 per calendar year, then 1X); 4X at U.S. supermarkets (up to $25,000 per calendar year, then 1X); 5X on prepaid hotels booked through AmexTravel.com or Amex Travel App; 3X on flights booked directly with airlines or via AmexTravel.com; 2X on prepaid car rentals via AmexTravel.com and cruises booked through AmexTravel.com; 1X on other eligible purchases.",
    "welcomeBonus": "Personalized: 'as high as' 100,000 Membership Rewards points after $8,000 in purchases within the first 6 months of Card Membership; welcome offers vary and you find out your offer amount after applying",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "You may not be eligible for a welcome offer if you have or have had this Card, the Premier Rewards Gold Card, the Platinum Card, the Platinum Card Exclusively for Charles Schwab or Morgan Stanley, or previous versions of these Cards. Also may not be eligible based on history with balance transfers, history as an Amex Card Member, number of cards opened and closed, and other factors.",
    "perks": [
      "$120 Dining Credit (up to $10 monthly at Grubhub, Five Guys, The Cheesecake Factory, Buffalo Wild Wings, Wonder; enrollment required)",
      "$120 Uber Cash ($10 monthly, U.S.)",
      "Up to $100 Resy credit per calendar year ($50 semi-annually; enrollment required)",
      "Up to $84 Dunkin' credit ($7 monthly; enrollment required)"
    ],
    "otherFees": [
      "Additional Cards: $0 for first 5; $35 each for the sixth or more",
      "Late payment fee up to $40",
      "Returned payment fee up to $40",
      "Cash advance fee: either $10 or 5% of each cash advance, whichever is greater"
    ],
    "restrictions": [
      "4X dining capped at $50K/yr and 4X supermarket capped at $25K/yr",
      "Monthly credits are use-it-or-lose-it and require enrollment for several",
      "Welcome offer amount not known until after applying"
    ],
    "highlights": [
      "4X on restaurants and U.S. supermarkets",
      "No foreign transaction fees",
      "Membership Rewards points transfer to 20 airline and hotel partners (per Amex page)"
    ],
    "sourceUrls": [
      "https://www.americanexpress.com/us/credit-cards/card/gold-card/",
      "https://www.americanexpress.com/en-us/credit-cards/apply/terms/personal/gold-card/25330-10-0/#FeeTable"
    ],
    "officialUrl": "https://www.americanexpress.com/us/credit-cards/card/gold-card/",
    "asOf": "checked 2026-11-19"
  },
  {
    "id": "amex-platinum",
    "institution": "American Express",
    "product": "The Platinum Card from American Express",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.74% to 28.74% variable (Pay Over Time APR)",
      "conditions": "Charge card with Pay Over Time feature; APR based on creditworthiness; cash advance APR 28.99%; penalty APR 29.99%."
    },
    "category": "travel",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": "$895",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "Membership Rewards points: 5X on flights booked directly with airlines or through American Express Travel (up to $500,000 per calendar year); 5X on prepaid hotels booked on American Express Travel; 1X on other purchases.",
    "welcomeBonus": "Personalized: 'as high as' 175,000 Membership Rewards points after $12,000 in purchases within the first 6 months of Card Membership; welcome offers vary and you find out your offer amount after applying",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "You may not be eligible for a welcome offer if you have or have had this Card, the Platinum Card Exclusively for Charles Schwab, the Platinum Card Exclusively for Morgan Stanley, or previous versions of these Cards. Also may not be eligible based on history with balance transfers, history as an Amex Card Member, number of cards opened and closed, and other factors.",
    "perks": [
      "$600 Hotel Credit (up to $300 semi-annually on prepaid Fine Hotels + Resorts or The Hotel Collection bookings via Amex Travel; FHR requires 2-night minimum from 1/1/2027)",
      "$200 Uber Cash ($15 monthly + $20 in December) and $120 Uber One credit",
      "$200 Airline Fee Credit (one selected airline); $219 CLEAR+ credit; $400 Resy credit ($100 quarterly); $300 Digital Entertainment credit ($25 monthly); $300 lululemon credit; $155 Walmart+ credit; $200 Oura Ring credit",
      "Global Lounge Collection: 1,550+ lounges incl. Centurion, Priority Pass, 10 Delta Sky Club visits (stated $850+ annual value)"
    ],
    "otherFees": [
      "Additional Platinum Card: $195 annual fee each; no annual fee for Companion Platinum Cards",
      "Late payment fee up to $40",
      "Returned payment fee up to $40",
      "Cash advance fee: either $10 or 5% of each cash advance, whichever is greater"
    ],
    "restrictions": [
      "Most credits are monthly/quarterly/semi-annual, merchant-specific, and many require enrollment",
      "5X flights capped at $500,000 per calendar year",
      "Welcome offer amount not known until after applying"
    ],
    "highlights": [
      "Amex states $3,500+ in annual value",
      "Largest lounge network claim: 1,550+ lounges (as of 08/2026)",
      "5X on flights and prepaid Amex Travel hotels",
      "No foreign transaction fees"
    ],
    "sourceUrls": [
      "https://www.americanexpress.com/us/credit-cards/card/platinum/",
      "https://www.americanexpress.com/en-us/credit-cards/apply/terms/personal/platinum-card/25330-10-0/#FeeTable"
    ],
    "officialUrl": "https://www.americanexpress.com/us/credit-cards/card/platinum/",
    "asOf": "checked 2026-11-19"
  },
  {
    "id": "citi-strata-premier",
    "institution": "Citi",
    "product": "Citi Strata Premier Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "20.24%–28.24% variable",
      "conditions": "Purchases and balance transfers, based on creditworthiness; cash advance APR 29.49%; penalty APR up to 29.99%; minimum interest charge $0.50."
    },
    "category": "travel",
    "introApr": null,
    "balanceTransferFee": "Either $5 or 5% of the amount of each transfer, whichever is greater",
    "annualFee": "$95",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "Citi ThankYou points: 10x on hotels, car rentals and attractions booked on cititravel.com; 3x on air travel and other hotel purchases; 3x at restaurants; 3x at supermarkets; 3x at gas and EV charging stations; 1x on all other purchases.",
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "New account bonus offer is not available if you currently have or previously had a Citi Strata Premier or Citi Premier account. You also may not be eligible based on your history of opening, closing and using credit cards.",
    "perks": [
      "$100 Annual Hotel Benefit: once per calendar year, $100 off a single hotel stay of $500+ (excl. taxes/fees) booked through cititravel.com",
      "Travel protections (trip cancellation/interruption, trip delay, lost/damaged luggage, car rental coverage)",
      "No authorized user fee"
    ],
    "otherFees": [
      "Cash advance fee: either $10 or 5% of each cash advance, whichever is greater",
      "No authorized user fee"
    ],
    "restrictions": [
      "10x only on cititravel.com bookings",
      "Hotel benefit requires a single stay of $500+ booked via Citi Travel"
    ],
    "highlights": [
      "$95 annual fee with 3x on air, hotels, dining, supermarkets and gas/EV",
      "Points transfer to airline/hotel partners incl. American Airlines, JetBlue, Virgin Atlantic, Cathay, EVA Air, Choice",
      "No foreign transaction fees"
    ],
    "sourceUrls": [
      "https://www.citi.com/credit-cards/citi-strata-premier-credit-card",
      "https://www.citi.com/credit-cards/citi-strata-premier-credit-card/additional-information"
    ],
    "officialUrl": "https://www.citi.com/credit-cards/citi-strata-premier-credit-card",
    "asOf": "checked 2026-11-19"
  },
  {
    "id": "bofa-travel-rewards",
    "institution": "Bank of America",
    "product": "Bank of America Travel Rewards credit card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "17.74% to 27.74% variable",
      "conditions": "After intro period; based on creditworthiness. Cash advance APR 20.74% to 28.74%."
    },
    "category": "travel",
    "introApr": "0% intro APR for the first 15 billing cycles (statement closing dates) on purchases and on balance transfers made within 60 days of account opening",
    "balanceTransferFee": "3% intro fee for transfers within the first 60 days; 5% after",
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "Unlimited 1.5 points per $1 on all purchases; points redeemable as statement credit toward travel and dining purchases (1 point = $0.01); points don't expire while account is open.",
    "welcomeBonus": "25,000 online bonus points after at least $1,000 in purchases in the first 90 days of account opening (redeemable for a $250 statement credit toward travel and dining)",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Online offer; may not be available elsewhere if you leave the page. BofA Rewards bonus subject to program eligibility and enrollment.",
    "perks": [
      "BofA Rewards program: rewards bonus on every credit card purchase for eligible Bank of America customers",
      "No annual fee and no foreign transaction fees",
      "No blackout dates on travel redemptions"
    ],
    "otherFees": [
      "Late payment fee up to $41",
      "Cash advance fee: 5% of each transaction"
    ],
    "restrictions": [
      "Travel/dining statement-credit redemptions cover qualifying purchases within the prior 12 months (most recent 2,500)",
      "Intro BT APR applies only to transfers made within 60 days"
    ],
    "highlights": [
      "$0 annual fee, no foreign transaction fees",
      "0% intro APR for 15 billing cycles",
      "Flat 1.5 points per $1"
    ],
    "sourceUrls": [
      "https://www.bankofamerica.com/credit-cards/products/travel-rewards-credit-card/",
      "https://www.bankofamerica.com/credit-cards/terms-and-conditions/?campaignid=4079333&productoffercode=75&locale=en_US"
    ],
    "officialUrl": "https://www.bankofamerica.com/credit-cards/products/travel-rewards-credit-card/",
    "asOf": "checked 2026-11-19"
  },
  {
    "id": "wells-fargo-autograph",
    "institution": "Wells Fargo",
    "product": "Wells Fargo Autograph Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.74%, 24.74% or 28.74% variable",
      "conditions": "After 12-month intro period on purchases."
    },
    "category": "travel",
    "introApr": "0% intro APR for 12 months from account opening on purchases",
    "balanceTransferFee": null,
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "Wells Fargo Rewards points: 3X on restaurants, travel, gas & transit, popular streaming services and phone plans; 1X on other purchases; no limit on points.",
    "welcomeBonus": "20,000 bonus points after $1,000 in net purchases within the first 3 months (Wells Fargo values this at $200 cash redemption)",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "May not qualify for the bonus or intro APR if you opened a Wells Fargo consumer credit card in the last 4 months, or have/opened this card product within the last 48 months (even if closed with $0 balance).",
    "perks": [
      "Cell phone protection up to $600 per claim ($25 deductible, max 2 claims per 12 months) when bill paid with the card",
      "Visa Signature Concierge and Visa Signature Luxury Hotel Collection",
      "Points can be transferred to select travel loyalty programs"
    ],
    "otherFees": [],
    "restrictions": [
      "Bonus excludes cash-like transactions, balance transfers, fees/interest and gambling",
      "Points valued at $0.01 each for cash redemption"
    ],
    "highlights": [
      "$0 annual fee with 3X across six everyday categories",
      "No foreign transaction fees",
      "Cell phone protection up to $600"
    ],
    "sourceUrls": [
      "https://creditcards.wellsfargo.com/autograph-visa-credit-card/"
    ],
    "officialUrl": "https://creditcards.wellsfargo.com/autograph-visa-credit-card/",
    "asOf": "checked 2026-11-19"
  }
];

export const productById = (id: string) => products.find((p) => p.id === id);
