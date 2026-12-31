/**
 * Real bank accounts and credit cards, with terms copied from each
 * institution's official pages (see sourceUrls / asOf). Generated — do not
 * hand-edit. Update data/product-research/*.json and run:
 *   python3 scripts/generate-products.py data/product-research src/data/products.generated.ts
 */
import type { FinancialProduct } from "@/data/product-types";

export const PRODUCTS_CHECKED = "December 2026";

export const products: FinancialProduct[] = [
  {
    "id": "chase-total-checking",
    "brand": "Chase",
    "institution": "Chase",
    "product": "Chase Total Checking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "none",
      "conditions": "Fee schedule states the account does not earn interest"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rewards": "New-customer offer: $400 bonus after opening a new Total Checking account and receiving direct deposits totaling $1,000+ within 90 days of coupon enrollment (paycheck, pension or government benefits; Zelle, mobile/branch deposits, transfers, tax refunds etc. excluded). Not available to existing Chase checking customers or those with accounts closed within 90 days or closed with a negative balance in the last 3 years; one new-checking bonus every two years. Paid within 15 days. Offer expires 01/27/2027.",
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Account subject to approval.",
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
    "rateTable": [],
    "officialUrl": "https://www.chase.com/personal/checking/total-checking",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "bank-of-america-advantage-plus-banking",
    "brand": "Bank of America",
    "institution": "Bank of America",
    "product": "Bank of America Advantage Plus Banking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "none",
      "conditions": "Non-interest bearing account"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://www.bankofamerica.com/deposits/checking/advantage-banking/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "bank-of-america-advantage-safebalance-banking",
    "brand": "Bank of America",
    "institution": "Bank of America",
    "product": "Bank of America Advantage SafeBalance Banking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "none",
      "conditions": "Non-interest bearing account"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://www.bankofamerica.com/deposits/checking/advantage-banking/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "wells-fargo-everyday-checking",
    "brand": "Wells Fargo",
    "institution": "Wells Fargo",
    "product": "Wells Fargo Everyday Checking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "none",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://www.wellsfargo.com/checking/everyday/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "wells-fargo-clear-access-banking",
    "brand": "Wells Fargo",
    "institution": "Wells Fargo",
    "product": "Wells Fargo Clear Access Banking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "none",
      "conditions": "No interest stated"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
      "https://www.wellsfargo.com/help/checking-savings/open-close-account-faqs/",
      "https://www.wellsfargo.com/checking/clear-access-banking/clear-access-monthly-service-fee/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.wellsfargo.com/checking/clear-access-banking/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for 17-year-olds opening an account on their own",
      "why": "Wells Fargo Clear Access Banking can be opened from age 13, and 17-year-olds can open it without a parent. The $5 monthly fee is waived while the primary owner is 13 to 24, and there are no overdraft fees: transactions without enough money are declined.",
      "goodFor": "Teens near a Wells Fargo branch who want a checkless debit account with no overdraft fees that keeps working into college.",
      "watchOut": "Under 18 must open it in a branch, and teens 13 to 16 need an adult co-owner. It has no checks and pays no interest, and the $5 fee applies from age 25 unless you meet another waiver."
    }
  },
  {
    "id": "citi-regular-checking",
    "brand": "Citi",
    "institution": "Citi",
    "product": "Citi Regular Checking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "none",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://www.citi.com/banking/checking-account",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "citi-access-checking",
    "brand": "Citi",
    "institution": "Citi",
    "product": "Citi Access Checking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "none",
      "conditions": "No checking interest stated"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://www.citi.com/banking/access-checking",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "us-bank-smartly-checking",
    "brand": "U.S. Bank",
    "institution": "U.S. Bank",
    "product": "U.S. Bank Smartly Checking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "0.001%-0.005%",
      "conditions": "Variable; product page shows 0.001% APY on $0-$24,999.99 and 0.005% APY on $25,000+, rates stated 'effective as of 11/24/2025'"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rewards": "Up to $450 new-checking bonus: open between November 12 and December 30, 2026 with $25+ opening deposit within 60 days, enroll in the U.S. Bank Mobile App or online banking within 90 days, and within 90 days of opening receive at least two direct deposits totaling $2,000-$4,999.99 ($250), $5,000-$7,999.99 ($350) or $8,000+ ($450); paid within 30 days. Not available to existing U.S. Bank consumer checking customers or those who had one in the last 12 months; not combinable; may not be available outside the U.S. Bank footprint.",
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
      "Bonus offer ends December 30, 2026"
    ],
    "highlights": [
      "$50 overdraft cushion plus same-day fee forgiveness",
      "Many fee-waiver routes including age-based waivers",
      "Tiered Smart Rewards ATM benefits"
    ],
    "sourceUrls": [
      "https://www.usbank.com/bank-accounts/checking-accounts/bank-smartly-checking.html",
      "https://www.usbank.com/content/dam/usbank/en/documents/pdfs/disclosures/consumer-pricing-information.pdf",
      "https://www.usbank.com/splash/checking/2026-all-market-checking-offer.html"
    ],
    "rateTable": [],
    "officialUrl": "https://www.usbank.com/bank-accounts/checking-accounts/bank-smartly-checking.html",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": null
  },
  {
    "id": "pnc-virtual-wallet",
    "brand": "PNC",
    "institution": "PNC Bank",
    "product": "PNC Virtual Wallet (Spend account)",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "none",
      "conditions": "Spend balance does not earn interest; optional Reserve and Growth accounts earn interest (rates by phone)"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://www.pnc.com/en/personal-banking/banking/checking/virtual-wallet.html",
    "asOf": "2026-12-15 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "capital-one-360-checking",
    "brand": "Capital One",
    "institution": "Capital One",
    "product": "Capital One 360 Checking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "0.10%",
      "conditions": "Variable; same rate for all balance tiers ($0 to $100,000+); effective as of 11/19/2026 per rendered product page"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
      "https://www.capitalone.com/bank/disclosures/checking-accounts/online-checking-account/",
      "https://www.capitalone.com/updates/discover/checking/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.capitalone.com/bank/checking-accounts/online-checking-account/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "ally-spending-account",
    "brand": "Ally",
    "institution": "Ally Bank",
    "product": "Ally Bank Spending Account",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "0.10%-0.25%",
      "conditions": "Variable; 0.10% APY on balances under $15,000, 0.25% APY on $15,000+; as of 11/18/26"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://www.ally.com/bank/interest-checking-account/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "schwab-bank-investor-checking",
    "brand": "Charles Schwab",
    "institution": "Charles Schwab Bank",
    "product": "Schwab Bank Investor Checking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "0.01%",
      "conditions": "Variable; 0.01% APY shown on Schwab cash-investments page, accurate as of 11/19/2026 with $0.01 minimum balance"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://www.schwab.com/checking",
    "asOf": "Pricing Guide dated January 2026; APY as of 11/19/2026",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "sofi-checking",
    "brand": "SoFi",
    "institution": "SoFi Bank",
    "product": "SoFi Checking (SoFi Checking and Savings)",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "0.50%",
      "conditions": "Variable; on checking balances, no minimum balance; rates current as of 10/20/26"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://www.sofi.com/banking/checking-account/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "ally-online-savings",
    "brand": "Ally",
    "institution": "Ally Bank",
    "product": "Online Savings Account",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "3.35%",
      "conditions": "Same APY on all balance tiers (under $5,000; $5,000-$24,999.99; $25,000+). Variable; may change after opening. Interest compounded daily."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "insurance": "Ally Bank, Member FDIC",
    "access": "Online/mobile only, no branches. Deposits via online transfer, mobile check deposit, direct deposit, wire, mailed check. No cash deposits to savings (cash deposits only to Ally Spending Account via Walmart). 24/7 customer support.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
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
    "rateTable": [],
    "officialUrl": "https://www.ally.com/bank/online-savings-account/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": null
  },
  {
    "id": "marcus-online-savings",
    "brand": "Marcus",
    "institution": "Goldman Sachs Bank USA (Marcus by Goldman Sachs)",
    "product": "Online Savings Account (High-Yield Savings)",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "3.75%",
      "conditions": "Variable; may change at any time before or after opening. Maximum balance limits apply."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://www.marcus.com/us/en/savings/high-yield-savings",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "amex-high-yield-savings",
    "brand": "American Express",
    "institution": "American Express National Bank",
    "product": "High Yield Savings Account",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "3.35%",
      "conditions": "Variable; subject to change at any time without notice before and after opening. No minimum balance to obtain the APY."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://www.americanexpress.com/en-us/banking/online-savings/account/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "capital-one-360-performance-savings",
    "brand": "Capital One",
    "institution": "Capital One, N.A.",
    "product": "360 Performance Savings",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "3.35%",
      "conditions": "Applies to all account balances (not tiered). Variable; subject to change any time before or after opening. Interest accrues daily, compounds monthly."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://www.capitalone.com/bank/savings-accounts/online-performance-savings-account/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "synchrony-high-yield-savings",
    "brand": "Synchrony",
    "institution": "Synchrony Bank",
    "product": "High Yield Savings",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "4.00%",
      "conditions": "No minimum balance. Rate may change after account is opened; APY subject to change without notice. Personal non-IRA accounts."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
      "Charges for specific services may reduce earnings",
      "Outgoing wire transfer: $25.00"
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
      "https://www.synchrony.com/banking/products/high-yield-savings"
    ],
    "rateTable": [],
    "officialUrl": "https://www.synchrony.com/banking/products/high-yield-savings",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "sofi-checking-and-savings",
    "brand": "SoFi",
    "institution": "SoFi Bank, N.A.",
    "product": "SoFi Checking and Savings (Savings)",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "3.30%",
      "conditions": "3.30% APY on savings and Vaults with Eligible Direct Deposit or $5,000+ in qualifying deposits every 31 days; otherwise 0.80% APY. Checking earns 0.50% APY. No current cap on balance. New members can add a 1.10% APY Boost (up to 4.40%) for up to 6 months: open first account 10/20/2026-12/31/2027 and get eligible direct deposit or $5,000 qualifying deposits within 60 days, maintained every 31 days. SoFi Plus balances earn 4.70% APY (boost not combinable). Rates variable."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://www.sofi.com/banking/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "barclays-online-savings",
    "brand": "Barclays",
    "institution": "Barclays Bank Delaware",
    "product": "Online Savings",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "3.20%",
      "conditions": "Rates may change any time before or after opening. No minimum to open, but balance must earn at least $0.01 for interest to post. Interest compounded daily, credited monthly."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
      "https://banking.us.barclays/online-savings.html",
      "https://banking.us.barclays/"
    ],
    "rateTable": [],
    "officialUrl": "https://banking.us.barclays/online-savings.html",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "cit-platinum-savings",
    "brand": "CIT Bank",
    "institution": "CIT Bank (a division of First Citizens Bank)",
    "product": "Platinum Savings",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "3.75%",
      "conditions": "Tiered: 3.75% APY on balances of $5,000.00 or more; 0.25% APY on $0.01-$4,999.99. Rate for tier applies to entire balance based on end-of-day balance. Variable; may change without notice."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://www.cit.com/cit-bank/platinum-savings",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "varo-savings",
    "brand": "Varo",
    "institution": "Varo Bank, N.A.",
    "product": "Varo Savings Account",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "3.75%",
      "conditions": "3.75% APY on balances up to $5,000 starting the next month if you receive direct deposits totaling $800+ in the month AND end the month with a positive balance in all Varo accounts; otherwise 1.00% APY. Balances above $5,000 earn 1.00%. Qualifying deposits: paychecks, pension, government benefits (excludes tax refunds, stimulus, P2P, Varo routing-number deposits). Rates subject to change."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://www.varomoney.com/savings-account/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "citi-double-cash",
    "brand": "Citi",
    "institution": "Citi",
    "product": "Citi Double Cash Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.74%–28.99% variable",
      "conditions": "Purchase APR based on creditworthiness; Prime (7.25%) + 11.49% to 21.74%. Cash advance APR 29.99% variable. Penalty APR up to 29.99% (late or returned payment), may apply indefinitely."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "cash-back",
    "introApr": "Balance transfers only: 0% intro APR for 18 months from date of account opening on transfers completed within 4 months of account opening; then 18.74%–28.99% variable. No intro APR on purchases.",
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
    "welcomeBonus": "$200 cash back bonus after $1,500 in purchases in the first 6 months of account opening (fulfilled as ThankYou Points; not available if you received a new account bonus for a Citi Double Cash account in the past 48 months). Offers may vary.",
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
      "https://online.citi.com/US/nga/cards/displayterms?app=UNSOL&HKOP=15285310c43842f6cd97b169bc6a9231b9cd0cc28cf0ff30cff381a63ea15f7d"
    ],
    "rateTable": [],
    "officialUrl": "https://www.citi.com/credit-cards/citi-double-cash-credit-card",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": null
  },
  {
    "id": "chase-freedom-unlimited",
    "brand": "Chase",
    "institution": "Chase",
    "product": "Chase Freedom Unlimited",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.74%–28.24% variable",
      "conditions": "After intro period, based on creditworthiness and other factors; varies with Prime Rate (7.25% as of 12/15/2026). Cash advance APR 28.99% variable. Penalty APR up to 29.99%, may remain in effect indefinitely."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://creditcards.chase.com/cash-back-credit-cards/freedom/unlimited",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": null
  },
  {
    "id": "chase-freedom-flex",
    "brand": "Chase",
    "institution": "Chase",
    "product": "Chase Freedom Flex",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.74%–28.24% variable",
      "conditions": "After intro period, based on creditworthiness and other factors; varies with Prime Rate. Cash advance APR 28.99% variable. Penalty APR up to 29.99%, may remain in effect indefinitely."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://creditcards.chase.com/cash-back-credit-cards/freedom/flex",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": null
  },
  {
    "id": "wells-fargo-active-cash",
    "brand": "Wells Fargo",
    "institution": "Wells Fargo",
    "product": "Wells Fargo Active Cash Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.99%, 24.99% or 28.99% variable",
      "conditions": "After intro period, one of three tiers based on creditworthiness; varies with the U.S. Prime Rate (7.25% as of 12/15/2026). Cash advance APR 29.99% variable."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://creditcards.wellsfargo.com/active-cash-credit-card/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "capital-one-quicksilver",
    "brand": "Capital One",
    "institution": "Capital One",
    "product": "Capital One Quicksilver Cash Rewards",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.99%–28.99% variable",
      "conditions": "After intro period, based on creditworthiness; varies with Prime Rate. Cash advance APR 28.99% variable."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://www.capitalone.com/credit-cards/quicksilver/",
    "asOf": "2026-12-25 (checked)",
    "termsChanged": "2026-12-25T08:54:00-05:00",
    "editorial": null
  },
  {
    "id": "discover-it-cash-back",
    "brand": "Discover",
    "institution": "Discover (Capital One)",
    "product": "Discover it Cash Back",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.99%–28.99% variable",
      "conditions": "After intro period, based on creditworthiness (Prime + 11.74% to 21.74%). Cash advance APR 28.99% variable."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://www.discover.com/credit-cards/cash-back/it-card/",
    "asOf": "2026-12-25 (checked)",
    "termsChanged": "2026-12-25T08:54:00-05:00",
    "editorial": null
  },
  {
    "id": "amex-blue-cash-preferred",
    "brand": "American Express",
    "institution": "American Express",
    "product": "Blue Cash Preferred Card from American Express",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.99%–28.99% variable",
      "conditions": "After intro period, based on creditworthiness and other factors; varies with Prime Rate. Cash advance APR 28.99% variable. Penalty APR 29.99%, applies at least 6 months."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "cash-back",
    "introApr": "0% intro APR for up to 18 months from the date of account opening on purchases and balance transfers; you find out the length after applying, it may be as short as 6 months, and you may not be eligible for an offer",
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
    "welcomeBonus": "$300 cash back after you spend $3,000 in purchases on your new Card within the first 6 months of Card Membership",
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
      "https://www.americanexpress.com/en-us/credit-cards/apply/terms/personal/blue-cash-preferred-credit-card/25200-10-0#FeeTable"
    ],
    "rateTable": [],
    "officialUrl": "https://www.americanexpress.com/us/credit-cards/card/blue-cash-preferred/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "amex-blue-cash-everyday",
    "brand": "American Express",
    "institution": "American Express",
    "product": "Blue Cash Everyday Card from American Express",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.99%–28.99% variable",
      "conditions": "After intro period, based on creditworthiness and other factors; varies with Prime Rate. Cash advance APR 28.99% variable. Penalty APR 29.99%."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "cash-back",
    "introApr": "0% intro APR for up to 18 months from the date of account opening on purchases and balance transfers; you find out the length after applying, it may be as short as 6 months, and you may not be eligible for an offer",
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
    "welcomeBonus": "$200 cash back after you spend $2,000 in purchases on your new Card in the first 6 months of Card Membership",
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
      "https://www.americanexpress.com/en-us/credit-cards/apply/terms/personal/blue-cash-everyday-credit-card/25200-10-0#FeeTable"
    ],
    "rateTable": [],
    "officialUrl": "https://www.americanexpress.com/us/credit-cards/card/blue-cash-everyday/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "bofa-customized-cash-rewards",
    "brand": "Bank of America",
    "institution": "Bank of America",
    "product": "Bank of America Customized Cash Rewards",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "17.74%–27.74% variable",
      "conditions": "After intro period, based on creditworthiness; varies with Prime Rate (index 7.0% as of 10/31/2026). Cash advance APR 20.74%–28.74% (direct deposit/check) or 29.49% (bank cash advances). Penalty APR up to 29.99%, applies indefinitely."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
      "Custom Pay Plan fee: 1.72% monthly"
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
    "rateTable": [],
    "officialUrl": "https://www.bankofamerica.com/credit-cards/products/cash-back-credit-card/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "discover-it-secured-cash-back",
    "brand": "Discover",
    "institution": "Discover (a Capital One company)",
    "product": "Discover it Secured Cash Back Credit Card (formerly Discover it Secured)",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "Not stated",
      "conditions": "Purchase APR not shown on the official page; the 'Rates And Fees Information' section was empty in the fetched page"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "secured",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": "Refundable deposit of $49, $99, or $200 based on creditworthiness; deposits must be at least $20 in whole-dollar increments, paid within 35 days of approval via electronic funds transfer from a bank account (no cash/checks). Maximum credit limit assigned at approval, $1,000 to $3,000 based on creditworthiness.",
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None (no currency conversion fees)",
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
      "5% categories require quarterly activation and are capped at a quarterly maximum"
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
    "rateTable": [],
    "officialUrl": "https://www.discover.com/credit-cards/secured/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "capital-one-platinum-secured",
    "brand": "Capital One",
    "institution": "Capital One",
    "product": "Capital One Platinum Secured Credit Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "29.49% variable",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://www.capitalone.com/credit-cards/platinum-secured/",
    "asOf": "2026-12-25 (checked)",
    "termsChanged": "2026-12-25T08:54:00-05:00",
    "editorial": null
  },
  {
    "id": "capital-one-quicksilver-secured",
    "brand": "Capital One",
    "institution": "Capital One",
    "product": "Capital One Quicksilver Secured Cash Rewards Credit Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "29.49% variable",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rewards": "Unlimited 1.5% cash back on every purchase; 5% on hotels, vacation rentals and rental cars booked through Capital One Travel; 5% on Capital One Entertainment purchases",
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
    "rateTable": [],
    "officialUrl": "https://www.capitalone.com/credit-cards/quicksilver-secured/",
    "asOf": "2026-12-25 (checked)",
    "termsChanged": "2026-12-25T08:54:00-05:00",
    "editorial": null
  },
  {
    "id": "bank-of-america-customized-cash-rewards-secured",
    "brand": "Bank of America",
    "institution": "Bank of America",
    "product": "Bank of America Customized Cash Rewards Secured Credit Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "27.74% variable",
      "conditions": "Standard purchase APR; no introductory APR on secured cards"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "secured",
    "introApr": null,
    "balanceTransferFee": "5% of each transaction",
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": "Minimum $200, maximum $5,000 security deposit; maximum credit limit determined by deposit amount, income and ability to pay",
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "3% of the U.S. dollar amount of each transaction made in a foreign currency",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "Choose one 3% category (gas & EV charging, online shopping incl. cable/internet/phone/streaming, dining, travel, drug stores & pharmacies, or home improvement & furnishings), boosted to 6% in the first year; automatic 2% at grocery stores and wholesale clubs; 1% on all other purchases. 6%/3% and 2% apply to the first $2,500 in combined choice-category/grocery/wholesale club purchases each quarter, then 1%.",
    "welcomeBonus": "None (secured cards not eligible for new account bonus; first-year 6% category bonus applies)",
    "graduation": "Bank of America periodically reviews the account and you may qualify to have your security deposit returned; not all customers will qualify",
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [],
    "otherFees": [
      "Cash advance APR: 28.74% for Direct Deposit and Check Cash Advances, 29.49% for Bank Cash Advances (variable); cash advance fee 5% of the amount of each transaction",
      "Late payment fee: up to $41 ($30 first occurrence; $41 for subsequent occurrences within 6 billing cycles; none if balance is $100 or less on the due date)",
      "Penalty APR: up to 29.99% variable, may apply to new transactions after a late payment; applies indefinitely; no penalty APR on existing balances"
    ],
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
    "rateTable": [],
    "officialUrl": "https://www.bankofamerica.com/credit-cards/products/cash-back-secured-credit-card/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "chime-card-secured",
    "brand": "Chime",
    "institution": "Chime (issued by Stride Bank, N.A. or The Bancorp Bank, N.A.)",
    "product": "Chime Card (Secured Chime Visa Credit Card; formerly Chime Credit Builder Secured Visa)",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "None (no interest)",
      "conditions": "Agreement describes it as a Secured Charge Card: balance due in full by the Payment Due Date, no interest rate or minimum payment"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rewards": "5% cash back for Chime Prime members, 2% for Chime Plus members, on up to $1,500 of eligible secured Chime Visa Credit Card purchases",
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
      "https://www.chime.com/credit/credit-builder/",
      "https://www.chime.com/policies/stride/chime-card-agreement/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.chime.com/credit/credit-builder/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "us-bank-altitude-go-secured",
    "brand": "U.S. Bank",
    "institution": "U.S. Bank",
    "product": "U.S. Bank Altitude Go Secured Visa Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "Not stated",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "perks": [
      "$15 statement credit per 12-month period after 11 consecutive calendar months of eligible streaming service purchases"
    ],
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
      "https://www.usbank.com/credit-cards.html"
    ],
    "rateTable": [],
    "officialUrl": "https://www.usbank.com/credit-cards/altitude-go-secured-visa-credit-card.html",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "us-bank-cash-plus-secured",
    "brand": "U.S. Bank",
    "institution": "U.S. Bank",
    "product": "U.S. Bank Cash+ Secured Visa Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "Not stated",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
      "https://www.usbank.com/credit-cards.html"
    ],
    "rateTable": [],
    "officialUrl": "https://www.usbank.com/credit-cards/cash-plus-secured-visa-credit-card.html",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "capital-one-platinum",
    "brand": "Capital One",
    "institution": "Capital One",
    "product": "Capital One Platinum Credit Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "29.49% variable",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://www.capitalone.com/credit-cards/platinum/",
    "asOf": "2026-12-25 (checked)",
    "termsChanged": "2026-12-25T08:54:00-05:00",
    "editorial": null
  },
  {
    "id": "capital-one-savor-student",
    "brand": "Capital One",
    "institution": "Capital One",
    "product": "Capital One Savor Student Cash Rewards (Savor Rewards for Students)",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.99% - 28.99% variable",
      "conditions": "Based on creditworthiness"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "student",
    "introApr": null,
    "balanceTransferFee": "Balance transfer fee applies",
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
    "rewards": "8% cash back on Capital One Entertainment purchases; 5% on hotels, vacation rentals and rental cars booked through Capital One Travel; unlimited 3% cash back at grocery stores, on dining, entertainment and popular streaming services; 1% on all other purchases",
    "welcomeBonus": "Limited-time: one-time $100 cash bonus after spending $300 on purchases within the first 3 months from account opening",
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
      "$100 bonus (limited time)"
    ],
    "sourceUrls": [
      "https://www.capitalone.com/credit-cards/savor-student/",
      "https://www.capitalone.com/credit-cards/students/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.capitalone.com/credit-cards/savor-student/",
    "asOf": "2026-12-25 (checked)",
    "termsChanged": "2026-12-25T08:54:00-05:00",
    "editorial": null
  },
  {
    "id": "capital-one-quicksilver-student",
    "brand": "Capital One",
    "institution": "Capital One",
    "product": "Capital One Quicksilver Student Cash Rewards (Quicksilver Rewards for Students)",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.99% - 28.99% variable",
      "conditions": "Based on creditworthiness"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "student",
    "introApr": null,
    "balanceTransferFee": "Balance transfer fee applies",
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
    "rewards": "Unlimited 1.5% cash back on every purchase; 5% on hotels, vacation rentals and rental cars booked through Capital One Travel; 5% on Capital One Entertainment purchases; rewards don't expire for life of account",
    "welcomeBonus": "Limited-time: one-time $100 cash bonus after spending $300 on purchases within the first 3 months from account opening",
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
      "$100 bonus (limited time)"
    ],
    "sourceUrls": [
      "https://www.capitalone.com/credit-cards/quicksilver-student/",
      "https://www.capitalone.com/credit-cards/students/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.capitalone.com/credit-cards/quicksilver-student/",
    "asOf": "2026-12-25 (checked)",
    "termsChanged": "2026-12-25T08:54:00-05:00",
    "editorial": null
  },
  {
    "id": "discover-it-student-cash-back",
    "brand": "Discover",
    "institution": "Discover (a Capital One company)",
    "product": "Discover it Student Cash Back",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "16.99% - 25.99% variable",
      "conditions": "After intro period"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "student",
    "introApr": "0% intro APR for 6 months on purchases",
    "balanceTransferFee": "No fee at the standard transfer APR (16.99% - 25.99% variable); 5% fee for transfers at a promotional APR Discover may offer",
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None (no currency conversion fees)",
    "insurance": null,
    "access": null,
    "creditRequirement": "No credit score required to apply (Discover may use scores if available)",
    "rewards": "5% cash back on everyday purchases at different places each quarter (activation/quarterly max); 1% on all other purchases",
    "welcomeBonus": "Unlimited Cashback Match: dollar-for-dollar match of all cash back earned in the first year, new cardholders only; plus a $100 statement credit when you open a Discover it Student Cash Back card and spend $300 in the first 3 months",
    "graduation": null,
    "reportsToBureaus": "Discover reports your credit card account activity to the three major credit bureaus",
    "eligibility": "At least 18 and meet income requirements; applicants typically need proof of enrollment",
    "perks": [],
    "otherFees": [
      "Cash advance APR 28.99% variable",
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
      "https://www.discover.com/credit-cards/student-credit-card/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.discover.com/credit-cards/student-credit-card/",
    "asOf": "2026-12-25 (checked)",
    "termsChanged": "2026-12-25T08:54:00-05:00",
    "editorial": null
  },
  {
    "id": "bank-of-america-customized-cash-rewards-students",
    "brand": "Bank of America",
    "institution": "Bank of America",
    "product": "Bank of America Customized Cash Rewards Credit Card for Students",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "17.74% - 27.74% variable",
      "conditions": "Standard APR after intro period"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "student",
    "introApr": "0% intro APR for first 15 billing cycles on purchases and on balance transfers made within the first 60 days",
    "balanceTransferFee": "3% intro fee for first 60 days, then 5%",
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
    "rewards": "6% in chosen category first year (3% after), 2% at grocery stores and wholesale clubs, 1% on other purchases; 6%/3% and 2% on first $2,500 combined each quarter, then 1%",
    "welcomeBonus": "$200 online cash rewards bonus after at least $1,000 in purchases in the first 90 days",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Marketed to students; specific requirements in Terms and Conditions (not retrieved)",
    "perks": [],
    "otherFees": [
      "Cash advance APR: 20.74% to 28.74% for Direct Deposit and Check Cash Advances, 29.49% for Bank Cash Advances (variable); cash advance fee 5% of the amount of each transaction",
      "Late payment fee: up to $41 ($30 first occurrence; $41 for subsequent occurrences within 6 billing cycles; none if balance is $100 or less on the due date)",
      "Penalty APR: up to 29.99% variable, may apply to new transactions after a late payment; applies indefinitely; no penalty APR on existing balances"
    ],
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
    "rateTable": [],
    "officialUrl": "https://www.bankofamerica.com/credit-cards/products/student-cash-back-credit-card/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "chase-sapphire-preferred",
    "brand": "Chase",
    "institution": "Chase",
    "product": "Chase Sapphire Preferred Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.74%–27.99% variable",
      "conditions": "Purchase and balance transfer APR, based on creditworthiness; cash advance APR 28.99%; penalty APR up to 29.99%. Prime rate 7.25% as of 12/15/2026."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
      "https://sites.chase.com/services/creatives/pricingandterms.html/content/dam/pricingandterms/LGC65222.html"
    ],
    "rateTable": [],
    "officialUrl": "https://creditcards.chase.com/rewards-credit-cards/sapphire/preferred",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": null
  },
  {
    "id": "chase-sapphire-reserve",
    "brand": "Chase",
    "institution": "Chase",
    "product": "Chase Sapphire Reserve",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.99%–28.49% variable",
      "conditions": "Purchase and balance transfer APR, based on creditworthiness; cash advance APR 28.99%; penalty APR up to 29.99%."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://creditcards.chase.com/rewards-credit-cards/sapphire/reserve",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": null
  },
  {
    "id": "capital-one-venture",
    "brand": "Capital One",
    "institution": "Capital One",
    "product": "Capital One Venture Rewards",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.99%–28.99% variable",
      "conditions": "Purchase and transfer APR based on creditworthiness (Prime + 12.74%, 17.74% or 21.74%); cash advance APR 28.99%."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "welcomeBonus": "75,000 bonus miles after $4,000 in purchases within the first 3 months from account opening",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Not eligible for the bonus if you have received a new cardmember bonus for the Capital One Venture card or the Capital One Venture X card in the past 48 months. Offer may not be available if you navigate away from the page.",
    "perks": [
      "$50 experience credit per Lifestyle Collection stay",
      "Up to $120 credit for Global Entry or TSA PreCheck",
      "Hertz Five Star status"
    ],
    "otherFees": [
      "Late payment penalty fee up to $40",
      "Cash advance fee: either $5 or 5% of each cash advance, whichever is greater"
    ],
    "restrictions": [
      "5X rate only on Capital One Travel bookings (hotels, vacation rentals, rental cars) and Capital One Entertainment"
    ],
    "highlights": [
      "Flat 2X miles on every purchase",
      "Miles transfer to 15+ travel loyalty programs",
      "No foreign transaction fees",
      "Miles don't expire for the life of the account"
    ],
    "sourceUrls": [
      "https://www.capitalone.com/credit-cards/venture/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.capitalone.com/credit-cards/venture/",
    "asOf": "2026-12-25 (checked)",
    "termsChanged": "2026-12-25T08:54:00-05:00",
    "editorial": null
  },
  {
    "id": "capital-one-venture-x",
    "brand": "Capital One",
    "institution": "Capital One",
    "product": "Capital One Venture X Rewards",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.99%–28.99% variable",
      "conditions": "Purchase and transfer APR based on creditworthiness; cash advance APR 28.99%."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
      "https://www.capitalone.com/credit-cards/venture-x/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.capitalone.com/credit-cards/venture-x/",
    "asOf": "2026-12-25 (checked)",
    "termsChanged": "2026-12-25T08:54:00-05:00",
    "editorial": null
  },
  {
    "id": "capital-one-ventureone",
    "brand": "Capital One",
    "institution": "Capital One",
    "product": "Capital One VentureOne Rewards",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.99%–28.99% variable",
      "conditions": "After intro period; based on creditworthiness; cash advance APR 28.99%."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
      "https://www.capitalone.com/credit-cards/ventureone/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.capitalone.com/credit-cards/ventureone/",
    "asOf": "2026-12-25 (checked)",
    "termsChanged": "2026-12-25T08:54:00-05:00",
    "editorial": null
  },
  {
    "id": "amex-gold",
    "brand": "American Express",
    "institution": "American Express",
    "product": "American Express Gold Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.99% to 28.99% variable (Pay Over Time APR)",
      "conditions": "Charge card with Pay Over Time feature; APR based on creditworthiness; cash advance APR 28.99%; penalty APR 29.99%. Plan fee up to 1.33% monthly for Plan It purchases."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://www.americanexpress.com/us/credit-cards/card/gold-card/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "amex-platinum",
    "brand": "American Express",
    "institution": "American Express",
    "product": "The Platinum Card from American Express",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.99% to 28.99% variable (Pay Over Time APR)",
      "conditions": "Charge card with Pay Over Time feature; APR based on creditworthiness; cash advance APR 28.99%; penalty APR 29.99%."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://www.americanexpress.com/us/credit-cards/card/platinum/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "citi-strata-premier",
    "brand": "Citi",
    "institution": "Citi",
    "product": "Citi Strata Premier Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "20.24%–28.24% variable",
      "conditions": "Purchases and balance transfers, based on creditworthiness; cash advance APR 29.99%; penalty APR up to 29.99%; minimum interest charge $0.50."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "welcomeBonus": "60,000 bonus points after spending $4,000 in the first 3 months of account opening; not available if you currently have or previously had a Citi Strata Premier or Citi Premier account. Offers may vary.",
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
      "No authorized user fee",
      "Late payment fee up to $41",
      "Returned payment fee up to $41"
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
    "rateTable": [],
    "officialUrl": "https://www.citi.com/credit-cards/citi-strata-premier-credit-card",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": null
  },
  {
    "id": "bofa-travel-rewards",
    "brand": "Bank of America",
    "institution": "Bank of America",
    "product": "Bank of America Travel Rewards credit card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "17.74% to 27.74% variable",
      "conditions": "After intro period; based on creditworthiness. Cash advance APR 20.74% to 28.74%."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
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
    "rateTable": [],
    "officialUrl": "https://www.bankofamerica.com/credit-cards/products/travel-rewards-credit-card/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "wells-fargo-autograph",
    "brand": "Wells Fargo",
    "institution": "Wells Fargo",
    "product": "Wells Fargo Autograph Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.99%, 24.99% or 28.99% variable",
      "conditions": "After 12-month intro period on purchases. Balance transfer APR 18.99%, 24.99% or 28.99% variable (no intro APR on balance transfers). Cash advance APR 29.99% variable."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "travel",
    "introApr": "0% intro APR for 12 months from account opening on purchases",
    "balanceTransferFee": "Introductory fee of either $5 or 3% of each balance transfer (whichever is greater) for 120 days from account opening; after that, up to 5% for each balance transfer, with a minimum of $5.",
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
    "otherFees": [
      "Late payment: up to $40",
      "Cash advance: either $10 or 5% of each advance, whichever is greater",
      "Minimum interest charge: $1.00"
    ],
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
    "rateTable": [],
    "officialUrl": "https://creditcards.wellsfargo.com/autograph-visa-credit-card/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": null
  },
  {
    "id": "marcus-high-yield-cd",
    "brand": "Marcus",
    "institution": "Goldman Sachs Bank USA",
    "product": "Marcus High-Yield CD",
    "type": "cd",
    "rate": {
      "kind": "APY",
      "value": "4.60% APY (12-month)",
      "conditions": "Fixed rate; $500 minimum to open and to earn stated APY. APY may change before the CD is opened and funded. Maximum balance limits apply."
    },
    "earlyWithdrawalPenalty": "Terms of 1 year or less: 90 days interest on the original principal balance. More than 1 year to 5 years: 180 days interest. More than 5 years: 270 days interest. Calculated at the interest rate in effect for the CD.",
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$500",
    "minimumBalanceForRate": "$500",
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Goldman Sachs Bank USA, Salt Lake City Branch. Member FDIC.",
    "access": "Online and Marcus app; no branches. Contact center 24/7.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [
      "10-Day CD Rate Guarantee: if the rate for the selected term rises within 10 days of opening (funded with at least $500), the higher rate applies automatically",
      "30-day funding window: additional deposits allowed within 30 days of account opening",
      "Online CD Maturity Center to set maturity instructions up to one year before maturity"
    ],
    "otherFees": [],
    "restrictions": [
      "No deposits after the 30-day initial funding period",
      "10-day grace period after maturity; if no action is taken the CD automatically renews for another term",
      "Cannot convert to a No-Penalty CD or Rate Bump CD at maturity (must close and open a new CD)",
      "Maximum balance limits apply"
    ],
    "highlights": [
      "Nine terms from 6 months to 6 years",
      "10-Day CD Rate Guarantee",
      "$500 minimum deposit",
      "18-month through 6-year terms all pay 4.70% APY"
    ],
    "sourceUrls": [
      "https://www.marcus.com/us/en/savings/high-yield-cds",
      "https://www.marcus.com/us/en/savings/cd-info-guide"
    ],
    "rateTable": [
      {
        "label": "6-month",
        "value": "4.00% APY"
      },
      {
        "label": "9-month",
        "value": "4.30% APY"
      },
      {
        "label": "12-month",
        "value": "4.60% APY"
      },
      {
        "label": "18-month",
        "value": "4.70% APY"
      },
      {
        "label": "2-year",
        "value": "4.70% APY"
      },
      {
        "label": "3-year",
        "value": "4.70% APY"
      },
      {
        "label": "4-year",
        "value": "4.70% APY"
      },
      {
        "label": "5-year",
        "value": "4.70% APY"
      },
      {
        "label": "6-year",
        "value": "4.70% APY"
      }
    ],
    "officialUrl": "https://www.marcus.com/us/en/savings/high-yield-cds",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for a wide range of terms",
      "why": "Nine terms from 6 months to 6 years, with 4.60% APY at 12 months and 4.70% APY from 18 months up. A 10-day guarantee gives the higher rate if the term's rate rises after opening.",
      "goodFor": "Savers with at least $500 who want a fixed rate and may add funds during the first 30 days.",
      "watchOut": "Early withdrawal costs 90, 180 or 270 days of interest on the original principal, depending on term. The CD renews automatically if you do nothing within the 10-day grace period."
    }
  },
  {
    "id": "marcus-no-penalty-cd",
    "brand": "Marcus",
    "institution": "Goldman Sachs Bank USA",
    "product": "Marcus No-Penalty CD",
    "type": "cd",
    "rate": {
      "kind": "APY",
      "value": "3.80% APY (13-month)",
      "conditions": "Closest term to 1 year is 13-month at 3.80% APY; the 11-month term pays 4.00% APY. Fixed rate; $500 minimum to earn stated APY. APY may change before the CD is opened and funded."
    },
    "earlyWithdrawalPenalty": "None. Full balance, including interest earned, can be withdrawn without penalty beginning 7 days after funding. Must withdraw the full balance (no partial withdrawals).",
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$500",
    "minimumBalanceForRate": "$500",
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Goldman Sachs Bank USA, Salt Lake City Branch. Member FDIC.",
    "access": "Online and Marcus app; no branches. Contact center 24/7.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [
      "10-Day CD Rate Guarantee",
      "Keep all interest earned even with early withdrawal"
    ],
    "otherFees": [],
    "restrictions": [
      "No withdrawals during the first 6 days after funding",
      "Must withdraw the full balance; partial withdrawals not allowed",
      "Cannot add money once the minimum balance is reached",
      "Maximum balance limits apply"
    ],
    "highlights": [
      "$0 early withdrawal penalty starting 7 days after funding",
      "Three terms: 7, 11 and 13 months",
      "10-Day CD Rate Guarantee",
      "$500 minimum deposit"
    ],
    "sourceUrls": [
      "https://www.marcus.com/us/en/savings/no-penalty-cds",
      "https://www.marcus.com/us/en/savings/cd-info-guide"
    ],
    "rateTable": [
      {
        "label": "7-month No-Penalty CD",
        "value": "3.75% APY"
      },
      {
        "label": "11-month No-Penalty CD",
        "value": "4.00% APY"
      },
      {
        "label": "13-month No-Penalty CD",
        "value": "3.80% APY"
      }
    ],
    "officialUrl": "https://www.marcus.com/us/en/savings/no-penalty-cds",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for penalty-free access with term choice",
      "why": "Three no-penalty terms (7, 11 and 13 months) at 3.75% to 4.00% APY. The full balance and interest can be withdrawn without penalty starting 7 days after funding.",
      "goodFor": "Savers who want a fixed rate but may need the whole balance back before maturity.",
      "watchOut": "Withdrawals must be for the full balance, and none are allowed in the first 6 days. You cannot add money after the initial funding. $500 minimum."
    }
  },
  {
    "id": "ally-high-yield-cd",
    "brand": "Ally",
    "institution": "Ally Bank",
    "product": "Ally Bank High Yield Certificate of Deposit (CD)",
    "type": "cd",
    "rate": {
      "kind": "APY",
      "value": "4.60% APY (12-month)",
      "conditions": "Fixed for the term; subject to change upon renewal. No minimum deposit to open. APY is based on the opening deposit amount."
    },
    "earlyWithdrawalPenalty": "Days' loss of interest by term: less than 3 months: 30 days; 3-24 months: 60 days; 25-36 months: 90 days; 37-48 months: 120 days; 49 months or longer: 150 days. Partial withdrawals aren't allowed.",
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0 (no monthly maintenance fees)",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$0 (no minimum deposit to open)",
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Ally Bank, Member FDIC. Deposits insured by the FDIC up to the maximum allowed by law.",
    "access": "Online and Ally Mobile app; no branches.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [
      "Ally Ten Day Best Rate Guarantee",
      "Loyalty Reward on renewal (currently 0.05%) when renewing into any Ally CD",
      "Interest compounded daily"
    ],
    "otherFees": [],
    "restrictions": [
      "Partial withdrawals not allowed",
      "No additional deposits until maturity",
      "10-day grace period starting on the maturity date; CD then automatically renews into the same term"
    ],
    "highlights": [
      "No minimum deposit",
      "Early withdrawal penalty of 60 days of interest on terms of 3 to 24 months",
      "Ten Day Best Rate Guarantee",
      "0.05% Loyalty Reward on renewal (current amount)"
    ],
    "sourceUrls": [
      "https://www.ally.com/bank/high-yield-cd/",
      "https://www.ally.com/bank/cd-rates/"
    ],
    "rateTable": [
      {
        "label": "3-month",
        "value": "3.05% APY"
      },
      {
        "label": "6-month",
        "value": "4.00% APY"
      },
      {
        "label": "9-month",
        "value": "4.15% APY"
      },
      {
        "label": "12-month",
        "value": "4.60% APY"
      },
      {
        "label": "18-month",
        "value": "4.75% APY"
      },
      {
        "label": "3-year",
        "value": "4.25% APY"
      },
      {
        "label": "5-year",
        "value": "4.85% APY"
      }
    ],
    "officialUrl": "https://www.ally.com/bank/high-yield-cd/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for low early-withdrawal penalties",
      "why": "No minimum deposit, 4.60% APY on the 12-month term and up to 4.85% APY on the 5-year term. The early withdrawal penalty is 60 days of interest on terms of 3 to 24 months and 150 days on terms of 49 months or longer.",
      "goodFor": "Savers of any balance who want a fixed rate with a comparatively small penalty for leaving early.",
      "watchOut": "The 3-month term pays 3.05% APY. Partial withdrawals are not allowed and you cannot add funds until maturity. The CD renews automatically after the 10-day grace period."
    }
  },
  {
    "id": "ally-no-penalty-cd",
    "brand": "Ally",
    "institution": "Ally Bank",
    "product": "Ally Bank No-Penalty Certificate of Deposit (CD)",
    "type": "cd",
    "rate": {
      "kind": "APY",
      "value": "3.05% APY (11-month)",
      "conditions": "Only an 11-month term is offered. Fixed for the term; subject to change upon renewal. No minimum deposit to open."
    },
    "earlyWithdrawalPenalty": "None. Full balance and interest can be withdrawn any time after the first 6 days following the date the account was funded.",
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0 (no monthly maintenance fees)",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$0 (no minimum deposit to open)",
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Ally Bank, Member FDIC. Deposits insured by the FDIC up to the maximum allowed by law.",
    "access": "Online and Ally Mobile app; no branches.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [
      "Ally Ten Day Best Rate Guarantee",
      "Loyalty Reward on renewal (currently 0.05%)",
      "Interest compounded daily"
    ],
    "otherFees": [],
    "restrictions": [
      "No withdrawals during the first 6 days after funding",
      "Withdrawal is of the full balance",
      "Automatic renewal at maturity"
    ],
    "highlights": [
      "No early withdrawal penalty after the first 6 days",
      "No minimum deposit",
      "No monthly maintenance fees"
    ],
    "sourceUrls": [
      "https://www.ally.com/bank/no-penalty-cd/",
      "https://www.ally.com/bank/cd-rates/"
    ],
    "rateTable": [
      {
        "label": "11-month No Penalty CD",
        "value": "3.05% APY"
      }
    ],
    "officialUrl": "https://www.ally.com/bank/no-penalty-cd/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best no-penalty CD with no minimum",
      "why": "An 11-month CD with no minimum deposit that lets you withdraw the full balance and interest without penalty any time after the first 6 days following funding.",
      "goodFor": "Savers with small balances who want a fixed rate and an exit without penalty.",
      "watchOut": "At 3.05% APY it pays less than Ally's 6- to 12-month High Yield CDs (4.00% to 4.60% APY). Only one term is offered and withdrawals are of the full balance."
    }
  },
  {
    "id": "capital-one-360-cd",
    "brand": "Capital One",
    "institution": "Capital One, N.A.",
    "product": "360 CD",
    "type": "cd",
    "rate": {
      "kind": "APY",
      "value": "4.70% APY (12-month)",
      "conditions": "Rate is fixed upon opening and stays fixed until maturity. No minimum deposit. APY applies to the entire balance."
    },
    "earlyWithdrawalPenalty": "Terms of 12 months or less: 3 months of interest. Terms longer than 12 months: 6 months of interest. Partial withdrawals are not allowed during the term. Penalty also applies to withdrawals made after the 10-day grace period.",
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0 (no monthly cycle service charge)",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$0 (no minimum balance required to open or maintain)",
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Capital One, N.A., Member FDIC. FDIC-insured up to allowable limits.",
    "access": "Online and Capital One Mobile app; Capital One branches and Cafes (Cafes do not provide the same services as branches).",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [
      "Interest can be paid out monthly, annually or at end of term",
      "Interest accrues daily, compounds and credits monthly"
    ],
    "otherFees": [],
    "restrictions": [
      "Partial withdrawals not allowed during the term",
      "10-day grace period after maturity; if no option is chosen the CD renews for the same term at the rate in effect on the maturity date",
      "Capital One and Discover deposit accounts opened on or after May 18, 2025 are combined for FDIC coverage"
    ],
    "highlights": [
      "No minimum deposit",
      "Nine terms from 6 to 60 months",
      "4.70% APY on the 12-month and 60-month terms",
      "Flexible interest payout options"
    ],
    "sourceUrls": [
      "https://www.capitalone.com/bank/cds/online-cds/"
    ],
    "rateTable": [
      {
        "label": "6-month",
        "value": "3.30% APY"
      },
      {
        "label": "9-month",
        "value": "3.75% APY"
      },
      {
        "label": "12-month",
        "value": "4.70% APY"
      },
      {
        "label": "18-month",
        "value": "4.50% APY"
      },
      {
        "label": "24-month",
        "value": "4.60% APY"
      },
      {
        "label": "30-month",
        "value": "4.60% APY"
      },
      {
        "label": "36-month",
        "value": "4.60% APY"
      },
      {
        "label": "48-month",
        "value": "4.60% APY"
      },
      {
        "label": "60-month",
        "value": "4.70% APY"
      }
    ],
    "officialUrl": "https://www.capitalone.com/bank/cds/online-cds/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for no-minimum CDs from 1 to 5 years",
      "why": "Terms of 12 months and longer pay 4.50% to 4.70% APY with no minimum deposit and no monthly fee. Nine terms run from 6 to 60 months, and interest can be paid out monthly, annually or at maturity.",
      "goodFor": "Savers who want to lock a rate for one to five years and start with any amount.",
      "watchOut": "The 6- and 9-month terms pay only 3.30% and 3.75% APY. Early withdrawal costs 3 months of interest (terms up to 12 months) or 6 months (longer terms); partial withdrawals are not allowed."
    }
  },
  {
    "id": "synchrony-cd",
    "brand": "Synchrony",
    "institution": "Synchrony Bank",
    "product": "Synchrony Bank Certificate of Deposit (CD)",
    "type": "cd",
    "rate": {
      "kind": "APY",
      "value": "4.60% APY (12-month)",
      "conditions": "Fixed rate; no minimum deposit. Offers apply to personal non-IRA accounts only. APYs subject to change at any time without notice."
    },
    "earlyWithdrawalPenalty": "Terms of 12 months or less: 90 days of simple interest at the current rate. More than 12 months but less than 48 months: 180 days of simple interest. 48 months or more: 365 days of simple interest. Assessed on withdrawals of principal before maturity; interest paid during the current term can be withdrawn without penalty. No-Penalty CD: no withdrawals in the first 6 days after funding; after that only withdrawal of the entire balance is allowed.",
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0 (no monthly fees)",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$0 (no minimum deposit)",
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Synchrony Bank, Member FDIC. Insured up to $250,000 per depositor, per insured bank, for each ownership category.",
    "access": "Online and mobile app; no branches.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [
      "Bump-Up CD (24-month): one rate increase may be requested during the term if the Bump-Up CD rate rises",
      "No-Penalty CD (11-month) available"
    ],
    "otherFees": [],
    "restrictions": [
      "No additional deposits during the term; allowed during the 10-day grace period after maturity",
      "If the CD rolls over at maturity it earns the rate in effect at that time for that CD type",
      "Published rates apply to personal non-IRA accounts only"
    ],
    "highlights": [
      "No minimum deposit",
      "Sixteen published terms from 3 to 60 months",
      "5.00% APY on the 60-month term",
      "Interest can be withdrawn without penalty"
    ],
    "sourceUrls": [
      "https://www.synchrony.com/banking/products/cd",
      "https://www.synchrony.com/banking/products/ratesandterms"
    ],
    "rateTable": [
      {
        "label": "3-month",
        "value": "0.25% APY"
      },
      {
        "label": "6-month",
        "value": "4.50% APY"
      },
      {
        "label": "9-month",
        "value": "4.50% APY"
      },
      {
        "label": "11-month No-Penalty CD",
        "value": "0.25% APY"
      },
      {
        "label": "12-month",
        "value": "4.60% APY"
      },
      {
        "label": "13-month",
        "value": "4.80% APY"
      },
      {
        "label": "14-month",
        "value": "5.00% APY"
      },
      {
        "label": "15-month",
        "value": "4.85% APY"
      },
      {
        "label": "16-month",
        "value": "4.80% APY"
      },
      {
        "label": "18-month",
        "value": "4.85% APY"
      },
      {
        "label": "19-month",
        "value": "4.85% APY"
      },
      {
        "label": "24-month",
        "value": "4.90% APY"
      },
      {
        "label": "24-month Bump-Up CD",
        "value": "4.35% APY"
      },
      {
        "label": "36-month",
        "value": "4.90% APY"
      },
      {
        "label": "48-month",
        "value": "4.90% APY"
      },
      {
        "label": "60-month",
        "value": "5.00% APY"
      }
    ],
    "officialUrl": "https://www.synchrony.com/banking/products/cd",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for many term choices, no minimum",
      "why": "No minimum deposit and standard terms from 3 to 60 months, with 4.60% APY at 12 months, 4.85% at 15 months and 5.00% at 60 months. Interest paid during the term can be withdrawn without penalty.",
      "goodFor": "Savers who want to match an unusual term length, including 13-, 14-, 15-, 16- and 19-month options.",
      "watchOut": "The 3-month CD and the 11-month No-Penalty CD pay 0.25% APY, and the 24-month Bump-Up CD pays 4.35%. Early withdrawal of principal costs 90, 180 or 365 days of simple interest."
    }
  },
  {
    "id": "barclays-online-cd",
    "brand": "Barclays",
    "institution": "Barclays Bank Delaware",
    "product": "Barclays Online CD",
    "type": "cd",
    "rate": {
      "kind": "APY",
      "value": "4.75% APY (12-month)",
      "conditions": "Fixed rate. No minimum opening balance or deposit. Rates may change at any time without prior notice before the account is opened."
    },
    "earlyWithdrawalPenalty": "Terms of 24 months or less: 90 days simple interest on the amount withdrawn subject to penalty. Terms of more than 24 months: 180 days simple interest. If the penalty is greater than interest earned or paid, the difference is deducted from principal.",
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0 (no monthly maintenance fees)",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$0 (no minimum opening balance or deposit required)",
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Barclays Bank Delaware, Member FDIC. Deposits insured by the FDIC up to the maximum allowed by law.",
    "access": "Online and mobile app; no branches. Phone support 8 am-8 pm ET, seven days a week.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [
      "Interest compounded daily and credited monthly",
      "Monthly interest disbursements available"
    ],
    "otherFees": [],
    "restrictions": [
      "Funding must occur within 14 days of account opening to maintain the account",
      "14-day grace period beginning on the maturity date; withdrawal requests during the grace period must be made in writing or by phone",
      "Automatically renews at the rate and APY in effect on the maturity date unless you choose otherwise"
    ],
    "highlights": [
      "No minimum deposit",
      "5.00% APY on the 24-month term",
      "90-day interest penalty on terms up to 24 months",
      "14-day grace period at maturity"
    ],
    "sourceUrls": [
      "https://banking.us.barclays/online-cds.html",
      "https://banking.us.barclays/"
    ],
    "rateTable": [
      {
        "label": "6-month",
        "value": "4.00% APY"
      },
      {
        "label": "9-month",
        "value": "4.00% APY"
      },
      {
        "label": "12-month",
        "value": "4.75% APY"
      },
      {
        "label": "18-month",
        "value": "4.75% APY"
      },
      {
        "label": "24-month",
        "value": "5.00% APY"
      },
      {
        "label": "36-month",
        "value": "4.50% APY"
      },
      {
        "label": "48-month",
        "value": "4.50% APY"
      },
      {
        "label": "60-month",
        "value": "4.75% APY"
      }
    ],
    "officialUrl": "https://banking.us.barclays/online-cds.html",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for a 24-month CD with small penalty",
      "why": "The 24-month term pays 5.00% APY with no minimum deposit, and the early withdrawal penalty on terms of 24 months or less is 90 days of simple interest. The grace period at maturity is 14 days.",
      "goodFor": "Savers with any balance looking at one- to two-year terms.",
      "watchOut": "The account must be funded within 14 days of opening. Terms over 24 months carry a 180-day interest penalty, which can be taken from principal if it exceeds interest earned."
    }
  },
  {
    "id": "cit-bank-term-cd",
    "brand": "CIT Bank",
    "institution": "CIT Bank, a division of First-Citizens Bank & Trust Company",
    "product": "CIT Bank Term CDs",
    "type": "cd",
    "rate": {
      "kind": "APY",
      "value": "4.00% APY (1-year)",
      "conditions": "Fixed rate; $1,000 minimum opening deposit."
    },
    "earlyWithdrawalPenalty": "Terms up to 1 year: 3 months' simple interest on the amount withdrawn. More than 1 year up to 3 years: 6 months' simple interest. More than 3 years: 12 months' simple interest.",
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0 (no account opening or maintenance fees)",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$1,000",
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "First-Citizens Bank & Trust Company, Member FDIC; insured up to $250,000 per depositor, for each account ownership category. Deposits at CIT Bank and other First Citizens divisions are combined, not separately insured.",
    "access": "Online banking and CIT Bank mobile app; no CIT Bank branches.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [
      "Daily compounding interest",
      "Beneficiaries can be managed online or in the app"
    ],
    "otherFees": [],
    "restrictions": [
      "10-calendar-day grace period beginning on the maturity date",
      "Automatically renews for the same term at the rate then in effect, except the 13-month CD renews as a 1-Year Term CD and the 18-month CD renews as a 2-Year Term CD",
      "Jumbo CDs ($100,000+) are a separate product; RampUp CDs are not available for new accounts"
    ],
    "highlights": [
      "4.00% APY on the 1-year term",
      "3.75% APY on the 6-month term",
      "No opening or maintenance fees",
      "Daily compounding"
    ],
    "sourceUrls": [
      "https://www.cit.com/cit-bank/bank/cds/term-cds",
      "https://www.cit.com/cit-bank/bank/cds",
      "https://www.cit.com/cit-bank/resources/faqs",
      "https://www.cit.com/cit-bank/resources/products-and-rates"
    ],
    "rateTable": [
      {
        "label": "6-month",
        "value": "3.75% APY"
      },
      {
        "label": "1-year",
        "value": "4.00% APY"
      },
      {
        "label": "13-month",
        "value": "3.25% APY"
      },
      {
        "label": "18-month",
        "value": "2.75% APY"
      },
      {
        "label": "2-year",
        "value": "0.40% APY"
      },
      {
        "label": "3-year",
        "value": "0.40% APY"
      },
      {
        "label": "4-year",
        "value": "0.50% APY"
      },
      {
        "label": "5-year",
        "value": "0.50% APY"
      }
    ],
    "officialUrl": "https://www.cit.com/cit-bank/bank/cds/term-cds",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for short terms only",
      "why": "The 6-month and 1-year terms pay 3.75% and 4.00% APY with daily compounding and no opening or maintenance fees. A 10-day grace period applies at maturity.",
      "goodFor": "Savers with at least $1,000 who want a 6-month or 1-year CD.",
      "watchOut": "Terms of 2 to 5 years pay only 0.40% to 0.50% APY. The 13-month and 18-month CDs renew into 1-year and 2-year CDs. Early withdrawal costs 3, 6 or 12 months of simple interest."
    }
  },
  {
    "id": "cit-bank-no-penalty-cd",
    "brand": "CIT Bank",
    "institution": "CIT Bank, a division of First-Citizens Bank & Trust Company",
    "product": "CIT Bank No-Penalty, 11-Month CD",
    "type": "cd",
    "rate": {
      "kind": "APY",
      "value": "3.90% APY (11-month)",
      "conditions": "Fixed rate; $1,000 minimum opening deposit. Only an 11-month term is offered."
    },
    "earlyWithdrawalPenalty": "None. Total balance and interest earned can be withdrawn without penalty beginning 7 days after funds have been received. No withdrawals are permitted during the first 6 days following the receipt of funds.",
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0 (no opening or maintenance fees)",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$1,000",
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "First-Citizens Bank & Trust Company, Member FDIC; insured up to $250,000 per depositor, for each account ownership category. Deposits at CIT Bank and other First Citizens divisions are combined, not separately insured.",
    "access": "Online banking and CIT Bank mobile app; no CIT Bank branches.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [
      "Daily compounding interest"
    ],
    "otherFees": [],
    "restrictions": [
      "No withdrawals during the first 6 days after funding",
      "Penalty-free withdrawal is of the total balance",
      "10-calendar-day grace period at maturity; CIT Bank CDs renew automatically for the same term at the rate then in effect"
    ],
    "highlights": [
      "No penalty for withdrawing the full balance after 7 days",
      "3.90% APY fixed for 11 months",
      "No opening or maintenance fees"
    ],
    "sourceUrls": [
      "https://www.cit.com/cit-bank/bank/cds/no-penalty-cd",
      "https://www.cit.com/cit-bank/resources/faqs"
    ],
    "rateTable": [
      {
        "label": "11-month No-Penalty CD",
        "value": "3.90% APY"
      }
    ],
    "officialUrl": "https://www.cit.com/cit-bank/bank/cds/no-penalty-cd",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for a higher-rate no-penalty CD",
      "why": "An 11-month CD at 3.90% APY that allows withdrawal of the total balance and interest without penalty beginning 7 days after funding. No opening or maintenance fees.",
      "goodFor": "Savers with at least $1,000 who want a fixed rate with a penalty-free exit.",
      "watchOut": "$1,000 minimum deposit. No withdrawals in the first 6 days, and the penalty-free withdrawal is of the total balance. The page's APY is dated July 1, 2026."
    }
  },
  {
    "id": "american-express-cd",
    "brand": "American Express",
    "institution": "American Express National Bank",
    "product": "American Express Certificate of Deposit (CD)",
    "type": "cd",
    "rate": {
      "kind": "APY",
      "value": "3.95% APY (12-month)",
      "conditions": "Fixed rate: the higher of the rate at application submission or the rate offered when the CD is funded. No minimum balance. Highest advertised APY is 4.70% on the 10- and 22-month terms."
    },
    "earlyWithdrawalPenalty": "Term under 12 months: 90 days' interest. 12 months to under 48 months: 270 days' interest. 48 months to under 60 months: 365 days' interest. 60 months or more: 540 days' interest. Partial withdrawals are not allowed; if the penalty exceeds interest earned, the difference is taken from principal.",
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0 (no monthly fees)",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$0 (no minimum balance required to open)",
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Accounts offered by American Express National Bank. Member FDIC.",
    "access": "Online; 24/7 customer support. No branches.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [
      "Rate lock: you receive the higher of the rate at application or the rate when the CD is funded",
      "Interest compounded daily and credited monthly; interest payout available"
    ],
    "otherFees": [],
    "restrictions": [
      "CD must be funded within 60 calendar days of application approval or is subject to closure",
      "No additional deposits after opening, except during the grace period",
      "Partial withdrawals not allowed",
      "10-calendar-day grace period after maturity; CD renews automatically unless you opt out or the term is no longer offered"
    ],
    "highlights": [
      "No minimum balance and no monthly fees",
      "4.60% APY on 10- and 22-month terms",
      "Higher of application-date or funding-date rate",
      "24/7 customer support"
    ],
    "sourceUrls": [
      "https://www.americanexpress.com/en-us/banking/online-savings/cd-account/"
    ],
    "rateTable": [
      {
        "label": "10-month",
        "value": "4.70% APY"
      },
      {
        "label": "11-month",
        "value": "3.95% APY"
      },
      {
        "label": "12-month",
        "value": "3.95% APY"
      },
      {
        "label": "14-month",
        "value": "3.95% APY"
      },
      {
        "label": "18-month",
        "value": "3.95% APY"
      },
      {
        "label": "22-month",
        "value": "4.70% APY"
      },
      {
        "label": "24-month",
        "value": "3.95% APY"
      },
      {
        "label": "36-month",
        "value": "3.75% APY"
      },
      {
        "label": "48-month",
        "value": "3.75% APY"
      },
      {
        "label": "60-month",
        "value": "4.50% APY"
      }
    ],
    "officialUrl": "https://www.americanexpress.com/en-us/banking/online-savings/cd-account/",
    "asOf": "2026-12-25 (checked)",
    "termsChanged": "2026-12-25T08:54:00-05:00",
    "editorial": {
      "bestFor": "Best for a rate lock before funding",
      "why": "No minimum balance, and the fixed rate is the higher of the rate at application or at funding. The 10- and 22-month terms pay 4.60% APY and the 60-month term pays 4.50%; the 11-, 12-, 14-, 18- and 24-month terms pay 3.85% and the 36- and 48-month terms pay 3.75%.",
      "goodFor": "Savers who want a no-minimum CD and may take time to fund, since funding can occur within 60 days.",
      "watchOut": "Penalties are steep: 270 days' interest on terms of 12 to under 48 months and 540 days on 60 months, and they can reduce principal. The 12-month term pays 3.85% APY."
    }
  },
  {
    "id": "navy-federal-standard-certificate",
    "brand": "Navy Federal",
    "institution": "Navy Federal Credit Union",
    "product": "Standard Certificate",
    "type": "cd",
    "rate": {
      "kind": "APY",
      "value": "4.15% APY (12-month)",
      "conditions": "$1,000 minimum tier. $20,000 minimum tier: 4.15% APY; $100,000 minimum tier: 4.20% APY. Dividends compounded daily, credited monthly. Offering rates may change."
    },
    "earlyWithdrawalPenalty": "Term of 1 year or less: the lesser of 90 days of dividends on the amount withdrawn or all dividends earned on that amount since issuance or renewal. More than 1 year and less than 5 years: same rule with 180 days. 5 years or more: same rule with 365 days. If a withdrawal drops the balance below the minimum, the certificate is closed and the penalty applies to the entire principal. Withdrawals within the first 6 days of a new (not renewed) certificate incur a 7-day dividend penalty.",
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "credit-union",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$1,000 (no maximum purchase amount)",
    "minimumBalanceForRate": "$1,000; higher APY tier at $100,000",
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Navy Federal is insured by NCUA.",
    "access": "Online, mobile app, branches, phone (24/7 member services).",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Membership required. Open to Active Duty, retired and veteran servicemembers of all branches; immediate and household family members of eligible servicemembers; Department of Defense civilian personnel and related government employees and contractors; youth under 18 who are children or grandchildren of members.",
    "perks": [
      "Three balance tiers ($1K, $20K, $100K)",
      "Dividends compounded daily, credited monthly"
    ],
    "otherFees": [],
    "restrictions": [
      "Single deposit (no additional deposits on Standard Certificates)",
      "21-day grace period after maturity in which adjustments may be made without penalty",
      "Automatically renewed as specified in the maturity notice unless you instruct otherwise; maturity notice sent at least 20 days before maturity"
    ],
    "highlights": [
      "Terms from 3 months to 7 years",
      "4.15% APY on the 12-month term at $1,000",
      "21-day grace period after maturity",
      "No maximum purchase amount"
    ],
    "sourceUrls": [
      "https://www.navyfederal.org/checking-savings/savings/certificates/certificate-accounts.html",
      "https://www.navyfederal.org/checking-savings/savings/faqs.html",
      "https://www.navyfederal.org/makingcents/savings-budgeting/certificate-maturing-know-your-options.html",
      "https://www.navyfederal.org/membership/eligibility.html",
      "https://www.navyfederal.org/checking-savings/savings/certificates.html"
    ],
    "rateTable": [
      {
        "label": "3-month ($1K / $20K / $100K minimum)",
        "value": "1.60% / 1.60% / 1.65% APY"
      },
      {
        "label": "12-month ($1K / $20K / $100K minimum)",
        "value": "4.15% / 4.15% / 4.20% APY"
      },
      {
        "label": "18-month ($1K / $20K / $100K minimum)",
        "value": "3.75% / 3.75% / 3.80% APY"
      },
      {
        "label": "24-month ($1K / $20K / $100K minimum)",
        "value": "3.85% / 3.85% / 3.90% APY"
      },
      {
        "label": "3-year ($1K / $20K / $100K minimum)",
        "value": "3.95% / 3.95% / 4.00% APY"
      },
      {
        "label": "5-year ($1K / $20K / $100K minimum)",
        "value": "4.15% / 4.15% / 4.20% APY"
      },
      {
        "label": "7-year ($1K / $20K / $100K minimum)",
        "value": "4.15% / 4.15% / 4.20% APY"
      }
    ],
    "officialUrl": "https://www.navyfederal.org/checking-savings/savings/certificates/certificate-accounts.html",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for military families wanting long terms",
      "why": "Terms run from 3 months to 7 years, with 4.15% APY on the 12-month term at a $1,000 minimum. The grace period after maturity is 21 days.",
      "goodFor": "Servicemembers, veterans, DoD civilians and their families who want a federally insured certificate.",
      "watchOut": "Membership is required. The 3-month term pays 1.60% APY. Early withdrawal forfeits up to 90, 180 or 365 days of dividends by term, and dropping below the minimum closes the certificate."
    }
  },
  {
    "id": "alliant-certificate",
    "brand": "Alliant",
    "institution": "Alliant Credit Union",
    "product": "Alliant Certificate (Regular and Jumbo Share Certificates)",
    "type": "cd",
    "rate": {
      "kind": "APY",
      "value": "4.45% APY (12-month)",
      "conditions": "Regular certificate, $1,000 to $74,999.99. Jumbo ($75,000+): 4.50% APY. Not locked into a rate until the certificate is opened or renewed; rates may change daily."
    },
    "earlyWithdrawalPenalty": "Days of dividends lost by term: 17 months or less: number of days the certificate is open, up to 90 days. 18-23 months: up to 120 days. 24-48 or 60 months: up to 180 days. During the 7-day grace period for new certificates: 7 days (no dividends are earned). The penalty is applied from the principal balance. No penalty for monthly dividend withdrawals.",
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "credit-union",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$1,000 (Regular); $75,000 (Jumbo)",
    "minimumBalanceForRate": "$1,000; $75,000 for Jumbo rates",
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Federally insured by NCUA, up to $250,000.",
    "access": "Fully online credit union: online banking and mobile app; no branches.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Membership required. Alliant states anyone can apply to be a member: join through your employer, another member, or through the Alliant Credit Union Foundation.",
    "perks": [
      "Jumbo rates for $75,000 or more",
      "Monthly dividend withdrawals without penalty (reduces earnings)",
      "Dividends compound monthly"
    ],
    "otherFees": [],
    "restrictions": [
      "No additional money can be added after opening",
      "Type or term cannot be changed until maturity",
      "Defaults to automatic renewal into a certificate of the same type and term; the renewal option can be changed any time during the term",
      "A Jumbo Certificate that falls below $75,000 converts to a Regular Certificate, which may pay a lower rate"
    ],
    "highlights": [
      "4.45% APY on the 12-month term",
      "Terms from 3 to 60 months",
      "Penalty capped at 90 to 180 days of dividends",
      "Jumbo tier at $75,000"
    ],
    "sourceUrls": [
      "https://www.alliantcreditunion.org/bank/credit-union-certificate",
      "https://www.alliantcreditunion.org/membership"
    ],
    "rateTable": [
      {
        "label": "3-month",
        "value": "3.10% APY"
      },
      {
        "label": "3-month jumbo ($75,000+)",
        "value": "3.10% APY"
      },
      {
        "label": "6-month",
        "value": "4.20% APY"
      },
      {
        "label": "6-month jumbo ($75,000+)",
        "value": "4.20% APY"
      },
      {
        "label": "12-month",
        "value": "4.45% APY"
      },
      {
        "label": "12-month jumbo ($75,000+)",
        "value": "4.50% APY"
      },
      {
        "label": "18-month",
        "value": "4.55% APY"
      },
      {
        "label": "18-month jumbo ($75,000+)",
        "value": "4.60% APY"
      },
      {
        "label": "24-month",
        "value": "4.60% APY"
      },
      {
        "label": "24-month jumbo ($75,000+)",
        "value": "4.65% APY"
      },
      {
        "label": "36-month",
        "value": "4.65% APY"
      },
      {
        "label": "36-month jumbo ($75,000+)",
        "value": "4.70% APY"
      },
      {
        "label": "48-month",
        "value": "4.70% APY"
      },
      {
        "label": "48-month jumbo ($75,000+)",
        "value": "4.75% APY"
      },
      {
        "label": "60-month",
        "value": "4.75% APY"
      },
      {
        "label": "60-month jumbo ($75,000+)",
        "value": "4.80% APY"
      }
    ],
    "officialUrl": "https://www.alliantcreditunion.org/bank/credit-union-certificate",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best credit union CD open to anyone",
      "why": "Pays 4.45% APY on the 12-month term with a $1,000 minimum, and membership is open through an employer, another member or the Alliant Credit Union Foundation. Early withdrawal penalties are capped at 90 to 180 days of dividends.",
      "goodFor": "Savers without a military or employer tie who want an NCUA-insured certificate.",
      "watchOut": "Terms other than 12 months pay 3.10% to 4.80% APY. You cannot add money after opening, and the certificate renews automatically into the same term by default."
    }
  },
  {
    "id": "chime-checking-account",
    "brand": "Chime",
    "institution": "Chime Financial, Inc. (banking services provided by The Bancorp Bank, N.A. or Stride Bank, N.A.)",
    "product": "Chime Checking Account",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "No interest",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "fintech",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0 (no monthly service fees, no minimum balance fees)",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "No minimum opening deposit required",
    "minimumBalanceForRate": null,
    "overdraft": "No overdraft fees. SpotMe: fee-free overdraft up to $200 on debit card purchases and cash withdrawals for eligible members; limits start at up to $20 and may later rise to $200 or more based on account history, direct deposits and spending. Requires $200 or more in qualifying direct deposits to the Chime Checking Account each month and an activated Chime debit card. SpotMe does not cover non-card transactions (ACH transfers, Pay Anyone transfers, Chime Checkbook).",
    "foreignTransactionFee": null,
    "insurance": "Chime is a financial technology company, not an FDIC-insured bank. Banking services provided by The Bancorp Bank, N.A. or Stride Bank, N.A., Members FDIC. Deposits insured up to the standard maximum deposit insurance amount of $250,000 through the partner banks.",
    "access": "Mobile app; over 47,000 fee-free ATMs (Allpoint and Visa Plus Alliance ATMs in the Allpoint network, FCTI ATMs in 7-Eleven locations); cash deposits at over 89,000 retail locations (free at Walgreens and Duane Reade; other retailers may charge a fee); no branches.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Age 18 or older; U.S. citizen or resident of one of the 50 states; email address and valid home address required.",
    "perks": [
      "Get paid up to 2 days early with direct deposit (funds generally made available the day the payment file is received)",
      "Free debit card replacement"
    ],
    "otherFees": [
      "Out-of-network ATM withdrawal: $2.50 per withdrawal (ATM operator may charge its own fee)",
      "Over-the-counter (OTC) cash withdrawal: $2.50 per withdrawal",
      "Instant Transfer of Funds Out: 1.75% of the amount transferred",
      "Cash deposit fees may apply at retailers other than Walgreens and Duane Reade"
    ],
    "restrictions": [
      "Cash deposit limits: up to 3 deposits and $1,000 every 24 hours, up to $10,000 per month",
      "SpotMe limit is set by Chime and can change at any time",
      "Checking account itself pays no interest"
    ],
    "highlights": [
      "No monthly fees and no minimum opening deposit",
      "Fee-free overdraft up to $200 with SpotMe for eligible members",
      "Over 47,000 fee-free ATMs",
      "Free cash deposits at Walgreens and Duane Reade"
    ],
    "sourceUrls": [
      "https://www.chime.com/online-banking/checking-account/",
      "https://www.chime.com/online-banking/spotme/",
      "https://www.chime.com/online-banking/no-fees/",
      "https://www.chime.com/policies/bancorp/deposit-account-agreement/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.chime.com/online-banking/checking-account/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for fee-free overdraft with direct deposit",
      "why": "Chime charges no monthly or overdraft fees and requires no opening deposit. Members with $200 or more in monthly qualifying direct deposits can overdraw up to $200 fee-free through SpotMe.",
      "goodFor": "People who receive direct deposit and want a no-fee mobile account with a large fee-free ATM network.",
      "watchOut": "Chime is not a bank; deposits are held at partner banks. SpotMe starts at up to $20, and out-of-network ATM and over-the-counter withdrawals cost $2.50 each."
    }
  },
  {
    "id": "current-account",
    "brand": "Current",
    "institution": "Finco Services, Inc. dba Current (banking services provided by Cross River Bank)",
    "product": "Current Account (spending account)",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "No interest",
      "conditions": "The spending balance itself has no stated rate. Savings Pods 'Boost' bonus: 4.00% or 0.25% annually on up to $2,000 per Savings Pod (up to $6,000 total); 4.00% requires at least one Eligible Payroll Deposit of $200 or more over a 35-day period; remaining balance earns 0.00%. Variable."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "fintech",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": "No minimum balance fees; no minimum opening deposit stated",
    "minimumBalanceForRate": "$0.01 in a Savings Pod to earn Boost",
    "overdraft": "Fee-Free Overdraft (also called Overdrive): optional, opt-in; no interest or fees. Requires age 18+, an account in good standing and one Eligible Payroll Deposit of at least $200 over the preceding 35-day period. The limit is set by Current at its sole discretion and may change; no dollar limit is published in the terms. Negative balances must be repaid within 60 days. Not available to Teen Accountholders.",
    "foreignTransactionFee": "3% of the full transaction amount (minimum $0.50)",
    "insurance": "Current is a financial technology company, not an FDIC-insured bank. Banking services provided by Cross River Bank, Member FDIC. FDIC insurance up to $250,000 on a pass-through basis through Cross River Bank when certain conditions are met.",
    "access": "Mobile app; over 40,000 fee-free in-network Allpoint ATMs; in-store cash deposits at retailers such as CVS, Walgreens and McDonald's; no branches.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Fee-Free Overdraft requires age 18 or older.",
    "perks": [
      "Paycheck up to 2 days faster with direct deposit",
      "Points on eligible purchases (requires Eligible Payroll Deposit of $200+ over 35 days and/or a Current Max subscription)"
    ],
    "otherFees": [
      "Out-of-network ATM fee: $2.50 per transaction per current.com (the Build Card disclosure PDF lists $3.50 at non-Allpoint ATMs)",
      "Cash deposit fee: $3.50 per deposit",
      "Late payment fees may apply on the Build Card"
    ],
    "restrictions": [
      "Overdraft limit is discretionary and not published",
      "Boost rate applies only up to $2,000 per Savings Pod",
      "Mobile check deposits, cash deposits and P2P transfers do not count as Eligible Payroll Deposits"
    ],
    "highlights": [
      "No minimum balance fees",
      "Fee-free overdraft for members with qualifying payroll deposits",
      "Over 40,000 fee-free Allpoint ATMs",
      "Up to 4.00% bonus on Savings Pods with qualifying payroll deposit"
    ],
    "sourceUrls": [
      "https://current.com/",
      "https://current.com/spend/",
      "https://cdn.current.com/agreements/current_fee-free_overdraft_terms_11_03_2026.pdf",
      "https://cdn.current.com/agreements/rate-fees-information_12_08_2026.pdf"
    ],
    "rateTable": [
      {
        "label": "Savings Pods Boost with Eligible Payroll Deposit of $200+ (up to $2,000 per pod, $6,000 total)",
        "value": "4.00%"
      },
      {
        "label": "Savings Pods Boost without qualifying payroll deposit",
        "value": "0.25%"
      },
      {
        "label": "Savings Pod balances above the cap",
        "value": "0.00%"
      }
    ],
    "officialUrl": "https://current.com/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for savings bonus tied to payroll deposit",
      "why": "Current pairs a spending account with Savings Pods that earn a 4.00% bonus on up to $6,000 total when a $200 or larger payroll deposit arrives, plus fee-free overdraft and access to over 40,000 Allpoint ATMs.",
      "goodFor": "Workers paid by direct deposit who want mobile-only banking with a savings bonus on smaller balances.",
      "watchOut": "Current is not a bank. Cash deposits cost $3.50 each, foreign transactions cost 3%, and the overdraft limit is set at Current's discretion with no published amount."
    }
  },
  {
    "id": "varo-bank-account",
    "brand": "Varo",
    "institution": "Varo Bank, N.A.",
    "product": "Varo Bank Account",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "No interest",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "fintech",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0 (no monthly fees; no minimum balance, maintenance, overdraft or account fees)",
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": "No overdraft fees. Transactions are declined when there are not sufficient funds. Separate Varo Advance cash advances of $20 to $250 initially carry fees of $1.60 to $100 based on amount and are subject to qualification.",
    "foreignTransactionFee": null,
    "insurance": "Varo Bank, N.A., Member FDIC. Money is FDIC-insured up to $250,000 directly with Varo.",
    "access": "Mobile app; over 40,000 fee-free U.S. Allpoint ATMs; free cash deposits at over 7,000 stand-alone CVS locations ($20 to $500 per transaction); no branches.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [
      "Get paid up to 2 days early with direct deposit from employer and government payers",
      "Cashback on select brands/retailers, up to $750 per calendar month"
    ],
    "otherFees": [
      "Out-of-network and international ATM withdrawals: $3.50 per transaction (third-party ATM fees may also apply)",
      "Over-the-counter cash withdrawal: $2.50 per transaction",
      "Cash deposits at other participating retailers: retailer may charge up to $5.95 per transaction",
      "Instant transfer to a debit card at another bank: 1.75% of the transfer amount"
    ],
    "restrictions": [
      "CVS cash deposits limited to $20-$500 per transaction; excludes CVS inside hospitals, military bases and Target",
      "Mobile deposit access and limits depend on account age and activity"
    ],
    "highlights": [
      "Chartered bank with direct FDIC insurance",
      "No monthly, minimum balance or overdraft fees",
      "Free cash deposits at stand-alone CVS locations",
      "Over 40,000 fee-free Allpoint ATMs"
    ],
    "sourceUrls": [
      "https://www.varomoney.com/bank-account/",
      "https://www.varomoney.com/privacy-legal/fees/",
      "https://www.varomoney.com/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.varomoney.com/bank-account/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for a fee-free account at a chartered bank",
      "why": "Varo holds its own bank charter, so deposits are FDIC-insured directly with Varo up to $250,000. The account has no monthly or overdraft fees and allows free cash deposits at stand-alone CVS stores.",
      "goodFor": "People who want app-based banking with direct FDIC membership and free in-network ATM access.",
      "watchOut": "Out-of-network and international ATM withdrawals cost $3.50 each. Purchases that exceed the balance are declined, and cash deposits outside CVS can cost up to $5.95."
    }
  },
  {
    "id": "wealthfront-cash-account",
    "brand": "Wealthfront",
    "institution": "Wealthfront Brokerage LLC (not a bank; deposits swept to program banks)",
    "product": "Wealthfront Cash Account",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "3.80% base APY",
      "conditions": "Base APY is provided by program banks and is variable. Page advertises 'Earn up to 4.70% APY': +0.65% APY for 3 months on up to $150,000 for new clients who fund a Cash Account, and +0.25% APY for clients who invest and deposit monthly (monthly direct deposit of $1,000 or recurring deposits of $2,500 into any account)."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "fintech",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0 (zero account fees)",
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Wealthfront is not a bank. Cash Account deposits are swept to up to 32 program banks, each with its own federally insured $250,000 limit: up to $8M in FDIC insurance eligibility through program banks (up to $16M for joint accounts).",
    "access": "App and web; debit card; 19,000+ free ATMs nationwide; 2 out-of-network U.S. ATM fees reimbursed per month (up to $7.50 each); account and routing numbers for bill pay; mobile check deposit; no branches.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [
      "Free instant withdrawals to external accounts in the RTP or FedNow networks",
      "Free wire transfers to title and escrow companies and to your own accounts elsewhere",
      "Joint Cash Accounts available"
    ],
    "otherFees": [],
    "restrictions": [
      "Brokerage cash account, not a bank checking account",
      "Boosts are temporary or conditional; base rate applies after the first 3 months",
      "No cash deposit option described on the official pages"
    ],
    "highlights": [
      "3.80% base APY as of 12/11/2026 with zero account fees",
      "Up to $8M FDIC insurance eligibility through program banks",
      "Debit card, routing number and mobile check deposit",
      "Two out-of-network ATM fees reimbursed per month"
    ],
    "sourceUrls": [
      "https://www.wealthfront.com/cash",
      "https://www.wealthfront.com/cash"
    ],
    "rateTable": [
      {
        "label": "Base APY (all balances)",
        "value": "3.80% APY"
      },
      {
        "label": "New-client boost, 3 months, up to $150,000",
        "value": "+0.65% APY"
      },
      {
        "label": "Ongoing boost for clients who invest and deposit monthly",
        "value": "+0.25% APY"
      }
    ],
    "officialUrl": "https://www.wealthfront.com/cash",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for high yield with checking features",
      "why": "The Cash Account pays a 3.80% base APY as of 12/11/2026 with zero account fees, while offering a debit card, routing number and up to $8M in FDIC insurance eligibility through program banks.",
      "goodFor": "Savers who want one account for yield and everyday payments and do not need to deposit cash.",
      "watchOut": "Wealthfront is not a bank; funds are swept to program banks. The advertised 4.70% depends on a 3-month new-client boost and a monthly deposit and investing requirement."
    }
  },
  {
    "id": "axos-checking",
    "brand": "Axos Bank",
    "institution": "Axos Bank",
    "product": "Axos Checking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "Up to 1.00% APY",
      "conditions": "Promotional rate: 1.00% APY when the account receives monthly qualifying direct deposits of at least $1 in total; base rate 0.00% APY. Accurate as of 11/19/2026; promotional terms subject to change or removal without notice."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0 (no monthly maintenance, balance, opening or overdraft fees)",
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": "No minimum balance; requires qualifying direct deposits of at least $1 per month",
    "overdraft": "No overdraft fees",
    "foreignTransactionFee": null,
    "insurance": "FDIC insured through Axos Bank, up to $250K (up to $500K with a joint account).",
    "access": "Online and mobile; 95,000+ ATMs nationwide with unlimited domestic ATM fee reimbursements; no branch required.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [
      "Early payday: get paid up to 2 days early (subject to payer support and timing)",
      "Unlimited domestic ATM fee reimbursements"
    ],
    "otherFees": [],
    "restrictions": [
      "1.00% APY is promotional and requires monthly qualifying direct deposit"
    ],
    "highlights": [
      "Up to 1.00% APY with $1 in monthly qualifying direct deposits",
      "No monthly maintenance or overdraft fees",
      "Unlimited domestic ATM fee reimbursements",
      "Paycheck up to 2 days early"
    ],
    "sourceUrls": [
      "https://www.axosbank.com/personal/bank/checking-accounts",
      "https://www.axosbank.com/personal/bank/checking-accounts/axos-checking"
    ],
    "rateTable": [
      {
        "label": "With monthly qualifying direct deposits of at least $1",
        "value": "1.00% APY"
      },
      {
        "label": "Base rate",
        "value": "0.00% APY"
      }
    ],
    "officialUrl": "https://www.axosbank.com/personal/bank/checking-accounts/axos-checking",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for unlimited domestic ATM fee refunds",
      "why": "Axos Checking has no monthly maintenance or overdraft fees, reimburses domestic ATM fees without a cap, and pays a promotional 1.00% APY when at least $1 in qualifying direct deposits arrives each month.",
      "goodFor": "Online-banking users who use many different ATMs and can route a direct deposit to the account.",
      "watchOut": "The 1.00% APY is promotional and can change or end without notice; without qualifying direct deposit the base rate is 0.00% APY."
    }
  },
  {
    "id": "chase-secure-banking-young-adult",
    "brand": "Chase",
    "institution": "JPMorgan Chase Bank, N.A.",
    "product": "Chase Secure Banking (ages 17-24 fee waiver)",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "No interest",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "student",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$4.95 or $0",
    "monthlyFeeWaiver": "$0 with ONE of: $250+ in qualifying electronic deposits each statement period, or an account owner who is 17-24 years old. New and converted accounts are not charged for at least the first two statement periods.",
    "minimumDeposit": "No minimum deposit to open",
    "minimumBalanceForRate": null,
    "overdraft": "No overdraft fees with a Chase Secure Banking account",
    "foreignTransactionFee": null,
    "insurance": "JPMorgan Chase Bank, N.A. Member FDIC",
    "access": "5,000 branches and 14,000 ATMs; Chase Mobile app; no paper checks. Fees may be charged by Chase and the ATM owner for non-Chase ATMs.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": "Get $175 as a new Chase banking customer: open a new Chase Secure Banking account and complete at least 10 qualifying transactions within 90 days. Offer expires 04/14/2027.",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Monthly fee waived for any account owner age 17-24 (no student status required). 17-year-olds must open at a Chase branch.",
    "perks": [
      "Eligible direct deposits up to two business days early",
      "No fees to cash checks"
    ],
    "otherFees": [
      "Non-Chase ATM fees may be charged by both Chase and the ATM owner (amount not captured)"
    ],
    "restrictions": [
      "Paper checks not available",
      "Zelle, cash, checks, wires and interest do not count as qualifying electronic deposits",
      "Bonus not available to existing Chase checking customers or those who closed an account within 90 days"
    ],
    "highlights": [
      "$0 monthly fee for account owners ages 17-24",
      "No overdraft fees",
      "No minimum deposit to open",
      "Direct deposits up to two business days early"
    ],
    "sourceUrls": [
      "https://personal.chase.com/personal/secure-banking",
      "https://personal.chase.com/personal/checking",
      "https://media.chase.com/news/chase-accelerates-support-for-the-next-generation-with-modern-banking-solutions",
      "https://www.chase.com/personal/offers/chase-college-checking-offer",
      "https://www.chase.com/personal/offers/chase-secure-banking-starter-account-offer"
    ],
    "rateTable": [],
    "officialUrl": "https://personal.chase.com/personal/secure-banking",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for young adults wanting branch access",
      "why": "Chase waives the $4.95 monthly fee for any account owner age 17 to 24, student or not. The account has no overdraft fees, no minimum deposit and access to 5,000 branches and 14,000 ATMs.",
      "goodFor": "People ages 17 to 24 who want a big-bank account with branches and no overdraft fees.",
      "watchOut": "No paper checks. After age 24 the $4.95 fee applies unless you receive $250 in qualifying electronic deposits per statement period. Non-Chase ATM use can cost fees."
    }
  },
  {
    "id": "chase-high-school-checking",
    "brand": "Chase",
    "institution": "JPMorgan Chase Bank, N.A.",
    "product": "Chase High School Checking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "No interest",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "teen",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0 Monthly Service Fee",
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": "No overdraft fees. Standard Overdraft Practice and Chase Debit Card Coverage are not available.",
    "foreignTransactionFee": null,
    "insurance": "JPMorgan Chase Bank, N.A. Member FDIC",
    "access": "More than 14,000 ATMs and 5,000 branches; Chase Mobile app; debit card.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": "After the teen turns 19, the account converts to a Chase Total Checking account.",
    "reportsToBureaus": null,
    "eligibility": "Teens ages 13-17 at account opening. A parent or guardian must be a co-owner and have a qualifying Chase checking account linked to the teen's account. Must be opened in a branch with both the parent/guardian and student present.",
    "perks": [],
    "otherFees": [],
    "restrictions": [
      "Branch-only account opening",
      "Parent/guardian co-owner with a linked qualifying Chase checking account required (Chase College Checking does not qualify as the linked account)"
    ],
    "highlights": [
      "$0 monthly service fee",
      "No overdraft fees",
      "Parent co-owned with access to 14,000+ Chase ATMs"
    ],
    "sourceUrls": [
      "https://www.chase.com/personal/checking/high-school-checking",
      "https://personal.chase.com/personal/checking"
    ],
    "rateTable": [],
    "officialUrl": "https://www.chase.com/personal/checking/high-school-checking",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for teens whose parents bank at Chase",
      "why": "Chase High School Checking has a $0 monthly service fee and no overdraft fees for teens ages 13 to 17, co-owned by a parent with a linked Chase checking account.",
      "goodFor": "Families already at Chase who want a teen account with branch and ATM access.",
      "watchOut": "Must be opened in a branch with parent and teen present, and the parent needs a qualifying Chase checking account. It converts to Chase Total Checking after age 19."
    }
  },
  {
    "id": "capital-one-money-teen-checking",
    "brand": "Capital One",
    "institution": "Capital One, N.A.",
    "product": "MONEY Teen Checking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "0.10% APY",
      "conditions": "Applies to all account balances. Variable; advertised rate effective as of 11/19/2026."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "teen",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0 (no monthly or maintenance fees, even after the teen turns 18)",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "No minimum deposit to open, keep or use the account",
    "minimumBalanceForRate": "None",
    "overdraft": "No overdraft fee listed. Capital One may refuse a withdrawal or transfer when the Available Balance is not enough; any overdraft must be covered immediately with a deposit.",
    "foreignTransactionFee": null,
    "insurance": "Capital One, N.A., Member FDIC. Account balance insured up to the FDIC's allowable limits.",
    "access": "70,000 fee-free Capital One and partner ATMs (Allpoint, MoneyPass and Capital One branded); Capital One Mobile app with mobile check deposit; free Add Cash in Store at participating retailers (age 13+); teen debit card.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": "At 18 the teen can choose to open a 360 Checking account and transfer the balance; otherwise the MONEY Teen Checking account stays open with no fees.",
    "reportsToBureaus": null,
    "eligibility": "Kids as young as 6 can be joint account holders with a parent or legal guardian (required joint owner if the child is 12 or younger). Only one parent or legal guardian can open the account, and only one MONEY Teen Checking account is allowed per teen. Parent does not need a Capital One account stated; parents do not receive a debit card.",
    "perks": [
      "Zelle for youths 13 and older with the adult's consent (up to $500 per day)",
      "Parental controls and joint ownership"
    ],
    "otherFees": [
      "Cashier's check purchased at a Capital One location: $10.00",
      "Out-of-network ATM owners may charge a fee (Capital One does not)"
    ],
    "restrictions": [
      "Under 18: $500 per day limit on card purchases and withdrawals",
      "Add Cash in Store, mobile payments and Zelle require age 13+"
    ],
    "highlights": [
      "No monthly fees or minimums",
      "Earns 0.10% APY on all balances",
      "Available from age 6 with a parent joint owner",
      "70,000 fee-free ATMs"
    ],
    "sourceUrls": [
      "https://www.capitalone.com/bank/checking-accounts/teen-checking-account/",
      "https://www.capitalone.com/bank/disclosures/checking-accounts/teen-checking-account/"
    ],
    "rateTable": [
      {
        "label": "All balances",
        "value": "0.10% APY"
      }
    ],
    "officialUrl": "https://www.capitalone.com/bank/checking-accounts/teen-checking-account/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for kids under 13",
      "why": "MONEY Teen Checking can be opened for children as young as 6 with a parent joint owner, charges no monthly fees, requires no minimum deposit and pays 0.10% APY on all balances.",
      "goodFor": "Parents who want a no-fee joint account with a debit card for a child or teen.",
      "watchOut": "Youths under 18 are limited to $500 per day in card purchases and withdrawals, and several features, including Zelle and cash deposits in stores, require age 13."
    }
  },
  {
    "id": "bofa-advantage-safebalance-under-25",
    "brand": "Bank of America",
    "institution": "Bank of America, N.A.",
    "product": "Bank of America Advantage SafeBalance Banking (student / under 25 terms)",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "No interest",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "student",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$4.95 each month",
    "monthlyFeeWaiver": "Waived each statement cycle when ONE applies: an account owner is under the age of 25 (fiduciary accounts do not qualify); OR a minimum daily balance of $500 or more; OR an owner is enrolled in BofA Rewards at the Preferred Plus tier or higher.",
    "minimumDeposit": "$25 or more",
    "minimumBalanceForRate": null,
    "overdraft": "No overdraft item fees. Account is set to Decline All (cannot be changed): transactions are declined or returned unpaid when they exceed the available balance. The balance can still go negative in limited cases (e.g., a tip added after authorization) without an overdraft fee.",
    "foreignTransactionFee": null,
    "insurance": "Bank of America, N.A. Member FDIC",
    "access": "Bank of America financial centers and ATMs (no ATM fee); debit card; Online and Mobile Banking; Zelle; no paper checks.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Teens ages 16+ may apply as sole owner; teens under 16 may open with a parent co-owner at a financial center. Monthly fee waiver applies while an owner is under 25 (no student enrollment required).",
    "perks": [],
    "otherFees": [
      "Non-Bank of America ATM in the U.S.: $2.50 plus any operator fee (rising to $3.00 effective February 19, 2027)",
      "Non-Bank of America ATM outside the U.S.: $5.00 plus any operator fee",
      "Stop payment: $30.00 (waived for debit card or Bill Pay transactions)",
      "Cashier's check: $15.00",
      "Domestic wire: $15.00 incoming, $30.00 outgoing",
      "Rush card replacement: $15.00",
      "Non-Bank of America teller withdrawal: greater of $5.00 or 3% of the amount (maximum $10.00)"
    ],
    "restrictions": [
      "Cannot write paper checks; any check written is returned unpaid",
      "Adding an under-25 owner to an existing account may take 3 business days before the waiver applies",
      "Fee waiver ends at age 25 unless another waiver is met"
    ],
    "highlights": [
      "No monthly maintenance fee for owners under 25",
      "No overdraft item fees",
      "Teens 16+ can be sole owner",
      "$25 minimum opening deposit"
    ],
    "sourceUrls": [
      "https://info.bankofamerica.com/en/student-banking",
      "https://info.bankofamerica.com/en/student-banking/banking-accounts",
      "https://www.bankofamerica.com/salesservices/deposits/resources/safebalance-clarity-statement/"
    ],
    "rateTable": [],
    "officialUrl": "https://info.bankofamerica.com/en/student-banking/banking-accounts",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for under-25s who want no overdraft fees",
      "why": "The $4.95 monthly fee is waived while an account owner is under 25, and the account declines transactions rather than charging overdraft item fees. Teens 16 and older can open it as sole owner.",
      "goodFor": "Students and young adults under 25 who want a checkless big-bank account with branch access.",
      "watchOut": "No paper checks. Non-Bank of America ATMs cost $2.50 in the U.S., rising to $3.00 on February 19, 2027. From age 25 the fee applies without a $500 daily balance or qualifying rewards tier."
    }
  },
  {
    "id": "us-bank-smartly-checking-student",
    "brand": "U.S. Bank",
    "institution": "U.S. Bank National Association",
    "product": "U.S. Bank Smartly Checking (young adult / student terms)",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "0.001% APY",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "student",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$12",
    "monthlyFeeWaiver": "Always waived for account owners ages 13-24 (Youth 13-17 and Young Adult 18-24 customer groups). Otherwise waived for the first 2 statement periods, then with one of: combined monthly direct deposits of $1,500+; average account balance of $1,500+; U.S. Bank Smartly Visa Signature Card; eligible small business checking; qualifying Smart Rewards tier; or age 65+/military groups.",
    "minimumDeposit": "$25",
    "minimumBalanceForRate": null,
    "overdraft": "Overdraft Paid Fee $36.00 per item of $5.01 or more, maximum three per day; no fee when the end-of-day Available Balance is overdrawn $50.00 or less. Overdraft Fee Forgiven: fees waived if the Available Balance is $0 or more at 11 p.m. ET on the review day with qualifying deposits. Overdraft Protection Transfer Fees are waived on Smartly Checking.",
    "foreignTransactionFee": "International Processing Fee: 3% of transaction (U.S. dollars or international currency)",
    "insurance": "Deposit products are offered by U.S. Bank National Association. Member FDIC.",
    "access": "U.S. Bank branches; 4,000+ no-fee U.S. Bank ATMs; MoneyPass surcharge-free ATM network (a Non-U.S. Bank ATM Transaction Fee may still apply); mobile and online banking; mobile check deposit; Zelle.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Student page targets young adults and students ages 18-24. Ages 13-17 must open jointly with an adult, online or at a branch.",
    "perks": [
      "ATM transaction fees waived on the first four Non-U.S. Bank ATM transactions per statement period for ages 13-24",
      "Wire transfer fees waived for the first two incoming wires per statement period (ages 18-24)",
      "Complimentary Greenlight account when an eligible U.S. Bank checking account is the funding source"
    ],
    "otherFees": [
      "Non-U.S. Bank ATM transaction (international or domestic): $3.00, plus any ATM owner surcharge",
      "Debit card cash advance fee: $2.00",
      "Overdraft Protection Transfer Fee from a linked credit account: $12.50 (waived on Smartly Checking)"
    ],
    "restrictions": [
      "There is no separately named U.S. Bank Student Checking; students use U.S. Bank Smartly Checking with age-based benefits",
      "Age-based fee waiver ends after age 24",
      "Mobile check deposits generally do not qualify for Overdraft Fee Forgiven"
    ],
    "highlights": [
      "$12 monthly fee always waived for ages 13-24",
      "First four non-U.S. Bank ATM transaction fees waived per statement period",
      "No overdraft fee when overdrawn $50 or less",
      "$25 minimum opening deposit"
    ],
    "sourceUrls": [
      "https://www.usbank.com/bank-accounts/checking-accounts/student-checking-account.html",
      "https://www.usbank.com/bank-accounts/checking-accounts/bank-smartly-checking.html",
      "https://www.usbank.com/dam/en/documents/pdfs/disclosures/consumer-pricing-information.pdf"
    ],
    "rateTable": [
      {
        "label": "Balance $0-$24,999.99",
        "value": "0.001% APY"
      },
      {
        "label": "Balance $25,000.00 or more",
        "value": "0.005% APY"
      }
    ],
    "officialUrl": "https://www.usbank.com/bank-accounts/checking-accounts/student-checking-account.html",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for students wanting branches and ATM waivers",
      "why": "U.S. Bank waives the $12 monthly fee on Smartly Checking for account owners ages 13 to 24 and waives its own fee on the first four non-U.S. Bank ATM transactions each statement period.",
      "goodFor": "Students and young adults who live near U.S. Bank branches and want a full-service checking account.",
      "watchOut": "Overdraft Paid Fees are $36.00 per item, up to three per day, when overdrawn more than $50. The age-based waiver ends after 24, and international transactions carry a 3% processing fee."
    }
  },
  {
    "id": "us-bank-teen-checking",
    "brand": "U.S. Bank",
    "institution": "U.S. Bank National Association",
    "product": "Teen Checking (U.S. Bank Smartly Checking for ages 13-17)",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "Not stated",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "teen",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0 for clients under 18 (standard $12 Monthly Maintenance Fee is waived for clients age 13-24)",
    "monthlyFeeWaiver": "Waived for Youth (ages 13-17) and Young Adult (ages 18-24) account owners; otherwise $12 unless one of: $1,500+ combined monthly direct deposits, $1,500+ average account balance, owner of a U.S. Bank Smartly Visa Signature Card, owner of an eligible small business checking account, or a qualifying Smart Rewards tier.",
    "minimumDeposit": "$25 opening deposit (internal or external transfer, or credit or debit card)",
    "minimumBalanceForRate": null,
    "overdraft": "Overdraft Paid Fee $36 per item ($5.00 or less: no charge); Overdraft Fee Forgiven waives the fee(s) if the Available Balance is $0 or more by 11 p.m. ET with qualifying deposits. Overdraft Protection Transfer Fees from linked deposit accounts are waived on Smartly Checking.",
    "foreignTransactionFee": "International Processing Fee: 3% of transaction (U.S. dollars or international currency)",
    "insurance": "Deposit products are offered by U.S. Bank National Association. Member FDIC.",
    "access": "Over 4,000 fee-free U.S. Bank ATMs; MoneyPass surcharge-free network (surcharge refunds on request); contactless U.S. Bank Visa Debit Card; U.S. Bank Mobile App and online banking; works with Venmo, Zelle, Apple Pay and Cash App.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": "At 18 the account can continue to be used as before; it does not automatically change. The teen can work with a banker to move to an individual account, and the parent can keep or remove access. The fee waiver continues for ages 18-24.",
    "reportsToBureaus": null,
    "eligibility": "Teens ages 13-17 with a parent or adult co-owner (shared ownership). Opening requires Social Security numbers for both the adult and the teen and proof of identity for the teen (such as a birth certificate or photo ID). Can be applied for online.",
    "perks": [
      "Youth owners (13-17): non-U.S. Bank ATM transaction fees waived on the first four transactions per statement period",
      "Two debit cards on request, one for the parent and one for the teen",
      "Parents can set ATM and purchase limits and alerts in mobile and online banking",
      "Monthly Maintenance Fee waived on U.S. Bank Smartly Savings for youth owners"
    ],
    "otherFees": [
      "Non-U.S. Bank ATM transaction: $3.00 (first four per statement period waived for youth owners); ATM owners may add a surcharge",
      "Overdraft Protection Transfer Fee from a linked credit account: $12.50",
      "Cashier's check: $10.00",
      "Debit card cash advance: $2.00",
      "Dormant account: $5.00 per month (unless excluded or restricted by state law)"
    ],
    "restrictions": [
      "Account closes automatically after four consecutive months with a zero balance and no activity",
      "Mobile check deposits do not qualify for Overdraft Fee Forgiven"
    ],
    "highlights": [
      "$0 monthly maintenance fee for teens 13-17",
      "$25 to open, can be applied for online",
      "4 non-U.S. Bank ATM fees waived per statement period",
      "Account continues after 18 with no fee through age 24"
    ],
    "sourceUrls": [
      "https://www.usbank.com/bank-accounts/checking-accounts/teen.html",
      "https://www.usbank.com/content/dam/usbank/en/documents/pdfs/disclosures/consumer-pricing-information.pdf"
    ],
    "rateTable": [],
    "officialUrl": "https://www.usbank.com/bank-accounts/checking-accounts/teen.html",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for teens who will keep the account into college",
      "why": "U.S. Bank's teen account is a Bank Smartly Checking account with the $12 monthly fee waived for owners ages 13-24, a $25 opening deposit and the first four non-U.S. Bank ATM fees waived each statement period for youth owners.",
      "goodFor": "Families who want a full-featured checking account a teen can keep without fees well past 18, with parent spending limits and alerts.",
      "watchOut": "It is a standard checking account, so a $36 Overdraft Paid Fee can apply (unless forgiven with qualifying deposits), and it takes $25 to open."
    }
  },
  {
    "id": "huntington-teen-banking-checking",
    "brand": "Huntington",
    "institution": "The Huntington National Bank",
    "product": "Teen Banking Checking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "None",
      "conditions": "Interest Bearing: No (per the Teen Banking Checking account charges form)."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "teen",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$5 per month, waived when an owner also owns a Huntington Perks Checking, Platinum Perks Checking, SmartInvest Checking or Private Client Account",
    "monthlyFeeWaiver": "An owner on the account also owns a Huntington Perks Checking, Huntington Platinum Perks Checking, SmartInvest Checking or Private Client Account through the same statement period.",
    "minimumDeposit": "None (no minimum deposit needed to open)",
    "minimumBalanceForRate": null,
    "overdraft": "No overdraft fees and no return fees. Transactions beyond the available balance are generally not permitted; if one overdraws the account through network processing (for example, an added tip), no fee is assessed.",
    "foreignTransactionFee": "3% of the amount of each debit card or ATM transaction processed in a foreign currency or outside the U.S.",
    "insurance": "The Huntington National Bank is Member FDIC.",
    "access": "Huntington ATMs free; teen debit card (Mastercard) usable in digital wallets and payment apps; Huntington Mobile Banking app and Online Banking (online access from age 13); Zelle.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": "After 18 the account does not close automatically or require moving to a new product; spending settings and no overdraft fees stay active, and some Zelle and digital wallet limits may be lifted.",
    "reportsToBureaus": null,
    "eligibility": "Joint account for one minor (any age under 18) and one primary adult co-owner age 18+ who is the parent or legal guardian (or has the parent's or guardian's consent). Must be opened in person at a Huntington branch with both teen and adult present; the adult brings two forms of government-issued ID. Additional adults can be added as co-owners who can only monitor. One teen per account. Huntington operates branches in 21 states.",
    "perks": [
      "Parent spending settings through My Circle: more than 50 merchant categories, per-transaction, daily and weekly limits, ATM access controls",
      "Alerts for low balance, blocked transactions and more",
      "Monthly maintenance fee waived on a paired Premier or Relationship Savings account",
      "Exclusive teen debit card design"
    ],
    "otherFees": [
      "Non-Huntington ATM transaction: $3.50 plus any ATM owner fee",
      "Stop payment: $31.00",
      "Cashier's check: $6.00",
      "Expedited debit card delivery: $25.00",
      "Foreign currency fee: $15.00",
      "Incoming wire (domestic or international): $15.00; outgoing domestic wire $25.00; outgoing international wire $75.00"
    ],
    "restrictions": [
      "Children under 13 cannot use Online Banking; they can make debit card purchases and ATM check deposits",
      "Under 18: lower limits for Zelle, Bill Pay and external transfers",
      "An adult must always remain a co-owner; if the adult removes themself, the account is closed",
      "The adult co-owner must activate the card and handle PIN resets, lost or stolen cards and card locks"
    ],
    "highlights": [
      "No overdraft fees",
      "No minimum deposit to open",
      "Open for children of any age with an adult co-owner",
      "Detailed parent spending controls"
    ],
    "sourceUrls": [
      "https://www.huntington.com/Personal/checking/teen",
      "https://www.huntington.com/-/media/pdf/RRTEENCHKRPAC.pdf",
      "https://www.huntington.com/About-Us"
    ],
    "rateTable": [],
    "officialUrl": "https://www.huntington.com/Personal/checking/teen",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for parent spending controls",
      "why": "Huntington Teen Banking lets the adult co-owner set limits across more than 50 spending categories, charges no overdraft fees, needs no opening deposit and is available for minors of any age.",
      "goodFor": "Families near a Huntington branch, especially those who already have Huntington Perks, Platinum Perks or SmartInvest Checking.",
      "watchOut": "It must be opened in a branch with teen and adult present, it does not pay interest, and it costs $5 a month unless an owner has an eligible Huntington checking account."
    }
  },
  {
    "id": "ufb-direct-portfolio-savings",
    "brand": "UFB Direct",
    "institution": "Axos Bank",
    "product": "UFB Portfolio Savings",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "Up to 4.01% APY for up to 6 months (standard 3.26% APY)",
      "conditions": "4.01% APY is a promotional APY Boost for new UFB customers who open with promo code UFB75 between October 1, 2026 and February 1, 2027; it applies for the first six statement cycles. Standard rate is 3.26% APY (3.21% rate) on all balance tiers. Variable, tiered rate account; rates may change as often as daily."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0 (no maintenance or service fees)",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$0 (no minimum deposit requirement)",
    "minimumBalanceForRate": "None stated; same APY on all tiers",
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "FDIC insured through Axos Bank (FDIC Certificate 35546) up to $250K individual and $500K joint; deposits at all Axos Bank brands are combined, not separately insured",
    "access": "Online banking, mobile app with mobile check deposit, SMS banking; complimentary ATM card; free transfers between direct deposit accounts. No branches.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": "APY Boost to 4.01% APY for the first six statement cycles with promo code UFB75; accounts opened October 1, 2026 through February 1, 2027",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Promotional rate only for new customers: anyone who has previously held any account with Axos Bank or UFB Direct is not eligible.",
    "perks": [],
    "otherFees": [],
    "restrictions": [
      "Promotional boost limited to one per primary account holder per 12-month period",
      "Promo code UFB75 must be entered in the application; offer ends 02/01/27",
      "Deposits are combined with other Axos Bank brands for FDIC limits"
    ],
    "highlights": [
      "3.26% standard APY on every balance tier",
      "No maintenance or service fees and no minimum deposit",
      "Complimentary ATM card",
      "Up to 4.01% APY for 6 months for new customers with code UFB75"
    ],
    "sourceUrls": [
      "https://www.ufbdirect.com/savings/high-yield-savings-account",
      "https://www.ufbdirect.com/"
    ],
    "rateTable": [
      {
        "label": "Promotional APY with code UFB75 (new customers, up to 6 months)",
        "value": "4.01% APY"
      },
      {
        "label": "Balance $0-$9,999.99",
        "value": "3.26% APY"
      },
      {
        "label": "Balance $10,000-$24,999.99",
        "value": "3.26% APY"
      },
      {
        "label": "Balance $25,000-$49,999.99",
        "value": "3.26% APY"
      },
      {
        "label": "Balance $50,000-$99,999.99",
        "value": "3.26% APY"
      },
      {
        "label": "Balance $100,000 or greater",
        "value": "3.26% APY"
      }
    ],
    "officialUrl": "https://www.ufbdirect.com/savings/high-yield-savings-account",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for a savings account with ATM card",
      "why": "UFB Portfolio Savings pays 3.26% APY on every balance tier with no maintenance fees, no minimum deposit and a complimentary ATM card. New customers using code UFB75 by 02/01/27 can earn 4.01% APY for up to six months.",
      "goodFor": "Savers who want one flat rate on any balance plus ATM card access to their savings.",
      "watchOut": "The 4.01% APY is temporary and only for people who never held an Axos Bank or UFB Direct account. The rate is variable, and UFB deposits share FDIC coverage with other Axos Bank brands."
    }
  },
  {
    "id": "everbank-performance-savings",
    "brand": "EverBank",
    "institution": "EverBank, N.A.",
    "product": "EverBank Performance Savings",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "4.20% APY",
      "conditions": "All balances. The APY displayed is for new accounts only and may not be applicable for existing accounts. Variable rate; the APY may change without notice. Interest compounded daily."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$0 to open",
    "minimumBalanceForRate": "No minimum balance required",
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "FDIC insured up to the standard $250K per depositor for each account ownership category",
    "access": "Available exclusively online and by phone; online transfers, mobile app, wire transfer; mobile check deposit up to $50,000 a day. No ATM access mentioned for this account.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Available exclusively online and by phone; the advertised APY is for new accounts only.",
    "perks": [],
    "otherFees": [],
    "restrictions": [
      "Advertised APY applies to new accounts only and may not apply to existing accounts"
    ],
    "highlights": [
      "4.20% APY on all balances for new accounts",
      "$0 to open and no minimum balance",
      "$0 monthly maintenance fee",
      "Mobile check deposits up to $50,000 a day"
    ],
    "sourceUrls": [
      "https://www.everbank.com/banking/performance-savings",
      "https://www.everbank.com/rates"
    ],
    "rateTable": [
      {
        "label": "All balances (new accounts)",
        "value": "4.20% APY"
      }
    ],
    "officialUrl": "https://www.everbank.com/banking/performance-savings",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for a single rate on any balance",
      "why": "EverBank Performance Savings pays 4.20% APY on all balances for new accounts, with $0 to open, no minimum balance and a $0 monthly maintenance fee. Mobile check deposits are allowed up to $50,000 a day.",
      "goodFor": "Savers opening a new online account who want the same rate regardless of balance.",
      "watchOut": "The 4.20% APY is for new accounts only and may not apply to existing accounts. It is a variable rate that may change without notice, and the page lists no ATM access."
    }
  },
  {
    "id": "citizens-access-savings",
    "brand": "Citizens Access",
    "institution": "Citizens Bank, N.A.",
    "product": "Citizens Access Savings",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "2.80% APY",
      "conditions": "2.80% APY for balances of $0.01 - $4,999.99; 2.80% APY for balances of $5,000.00 or more. Variable APY subject to increase or decrease daily after account opening without notice; not tied to an index."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0 (No service fees. No account opening fees.)",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$0.01",
    "minimumBalanceForRate": "$0.01",
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "FDIC insured up to the maximum amount allowed by law; Citizens Access and Citizens Bank, N.A. are treated as the same entity for FDIC limits (FDIC certificate #57957)",
    "access": "Online-only, no branches; Citizens Access mobile app. Withdraw by linking an external bank account for one-time or recurring transfers (restrictions apply) or by requesting a mailed check. No ATM card mentioned.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Personal high-yield savings accounts offered in: AL, AK, AR, AZ, CA, CO, CT, DC, DE, FL, GA, HI, IA, ID, IL, IN, KS, KY, LA, MA, MD, ME, MI, MN, MO, MS, MT, NC, ND, NE, NH, NJ, NM, NV, NY, OH, OK, OR, PA, RI, SC, SD, TN, TX, UT, VA, VT, WA, WI, WV, WY, AS, GU, MP, PR, TT, VI.",
    "perks": [],
    "otherFees": [],
    "restrictions": [
      "Access to funds only by external transfer or mailed check",
      "Deposits combined with Citizens Bank, N.A. for FDIC limits"
    ],
    "highlights": [
      "2.80% APY on all balances",
      "No service fees or account opening fees",
      "$0.01 minimum deposit"
    ],
    "sourceUrls": [
      "https://www.secure.citizensaccess.com/Citizens/personal/savings-cds/savings",
      "https://www.secure.citizensaccess.com/Citizens/home"
    ],
    "rateTable": [
      {
        "label": "Balance $0.01-$4,999.99",
        "value": "2.80% APY"
      },
      {
        "label": "Balance $5,000.00 or more",
        "value": "2.80% APY"
      }
    ],
    "officialUrl": "https://www.secure.citizensaccess.com/Citizens/personal/savings-cds/savings",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for a no-fee, penny-minimum savings",
      "why": "Citizens Access Savings pays 2.80% APY on all balances with no service fees or account opening fees and a $0.01 minimum deposit. It is an online-only division of Citizens Bank, N.A.",
      "goodFor": "Savers who want a simple online account with almost no opening requirement and no fees.",
      "watchOut": "Money comes out only by external transfer or mailed check. The variable APY can change daily, the page's rate date is 07/17/2026, and FDIC coverage is shared with Citizens Bank, N.A."
    }
  },
  {
    "id": "openbank-high-yield-savings",
    "brand": "Openbank",
    "institution": "Santander Bank, N.A.",
    "product": "Openbank High Yield Savings",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "4.00% APY",
      "conditions": "Standard variable APY is 4.00%. Variable-rate account; the rate may change at Openbank's discretion any time without notice. Rate and availability depend on the residential ZIP code entered during application. Personal accounts only."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$500",
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Openbank is a division of Santander Bank, N.A., Member FDIC. FDIC insured up to $250,000 per depositor, per ownership category; deposits at Santander Bank and Openbank are combined for FDIC limits (Cert #29950) and not separately insured",
    "access": "Openbank mobile app (smartphone required) and online. High Yield Savings accounts do not include checks or debit card functionality.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Must be 18+, have a U.S. mobile phone number and a smartphone for the Openbank app, and be a U.S. citizen or resident alien with a valid U.S. residential address. Page states the service area is every state in the U.S. and the District of Columbia; rate availability depends on residential ZIP code. Personal accounts only.",
    "perks": [],
    "otherFees": [],
    "restrictions": [
      "No checks or debit card",
      "$500 minimum deposit to open",
      "Rate and availability vary by residential ZIP code",
      "Deposits combined with Santander Bank for FDIC limits"
    ],
    "highlights": [
      "4.00% standard variable APY",
      "FDIC insured through Santander Bank, N.A."
    ],
    "sourceUrls": [
      "https://www.openbank.us/banking/high-yield-savings-account",
      "https://www.openbank.us/"
    ],
    "rateTable": [
      {
        "label": "Standard variable APY",
        "value": "4.00% APY"
      }
    ],
    "officialUrl": "https://www.openbank.us/banking/high-yield-savings-account",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for a high standard savings rate",
      "why": "Openbank High Yield Savings lists a 4.00% standard variable APY. Openbank is a division of Santander Bank, N.A., Member FDIC.",
      "goodFor": "App-first savers who can open with at least $500 and do not need card or check access.",
      "watchOut": "A $500 minimum deposit is required, and there are no checks or debit card. The rate depends on your ZIP code, and FDIC coverage is combined with Santander Bank deposits."
    }
  },
  {
    "id": "axos-one-savings",
    "brand": "Axos Bank",
    "institution": "Axos Bank",
    "product": "Axos ONE Savings",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "Up to 4.21% APY (boosted); base rate up to 1.00% APY",
      "conditions": "Boosted rate of 4.21% APY on the first $249,999.99 and 3.50% APY on the portion above, only in statement cycles when the linked Axos ONE Checking meets Option 1 (at least $1,500 in monthly qualifying direct deposits and a $1,500 average daily checking balance) or Option 2 (at least $5,000 in monthly qualifying deposits and a $5,000 average daily checking balance). Otherwise base rate of up to 1.00% APY. Variable; may change as often as daily."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0 (no monthly maintenance fees)",
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": "No savings minimum; boosted rate requires $1,500 or $5,000 average daily balance in Axos ONE Checking plus qualifying deposits",
    "overdraft": "No overdraft fees",
    "foreignTransactionFee": null,
    "insurance": "FDIC insured through Axos Bank (FDIC Certificate 35546); additional FDIC coverage of up to $2.5 million available through the Axos Insured Deposit Program",
    "access": "Online and mobile app; 95,000+ fee-free ATMs (via the Axos ONE bundle). No branches mentioned.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": "New customers: 0.79% APY above the boosted APY on the first $49,999.99 (total promotional APY of 5.00%) for the first six statement cycles; open the account by February 1, 2027",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Opened as part of the Axos ONE bundle (savings plus Axos ONE Checking). Promotional APY excludes anyone who holds or previously held an account with Axos Bank or UFB Direct.",
    "perks": [],
    "otherFees": [],
    "restrictions": [
      "Boosted APY requires qualifying deposits and average daily balance in the linked Axos ONE Checking each cycle",
      "Both accounts must be open and active on the 25th of the month and on the interest payment date",
      "Promotional APY requires average daily savings balance under $250,000.00; one promotional offer per primary account holder every 12 months"
    ],
    "highlights": [
      "4.21% APY on the first $249,999.99 when checking requirements are met",
      "No monthly maintenance fees, no minimum balance requirement, no overdraft fees",
      "95,000+ fee-free ATMs",
      "5.00% promotional APY on the first $49,999.99 for new customers for six cycles"
    ],
    "sourceUrls": [
      "https://www.axosbank.com/personal/bank/axos-one",
      "https://www.axosbank.com/personal/bank/savings-accounts",
      "https://www.axosbank.com/"
    ],
    "rateTable": [
      {
        "label": "Promotional (new customers, first $49,999.99, first six statement cycles, boosted requirements met)",
        "value": "5.00% APY"
      },
      {
        "label": "Boosted, first $249,999.99",
        "value": "4.21% APY"
      },
      {
        "label": "Boosted, balance above $249,999.99",
        "value": "3.50% APY"
      },
      {
        "label": "Base rate (requirements not met)",
        "value": "Up to 1.00% APY"
      }
    ],
    "officialUrl": "https://www.axosbank.com/personal/bank/axos-one",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for direct depositors bundling checking",
      "why": "Axos ONE Savings pays a boosted 4.21% APY on the first $249,999.99 when the linked Axos ONE Checking meets deposit and balance requirements, with no monthly maintenance fees and 95,000+ fee-free ATMs through the bundle.",
      "goodFor": "People willing to route at least $1,500 a month in direct deposits through Axos ONE Checking.",
      "watchOut": "Without the qualifying deposits and checking balance, the savings rate drops to a base of up to 1.00% APY. The 5.00% promotional APY is limited to new customers, the first $49,999.99 and six statement cycles."
    }
  },
  {
    "id": "sallie-mae-money-market",
    "brand": "Sallie Mae",
    "institution": "Sallie Mae Bank",
    "product": "Sallie Mae Money Market Account",
    "type": "money-market",
    "rate": {
      "kind": "APY",
      "value": "3.70% APY",
      "conditions": "No balance tiers listed. APY is variable and may change after account opening; applies to personal accounts only. Interest compounded daily and paid monthly."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0 (no monthly maintenance fees)",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$0 (no minimum deposit required to open)",
    "minimumBalanceForRate": "None",
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Sallie Mae Bank, Member FDIC; up to $250,000 in coverage for each depositor, insured bank, and ownership category",
    "access": "Online; funded by linking an external bank account; check writing included. No debit/ATM card mentioned.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "APY applies to personal accounts only; apply online. No other eligibility criteria listed.",
    "perks": [],
    "otherFees": [
      "$20 wire fee for outgoing transfers"
    ],
    "restrictions": [],
    "highlights": [
      "3.70% APY with no balance tiers",
      "No minimum deposit and no monthly maintenance fees",
      "Check writing included"
    ],
    "sourceUrls": [
      "https://www.salliemae.com/savings/money-market-account/"
    ],
    "rateTable": [
      {
        "label": "All balances",
        "value": "3.70% APY"
      }
    ],
    "officialUrl": "https://www.salliemae.com/savings/money-market-account/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for check writing with no minimum",
      "why": "The Sallie Mae Money Market Account pays 3.70% APY with no minimum deposit, no minimum balance and no monthly maintenance fees, and it lets you write checks from the account.",
      "goodFor": "Savers who want a money market rate plus the option to write checks.",
      "watchOut": "The APY is variable and can change after opening. Outgoing wires cost $20, and the page does not mention a debit or ATM card."
    }
  },
  {
    "id": "ally-money-market",
    "brand": "Ally",
    "institution": "Ally Bank",
    "product": "Ally Bank Money Market Account",
    "type": "money-market",
    "rate": {
      "kind": "APY",
      "value": "3.35% APY",
      "conditions": "Page lists balance tiers (less than $5,000; $5,000 to $24,999.99; $25,000 or more) and says the APY is based on the tier in which the end-of-day balance falls, but shows a single 3.35% APY. Variable rate; may change after the account is opened. No minimum balance required to earn APY."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0",
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": "No minimum balance required to earn APY",
    "overdraft": "$0 overdraft item fees",
    "foreignTransactionFee": null,
    "insurance": "Ally Bank, Member FDIC; deposits are insured by the FDIC up to the maximum allowed by law",
    "access": "Debit card and checks included; free withdrawals at 75,000+ Allpoint and MoneyPass ATMs in the U.S.; up to $10 per statement cycle reimbursed for fees charged at other ATMs nationwide; online and mobile app. No branches.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "No formal eligibility requirements listed; opening requires personal information such as an address and Social Security number. Accounts can be opened in the name of a trust.",
    "perks": [],
    "otherFees": [
      "$20 outgoing domestic wires",
      "$15 expedited delivery",
      "$0 incoming domestic and international wires",
      "$0 official/cashier's checks",
      "$0 excessive transaction fees"
    ],
    "restrictions": [
      "Certain withdrawals and transfers (including checks) limited to 10 per statement cycle combined; ATM withdrawals unlimited",
      "No fee for exceeding the limit, but Ally will close the account if exceeded on more than an occasional basis"
    ],
    "highlights": [
      "3.35% APY with no minimum balance to earn it",
      "Debit card and checks included",
      "75,000+ fee-free ATMs plus up to $10 per cycle in other ATM fee reimbursement",
      "No monthly maintenance or overdraft item fees"
    ],
    "sourceUrls": [
      "https://www.ally.com/bank/money-market-account/",
      "https://www.ally.com/bank/view-rates/"
    ],
    "rateTable": [
      {
        "label": "All balance tiers (single rate shown)",
        "value": "3.35% APY"
      }
    ],
    "officialUrl": "https://www.ally.com/bank/money-market-account/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for money market with debit card",
      "why": "Ally's Money Market Account pays 3.35% APY with no monthly maintenance fees and includes a debit card and checks, free withdrawals at 75,000+ Allpoint and MoneyPass ATMs, and up to $10 per statement cycle in other ATM fee reimbursement.",
      "goodFor": "Savers who want ATM, debit card and check access to an interest-bearing account.",
      "watchOut": "Certain withdrawals and transfers, including checks, are capped at 10 per statement cycle, and Ally may close accounts that exceed it more than occasionally. Outgoing domestic wires cost $20."
    }
  },
  {
    "id": "cit-bank-money-market",
    "brand": "CIT Bank",
    "institution": "First-Citizens Bank & Trust Company",
    "product": "CIT Bank Money Market Account",
    "type": "money-market",
    "rate": {
      "kind": "APY",
      "value": "1.55% APY",
      "conditions": "No tiers listed. Interest rates for the Money Market account are variable and may change at any time without prior notice. Fees may reduce earnings."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0 (no monthly service fees)",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$100",
    "minimumBalanceForRate": "No minimum monthly balance required",
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "CIT Bank is a division of First-Citizens Bank & Trust Company, Member FDIC; insured up to $250,000 per depositor, for each account ownership category. Deposits at First Citizens and its divisions are combined, not separately insured",
    "access": "Online and mobile app with remote check deposit. No debit cards or checks with the Money Market account; transactions via electronic funds transfer (online banking, Zelle, Bill Pay and PayPal), wire transfers and requests via mail or telephone. Zelle limit $300 per transaction/$600 daily. No branches.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Personal account only; cannot be opened under the name of a business. Can be titled in the name of a revocable trust. Application requires Social Security number/ITIN.",
    "perks": [],
    "otherFees": [],
    "restrictions": [
      "No debit card or checks",
      "Certain transfers and withdrawals limited to six (6) preauthorized or automatic transfers or withdrawals per statement cycle",
      "Zelle limited to $300 per transaction/$600 daily"
    ],
    "highlights": [
      "No monthly service fees",
      "$100 minimum opening deposit with no minimum monthly balance",
      "Free Bill Pay, Zelle and PayPal transfers from the account"
    ],
    "sourceUrls": [
      "https://www.cit.com/cit-bank/bank/money-market-account",
      "https://www.cit.com/cit-bank/resources/faqs"
    ],
    "rateTable": [
      {
        "label": "All balances",
        "value": "1.55% APY"
      }
    ],
    "officialUrl": "https://www.cit.com/cit-bank/bank/money-market-account",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for Bill Pay from savings",
      "why": "CIT Bank's Money Market Account pays 1.55% APY with no monthly service fees and a $100 minimum opening deposit, and it supports Bill Pay, Zelle and PayPal transfers. CIT Bank is a division of First-Citizens Bank & Trust Company.",
      "goodFor": "Existing CIT Bank customers who want to pay bills electronically from an interest-bearing account.",
      "watchOut": "There are no debit cards or checks, and certain transfers and withdrawals are limited to six per statement cycle. The 1.55% APY is variable and is dated July 1, 2026 on the page."
    }
  },
  {
    "id": "delta-skymiles-gold-amex",
    "brand": "American Express",
    "institution": "American Express National Bank",
    "product": "Delta SkyMiles Gold American Express Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.99% to 28.99% variable APR on purchases",
      "conditions": "Variable with Prime Rate, based on creditworthiness; accurate as of 12/15/26. Cash advance APR 29.24%."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "airline",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": "$0 introductory annual fee for the first year, then $150",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "2X miles at restaurants (incl. takeout and delivery in the U.S.), at U.S. supermarkets and on purchases made directly with Delta; 1X on other purchases.",
    "welcomeBonus": "As high as 80,000 bonus miles after you spend $2,000 in purchases within the first 6 months of Card Membership. Apply to find out your offer; welcome offers vary and you may not be eligible for an offer.",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Welcome offer not available to applicants who have or have had this Card, the Delta SkyMiles Platinum or Reserve American Express Card, or previous versions; American Express may also consider credit history and number of cards opened and closed.",
    "perks": [
      "First checked bag free on Delta flights for up to nine people on the same reservation; Delta-marketed and operated flights only",
      "$200 Delta Flight Credit after $10,000 in eligible purchases in a calendar year (one per year; expires one year from issuance)",
      "TakeOff 15: 15% off Award Travel on Delta flights booked on delta.com or the Fly Delta app (not partner-operated flights or taxes and fees)",
      "Up to $100 per year in statement credits on prepaid Delta Stays bookings on delta.com",
      "Up to $10 per month ($120 per year) in U.S. rideshare statement credits with select providers, after first Card renewal; enrollment required"
    ],
    "otherFees": [
      "Late payment: up to $40",
      "Returned payment: up to $40",
      "Cash advance: $10 or 5%, whichever is greater"
    ],
    "restrictions": [
      "Welcome offer amount is disclosed only after applying",
      "Checked bag benefit excludes codeshare flights and Additional Card Members",
      "Rideshare credit starts only after first renewal"
    ],
    "highlights": [
      "$0 intro annual fee in year one",
      "First checked bag free on Delta flights",
      "15% off Delta award travel",
      "No foreign transaction fee"
    ],
    "sourceUrls": [
      "https://www.americanexpress.com/us/credit-cards/card/delta-skymiles-gold-american-express-card/",
      "https://www.americanexpress.com/us/credit-cards/card-application/apply/prospect/terms/delta-skymiles-gold-american-express-card/25330-10-0"
    ],
    "rateTable": [],
    "officialUrl": "https://www.americanexpress.com/us/credit-cards/card/delta-skymiles-gold-american-express-card/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for occasional Delta flyers checking bags",
      "why": "Offers a first checked bag free on Delta flights, 15% off Delta award travel and 2X miles on Delta, restaurants and U.S. supermarkets, with a $0 introductory annual fee in the first year.",
      "goodFor": "Travelers who fly Delta a few times a year and usually check a bag.",
      "watchOut": "The annual fee is $150 after the first year. The welcome offer is 'as high as' 80,000 miles and the exact amount is shown only after applying; past Delta Gold, Platinum or Reserve cardholders are not eligible."
    }
  },
  {
    "id": "chase-united-explorer",
    "brand": "Chase",
    "institution": "JPMorgan Chase Bank, N.A.",
    "product": "United Explorer Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "20.24%–28.74% variable APR",
      "conditions": "Prime Rate plus 12.99% to 21.49%, maximum 29.99%; rates as of 12/15/2026 per Pricing & Terms."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "airline",
    "introApr": null,
    "balanceTransferFee": "Either $5 or 5% of the amount of each transfer, whichever is greater",
    "annualFee": "$0 intro annual fee for the first year, then $150",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "9x total miles on eligible United flights (6x as a MileagePlus member plus 3x from the card); 3x on other eligible United purchases; 2x on hotel stays booked directly with the hotel; 2x on dining including eligible delivery; 1x on all other purchases.",
    "welcomeBonus": "Earn up to 80,000 bonus miles: 70,000 bonus miles after you spend $3,000 on purchases in the first 3 months your account is open, plus 10,000 miles after adding an authorized user within the first 3 months.",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Bonus not available to current cardmembers of this card or previous cardmembers who received a new cardmember bonus for this card within the last 24 months.",
    "perks": [
      "First checked bag free for the primary cardmember and one companion on the same reservation (ticket must be bought with the card; United and United Express flights)",
      "Two one-time United Club passes per year",
      "Group 2 priority boarding",
      "Global Entry, TSA PreCheck or NEXUS fee credit up to $120 every four years",
      "25% back as a statement credit on United inflight and United Club premium drink purchases",
      "Up to $100 United Hotels credit per year ($50 each on first and second prepaid stays)",
      "Up to $60 rideshare credit per year (up to $5 per month; enrollment required)",
      "Up to $120 Instacart credit per year ($10 monthly with Instacart+ membership) through 12/31/2027",
      "Up to $100 JSX statement credit per year",
      "10,000-mile award flight discount after $20,000 in purchases per calendar year",
      "1 Premier Qualifying Point per $20 in purchases, up to 1,000 PQP per calendar year"
    ],
    "otherFees": [],
    "restrictions": [
      "Free checked bag requires buying the ticket with the card",
      "If the account is open less than 6 months, United and Chase may deduct the bonus miles",
      "Most credits require specific booking channels or enrollment"
    ],
    "highlights": [
      "$0 intro annual fee in year one",
      "Free first checked bag for cardmember and one companion",
      "Two United Club passes per year",
      "No foreign transaction fee"
    ],
    "sourceUrls": [
      "https://creditcards.chase.com/travel-credit-cards/united/united-explorer",
      "https://sites.chase.com/services/creatives/pricingandterms.html/content/dam/pricingandterms/LGC63218.html"
    ],
    "rateTable": [],
    "officialUrl": "https://creditcards.chase.com/travel-credit-cards/united/united-explorer",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for regular United flyers",
      "why": "Pairs a free first checked bag for the cardmember and one companion with two United Club passes a year, Group 2 boarding and a $0 intro annual fee in the first year.",
      "goodFor": "People who fly United several times a year and want bag and boarding perks.",
      "watchOut": "The annual fee is $150 after year one. Many credits are split into small monthly or per-stay amounts and need enrollment or specific booking channels. The bonus excludes anyone who got this card's bonus in the last 24 months."
    }
  },
  {
    "id": "chase-southwest-rapid-rewards-plus",
    "brand": "Chase",
    "institution": "JPMorgan Chase Bank, N.A.",
    "product": "Southwest Rapid Rewards Plus Credit Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.74%–28.24% variable APR",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "airline",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": "$99",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "2X points on Southwest purchases; 2X at gas stations and grocery stores on the first $5,000 in combined purchases per anniversary year; 1X on all other purchases.",
    "welcomeBonus": "50,000 bonus points after you spend $1,000 on purchases in the first 3 months from account opening.",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Bonus not available to current Southwest Rapid Rewards Credit Cardmembers or former cardmembers who received a new cardmember bonus within the past 24 months (does not apply to Southwest Business or Employee cards).",
    "perks": [
      "3,000 anniversary points each year",
      "First checked bag free for the cardmember and up to 8 passengers on the same reservation",
      "Standard seat selection within 48 hours of departure when available",
      "Group 5 boarding",
      "One 10% promo code per anniversary year (base fare only, not Basic fares)",
      "25% back on inflight drinks and WiFi",
      "Lost luggage reimbursement up to $3,000 per covered traveler, baggage delay coverage, extended warranty and purchase protection"
    ],
    "otherFees": [],
    "restrictions": [
      "Annual fee is charged on the first statement; no first-year waiver",
      "2X on gas and groceries is capped at $5,000 per anniversary year",
      "Checked bag benefit not valid on partner-carrier flights; authorized users excluded"
    ],
    "highlights": [
      "First checked bag free for up to 9 travelers on a reservation",
      "3,000 anniversary points",
      "No foreign transaction fee"
    ],
    "sourceUrls": [
      "https://creditcards.chase.com/travel-credit-cards/southwest/plus",
      "https://sites.chase.com/services/creatives/pricingandterms.html/content/dam/pricingandterms/LGC63968.html"
    ],
    "rateTable": [],
    "officialUrl": "https://creditcards.chase.com/travel-credit-cards/southwest/plus",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for lower-fee Southwest perks",
      "why": "For a $99 annual fee it includes a first checked bag free for the cardmember and up to 8 passengers on the same reservation, 3,000 anniversary points and no foreign transaction fee.",
      "goodFor": "Southwest flyers who check bags and want the lowest-fee card in the family.",
      "watchOut": "Boarding is Group 5 and seat selection opens only within 48 hours of departure. The bonus is unavailable to current Southwest personal cardmembers or those who received a bonus in the past 24 months."
    }
  },
  {
    "id": "citi-aadvantage-platinum-select",
    "brand": "Citi",
    "institution": "Citibank, N.A.",
    "product": "Citi / AAdvantage Platinum Select World Elite Mastercard",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.99%–29.99% variable APR",
      "conditions": "Based on creditworthiness; applies to purchases and balance transfers. Cash advance APR 29.99%; penalty APR up to 29.99%."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "airline",
    "introApr": null,
    "balanceTransferFee": "Either $5 or 5% of the amount of each transfer, whichever is greater",
    "annualFee": "$99, waived for the first 12 months",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "2 AAdvantage miles per $1 on eligible American Airlines purchases, at restaurants (including takeout) and at gas stations; 1 mile per $1 on all other purchases. 1 Loyalty Point per eligible mile earned from purchases.",
    "welcomeBonus": "80,000 American Airlines AAdvantage bonus miles after $3,500 in purchases within the first 4 months of account opening. Offers may vary by channel.",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "New account bonus not available if you received a new account bonus for a Citi / AAdvantage Platinum Select account in the past 48 months, or converted another Citi card that earned a new account bonus in the last 48 months into this account. U.S. residents only (excluding Puerto Rico and U.S. Virgin Islands) per AA page.",
    "perks": [
      "First checked bag free on domestic American Airlines itineraries for you and up to 4 companions on the same reservation",
      "Preferred boarding on American Airlines flights for you and up to 4 companions",
      "25% savings on inflight food and beverage purchases on American Airlines flights",
      "$125 American Airlines flight discount after spending $20,000 or more in a cardmembership year and renewing the card",
      "Up to $30 in statement credits per eligible completed Turo rental, up to $180 per year (card must be linked to Turo account)"
    ],
    "otherFees": [
      "Cash advance: either $10 or 5%, whichever is greater",
      "Minimum interest charge: $0.50"
    ],
    "restrictions": [
      "Free checked bag applies to domestic American Airlines itineraries only",
      "Flight discount requires $20,000 in spend and card renewal"
    ],
    "highlights": [
      "Annual fee waived for the first 12 months",
      "First checked bag free on domestic AA itineraries for up to 5 travelers",
      "No foreign transaction fee"
    ],
    "sourceUrls": [
      "https://www.citi.com/credit-cards/citi-aadvantage-platinum-select-world-elite-mastercard",
      "https://creditcards.aa.com/credit-cards/citi-platinum-card-american-airlines-direct/",
      "https://www.citi.com/credit-cards/credit-card-miles/aadvantage-platinum-select-benefits",
      "https://www.citi.com/credit-cards/view-all-credit-cards"
    ],
    "rateTable": [],
    "officialUrl": "https://www.citi.com/credit-cards/citi-aadvantage-platinum-select-world-elite-mastercard",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for domestic American Airlines flyers",
      "why": "Gives a first checked bag free on domestic American Airlines itineraries for the cardholder and up to 4 companions, preferred boarding and 2 miles per $1 on American, restaurants and gas, with the $99 fee waived for 12 months.",
      "goodFor": "Travelers who fly American within the U.S. and check bags.",
      "watchOut": "The free bag covers domestic itineraries only. The $125 flight discount needs $20,000 in yearly spend plus renewal. No bonus if you received one on this card in the past 48 months."
    }
  },
  {
    "id": "atmos-rewards-ascent-visa-signature",
    "brand": "Bank of America",
    "institution": "Bank of America, N.A.",
    "product": "Atmos Rewards Ascent Visa Signature Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.74% - 27.74% variable APR",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "airline",
    "introApr": null,
    "balanceTransferFee": "5% of each transaction",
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
    "rewards": "3 points per $1 on eligible Alaska Airlines and Hawaiian Airlines purchases; 2 points per $1 on eligible gas, EV charging, cable, streaming and local transit (including rideshare); 1 point per $1 on all other purchases.",
    "welcomeBonus": "Limited-time online offer: 70,000 bonus points and a $99 Companion Fare (plus taxes and fees from $23) after $2,500 or more in purchases within the first 90 days of account opening; offers can vary",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [
      "Annual $99 Companion Fare (plus taxes and fees from $23) each account anniversary after $6,000 or more in purchases in the prior anniversary year",
      "Free checked bag and preferred boarding for you and up to 6 guests on the same reservation when you pay for an Alaska or Hawaiian flight with the card",
      "20% back on Alaska and Hawaiian inflight purchases",
      "$100 off an annual Alaska Lounge+ membership purchased with the card",
      "10% rewards bonus on points earned for eligible Bank of America account holders"
    ],
    "otherFees": [],
    "restrictions": [
      "Annual Companion Fare requires $6,000 in purchases in the prior anniversary year",
      "Checked bag and boarding benefits require paying for the flight with the card",
      "Offer may not be available elsewhere if you leave the page"
    ],
    "highlights": [
      "$99 Companion Fare each year after $6,000 in spend",
      "Free checked bag for you and up to 6 guests",
      "3 points per $1 on Alaska and Hawaiian purchases"
    ],
    "sourceUrls": [
      "https://www.bankofamerica.com/credit-cards/products/alaska-airlines-credit-card/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.bankofamerica.com/credit-cards/products/alaska-airlines-credit-card/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for Alaska and Hawaiian Airlines flyers",
      "why": "Earns 3 points per $1 on Alaska and Hawaiian purchases and offers a $99 Companion Fare each anniversary after $6,000 in spending, plus a free checked bag for the cardholder and up to 6 guests.",
      "goodFor": "West Coast and Hawaii travelers who fly Alaska or Hawaiian with a companion.",
      "watchOut": "The annual Companion Fare needs $6,000 in purchases the prior year and still costs $99 plus taxes and fees from $23. Bag and boarding perks apply only when the flight is paid with the card."
    }
  },
  {
    "id": "barclays-jetblue-plus",
    "brand": "Barclays",
    "institution": "Barclays Bank Delaware",
    "product": "JetBlue Plus Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.74% to 29.74% variable APR",
      "conditions": "Based on creditworthiness, tied to the Prime Rate. Cash advance APR 29.99%."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "airline",
    "introApr": "0% on balance transfers for the first 12 billing cycles after each transfer that posts within 45 days of account opening; then 19.74% to 29.74% variable. No intro APR on purchases.",
    "balanceTransferFee": "Either $5 or 5% of the amount of each transfer, whichever is greater",
    "annualFee": "$99",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "0%",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "6X points on eligible JetBlue purchases; 2X at restaurants and eligible grocery stores; 1X on all other purchases.",
    "welcomeBonus": "60,000 bonus points after spending $1,000 on purchases and paying the annual fee in full, both within the first 90 days.",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Bonus can be earned only once; you may not be eligible if you currently have or previously had an account in this program.",
    "perks": [
      "First checked bag free for the primary cardmember and up to 3 companions on the same itinerary when paying with the card (JetBlue-operated flights)",
      "5,000 bonus points each year after account anniversary",
      "50% savings on eligible inflight purchases on JetBlue-operated flights",
      "10% of points back after redeeming for and flying a JetBlue-operated award flight",
      "$100 statement credit once per year after buying a JetBlue Vacations package of $100 or more with the card",
      "Earn toward Mosaic status with purchases"
    ],
    "otherFees": [
      "Cash advance: 5% (minimum $10)"
    ],
    "restrictions": [
      "Bonus requires paying the annual fee in full within 90 days",
      "Checked bag benefit excludes codeshare and partner-airline flights",
      "Intro APR applies only to balance transfers posting within 45 days of account opening"
    ],
    "highlights": [
      "6X points on JetBlue purchases",
      "5,000 anniversary points",
      "First checked bag free for up to 4 travelers",
      "0% foreign transaction fee"
    ],
    "sourceUrls": [
      "https://cards.barclaycardus.com/banking/cards/jetblue-plus-card/"
    ],
    "rateTable": [],
    "officialUrl": "https://cards.barclaycardus.com/banking/cards/jetblue-plus-card/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for frequent JetBlue flyers",
      "why": "Earns 6X points on JetBlue purchases and adds a first checked bag free for the cardmember and up to 3 companions, 5,000 anniversary points and 10% of points back on award flights.",
      "goodFor": "East Coast travelers who fly JetBlue often and redeem TrueBlue points.",
      "watchOut": "The $99 annual fee applies from year one, and the bonus requires paying it in full within 90 days. Balance transfers carry a fee of $5 or 5%, whichever is greater."
    }
  },
  {
    "id": "chase-marriott-bonvoy-boundless",
    "brand": "Chase",
    "institution": "JPMorgan Chase Bank, N.A.",
    "product": "Marriott Bonvoy Boundless Credit Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.74%–28.24% variable APR",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "hotel",
    "introApr": null,
    "balanceTransferFee": null,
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
    "rewards": "6X points per $1 at participating Marriott Bonvoy hotels; 3X on the first $6,000 in combined annual purchases at gas stations, grocery stores and dining; 2X on all other purchases.",
    "welcomeBonus": "3 Free Night Awards after you spend $3,000 on purchases in the first 3 months from account opening; each valid for one night at a property with a redemption level up to 50,000 points.",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Bonus not available if you currently hold, or received a new cardmember bonus in the last 24 months on, certain Chase Marriott cards (including Boundless and Bold). Also unavailable if you hold or held certain Marriott American Express cards within the last 30 days, applied for one within 90 days, or received a bonus or upgrade on one within 24 months.",
    "perks": [
      "Anniversary Free Night Award every year, valid for one night at a redemption level up to 35,000 points; expires after 12 months",
      "Automatic Silver Elite status",
      "15 Elite Night Credits each calendar year, plus 1 Elite Night Credit per $5,000 spent",
      "Gold Elite status after $35,000 in purchases in a calendar year",
      "Up to $100 in airline statement credits (two $50 credits, each tied to $250 in direct airline purchases) under a special offer through 6/30/2027",
      "Baggage delay, lost luggage, trip delay and purchase protection coverage"
    ],
    "otherFees": [],
    "restrictions": [
      "Anniversary free night capped at 35,000 points; resort fees may apply",
      "3X categories capped at $6,000 combined per year",
      "If the account is open less than 6 months, Marriott and Chase may deduct the Free Night Awards"
    ],
    "highlights": [
      "Anniversary free night worth up to 35,000 points",
      "Automatic Silver Elite status and 15 Elite Night Credits",
      "No foreign transaction fee"
    ],
    "sourceUrls": [
      "https://creditcards.chase.com/travel-credit-cards/marriott-bonvoy/boundless",
      "https://sites.chase.com/services/creatives/pricingandterms.html/content/dam/pricingandterms/LGC65195.html"
    ],
    "rateTable": [],
    "officialUrl": "https://creditcards.chase.com/travel-credit-cards/marriott-bonvoy/boundless",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for an annual Marriott free night",
      "why": "For a $95 annual fee it provides a yearly Free Night Award at properties up to 35,000 points, automatic Silver Elite status and 15 Elite Night Credits, and earns 6X points at Marriott Bonvoy hotels.",
      "goodFor": "Travelers who stay at Marriott properties at least once or twice a year.",
      "watchOut": "The anniversary night is capped at 35,000 points and expires after 12 months. Bonus eligibility is restricted by both Chase and American Express Marriott card history."
    }
  },
  {
    "id": "amex-hilton-honors",
    "brand": "American Express",
    "institution": "American Express National Bank",
    "product": "Hilton Honors American Express Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.99% to 28.99% variable APR on purchases",
      "conditions": "Variable with Prime Rate, based on creditworthiness; accurate as of 12/15/26."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "hotel",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": "$0 (No Annual Fee)",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "7X points on eligible purchases made directly with hotels and resorts in the Hilton portfolio; 5X at U.S. restaurants (including takeout and delivery), U.S. supermarkets and U.S. gas stations; 3X on other eligible purchases.",
    "welcomeBonus": "Limited Time Offer: 70,000 Hilton Honors Bonus Points + a Free Night Reward after you spend $2,000 in purchases in the first 6 months of Card Membership. Offer ends 1/13/2027.",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Welcome offer not available to applicants who have or have had this Card or previous versions; American Express may also deem applicants ineligible based on factors such as their history with the company.",
    "perks": [
      "Complimentary Hilton Honors Silver status (Basic Card Member only)",
      "Upgrade to Hilton Honors Gold status after $20,000 or more in eligible purchases in a calendar year",
      "Welcome Free Night Reward valid for one standard room night at most Hilton properties; expires 12 months after issuance"
    ],
    "otherFees": [
      "Late payment: up to $40"
    ],
    "restrictions": [
      "Bonus categories for dining, supermarkets and gas apply to U.S. merchants only",
      "Free Night Reward excludes some properties and must be redeemed by phone"
    ],
    "highlights": [
      "No annual fee",
      "No foreign transaction fee",
      "Complimentary Hilton Honors Silver status",
      "7X points at Hilton properties"
    ],
    "sourceUrls": [
      "https://www.americanexpress.com/us/credit-cards/card/hilton-honors/",
      "https://www.americanexpress.com/us/credit-cards/card-application/apply/prospect/terms/hilton-honors-credit-card/25330-10-0"
    ],
    "rateTable": [],
    "officialUrl": "https://www.americanexpress.com/us/credit-cards/card/hilton-honors/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for no-annual-fee Hilton rewards",
      "why": "Charges no annual fee and no foreign transaction fee while earning 7X points at Hilton properties and 5X at U.S. restaurants, supermarkets and gas stations, with complimentary Silver status.",
      "goodFor": "Occasional Hilton guests who want hotel points without paying an annual fee.",
      "watchOut": "Silver is Hilton's entry elite tier; Gold requires $20,000 in calendar-year spending. The current welcome offer ends 1/13/2027 and excludes anyone who has had this card before."
    }
  },
  {
    "id": "amex-hilton-honors-surpass",
    "brand": "American Express",
    "institution": "American Express National Bank",
    "product": "Hilton Honors American Express Surpass Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.99% to 28.99% variable APR on purchases",
      "conditions": "Variable with Prime Rate, based on creditworthiness; accurate as of 12/15/26."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "hotel",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": "$150",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "12X points on eligible purchases made directly with hotels and resorts in the Hilton portfolio; 6X at U.S. restaurants, U.S. supermarkets and U.S. gas stations; 4X on U.S. online retail purchases; 3X on other eligible purchases.",
    "welcomeBonus": "Limited Time Offer: 130,000 Hilton Honors Bonus Points + a Free Night Reward after you spend $3,000 in purchases in the first 6 months of Card Membership. Offer ends 1/13/2027.",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Welcome offer not available to applicants who have or have had this Card, the Hilton Honors American Express Ascend Card or previous versions; American Express may also consider factors such as balance transfer history and number of cards opened and closed.",
    "perks": [
      "Complimentary Hilton Honors Gold status (Basic Card Member only)",
      "Up to $50 in statement credits each quarter (up to $200 per year) for purchases made directly with Hilton portfolio properties",
      "Free Night Reward after $15,000 in eligible purchases in a calendar year",
      "Upgrade to Hilton Honors Diamond status through the end of the next calendar year after $40,000 in eligible purchases in a calendar year",
      "Complimentary National Car Rental Emerald Club Executive status (enrollment required)"
    ],
    "otherFees": [
      "Late payment: up to $40"
    ],
    "restrictions": [
      "Hilton credit is split into $50 per quarter and excludes third-party bookings",
      "Free Night Reward requires $15,000 in calendar-year spending",
      "No first-year annual fee waiver"
    ],
    "highlights": [
      "Complimentary Hilton Honors Gold status",
      "Up to $200 per year in Hilton statement credits",
      "12X points at Hilton properties",
      "No foreign transaction fee"
    ],
    "sourceUrls": [
      "https://www.americanexpress.com/us/credit-cards/card/hilton-honors-surpass/",
      "https://www.americanexpress.com/us/credit-cards/card-application/apply/prospect/terms/hilton-honors-surpass-credit-card/25330-10-0"
    ],
    "rateTable": [],
    "officialUrl": "https://www.americanexpress.com/us/credit-cards/card/hilton-honors-surpass/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for Hilton Gold status",
      "why": "Includes complimentary Hilton Honors Gold status, up to $200 a year in Hilton statement credits and 12X points at Hilton properties for a $150 annual fee.",
      "goodFor": "Travelers who stay at Hilton properties several times a year.",
      "watchOut": "The $200 credit comes as up to $50 per quarter on direct Hilton purchases. The Free Night Reward needs $15,000 in calendar-year spending. The current welcome offer ends 1/13/2027."
    }
  },
  {
    "id": "chase-world-of-hyatt",
    "brand": "Chase",
    "institution": "JPMorgan Chase Bank, N.A.",
    "product": "World of Hyatt Credit Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.74%–28.24% variable APR",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "hotel",
    "introApr": null,
    "balanceTransferFee": null,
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
    "rewards": "4 bonus points per $1 at participating Hyatt hotels and on World of Hyatt Experiences (up to 9 total with World of Hyatt member base points); 2 points per $1 at restaurants, on airline tickets bought directly from airlines, local transit and commuting, and fitness club and gym memberships; 1 point per $1 on all other purchases.",
    "welcomeBonus": "30,000 bonus points after you spend $3,000 on purchases in the first 3 months from account opening, plus up to 30,000 more bonus points by earning 2 bonus points total per $1 in the first 6 months on purchases that normally earn 1 point, on up to $15,000 spent.",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Bonus not available to current cardmembers of this card or former cardmembers who received this card's new cardmember bonus in the past 24 months.",
    "perks": [
      "One free night at a Category 1-4 Hyatt hotel each year after the cardmember anniversary",
      "An extra Category 1-4 free night after $15,000 in purchases in a calendar year",
      "World of Hyatt Discoverist status for the primary cardmember",
      "5 tier-qualifying night credits per calendar year, plus 2 more for every $5,000 in purchases",
      "Trip cancellation/interruption, baggage delay, lost luggage and purchase protection coverage"
    ],
    "otherFees": [],
    "restrictions": [
      "Free nights limited to Category 1-4 hotels; Miraval, Hyatt Zilara and Hyatt Ziva excluded",
      "Authorized users do not receive status, tier-qualifying nights or free nights",
      "If the account is closed within 6 months, Hyatt and Chase may deduct the free night awards"
    ],
    "highlights": [
      "Annual Category 1-4 free night",
      "Discoverist status and 5 tier-qualifying nights each year",
      "No foreign transaction fee"
    ],
    "sourceUrls": [
      "https://creditcards.chase.com/travel-credit-cards/world-of-hyatt-credit-card",
      "https://sites.chase.com/services/creatives/pricingandterms.html/content/dam/pricingandterms/LGC61032.html"
    ],
    "rateTable": [],
    "officialUrl": "https://creditcards.chase.com/travel-credit-cards/world-of-hyatt-credit-card",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for Hyatt loyalists",
      "why": "For $95 a year it gives a Category 1-4 free night each anniversary, Discoverist status and 5 tier-qualifying nights, with a second free night available after $15,000 in calendar-year spending.",
      "goodFor": "Travelers who stay at Hyatt hotels and are working toward higher elite status.",
      "watchOut": "Free nights are capped at Category 1-4 and exclude Miraval, Hyatt Zilara and Hyatt Ziva. The full bonus needs $3,000 in spending in 3 months plus up to $15,000 in everyday purchases in the first 6 months."
    }
  },
  {
    "id": "chase-ihg-one-rewards-premier",
    "brand": "Chase",
    "institution": "JPMorgan Chase Bank, N.A.",
    "product": "IHG One Rewards Premier Credit Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.74%–28.24% variable APR",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "hotel",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": "$150",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "10X points on purchases at IHG hotels; 5X on flights booked directly with airlines, car rental agencies, dining, grocery stores and gas stations (5X on other travel through December 31, 2026); 3X on all other purchases.",
    "welcomeBonus": "140,000 bonus points after you spend $3,000 on purchases in the first 3 months from account opening, plus 10,000 points after adding an authorized user within the first 3 months.",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Bonus not available to current personal IHG One Rewards cardmembers or former cardmembers who received a new cardmember bonus on any personal IHG One Rewards card within the past 24 months.",
    "perks": [
      "Anniversary Free Night each year at hotels with a redemption value of 50,000 points or less (points can be added for higher-priced hotels); must be used within 12 months",
      "Automatic IHG One Rewards Gold Elite status",
      "Fourth night free on reward stays of 4 or more consecutive nights",
      "After $15,000 in annual spend: Platinum Elite status, 5 Elite Night Credits and 15,000 bonus points",
      "Diamond Elite status after $40,000 in annual spend",
      "$25 Food & Beverage Rewards voucher each quarter (up to $100 per year) at participating IHG hotels",
      "$100 airline statement credit per calendar year after at least $250 in flights booked directly with the airline, through 12/31/27",
      "Global Entry, TSA PreCheck or NEXUS fee credit up to $120 every four years",
      "Up to $50 per year in United TravelBank cash (registration required)",
      "15 Elite Night Credits each year"
    ],
    "otherFees": [],
    "restrictions": [
      "Anniversary night capped at 50,000 points unless you add points",
      "Fourth night free applies to reward nights only, not paid or Points & Cash stays",
      "Food & Beverage vouchers expire at quarter end"
    ],
    "highlights": [
      "Anniversary free night up to 50,000 points",
      "Automatic Gold Elite status",
      "Fourth reward night free",
      "No foreign transaction fee"
    ],
    "sourceUrls": [
      "https://creditcards.chase.com/travel-credit-cards/ihg-rewards-club/premier",
      "https://sites.chase.com/services/creatives/pricingandterms.html/content/dam/pricingandterms/LGC65909.html"
    ],
    "rateTable": [],
    "officialUrl": "https://creditcards.chase.com/travel-credit-cards/ihg-rewards-club/premier",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for IHG stays and reward nights",
      "why": "Combines an anniversary free night at hotels up to 50,000 points, automatic Gold Elite status and a fourth night free on reward stays, and earns 10X points at IHG hotels.",
      "goodFor": "Travelers who stay at IHG brands and redeem points for multi-night trips.",
      "watchOut": "The annual fee is $150 with no first-year waiver shown. Several credits come in small quarterly or semiannual pieces, and the 5X rate on other travel ends December 31, 2026."
    }
  },
  {
    "id": "wells-fargo-reflect-card",
    "brand": "Wells Fargo",
    "institution": "Wells Fargo Bank, N.A.",
    "product": "Wells Fargo Reflect Visa Credit Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "17.99%, 24.49%, or 28.74% variable APR",
      "conditions": "Based on creditworthiness; applies after the 21-month intro period. Varies with the U.S. Prime Rate."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "balance-transfer",
    "introApr": "0% intro APR for 21 months from account opening on purchases and qualifying balance transfers. Balance transfers must be requested within 120 days from account opening to qualify for the intro APR.",
    "balanceTransferFee": "5% for each balance transfer, with a minimum of $5 (no separate intro fee listed)",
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
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [
      "Cell phone protection: up to $600 against damage or theft, $25 deductible, when the monthly cell phone bill is paid with the card",
      "Roadside Dispatch",
      "My Wells Fargo Deals (merchant-specific cash back as account credit)",
      "Zero Liability protection",
      "Credit Close-Up with FICO Score for eligible Wells Fargo Online customers"
    ],
    "otherFees": [
      "Late payment fee: up to $40",
      "Cash advance fee: either $10 or 5% of each advance, whichever is greater"
    ],
    "restrictions": [
      "Balance transfers must be requested within 120 days of account opening to get the intro APR",
      "No rewards program"
    ],
    "highlights": [
      "0% intro APR for 21 months on purchases and qualifying balance transfers",
      "$0 annual fee",
      "Up to $600 cell phone protection ($25 deductible)"
    ],
    "sourceUrls": [
      "https://creditcards.wellsfargo.com/reflect-visa-credit-card/",
      "https://www.wellsfargo.com/credit-cards/documents/reflect-visa-terms/"
    ],
    "rateTable": [
      {
        "label": "Intro APR on purchases",
        "value": "0% for 21 months from account opening"
      },
      {
        "label": "Intro APR on qualifying balance transfers",
        "value": "0% for 21 months from account opening"
      },
      {
        "label": "Regular purchase and balance transfer APR",
        "value": "17.99%, 24.49%, or 28.74% variable"
      },
      {
        "label": "Cash advance APR",
        "value": "29.99% variable"
      }
    ],
    "officialUrl": "https://creditcards.wellsfargo.com/reflect-visa-credit-card/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for 21 months at 0% on both",
      "why": "It gives 0% intro APR for 21 months from account opening on both purchases and qualifying balance transfers, with a $0 annual fee and cell phone protection of up to $600.",
      "goodFor": "Someone who wants the same long intro period for a new purchase and a transferred balance on one card.",
      "watchOut": "Transfers must be requested within 120 days and cost 5% ($5 minimum). There are no rewards, and foreign transactions cost 3%. The APR after the intro period is 17.99%, 24.49% or 28.74% variable."
    }
  },
  {
    "id": "citi-simplicity-card",
    "brand": "Citi",
    "institution": "Citibank, N.A.",
    "product": "Citi Simplicity Credit Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "17.99% - 28.74% variable APR",
      "conditions": "Based on creditworthiness; applies after the intro period."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "balance-transfer",
    "introApr": "0% intro APR for 18 months on purchases and balance transfers from date of account opening. All balance transfers must be completed in the first 4 months of account opening.",
    "balanceTransferFee": "Intro fee of 3% of each transfer ($5 minimum) completed within the first 4 months of account opening; after that, 5% of each transfer ($5 minimum)",
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "3% of the U.S. dollar amount of each purchase",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "New cardmembers only. Subject to credit approval.",
    "perks": [
      "No late fees",
      "No penalty rate",
      "Citi Flex Pay on eligible purchases of $75 or more",
      "Free FICO Score access",
      "Mastercard ID Theft Protection",
      "Citi Entertainment access",
      "Choose your payment due date",
      "No authorized user fee"
    ],
    "otherFees": [
      "Late fee: none",
      "Penalty APR: none",
      "Cash advance fee: either $10 or 5% of each cash advance, whichever is greater",
      "Minimum interest charge: $0.50"
    ],
    "restrictions": [
      "Balance transfers must be completed in the first 4 months of account opening",
      "Does not earn rewards"
    ],
    "highlights": [
      "No late fees and no penalty rate",
      "0% intro APR for 18 months on purchases and balance transfers",
      "Intro balance transfer fee of 3% ($5 minimum) in the first 4 months",
      "$0 annual fee"
    ],
    "sourceUrls": [
      "https://www.citi.com/credit-cards/citi-simplicity-credit-card"
    ],
    "rateTable": [
      {
        "label": "Intro APR on purchases",
        "value": "0% for 18 months from account opening"
      },
      {
        "label": "Intro APR on balance transfers",
        "value": "0% for 18 months from account opening"
      },
      {
        "label": "Regular purchase and balance transfer APR",
        "value": "17.99% - 28.74% variable"
      },
      {
        "label": "Cash advance APR",
        "value": "29.99% variable"
      }
    ],
    "officialUrl": "https://www.citi.com/credit-cards/citi-simplicity-credit-card",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for no late fees or penalty rate",
      "why": "Citi states the card has no late fee, no penalty rate and no annual fee, plus 0% intro APR for 18 months on purchases and balance transfers.",
      "goodFor": "Someone paying down a balance who wants protection from late fees and penalty rates if a payment slips.",
      "watchOut": "Transfers must be completed in the first 4 months, and a balance transfer fee applies — check the current amount on Citi's page. No rewards, a 3% foreign purchase fee, and 17.99% - 28.74% variable APR after the intro period."
    }
  },
  {
    "id": "citi-diamond-preferred-card",
    "brand": "Citi",
    "institution": "Citibank, N.A.",
    "product": "Citi Diamond Preferred Credit Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "16.99% - 27.74% variable APR",
      "conditions": "Based on creditworthiness; applies after the intro periods."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "balance-transfer",
    "introApr": "0% intro APR for 21 months on balance transfers and 0% for 12 months on purchases from date of account opening. All balance transfers must be completed in the first 4 months of account opening.",
    "balanceTransferFee": "Intro fee of 3% of each transfer ($5 minimum) completed within the first 4 months of account opening; after that, 5% of each transfer ($5 minimum)",
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "3% of the U.S. dollar amount of each purchase",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "New cardmembers only. Subject to credit approval.",
    "perks": [
      "Citi Flex Pay on eligible purchases of $75 or more",
      "Free FICO Score access",
      "Mastercard ID Theft Protection",
      "Citi Entertainment access",
      "Choose your payment due date",
      "No authorized user fee"
    ],
    "otherFees": [
      "Penalty APR: up to 29.99% variable; applies if you pay late or your payment is returned",
      "Cash advance fee: either $10 or 5% of each cash advance, whichever is greater",
      "Minimum interest charge: $0.50"
    ],
    "restrictions": [
      "Balance transfers must be completed in the first 4 months of account opening",
      "Purchase intro period (12 months) is shorter than the balance transfer intro period (21 months)",
      "Does not earn rewards"
    ],
    "highlights": [
      "0% intro APR for 21 months on balance transfers",
      "Intro balance transfer fee of 3% ($5 minimum) in the first 4 months",
      "$0 annual fee"
    ],
    "sourceUrls": [
      "https://www.citi.com/credit-cards/citi-diamond-preferred-credit-card"
    ],
    "rateTable": [
      {
        "label": "Intro APR on balance transfers",
        "value": "0% for 21 months from account opening"
      },
      {
        "label": "Intro APR on purchases",
        "value": "0% for 12 months from account opening"
      },
      {
        "label": "Regular purchase and balance transfer APR",
        "value": "16.99% - 27.74% variable"
      },
      {
        "label": "Cash advance APR",
        "value": "29.99% variable"
      },
      {
        "label": "Penalty APR",
        "value": "Up to 29.99% variable"
      }
    ],
    "officialUrl": "https://www.citi.com/credit-cards/citi-diamond-preferred-credit-card",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for a 21-month balance transfer window",
      "why": "It pairs 0% intro APR for 21 months on balance transfers with a $0 annual fee.",
      "goodFor": "Someone moving existing card debt who needs a long payoff window.",
      "watchOut": "A balance transfer fee applies — check the current amount on Citi's page. Purchases get 0% for only 12 months. A penalty APR of up to 29.99% can apply after a late or returned payment. No rewards; 3% foreign purchase fee."
    }
  },
  {
    "id": "bankamericard-credit-card",
    "brand": "Bank of America",
    "institution": "Bank of America, N.A.",
    "product": "BankAmericard credit card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "15.24% to 26.24% variable APR",
      "conditions": "Based on creditworthiness; applies after the intro period."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "balance-transfer",
    "introApr": "0% intro APR for 21 billing cycles on purchases, and on balance transfers made within 60 days of opening the account.",
    "balanceTransferFee": "5% of the amount of each transaction (no intro fee)",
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
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [
      "No penalty APR: paying late won't automatically raise your interest rate",
      "$0 Liability Guarantee",
      "Balance Connect overdraft protection option",
      "Credit education resources"
    ],
    "otherFees": [
      "Late payment fee: up to $41 ($30 first occurrence; $41 for subsequent occurrences within 6 billing cycles; none if balance is $100 or less on the due date)",
      "Cash advance APR: 18.24% to 29.24% for Direct Deposit and Check Cash Advances, 29.49% for Bank Cash Advances (variable); cash advance fee 5% of the amount of each transaction"
    ],
    "restrictions": [
      "Balance transfers must be made within 60 days of account opening for the intro APR",
      "Balance transfers may not be used to pay off accounts issued by Bank of America, N.A. or its affiliates",
      "No rewards listed"
    ],
    "highlights": [
      "0% intro APR for 21 billing cycles on purchases and on transfers made in the first 60 days",
      "No penalty APR",
      "Regular APR starts at 15.24% variable",
      "$0 annual fee"
    ],
    "sourceUrls": [
      "https://www.bankofamerica.com/credit-cards/products/bankamericard-credit-card/",
      "https://www.bankofamerica.com/credit-cards/terms-and-conditions/?campaignid=4079406&productoffercode=5Y&locale=en_US"
    ],
    "rateTable": [
      {
        "label": "Intro APR on purchases",
        "value": "0% for the first 21 Statement Closing Dates (billing cycles)"
      },
      {
        "label": "Intro APR on balance transfers",
        "value": "0% for the first 21 Statement Closing Dates for transfers made within 60 days of opening the account"
      },
      {
        "label": "Regular APR",
        "value": "15.24% to 26.24% variable"
      },
      {
        "label": "Penalty APR",
        "value": "None"
      }
    ],
    "officialUrl": "https://www.bankofamerica.com/credit-cards/products/bankamericard-credit-card/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for 21 cycles with no penalty APR",
      "why": "It offers 0% intro APR for 21 billing cycles on purchases and on transfers made within 60 days, states no penalty APR, and its regular APR range starts at 15.24% variable.",
      "goodFor": "Someone who can move a balance right after opening and wants a lower possible ongoing rate afterward.",
      "watchOut": "Only transfers made in the first 60 days get the intro APR, and each costs 5%. Late fees run up to $41, foreign transactions cost 3%, and the card lists no rewards."
    }
  },
  {
    "id": "us-bank-shield-visa-card",
    "brand": "U.S. Bank",
    "institution": "U.S. Bank National Association",
    "product": "U.S. Bank Shield Visa Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "17.49% - 28.49% variable APR",
      "conditions": "Applies after the 21-billing-cycle intro period."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "balance-transfer",
    "introApr": "0% intro APR on purchases and balance transfers for the first 21 billing cycles. Balances must be transferred within 60 days from account opening. The intro rate does not apply to cash advances.",
    "balanceTransferFee": "Either 5% of the amount of each transfer or $5 minimum, whichever is greater",
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "3% of each foreign transaction",
    "insurance": null,
    "access": null,
    "creditRequirement": "U.S. Bank states its credit cards are generally for customers with credit scores in the good-to-excellent range.",
    "rewards": "4% cash back on prepaid air, hotel and car reservations booked directly in the Travel Center",
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [
      "$20 annual statement credit after 11 consecutive calendar months of purchases (account in good standing)",
      "Cell phone protection: up to $600 when the monthly cellular bill is paid with the card",
      "One 3-month $0-fee ExtendPay Plan per calendar year after the intro APR offer expires",
      "Free credit score access"
    ],
    "otherFees": [
      "Late payment fee: up to $41",
      "Penalty APR: not applicable",
      "Minimum interest charge: $1"
    ],
    "restrictions": [
      "Balance transfers from other U.S. Bank National Association accounts are not permitted",
      "Balances must be transferred within 60 days of account opening for the intro APR",
      "4% cash back applies only to prepaid travel booked in the Travel Center"
    ],
    "highlights": [
      "0% intro APR for the first 21 billing cycles on purchases and balance transfers",
      "No penalty APR",
      "4% cash back on prepaid travel booked in the Travel Center",
      "Up to $600 cell phone protection"
    ],
    "sourceUrls": [
      "https://www.usbank.com/credit-cards/shield-visa-credit-card.html",
      "https://onboarding.usbank.com/gateway/partner/credit-card/begin?locationCode=8069&offerId=7HDBW6317B&sourceCode=88592&page=terms"
    ],
    "rateTable": [
      {
        "label": "Intro APR on purchases",
        "value": "0% for the first 21 billing cycles"
      },
      {
        "label": "Intro APR on balance transfers",
        "value": "0% for the first 21 billing cycles for balances transferred within 60 days from account opening"
      },
      {
        "label": "Regular APR",
        "value": "17.49% - 28.49% variable"
      },
      {
        "label": "Penalty APR",
        "value": "Not applicable"
      }
    ],
    "officialUrl": "https://www.usbank.com/credit-cards/shield-visa-credit-card.html",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for 21 billing cycles plus small perks",
      "why": "It combines 0% intro APR for the first 21 billing cycles on purchases and balance transfers with no penalty APR, cell phone protection up to $600 and 4% cash back on Travel Center bookings.",
      "goodFor": "Someone who wants a long intro period and a few ongoing benefits on a $0 annual fee card.",
      "watchOut": "Balances must be transferred within 60 days and cost 5% ($5 minimum). Transfers from other U.S. Bank accounts are not allowed. Foreign transactions cost 3% and late fees run up to $41."
    }
  },
  {
    "id": "chase-slate-card",
    "brand": "Chase",
    "institution": "JPMorgan Chase Bank, N.A.",
    "product": "Chase Slate Credit Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.74% to 28.74% variable APR",
      "conditions": "Based on creditworthiness; applies after the 21-month intro period. Capped at 29.99%."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "balance-transfer",
    "introApr": "0% intro APR for 21 months from account opening on purchases and balance transfers.",
    "balanceTransferFee": "Either $5 or 5% of the amount of each transfer, whichever is greater (no intro fee)",
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "3% of the amount of each transaction in U.S. dollars",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Not available if you currently have this card or received a new cardmember bonus for it in the past 24 months. Must be 18 or older with a valid permanent U.S. address. The account may not be eligible for balance transfers.",
    "perks": [
      "Automatically considered for a credit line increase every 6 months or sooner",
      "Chase Credit Journey: free credit score and identity monitoring",
      "6 months of complimentary DashPass when activated by 12/31/2029",
      "Zero Liability Protection"
    ],
    "otherFees": [
      "Late payment fee: up to $40",
      "Penalty APR: up to 29.99% variable if a minimum payment is missed or a payment is returned; may apply indefinitely",
      "A minimum payment 60 days late ends the intro APR",
      "Cash advance fee: either $10 or 5% of each transaction, whichever is greater"
    ],
    "restrictions": [
      "Chase states the account may not be eligible for balance transfers",
      "Penalty APR can apply indefinitely",
      "No rewards program listed"
    ],
    "highlights": [
      "0% intro APR for 21 months on purchases and balance transfers",
      "$0 annual fee",
      "Considered for a credit line increase every 6 months or sooner"
    ],
    "sourceUrls": [
      "https://creditcards.chase.com/balance-transfer-credit-cards/slate",
      "https://creditcards.chase.com/no-annual-fee-credit-cards",
      "https://sites.chase.com/services/creatives/pricingandterms.html/content/dam/pricingandterms/LGC63300.html"
    ],
    "rateTable": [
      {
        "label": "Intro APR on purchases",
        "value": "0% for the first 21 months the account is open"
      },
      {
        "label": "Intro APR on balance transfers",
        "value": "0% for the first 21 months the account is open"
      },
      {
        "label": "Regular purchase and balance transfer APR",
        "value": "18.74% to 28.74% variable"
      },
      {
        "label": "Cash advance APR",
        "value": "28.99% variable"
      },
      {
        "label": "Penalty APR",
        "value": "Up to 29.99% variable"
      }
    ],
    "officialUrl": "https://creditcards.chase.com/balance-transfer-credit-cards/slate",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for Chase customers wanting 21 months",
      "why": "Chase's current Slate card offers 0% intro APR for 21 months on purchases and balance transfers with a $0 annual fee and regular credit line increase reviews.",
      "goodFor": "Someone who wants a long 0% intro period on a no-annual-fee Chase card.",
      "watchOut": "Transfers cost 5% ($5 minimum). A penalty APR up to 29.99% can apply indefinitely after a missed or returned payment, and being 60 days late ends the intro APR. Foreign transactions cost 3%."
    }
  },
  {
    "id": "discover-it-balance-transfer",
    "brand": "Discover",
    "institution": "Discover (part of Capital One)",
    "product": "Discover it Balance Transfer",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "17.99% to 26.99% variable APR",
      "conditions": "Applies after the intro periods."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "balance-transfer",
    "introApr": "0% intro APR for 18 months on balance transfers and 6 months on purchases.",
    "balanceTransferFee": "3% fee on the amounts transferred within the first 18 months; 5% on each transferred balance that posts at a promotional APR offered later",
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None (no currency conversion fees)",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "5% cash back on everyday purchases at different places each quarter, up to the quarterly maximum when you activate; 1% cash back on all other purchases",
    "welcomeBonus": "Unlimited Cashback Match: all cash back earned from account approval through the first 365 days is matched dollar for dollar. New cardmembers only.",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Discover is now part of Capital One; applications are taken on capitalone.com and approved cards are managed through the Capital One site and app.",
    "perks": [
      "$0 fraud liability",
      "Free FICO Score and Social Security number alerts through CreditWise (enrollment required)",
      "Card lock in the mobile app"
    ],
    "otherFees": [
      "Cash advance fee: either $10 or 5% of the amount of each cash advance, whichever is greater"
    ],
    "restrictions": [
      "5% categories require activation each quarter and are capped at a quarterly maximum",
      "Purchase intro period is only 6 months"
    ],
    "highlights": [
      "0% intro APR for 18 months on balance transfers",
      "3% balance transfer fee in the first 18 months",
      "5% rotating-category cash back plus first-year Cashback Match",
      "No annual fee"
    ],
    "sourceUrls": [
      "https://www.discover.com/credit-cards/balance-transfer-credit-cards/cash-back-bt-card/",
      "https://www.capitalone.com/apply/credit-cards/discover/?marketableOfferId=43100"
    ],
    "rateTable": [
      {
        "label": "Intro APR on balance transfers",
        "value": "0% for 18 months"
      },
      {
        "label": "Intro APR on purchases",
        "value": "0% for 6 months"
      },
      {
        "label": "Regular APR",
        "value": "17.99% - 26.99% variable"
      },
      {
        "label": "Cash advance APR",
        "value": "28.99% variable"
      }
    ],
    "officialUrl": "https://www.discover.com/credit-cards/balance-transfer-credit-cards/cash-back-bt-card/",
    "asOf": "2026-12-25 (checked)",
    "termsChanged": "2026-12-25T08:54:00-05:00",
    "editorial": {
      "bestFor": "Best for earning rewards while paying down",
      "why": "It adds 5% rotating-category cash back and a first-year Cashback Match to a 0% intro APR for 18 months on balance transfers, with a 3% transfer fee and no annual fee.",
      "goodFor": "Someone who wants a balance transfer card that still earns cash back on new spending.",
      "watchOut": "Purchases get 0% for only 6 months, so new spending can accrue interest while a transferred balance is being paid. The 5% rate needs quarterly activation and has a cap."
    }
  },
  {
    "id": "navy-federal-platinum-card",
    "brand": "Navy Federal",
    "institution": "Navy Federal Credit Union",
    "product": "Navy Federal Platinum Credit Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "10.49% to 18.00% variable APR",
      "conditions": "Based on creditworthiness; applies to purchases, balance transfers and convenience checks. Varies with the U.S. Prime Rate."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "balance-transfer",
    "introApr": "0.99% intro APR for 12 months on balance transfers requested within 60 days of account opening (application must be submitted by 01/03/2027). No intro APR on purchases is stated.",
    "balanceTransferFee": "None",
    "annualFee": "None",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": "Federally insured by NCUA",
    "access": null,
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Navy Federal membership required. Membership is open to the armed forces, the DoD, veterans and their families: active duty, Guard and Reserve, veterans and retirees, DoD civilian employees and contractors, and family or household members of eligible people.",
    "perks": [
      "Collision damage waiver on rental cars (secondary coverage, rentals up to 15 days)",
      "Travel and emergency assistance services"
    ],
    "otherFees": [
      "Late payment fee: up to $20.00",
      "Returned payment fee: none",
      "Penalty APR: 18.00% if over 60 days past due; applies until 6 consecutive minimum payments are made on time",
      "ATM cash advance: none at a Navy Federal branch or ATM; otherwise $0.50 per domestic or $1.00 per foreign transaction"
    ],
    "restrictions": [
      "Membership in Navy Federal Credit Union required",
      "Intro rate is 0.99%, not 0%, and applies to balance transfers only",
      "Only balances from non-Navy Federal card issuers qualify; no single transfer over $30,000",
      "Interest is charged on purchases while carrying a transferred balance unless the full balance is paid each month",
      "Navy Federal takes a security interest in the member's share accounts",
      "Balance transfers do not earn rewards"
    ],
    "highlights": [
      "No balance transfer fee",
      "Regular APR of 10.49% to 18.00% variable, capped at 18%",
      "No annual fee and no foreign transaction fee",
      "Late fee up to $20"
    ],
    "sourceUrls": [
      "https://www.navyfederal.org/loans-cards/credit-cards/platinum.html",
      "https://www.navyfederal.org/content/dam/nfculibs/pdfs/credit-debit-cards/nfcu_573plat.pdf",
      "https://www.navyfederal.org/membership/eligibility.html"
    ],
    "rateTable": [
      {
        "label": "Intro APR on balance transfers",
        "value": "0.99% for 12 months (transfers requested within 60 days of account opening)"
      },
      {
        "label": "Intro APR on purchases",
        "value": "None stated"
      },
      {
        "label": "Regular APR",
        "value": "10.49% to 18.00% variable"
      },
      {
        "label": "Cash advance APR",
        "value": "18.00%"
      },
      {
        "label": "Penalty APR",
        "value": "18.00%"
      }
    ],
    "officialUrl": "https://www.navyfederal.org/loans-cards/credit-cards/platinum.html",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for no transfer fee, military families",
      "why": "It charges no balance transfer fee, no annual fee and no foreign transaction fee, with a 0.99% intro APR for 12 months on transfers and a regular APR of 10.49% to 18.00% variable.",
      "goodFor": "Navy Federal members who want to avoid a transfer fee and keep a lower ongoing rate.",
      "watchOut": "Only people eligible for Navy Federal membership can apply. The intro rate is 0.99%, not 0%, covers transfers requested within 60 days, and the offer requires applying by 01/03/2027. Navy Federal takes a security interest in your share accounts."
    }
  },
  {
    "id": "chase-ink-business-unlimited",
    "brand": "Chase",
    "institution": "JPMorgan Chase Bank, N.A.",
    "product": "Ink Business Unlimited Credit Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "17.24% to 25.24% variable",
      "conditions": "After 0% intro APR on purchases for the first 12 months. Based on creditworthiness; varies with Prime Rate (7.25% as of 12/15/2026). Cash advance APR 28.99%; default APR up to 29.99%."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "business",
    "introApr": "0% intro APR for 12 months from account opening on purchases (no intro APR on balance transfers)",
    "balanceTransferFee": "Either $5 or 5% of the amount of each transfer, whichever is greater (account may not be eligible for balance transfers)",
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "3% of the amount of each transaction in U.S. dollars",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "Unlimited 1.5% cash back on every purchase; 5% total cash back on Lyft rides through 09/30/2027. Earned as Chase Ultimate Rewards points ($1 cash back = 100 points); no minimum to redeem.",
    "welcomeBonus": "$750 bonus cash back after you spend $6,000 on purchases in the first 3 months from account opening",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Applicant agrees to be personally responsible, individually and jointly with the company, for all balances (Chase Pricing & Terms). New cardmember bonus may not be available if you have ever had this card or any Chase for Business card without an annual fee.",
    "perks": [
      "Employee cards at no additional cost, with individual spending limits",
      "Primary auto rental collision damage waiver when renting for business purposes",
      "Purchase protection: 120 days, up to $10,000 per item",
      "Extended warranty protection: one additional year on eligible warranties of three years or less",
      "Complimentary 3-month Instacart+ membership (activate by 12/31/2027; then auto-renews at $99/year unless canceled)",
      "Chase Pay Over Time on eligible purchases of $100 or more (fixed monthly fee; access not guaranteed)"
    ],
    "otherFees": [
      "Cash advance: either $15 or 5% of each transaction, whichever is greater",
      "Late payment: $40",
      "Return payment: $40",
      "Chase Pay Over Time fee: up to 1.72% monthly of the plan amount after the intro period"
    ],
    "restrictions": [
      "Intro APR ends and default APR applies if a minimum payment is missed",
      "3% foreign transaction fee"
    ],
    "highlights": [
      "$0 annual fee",
      "Unlimited 1.5% cash back on every purchase",
      "0% intro APR on purchases for 12 months",
      "$750 bonus after $6,000 spend in 3 months"
    ],
    "sourceUrls": [
      "https://creditcards.chase.com/business-credit-cards/ink/unlimited",
      "https://sites.chase.com/services/creatives/pricingandterms.html/content/dam/pricingandterms/LGC63749.html"
    ],
    "rateTable": [
      {
        "label": "Intro purchase APR (first 12 months)",
        "value": "0%"
      },
      {
        "label": "Purchase APR after intro",
        "value": "17.24% to 25.24% variable"
      },
      {
        "label": "Balance transfer APR",
        "value": "17.24% to 25.24% variable"
      },
      {
        "label": "Cash advance APR",
        "value": "28.99% variable"
      }
    ],
    "officialUrl": "https://creditcards.chase.com/business-credit-cards/ink/unlimited",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for flat-rate cash back, no fee",
      "why": "Earns unlimited 1.5% cash back on every purchase with a $0 annual fee, plus a 0% intro APR on purchases for 12 months and a $750 bonus after $6,000 in purchases in 3 months.",
      "goodFor": "Owners who want one simple rate on all business spending without tracking categories.",
      "watchOut": "A 3% foreign transaction fee applies. After the intro period the APR is 17.24% to 25.24% variable, and the applicant is personally responsible for balances."
    }
  },
  {
    "id": "chase-ink-business-cash",
    "brand": "Chase",
    "institution": "JPMorgan Chase Bank, N.A.",
    "product": "Ink Business Cash Credit Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "17.24% to 25.24% variable",
      "conditions": "After 0% intro APR on purchases for the first 12 months. Based on creditworthiness; varies with Prime Rate."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "business",
    "introApr": "0% intro APR for 12 months from account opening on purchases",
    "balanceTransferFee": "Either $5 or 5% of the amount of each transfer, whichever is greater",
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "3% of the amount of each transaction in U.S. dollars",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "5% cash back on the first $25,000 spent in combined purchases at office supply stores and on internet, cable and phone services each account anniversary year; 2% cash back on the first $25,000 spent in combined purchases at gas stations and restaurants each account anniversary year; 1% cash back on all other purchases; 5% total on Lyft rides through 09/30/2027. Earned as Chase Ultimate Rewards points ($1 = 100 points).",
    "welcomeBonus": "$750 bonus cash back after you spend $6,000 on purchases in the first 3 months from account opening",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Applicant agrees to be personally responsible, individually and jointly with the company, for all balances (Chase Pricing & Terms). New cardmember bonus may not be available if you have ever had this card or any Chase for Business card without an annual fee.",
    "perks": [
      "Employee cards at no additional cost, with individual spending limits",
      "Primary auto rental collision damage waiver when renting for business purposes",
      "Purchase protection: 120 days, up to $10,000 per item",
      "Extended warranty protection: one additional year on eligible warranties of three years or less",
      "Complimentary 3-month Instacart+ membership (activate by 12/31/2027; then auto-renews at $99/year unless canceled)",
      "Chase Pay Over Time on eligible purchases of $100 or more (access not guaranteed)"
    ],
    "otherFees": [
      "Cash advance: either $15 or 5% of each transaction, whichever is greater",
      "Late payment: $40",
      "Return payment: $40"
    ],
    "restrictions": [
      "5% and 2% categories are each capped at $25,000 in combined purchases per account anniversary year, then 1%",
      "3% foreign transaction fee"
    ],
    "highlights": [
      "$0 annual fee",
      "5% cash back at office supply stores and on internet, cable and phone (first $25,000 per year)",
      "2% at gas stations and restaurants (first $25,000 per year)",
      "0% intro APR on purchases for 12 months"
    ],
    "sourceUrls": [
      "https://creditcards.chase.com/business-credit-cards/ink/cash",
      "https://sites.chase.com/services/creatives/pricingandterms.html/content/dam/pricingandterms/LGC63827.html"
    ],
    "rateTable": [
      {
        "label": "Intro purchase APR (first 12 months)",
        "value": "0%"
      },
      {
        "label": "Purchase APR after intro",
        "value": "17.24% to 25.24% variable"
      }
    ],
    "officialUrl": "https://creditcards.chase.com/business-credit-cards/ink/cash",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for office supply and telecom spending",
      "why": "Pays 5% cash back at office supply stores and on internet, cable and phone services, and 2% at gas stations and restaurants, each on the first $25,000 per anniversary year, with a $0 annual fee.",
      "goodFor": "Small businesses whose largest bills are office supplies, internet, cable, phone, gas and dining.",
      "watchOut": "Bonus categories are capped at $25,000 in combined purchases per year, then earn 1%. A 3% foreign transaction fee applies, and the APR after the intro period is 17.24% to 25.24% variable."
    }
  },
  {
    "id": "chase-ink-business-preferred",
    "brand": "Chase",
    "institution": "JPMorgan Chase Bank, N.A.",
    "product": "Ink Business Preferred Credit Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.24% to 28.99% variable",
      "conditions": "Based on creditworthiness; varies with Prime Rate. No intro APR."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "business",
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
    "rewards": "3X points per $1 on the first $150,000 spent in combined purchases each account anniversary year on shipping, advertising with social media sites and search engines, internet, cable and phone services, and travel; 1X point per $1 on all other purchases; 5X total points on Lyft rides through 09/30/2027. Points are Chase Ultimate Rewards and can be transferred to travel partners.",
    "welcomeBonus": "100,000 bonus points after you spend $8,000 on purchases in the first 3 months from account opening",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Applicant agrees to be personally responsible, individually and jointly with the company, for all balances (Chase Pricing & Terms). New cardmember bonus may not be available if you have ever had this card.",
    "perks": [
      "Employee cards at no additional cost",
      "Trip cancellation/trip interruption insurance (up to $10,000 per trip, per issuer page)",
      "Cell phone protection up to $1,000 per claim",
      "Primary auto rental collision damage waiver when renting for business purposes",
      "Purchase protection: 120 days, up to $10,000 per item",
      "Extended warranty protection: one additional year",
      "Complimentary DashPass for at least 12 months when activated by 12/31/2027"
    ],
    "otherFees": [
      "Cash advance: either $15 or 5% of each transaction, whichever is greater",
      "Late payment: $40",
      "Return payment: $40"
    ],
    "restrictions": [
      "3X categories capped at $150,000 in combined purchases per account anniversary year, then 1X",
      "No intro APR",
      "Issuer page notes Ultimate Rewards transfers to World of Hyatt at 4:3 starting October 1, 2026"
    ],
    "highlights": [
      "100,000 bonus points after $8,000 spend in 3 months",
      "3X points on shipping, online advertising, internet/cable/phone and travel (first $150,000 per year)",
      "No foreign transaction fees",
      "Cell phone protection and trip cancellation/interruption insurance"
    ],
    "sourceUrls": [
      "https://creditcards.chase.com/business-credit-cards/ink/business-preferred",
      "https://sites.chase.com/services/creatives/pricingandterms.html/content/dam/pricingandterms/LGC65943.html"
    ],
    "rateTable": [
      {
        "label": "Purchase APR",
        "value": "18.24% to 28.99% variable"
      }
    ],
    "officialUrl": "https://creditcards.chase.com/business-credit-cards/ink/business-preferred",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for travel and advertising points",
      "why": "Earns 3X points on the first $150,000 per year in shipping, online advertising, internet, cable, phone and travel purchases, with no foreign transaction fees and a 100,000-point bonus after $8,000 in purchases in 3 months.",
      "goodFor": "Businesses that spend heavily on advertising, shipping or travel and want transferable points.",
      "watchOut": "The annual fee is $95 and there is no intro APR; the APR is 18.24% to 28.99% variable. 3X earning stops at $150,000 in combined category purchases per year."
    }
  },
  {
    "id": "amex-blue-business-plus",
    "brand": "American Express",
    "institution": "American Express National Bank",
    "product": "The Blue Business Plus Credit Card from American Express",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "17.24% - 28.99% variable",
      "conditions": "After 0% introductory APR on purchases for 12 months from account opening. 17.24% (Prime + 9.99%) to 28.99% (Prime + 21.74%) based on creditworthiness. Penalty APR 29.99%. Variable APRs accurate as of 12/15/2026."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "business",
    "introApr": "0% introductory APR on purchases for 12 months from the date of account opening",
    "balanceTransferFee": "If eligible, either $5 or 3% of the amount of each transfer, whichever is greater",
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
    "rewards": "2X Membership Rewards points on the first $50,000 of eligible purchases per calendar year; 1X points on purchases thereafter",
    "welcomeBonus": "As high as 50,000 Membership Rewards points after you spend $5,000 in purchases within the first 3 months of Card Membership. Welcome offers vary and you may not be eligible for an offer; the exact amount is shown after you apply and before you accept the Card.",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Applicant (Authorizing Officer) agrees to be jointly and severally liable with the Company for all charges; US residents 18 or over; business use only. Welcome and intro APR offers may be unavailable if you have or have had this Card, or based on your history with American Express.",
    "perks": [
      "Expanded Buying Power: option to spend above your credit limit (not unlimited)",
      "Amex Offers",
      "Up to 99 Employee Cards with optional spending limits"
    ],
    "otherFees": [
      "Late payment: up to $39",
      "Returned payment: up to $39"
    ],
    "restrictions": [
      "2X rate applies only to the first $50,000 in purchases per calendar year",
      "2.7% foreign transaction fee",
      "Welcome offer amount varies by applicant and may be less than 50,000 points"
    ],
    "highlights": [
      "$0 annual fee",
      "2X Membership Rewards points on the first $50,000 in purchases each calendar year",
      "0% intro APR on purchases for 12 months"
    ],
    "sourceUrls": [
      "https://www.americanexpress.com/us/credit-cards/business/business-credit-cards/american-express-blue-business-plus-credit-card-amex/",
      "https://www.americanexpress.com/en-us/credit-cards/apply/terms/business/prospect/bluebusinessplus-credit-card/45094-9-0?key=tncBody&rwdFlag=rwd"
    ],
    "rateTable": [
      {
        "label": "Intro purchase APR (first 12 months)",
        "value": "0%"
      },
      {
        "label": "Purchase APR after intro",
        "value": "17.24% - 28.99% variable"
      },
      {
        "label": "Penalty APR",
        "value": "29.99% variable"
      }
    ],
    "officialUrl": "https://www.americanexpress.com/us/credit-cards/business/business-credit-cards/american-express-blue-business-plus-credit-card-amex/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for no-fee Membership Rewards points",
      "why": "Earns 2X Membership Rewards points on the first $50,000 in purchases each calendar year with a $0 annual fee and a 0% intro APR on purchases for 12 months.",
      "goodFor": "Smaller businesses spending under $50,000 a year that want flexible points without an annual fee.",
      "watchOut": "Purchases above $50,000 per calendar year earn 1X. A 2.7% foreign transaction fee applies, and the welcome offer is 'as high as' 50,000 points, so your amount may be lower."
    }
  },
  {
    "id": "amex-blue-business-cash",
    "brand": "American Express",
    "institution": "American Express National Bank",
    "product": "The American Express Blue Business Cash Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "17.24% - 28.99% variable",
      "conditions": "After 0% introductory APR on purchases for 12 months from account opening. 17.24% (Prime + 9.99%) to 28.99% (Prime + 21.74%) based on creditworthiness. Variable APRs accurate as of 12/15/2026."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "business",
    "introApr": "0% introductory APR on purchases for 12 months from the date of account opening",
    "balanceTransferFee": "If eligible, either $5 or 3% of the amount of each transfer, whichever is greater",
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
    "rewards": "2% cash back on the first $50,000 of eligible purchases per calendar year; 1% cash back on purchases thereafter. Cash back earned is automatically credited to your statement.",
    "welcomeBonus": "As high as a $500 statement credit after you spend $5,000 in purchases within the first 3 months of Card Membership. Welcome offers vary and you may not be eligible for an offer; the exact amount is shown after you apply and before you accept the Card.",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Applicant (Authorizing Officer) agrees to be jointly and severally liable with the Company for all charges; US residents 18 or over; business use only. Welcome and intro APR offers may be unavailable if you have or have had this Card, or based on your history with American Express.",
    "perks": [
      "Expanded Buying Power: option to spend above your credit limit (not unlimited)",
      "Cash back automatically credited to your statement",
      "Up to 99 Employee Cards with optional spending limits"
    ],
    "otherFees": [
      "Late payment: up to $39",
      "Returned payment: up to $39"
    ],
    "restrictions": [
      "2% rate applies only to the first $50,000 in purchases per calendar year",
      "2.7% foreign transaction fee",
      "Welcome offer amount varies by applicant and may be less than $500"
    ],
    "highlights": [
      "$0 annual fee",
      "2% cash back on the first $50,000 in purchases each calendar year",
      "0% intro APR on purchases for 12 months",
      "Cash back credited automatically"
    ],
    "sourceUrls": [
      "https://www.americanexpress.com/en-us/business/credit-cards/blue-business-cash/",
      "https://www.americanexpress.com/en-us/credit-cards/apply/terms/business/prospect/bluebusinesscash-credit-card/45094-9-0?key=tncBody&rwdFlag=rwd"
    ],
    "rateTable": [
      {
        "label": "Intro purchase APR (first 12 months)",
        "value": "0%"
      },
      {
        "label": "Purchase APR after intro",
        "value": "17.24% - 28.99% variable"
      }
    ],
    "officialUrl": "https://www.americanexpress.com/en-us/business/credit-cards/blue-business-cash/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for automatic 2% cash back",
      "why": "Pays 2% cash back on the first $50,000 in purchases each calendar year, credited automatically to the statement, with a $0 annual fee and a 0% intro APR on purchases for 12 months.",
      "goodFor": "Businesses with up to $50,000 in yearly card spending that prefer cash back over points.",
      "watchOut": "After $50,000 in a calendar year the rate drops to 1%. A 2.7% foreign transaction fee applies, and the welcome offer is 'as high as' $500, so yours may be lower."
    }
  },
  {
    "id": "amex-business-gold",
    "brand": "American Express",
    "institution": "American Express National Bank",
    "product": "American Express Business Gold Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.24% to 28.99% variable (Pay Over Time)",
      "conditions": "Charge card with No Preset Spending Limit. Eligible charges can be added to a Pay Over Time balance up to your Pay Over Time Limit at 18.24% (Prime + 10.99%) to 28.99% (Prime + 21.74%); other charges are due in full each month. Penalty APR 29.99%. Accurate as of 12/15/2026."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "business",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": "$375",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "4X Membership Rewards points in the 2 categories (of 6) where the account spends the most each billing period, on the first $150,000 in combined purchases each calendar year (then 1X). Categories: U.S. online, TV and radio advertising; U.S. electronic goods retailers and software/cloud providers; U.S. restaurants including takeout and delivery; U.S. gas stations; transit (trains, taxis, rideshare, tolls, parking, buses, subways); monthly wireless telephone service from U.S. providers. 3X on flights and prepaid hotels booked on AmexTravel.com; 1X on other eligible purchases.",
    "welcomeBonus": "As high as 200,000 Membership Rewards points after you spend $15,000 in purchases within the first 3 months of Card Membership. Welcome offers vary and you may not be eligible for an offer; the exact amount is shown after you apply and before you accept the Card.",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Applicant (Authorizing Officer) agrees to be jointly and severally liable with the Company for all charges; US residents 18 or over; business use only. Welcome offer may be unavailable if you have or have had this Card or previous versions, or based on your history with American Express.",
    "perks": [
      "$240 Flexible Business Credit: up to $20 in statement credits each month for eligible U.S. purchases at Grubhub, office supply stores and UPS.com shipments (enrollment required)",
      "Up to $300 back per calendar year on U.S. ChatGPT Business subscription purchases (enrollment required)",
      "Up to $150 back each calendar year on U.S. Squarespace purchases (enrollment required)",
      "Walmart+ credit: up to $12.95 plus applicable taxes back each month on a monthly Walmart+ membership",
      "No Preset Spending Limit",
      "Pay Over Time option on eligible charges",
      "Employee Business Gold Cards $95 each per terms; no-annual-fee Employee Business Expense Cards also available; up to 99 Employee Cards"
    ],
    "otherFees": [
      "Employee Business Gold Card annual fee: $95 for the first five Cards and $95 for each Card thereafter",
      "Late payment: $39 or 2.99% of any past due Pay In Full amount, whichever is greater",
      "Returned payment: up to $39"
    ],
    "restrictions": [
      "4X capped at $150,000 in combined purchases per calendar year, then 1X",
      "Most statement credits require enrollment",
      "Charges not added to Pay Over Time must be paid in full each month",
      "Welcome offer amount varies by applicant and may be less than 200,000 points"
    ],
    "highlights": [
      "4X points in your top 2 of 6 spending categories each billing period (first $150,000 per year)",
      "No foreign transaction fees",
      "Statement credits the issuer values at up to $845 annually",
      "No Preset Spending Limit"
    ],
    "sourceUrls": [
      "https://www.americanexpress.com/us/credit-cards/business/business-credit-cards/american-express-business-gold-card-amex/",
      "https://www.americanexpress.com/en-us/credit-cards/apply/terms/business/prospect/businessgold-card/45094-9-0?key=tncBody&rwdFlag=rwd"
    ],
    "rateTable": [
      {
        "label": "Pay Over Time APR",
        "value": "18.24% to 28.99% variable"
      },
      {
        "label": "Penalty APR",
        "value": "29.99% variable"
      }
    ],
    "officialUrl": "https://www.americanexpress.com/us/credit-cards/business/business-credit-cards/american-express-business-gold-card-amex/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for adaptive 4X bonus categories",
      "why": "Automatically earns 4X points in the two of six eligible categories where the business spends most each billing period, up to $150,000 per calendar year, with no foreign transaction fees and several enrollment-based statement credits.",
      "goodFor": "Businesses with heavy spending on advertising, software, restaurants, gas, transit or wireless service.",
      "watchOut": "The annual fee is $375 and Employee Business Gold Cards are $95 each. It is a charge card: amounts outside Pay Over Time are due in full monthly. Most credits require enrollment."
    }
  },
  {
    "id": "capital-one-spark-cash-plus",
    "brand": "Capital One",
    "institution": "Capital One, N.A.",
    "product": "Capital One Spark Cash Plus",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "28.49% variable (Pay Over Time purchases)",
      "conditions": "Card is designed to be paid in full each month; eligible purchases up to your Pay Over Time Limit may be carried with interest at the Pay Over Time Purchase APR, which varies with the Prime Rate. The Pay in Full balance is due each month."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "business",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": "$150 (refunded as a $150 statement credit each year you spend at least $150,000 in net purchases by your membership anniversary date)",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": "Excellent credit (Capital One credit level label)",
    "rewards": "Unlimited 2% cash back on every purchase; unlimited 5% cash back on hotels, vacation rentals and rental cars booked through Capital One Business Travel. Rewards do not expire for the life of the account.",
    "welcomeBonus": "$2,000 cash bonus when you spend $30,000 in the first 3 months; plus an additional $2,000 cash bonus for every $500,000 spent during the first year (can be earned multiple times in the first year)",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Subject to credit approval; Capital One labels the card for Excellent credit. Pre-approval check available with no impact to personal credit score.",
    "perks": [
      "Free employee cards with spend limits",
      "$0 fraud liability",
      "Virtual card numbers",
      "Extended warranty on eligible purchases",
      "Roadside assistance",
      "Capital One Business Travel access",
      "Year-end summaries and account managers"
    ],
    "otherFees": [
      "Late payment: 2.99% of the unpaid portion of your minimum payment",
      "Cash advance: either $5 or 5% of the amount of each cash advance, whichever is greater"
    ],
    "restrictions": [
      "Designed to be paid in full; only amounts within the Pay Over Time Limit may be carried, with interest",
      "Annual fee credit requires $150,000 in net purchases per year",
      "Welcome bonus requires $30,000 spend in 3 months"
    ],
    "highlights": [
      "Unlimited 2% cash back on every purchase",
      "$2,000 cash bonus after $30,000 spend in the first 3 months",
      "No foreign transaction fees",
      "Free employee cards"
    ],
    "sourceUrls": [
      "https://www.capitalone.com/small-business/credit-cards/spark-cash-plus/"
    ],
    "rateTable": [
      {
        "label": "APR for Pay Over Time purchases",
        "value": "28.49% variable"
      }
    ],
    "officialUrl": "https://www.capitalone.com/small-business/credit-cards/spark-cash-plus/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for high spenders wanting 2% back",
      "why": "Earns unlimited 2% cash back on every purchase with no foreign transaction fees, plus a $2,000 cash bonus after $30,000 in spending in the first 3 months and free employee cards.",
      "goodFor": "Established businesses with excellent credit and large monthly expenses they can pay in full.",
      "watchOut": "The annual fee is $150, credited back only after $150,000 in yearly net purchases. The card is designed to be paid in full; Pay Over Time balances accrue 28.49% variable APR, and late payments incur a 2.99% fee."
    }
  },
  {
    "id": "capital-one-spark-cash-select",
    "brand": "Capital One",
    "institution": "Capital One, N.A.",
    "product": "Capital One Spark 1.5% Cash Select",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "17.24% - 27.24% variable",
      "conditions": "After 0% intro APR on purchases for 9 months; based on creditworthiness."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "business",
    "introApr": "0% intro APR on purchases for 9 months",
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
    "creditRequirement": "Excellent credit (Capital One credit level label)",
    "rewards": "Unlimited 1.5% cash back on every purchase; unlimited 5% cash back on hotels and rental cars booked through Capital One Business Travel. Rewards do not expire for the life of the account.",
    "welcomeBonus": "$750 cash bonus once you spend $6,000 on purchases within the first 3 months from account opening",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Subject to credit approval; Capital One labels this offer for Excellent credit. Bonus may not be available to existing or previous Capital One Business cardholders.",
    "perks": [
      "Free employee cards with spend limits",
      "$0 fraud liability",
      "Virtual card numbers",
      "Extended warranty on eligible purchases",
      "Roadside assistance",
      "Capital One Business Travel access",
      "Year-end summaries; downloadable purchase records (Quicken, QuickBooks, Excel)"
    ],
    "otherFees": [],
    "restrictions": [
      "Intro APR lasts 9 months, shorter than the 12 months on some competing cards",
      "Bonus may not apply to existing or previous Capital One Business cardholders"
    ],
    "highlights": [
      "$0 annual fee",
      "Unlimited 1.5% cash back on every purchase",
      "No foreign transaction fees",
      "$750 cash bonus after $6,000 spend in 3 months"
    ],
    "sourceUrls": [
      "https://www.capitalone.com/small-business/credit-cards/spark-cash-select/"
    ],
    "rateTable": [
      {
        "label": "Intro purchase APR (9 months)",
        "value": "0%"
      },
      {
        "label": "Purchase APR after intro",
        "value": "17.24% - 27.24% variable"
      }
    ],
    "officialUrl": "https://www.capitalone.com/small-business/credit-cards/spark-cash-select/",
    "asOf": "2026-12-25 (checked)",
    "termsChanged": "2026-12-25T08:54:00-05:00",
    "editorial": {
      "bestFor": "Best for no-fee cash back abroad",
      "why": "Combines a $0 annual fee and unlimited 1.5% cash back with no foreign transaction fees, a 0% intro APR on purchases for 9 months and a $750 cash bonus after $6,000 in purchases in 3 months.",
      "goodFor": "Owners with excellent credit who want simple flat-rate cash back and make some international purchases.",
      "watchOut": "Capital One labels this card for excellent credit. The intro APR lasts 9 months, then 17.24% - 27.24% variable. The bonus may not apply to existing or previous Capital One Business cardholders."
    }
  },
  {
    "id": "us-bank-triple-cash-rewards-business",
    "brand": "U.S. Bank",
    "institution": "U.S. Bank National Association",
    "product": "U.S. Bank Triple Cash Rewards Visa Business Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "17.49% - 26.49% variable",
      "conditions": "After 0% intro APR on purchases and balance transfers for the first 12 billing cycles."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "business",
    "introApr": "0% intro APR on purchases and balance transfers for the first 12 billing cycles (balance transfers must be made within 30 days of account opening; not valid on cash advances)",
    "balanceTransferFee": "5% of each transfer amount, $5 minimum",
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
    "rewards": "3% cash back on eligible purchases at gas and EV charging stations (transactions of $200 or less), office supply stores, cell phone service providers and restaurants; 1% cash back on all other eligible purchases; 5% cash back on prepaid hotels and car rentals booked directly in the Travel Center. No limit on total cash back earned.",
    "welcomeBonus": "$750 cash back after you spend $6,000 in eligible net purchases on the Account Owner's card within the first 180 days of account opening",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Business applicants; subject to credit approval. Bonus spending must be on the Account Owner's card (employee card purchases do not count).",
    "perks": [
      "$100 annual statement credit for recurring software subscription expenses such as FreshBooks or QuickBooks (after 11 consecutive months of eligible purchases)",
      "Free employee cards",
      "U.S. Bank ExtendPay Plans: pay off eligible purchases in fixed monthly payments for a fixed monthly fee"
    ],
    "otherFees": [],
    "restrictions": [
      "Gas/EV charging transactions over $200 earn 1%",
      "3% categories exclude discount stores/supercenters and wholesale clubs",
      "Intro rate ends early if you pay late, a payment is returned, or the account goes over limit",
      "Software credit requires 11 consecutive months of eligible subscription purchases"
    ],
    "highlights": [
      "$0 annual fee",
      "3% cash back at gas/EV charging stations, office supply stores, cell phone providers and restaurants with no total cap",
      "0% intro APR on purchases and balance transfers for 12 billing cycles",
      "$750 cash back after $6,000 spend in 180 days"
    ],
    "sourceUrls": [
      "https://www.usbank.com/business-banking/business-credit-cards/business-triple-cash-back-credit-card.html"
    ],
    "rateTable": [
      {
        "label": "Intro APR, purchases and balance transfers (first 12 billing cycles)",
        "value": "0%"
      },
      {
        "label": "APR after intro",
        "value": "17.49% - 26.49% variable"
      }
    ],
    "officialUrl": "https://www.usbank.com/business-banking/business-credit-cards/business-triple-cash-back-credit-card.html",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for 0% APR on balance transfers",
      "why": "Offers a 0% intro APR on both purchases and balance transfers for 12 billing cycles, 3% cash back in four everyday business categories with no total cap, and a $0 annual fee.",
      "goodFor": "Businesses with regular gas, restaurant, office supply and cell phone bills that also want to finance purchases.",
      "watchOut": "Balance transfers cost 5% ($5 minimum) and must be made within 30 days. Gas or EV charging transactions over $200 earn only 1%. The APR after the intro period is 17.49% - 26.49% variable."
    }
  },
  {
    "id": "bofa-business-advantage-unlimited-cash-rewards",
    "brand": "Bank of America",
    "institution": "Bank of America, N.A.",
    "product": "Business Advantage Unlimited Cash Rewards",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "16.99% to 26.99% variable",
      "conditions": "After 0% introductory APR on purchases for the first 7 billing cycles. Based on personal or business creditworthiness; varies with Prime Rate (index 7.0% as of 11/30/2026). Cash advance APR 27.99%. No penalty APR."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "business",
    "introApr": "0% Introductory APR on purchases for the first 7 billing cycles (not on balance transfers)",
    "balanceTransferFee": "5% of the amount of each transaction",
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
    "rewards": "Unlimited 1.5% cash back on all purchases, no annual cap; rewards don't expire while the account is open. Preferred Rewards for Business members earn 25% to 75% more: 1.87% (Gold), 2.25% (Platinum), 2.62% (Platinum Honors).",
    "welcomeBonus": "$500 online cash rewards bonus after you make at least $5,000 in net purchases within 90 days of account opening (online offer; one bonus per company)",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Must be at least 18 and an Owner/Authorized Officer of the business; subject to credit approval. Online bonus offer may not be available by phone or in a financial center.",
    "perks": [
      "Employee cards at no additional cost",
      "Preferred Rewards for Business boost of up to 75% (requires a Bank of America business checking account and qualifying balances of $20,000 / $50,000 / $100,000)",
      "Travel accident insurance and auto rental coverage (per issuer page)",
      "Free Dun & Bradstreet business credit score access in Business Advantage 360",
      "Redeem as statement credit, deposit to eligible Bank of America account, or mailed check"
    ],
    "otherFees": [
      "Cash advance: 5% of the amount of each transaction",
      "Late payment: $0 if balance is $100 or less; $29 if $100.01 - $1,000; $39 if $1,000.01 - $5,000; $49 if greater than $5,000"
    ],
    "restrictions": [
      "Intro APR is 7 billing cycles and applies to purchases only",
      "3% international transaction fee",
      "Higher reward tiers require Preferred Rewards for Business enrollment and combined balances of at least $20,000"
    ],
    "highlights": [
      "$0 annual fee",
      "Unlimited 1.5% cash back, up to 2.62% with Preferred Rewards for Business Platinum Honors",
      "$500 bonus after $5,000 spend in 90 days",
      "No penalty APR"
    ],
    "sourceUrls": [
      "https://business.bankofamerica.com/en/credit-cards/business-advantage-unlimited-cash-rewards",
      "https://www.bankofamerica.com/smallbusiness/credit-cards/terms-and-conditions/?campaignid=4078727&productoffercode=7B&locale=en_US"
    ],
    "rateTable": [
      {
        "label": "Intro purchase APR (first 7 billing cycles)",
        "value": "0%"
      },
      {
        "label": "Purchase and balance transfer APR",
        "value": "16.99% to 26.99% variable"
      },
      {
        "label": "Cash advance APR",
        "value": "27.99% variable"
      }
    ],
    "officialUrl": "https://business.bankofamerica.com/en/credit-cards/business-advantage-unlimited-cash-rewards",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for Bank of America business customers",
      "why": "Earns unlimited 1.5% cash back with a $0 annual fee, rising to as much as 2.62% for Preferred Rewards for Business Platinum Honors members, plus a $500 bonus after $5,000 in purchases within 90 days.",
      "goodFor": "Businesses that keep sizable deposits with Bank of America and can qualify for Preferred Rewards for Business.",
      "watchOut": "The 0% intro APR covers only 7 billing cycles and purchases. A 3% international transaction fee applies, and the top 2.62% rate requires $100,000 in qualifying combined balances."
    }
  },
  {
    "id": "wells-fargo-signify-business-cash",
    "brand": "Wells Fargo",
    "institution": "Wells Fargo Bank, N.A.",
    "product": "Wells Fargo Signify Business Cash Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "17.24% to 25.24% variable",
      "conditions": "After 0% introductory APR on purchases for 12 months from account opening. Based on your creditworthiness and that of your business; varies with U.S. Prime Rate (7.25% as of 12/15/2026). Cash advance APR 29.99%. Maximum APR 29.99%."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "business",
    "introApr": "0% introductory APR on purchases for 12 months from date of account opening",
    "balanceTransferFee": null,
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
    "rewards": "Unlimited 2% cash rewards on purchases for your business, with no caps or spending categories; rewards don't expire while the account is open",
    "welcomeBonus": "$500 cash rewards bonus when you spend $5,000 in purchases for your business in the first 3 months",
    "graduation": null,
    "reportsToBureaus": "A consumer report on the Account Guarantor is obtained from consumer reporting agencies, and reporting on the business entity from the Small Business Financial Exchange",
    "eligibility": "Subject to credit qualification. Account Guarantors are responsible for all debts on the account, including employee card transactions. Applicants provide personal (SSN or ITIN) and business information, plus information on anyone owning 25% or more. A company can hold only one Signify Business Cash card.",
    "perks": [
      "Employee cards at no additional cost, with spending limits and alerts",
      "Priority Pass membership (lounge visit fees apply)",
      "Mastercard ID Theft Protection (enrollment required)",
      "Mastercard Business Assistant",
      "MasterRental rental car coverage",
      "Common carrier travel accident insurance (per issuer page)",
      "Zero Liability protection"
    ],
    "otherFees": [
      "Cash advance: either $10 or 5% of the amount of each advance, whichever is greater",
      "Late payment: up to $40 (lesser of the minimum payment or $29; $40 for a subsequent event within six billing cycles)",
      "Minimum interest charge: $1.00"
    ],
    "restrictions": [
      "3% foreign currency conversion/foreign transaction fee",
      "One Signify Business Cash card per company; product switching not available",
      "Offers may vary by marketing channel"
    ],
    "highlights": [
      "Unlimited 2% cash rewards with no caps or categories",
      "$0 annual fee",
      "0% intro APR on purchases for 12 months",
      "$500 bonus after $5,000 spend in 3 months"
    ],
    "sourceUrls": [
      "https://creditcards.wellsfargo.com/business-credit-cards/signify-business-cash-credit-card/?sub_channel=WEB&vendor_code=WF",
      "https://www.wellsfargo.com/biz/business-credit/credit-cards/signify-business-cash-credit-card-terms-conditions/"
    ],
    "rateTable": [
      {
        "label": "Intro purchase APR (12 months)",
        "value": "0%"
      },
      {
        "label": "Purchase APR after intro",
        "value": "17.24% to 25.24% variable"
      },
      {
        "label": "Cash advance / overdraft protection advance APR",
        "value": "29.99% variable"
      }
    ],
    "officialUrl": "https://creditcards.wellsfargo.com/business-credit-cards/signify-business-cash-credit-card/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for uncapped 2% with no fee",
      "why": "Pays unlimited 2% cash rewards on business purchases with no caps or categories and a $0 annual fee, plus a 0% intro APR on purchases for 12 months and a $500 bonus after $5,000 in purchases in 3 months.",
      "goodFor": "Businesses that want a flat 2% on all spending without an annual fee or spending cap.",
      "watchOut": "A 3% foreign transaction fee applies. After the intro period the APR is 17.24% to 25.24% variable, and Account Guarantors are responsible for all debts on the account."
    }
  },
  {
    "id": "capital-one-savor-cash-rewards",
    "brand": "Capital One",
    "institution": "Capital One, N.A.",
    "product": "Capital One Savor Rewards Credit Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.99% - 28.99% variable APR",
      "conditions": "Applies after the 12-month 0% intro APR period"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "cash-back",
    "introApr": "0% intro APR for 12 months on purchases and balance transfers",
    "balanceTransferFee": "3% intro fee on balances transferred during the first 12 months; 4% on balances transferred at a promotional APR offered later; none on transfers at the Purchase APR after the first 12 months",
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
    "rewards": "Unlimited 3% cash back at grocery stores, on dining, entertainment and popular streaming services; 1% on all other purchases; 8% on Capital One Entertainment purchases; 5% on hotels, vacation rentals and rental cars booked through Capital One Travel",
    "welcomeBonus": "One-time $200 cash bonus once you spend $500 on purchases within the first 3 months from account opening",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [],
    "otherFees": [
      "Cash advance APR: 28.99% variable",
      "Cash advance fee: either $5 or 5% of each cash advance, whichever is greater",
      "Late payment fee: up to $40",
      "No penalty APR or other penalty fees"
    ],
    "restrictions": [
      "Grocery category excludes superstores such as Walmart and Target",
      "Entertainment category excludes golf courses, collegiate sporting events and non-industry merchants such as cable, digital streaming and membership services"
    ],
    "highlights": [
      "$0 annual fee",
      "Unlimited 3% cash back on groceries, dining, entertainment and streaming",
      "No foreign transaction fees",
      "$200 bonus after $500 spend in 3 months"
    ],
    "sourceUrls": [
      "https://www.capitalone.com/credit-cards/savor/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.capitalone.com/credit-cards/savor/",
    "asOf": "2026-12-25 (checked)",
    "termsChanged": "2026-12-25T08:54:00-05:00",
    "editorial": {
      "bestFor": "Best for dining, grocery and entertainment spending",
      "why": "It earns unlimited 3% cash back at grocery stores and on dining, entertainment and popular streaming services with a $0 annual fee and no foreign transaction fees.",
      "goodFor": "People who spend heavily on food and entertainment and want a no-annual-fee cash back card.",
      "watchOut": "Superstores such as Walmart and Target do not count as grocery stores. After the 12-month intro period the APR is 18.99% - 28.99% variable, and a balance transfer fee applies."
    }
  },
  {
    "id": "us-bank-cash-plus-visa-signature",
    "brand": "U.S. Bank",
    "institution": "U.S. Bank National Association",
    "product": "U.S. Bank Cash+ Visa Signature Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.24% - 28.49% variable APR",
      "conditions": "Applies after the 0% introductory APR for the first 15 billing cycles"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "cash-back",
    "introApr": "0% introductory APR on purchases and balance transfers for the first 15 billing cycles; balance transfers must be made within 60 days of account opening",
    "balanceTransferFee": "5% of each transfer amount, $5 minimum",
    "annualFee": "$0",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "3% of each foreign transaction",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "5% cash back on the first $2,000 in combined eligible purchases each quarter in two categories you choose (1% after); 2% in one everyday category you choose (gas stations/EV charging, grocery stores or restaurants); 1% on all other eligible purchases; 5% on prepaid air, hotel and car reservations booked in the Travel Center",
    "welcomeBonus": "$200 rewards bonus after you spend $1,000 in eligible purchases within the first 90 days of account opening",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [],
    "otherFees": [
      "Cash advance APR: 30.99% variable",
      "Cash advance fee: either 5% of each advance or $10 minimum, whichever is greater ($5 minimum for convenience checks)",
      "Late payment fee: up to $41",
      "Returned payment fee: up to $41",
      "Penalty APR: not applicable",
      "Minimum interest charge: $1"
    ],
    "restrictions": [
      "Categories must be chosen each quarter; otherwise all eligible purchases earn 1%",
      "Discount stores, supercenters and wholesale clubs earn only 1% for grocery and gas purchases",
      "Cash rewards expire at the end of the calendar month 36 months after the billing cycle in which they were earned",
      "Welcome bonus not available to existing or previous Cash Rewards accounts"
    ],
    "highlights": [
      "$0 annual fee",
      "5% cash back in two chosen categories, up to $2,000 combined per quarter",
      "0% intro APR for 15 billing cycles on purchases and balance transfers",
      "$200 bonus after $1,000 spend in 90 days"
    ],
    "sourceUrls": [
      "https://www.usbank.com/credit-cards/cash-plus-visa-signature-credit-card.html",
      "https://onboarding.usbank.com/gateway/partner/credit-card/begin?locationCode=8069&offerId=WRH8D23H2R&sourceCode=88256&page=terms"
    ],
    "rateTable": [],
    "officialUrl": "https://www.usbank.com/credit-cards/cash-plus-visa-signature-credit-card.html",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for choosing your own 5% categories",
      "why": "Cardholders pick two categories that earn 5% cash back on the first $2,000 in combined purchases each quarter, plus one 2% everyday category, with a $0 annual fee.",
      "goodFor": "Organized spenders willing to select categories every quarter to earn higher cash back.",
      "watchOut": "You must choose categories each quarter or everything earns 1%. The 5% rate stops at $2,000 combined per quarter, and rewards expire after 36 months."
    }
  },
  {
    "id": "us-bank-altitude-connect-visa-signature",
    "brand": "U.S. Bank",
    "institution": "U.S. Bank National Association",
    "product": "U.S. Bank Altitude Connect Visa Signature Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "17.99% - 27.99% variable APR",
      "conditions": "Applies after the 0% intro APR for the first 15 billing cycles"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "travel",
    "introApr": "0% intro APR on purchases and balance transfers for the first 15 billing cycles; balance transfers must be made within 60 days of account opening",
    "balanceTransferFee": "5% of each transfer amount, $5 minimum",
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
    "rewards": "5X points on prepaid hotels and car rentals booked in the Travel Center; 4X points on travel; 4X points at gas stations and EV charging stations on the first $1,000 each quarter; 2X points on dining, streaming services and grocery stores; 1X point on all other eligible purchases",
    "welcomeBonus": "20,000 points after you spend $1,000 in Net Purchases in the first 90 days of account opening (1 point = $.01 per issuer calculator)",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [
      "Priority Pass airport lounge membership (12-month membership, enrollment required)",
      "Statement credit for a Global Entry or TSA PreCheck application fee",
      "Trip cancellation/interruption and trip delay protections when the trip is paid with the card"
    ],
    "otherFees": [
      "Cash advance APR: 30.99% variable",
      "Cash advance fee: either 5% of each advance or $10 minimum, whichever is greater ($5 minimum for convenience checks)",
      "Late payment fee: up to $41",
      "Returned payment fee: up to $41",
      "Penalty APR: not applicable",
      "Minimum interest charge: $1"
    ],
    "restrictions": [
      "4X gas/EV rate limited to the first $1,000 each quarter",
      "Discount stores, supercenters and wholesale clubs earn only the base rate in gas and grocery categories",
      "Points expire after 12 consecutive statement cycles with no reward, purchase or balance activity",
      "Welcome bonus not available to cardmembers who received it in the last five years"
    ],
    "highlights": [
      "$0 annual fee",
      "4X points on travel",
      "No foreign transaction fees",
      "0% intro APR for 15 billing cycles"
    ],
    "sourceUrls": [
      "https://www.usbank.com/credit-cards/altitude-connect-visa-signature-credit-card.html",
      "https://onboarding.usbank.com/gateway/partner/credit-card/begin?locationCode=18569&offerId=8BB5BD89H1&sourceCode=88416&page=terms"
    ],
    "rateTable": [],
    "officialUrl": "https://www.usbank.com/credit-cards/altitude-connect-visa-signature-credit-card.html",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for no-annual-fee travel points",
      "why": "It earns 4X points on travel and 4X at gas stations on the first $1,000 each quarter with a $0 annual fee and no foreign transaction fees.",
      "goodFor": "Travelers and drivers who want travel rewards and a Global Entry or TSA PreCheck credit without an annual fee.",
      "watchOut": "The 4X gas rate is capped at $1,000 per quarter. Points expire after 12 statement cycles without account activity, and balance transfers cost 5% ($5 minimum)."
    }
  },
  {
    "id": "citi-strata-card",
    "brand": "Citi",
    "institution": "Citibank, N.A.",
    "product": "Citi Strata Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.99% to 28.99% variable APR",
      "conditions": "Based on creditworthiness, after the 0% introductory APR for 15 months; accurate based on a 7.0% Prime Rate"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "travel",
    "introApr": "0% introductory APR for 15 months from date of account opening on purchases, and on balance transfers completed within 4 months of account opening",
    "balanceTransferFee": "Either $5 or 3% of each transfer, whichever is greater, for transfers made within 4 months of account opening; after that, either $5 or 5%, whichever is greater",
    "annualFee": "None",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "3% of each purchase transaction in U.S. dollars",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "ThankYou Points: 5x on hotels, car rentals and attractions booked on cititravel.com; 3x at supermarkets; 3x at gas and EV charging stations and select transit; 3x on one eligible self-select category (fitness clubs, select streaming services, live entertainment, cosmetic stores/barber shops/hair salons, or pet supply stores); 2x at restaurants; 1x on all other purchases",
    "welcomeBonus": "20,000 bonus points after $1,000 in purchases within the first 3 months of account opening; not available if you have or had a Citi Strata or Citi Strata Student account",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "New accounts only; at least 18 years of age (21 in Puerto Rico); U.S. residents",
    "perks": [],
    "otherFees": [
      "Cash advance fee: either $10 or 5% of each cash advance, whichever is greater",
      "Late payment: up to $41",
      "Returned payment: up to $41",
      "Citi Flex Pay plan fee: monthly fee of up to 1.72% of each transaction moved to a plan",
      "Minimum interest charge: $0.50"
    ],
    "restrictions": [
      "New account bonus not available if you currently have or previously had a Citi Strata or Citi Strata Student account",
      "Citi may end the introductory APR and apply the Penalty APR after a late payment",
      "Self-select category can be changed once per calendar quarter"
    ],
    "highlights": [
      "No annual fee",
      "3x points at supermarkets, gas/EV stations and one self-select category",
      "0% intro APR for 15 months on purchases and balance transfers"
    ],
    "sourceUrls": [
      "https://www.citi.com/credit-cards/citi-strata-credit-card",
      "https://online.citi.com/US/nga/cards/displayterms?app=UNSOL&HKOP=694a2bccaa4fab7c7710d9d9f1f36fbac5552a971559393761b722e87102c50f"
    ],
    "rateTable": [
      {
        "label": "Cash advance APR",
        "value": "29.99%"
      },
      {
        "label": "Penalty APR",
        "value": "Up to 29.99%"
      }
    ],
    "officialUrl": "https://www.citi.com/credit-cards/citi-strata-credit-card",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for no-annual-fee everyday points",
      "why": "It has no annual fee and earns 3x points at supermarkets, gas and EV charging stations, select transit and one category you choose, plus a 0% introductory APR for 15 months.",
      "goodFor": "Households that want bonus points on groceries and gas and can use a self-selected category.",
      "watchOut": "It charges a 3% foreign transaction fee. A late payment can end the introductory APR and trigger a penalty APR of up to 29.99%."
    }
  },
  {
    "id": "paypal-cashback-mastercard",
    "brand": "PayPal",
    "institution": "Synchrony Bank",
    "product": "PayPal Cashback Mastercard",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "18.74%, 30.49% or 33.49% variable APR",
      "conditions": "Account Type 1, 2 or 3, based on creditworthiness and other factors; issuer states a limited number of applicants are expected to receive Account Types 1 and 2; will not exceed 35.99%"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "cash-back",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": "None",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "3% of each transaction",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "Unlimited 3% cash back when you check out with PayPal and 1.5% on all other purchases everywhere Mastercard is accepted; no rotating categories",
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Subject to credit approval; must be at least 18 years old and reside in the U.S. or its territories. Application is made through PayPal; no impact to credit score if declined.",
    "perks": [],
    "otherFees": [
      "Cash advance fee: either $10.00 or 5% of each cash advance, whichever is greater",
      "Late payment: up to $40.00",
      "Returned payment: up to $41.00",
      "Paper statement fee: $1.99 per month",
      "Minimum interest charge: $2.00"
    ],
    "restrictions": [
      "3% rate applies only when checking out with PayPal and choosing the card",
      "Penalty APR of 34.49% may apply after a late payment and may remain in effect indefinitely"
    ],
    "highlights": [
      "No annual fee",
      "Unlimited 3% cash back at PayPal checkout",
      "1.5% cash back on all other purchases",
      "Up to 6 authorized users"
    ],
    "sourceUrls": [
      "https://www.paypal.com/us/digital-wallet/manage-money/paypal-cashback-mastercard",
      "https://www.synchronybankterms.com/syfterms/html/PayPalCashbackApplyTerms_combo.htm"
    ],
    "rateTable": [
      {
        "label": "Account Type 1",
        "value": "18.74% APR"
      },
      {
        "label": "Account Type 2",
        "value": "30.49% APR"
      },
      {
        "label": "Account Type 3",
        "value": "33.49% APR"
      },
      {
        "label": "Cash advance APR",
        "value": "33.49%"
      },
      {
        "label": "Penalty APR",
        "value": "34.49%"
      }
    ],
    "officialUrl": "https://www.paypal.com/us/digital-wallet/manage-money/paypal-cashback-mastercard",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for frequent PayPal checkout users",
      "why": "It earns unlimited 3% cash back when you check out with PayPal and 1.5% on all other purchases, with no annual fee and no rotating categories.",
      "goodFor": "Online shoppers who already pay with PayPal at many merchants.",
      "watchOut": "The APR is 18.74%, 30.49% or 33.49%, and the issuer expects a limited number of applicants to get the two lower rates. It charges a 3% foreign transaction fee and a $1.99 monthly paper statement fee."
    }
  },
  {
    "id": "bilt-blue-card",
    "brand": "Bilt",
    "institution": "Column N.A.",
    "product": "Bilt Blue Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "26.99% to 34.99% variable APR",
      "conditions": "Based on creditworthiness and other factors; Prime Rate index 7.00% as of 11/01/2026; maximum APR 35.99%"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "cash-back",
    "introApr": null,
    "balanceTransferFee": "Either $5 or 5% of the amount of each balance transfer, whichever is greater",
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
    "rewards": "Bilt Points: up to 4X at Bilt partner restaurants; 3X on hotels booked on the Bilt Travel Portal; 3X on Lyft (after linking accounts); 2X on flights booked on the Bilt Travel Portal; 1X on other travel and other everyday purchases; up to 1.25X on rent and mortgage payments, based on everyday card spend as a share of the housing payment each billing cycle (25% = 0.5X, 50% = 0.75X, 75% = 1X, 100% or more = 1.25X; below 25% earns 250 points)",
    "welcomeBonus": "$100 in Bilt Cash",
    "graduation": null,
    "reportsToBureaus": "Issuer states it may report account information to credit bureaus",
    "eligibility": "Must be at least 18 (21 in Puerto Rico) and reside in a state where the program is offered; subject to approval by Column N.A.",
    "perks": [],
    "otherFees": [
      "Cash advance fee: either $5 or 5% of each cash advance, whichever is greater",
      "Late payment: up to $41",
      "Returned payment: up to $41",
      "Authorized user: $0 per year",
      "Minimum interest charge: $1.00"
    ],
    "restrictions": [
      "Housing points depend on non-housing card spend each billing cycle",
      "Bilt Cash expires 12 months after it is earned"
    ],
    "highlights": [
      "$0 annual fee",
      "Earns points on rent and mortgage payments with no transaction fee through Bilt",
      "No foreign transaction fees",
      "World Elite Mastercard"
    ],
    "sourceUrls": [
      "https://www.bilt.com/card",
      "https://www.bilt.com/card/blue",
      "https://legal.cardless.com/schumer/bilt/rates_and_fees.pdf"
    ],
    "rateTable": [
      {
        "label": "Balance transfer APR",
        "value": "26.99% to 34.99%"
      },
      {
        "label": "Cash advance APR",
        "value": "31.99% to 34.99%"
      }
    ],
    "officialUrl": "https://www.bilt.com/card/blue",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for earning points on housing payments",
      "why": "It has a $0 annual fee and earns up to 1.25X points on rent and mortgage payments with no transaction fee through Bilt, plus no foreign transaction fees.",
      "goodFor": "Renters and homeowners who also put everyday spending on the card.",
      "watchOut": "Housing points scale with everyday spend: spending under 25% of the housing payment earns only 250 points. The purchase APR is 26.99% to 34.99%."
    }
  },
  {
    "id": "prime-visa",
    "brand": "Amazon",
    "institution": "JPMorgan Chase Bank, N.A.",
    "product": "Prime Visa",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.24%–27.99% variable APR",
      "conditions": "Based on creditworthiness and other factors; Prime Rate 7.25% as of 12/15/2026"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "store",
    "introApr": null,
    "balanceTransferFee": "Either $5 or 4% of the amount of each transfer, whichever is greater",
    "annualFee": "$0 (card has no annual fee; an eligible Prime membership is needed for the 5% rate)",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "Unlimited 5% back at Amazon.com, Prime Video, Whole Foods Market and on Chase Travel purchases with an eligible Prime membership; unlimited 2% back at gas stations, restaurants and on local transit and commuting (including rideshare); unlimited 1% back on all other purchases. Eligible Prime cardmembers earn 10% back or more on a rotating selection of items and categories on Amazon.com (limited-time offers).",
    "welcomeBonus": "Prime members get a $200 Amazon Gift Card instantly loaded into the Amazon account's Gift Card Balance on approval (limited-time offer; page also displays $150)",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Eligible Amazon Prime membership required for Prime Visa rewards rates and the Prime gift card offer",
    "perks": [],
    "otherFees": [
      "Cash advance fee: either $5 or 4% of each transaction, whichever is greater",
      "Late payment: up to $39",
      "Return payment: up to $39"
    ],
    "restrictions": [
      "Without an eligible Prime membership the Amazon.com, Prime Video and Whole Foods Market rate is 3% back",
      "Gift card offer only for new cardmembers who do not currently have an Amazon Visa or Prime Visa"
    ],
    "highlights": [
      "No annual fee",
      "Unlimited 5% back at Amazon.com and Whole Foods Market with Prime",
      "No foreign transaction fees",
      "Gift card loaded on approval"
    ],
    "sourceUrls": [
      "https://creditcards.chase.com/cash-back-credit-cards/amazon-prime-rewards",
      "https://sites.chase.com/services/creatives/pricingandterms.html/content/dam/pricingandterms/LGC59341.html"
    ],
    "rateTable": [
      {
        "label": "Balance transfer APR",
        "value": "19.24% to 27.99%"
      },
      {
        "label": "Cash advance APR",
        "value": "28.99%"
      },
      {
        "label": "Penalty APR",
        "value": "Up to 29.99%"
      }
    ],
    "officialUrl": "https://creditcards.chase.com/cash-back-credit-cards/amazon-prime-rewards",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for Amazon Prime members",
      "why": "It earns unlimited 5% back at Amazon.com, Audible.com, Whole Foods Market and Chase Travel with an eligible Prime membership, and charges no annual fee or foreign transaction fees.",
      "goodFor": "Prime members who shop regularly at Amazon and Whole Foods Market.",
      "watchOut": "The 5% rate requires an eligible Prime membership, which is paid separately; without it the rate is 3%. No introductory APR is listed."
    }
  },
  {
    "id": "costco-anywhere-visa-by-citi",
    "brand": "Costco",
    "institution": "Citibank, N.A.",
    "product": "Costco Anywhere Visa Card by Citi",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "19.24% to 27.74% variable APR",
      "conditions": "Based on creditworthiness; accurate based on a 7.0% Prime Rate"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "store",
    "introApr": null,
    "balanceTransferFee": "Either $5 or 5% of the amount of each transfer, whichever is greater",
    "annualFee": "No annual fee for this credit card with your paid Costco Membership",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "5% cash back on gas at Costco and 4% on other eligible gas and EV charging, on the first $7,000 combined per year, then 1%; 3% on restaurants and eligible travel, including Costco Travel; 2% on all other purchases from Costco and Costco.com; 1% on all other purchases",
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Must have a current Costco membership in your name; new accounts only; at least 18 years of age (21 in Puerto Rico); U.S. residents",
    "perks": [],
    "otherFees": [
      "Cash advance fee: either $10 or 5% of each cash advance, whichever is greater",
      "Late payment: up to $41",
      "Returned payment: up to $41",
      "Citi Flex Pay plan fee: monthly fee of up to 1.72%",
      "Minimum interest charge: $0.50",
      "Costco membership fee (separate): currently $65 per year for Gold Star and Business members, plus an additional $65 per year for Executive members"
    ],
    "restrictions": [
      "Cash back is issued once a year as a reward certificate after the February billing statement closes, redeemable at U.S. Costco warehouses by December 31",
      "Citi may cancel the card and rewards participation if Costco membership is not maintained",
      "Each authorized user must also have a Costco membership in their name",
      "Costco membership fee auto-renews on the card once activated unless changed",
      "Penalty APR may apply indefinitely after a late or returned payment"
    ],
    "highlights": [
      "No annual fee with paid Costco membership",
      "5% on Costco gas and 4% on other eligible gas and EV charging, up to $7,000 per year",
      "3% on restaurants and eligible travel",
      "No foreign transaction fees"
    ],
    "sourceUrls": [
      "https://www.citi.com/credit-cards/costco-anywhere-visa-card",
      "https://online.citi.com/US/nga/cards/displayterms?app=UNSOL&HKOP=ff482def0edca8c2a95edc6cbf1c3246f07e5c1ab1868aa4e1c07c3775d5f45d"
    ],
    "rateTable": [
      {
        "label": "Balance transfer APR (transfers within 2 months of opening)",
        "value": "19.24% to 27.74%"
      },
      {
        "label": "Cash advance APR",
        "value": "28.99%"
      },
      {
        "label": "Penalty APR",
        "value": "Up to 29.99%"
      }
    ],
    "officialUrl": "https://www.citi.com/credit-cards/costco-anywhere-visa-card",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for Costco members who buy gas",
      "why": "It earns 5% on gas at Costco and 4% on other eligible gas and EV charging on the first $7,000 per year, 3% on restaurants and eligible travel, and has no foreign transaction fee.",
      "goodFor": "Costco members who want one card for warehouse shopping, fuel, dining and travel.",
      "watchOut": "A paid Costco membership is required. Cash back arrives once a year as a certificate redeemable at Costco, and the gas rates drop to 1% after $7,000 per year."
    }
  },
  {
    "id": "apple-card",
    "brand": "Apple",
    "institution": "Goldman Sachs Bank USA, Salt Lake City Branch",
    "product": "Apple Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "17.74% to 27.99% variable APR",
      "conditions": "Based on creditworthiness; rates as of October 1, 2026"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "store",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": "None",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "Daily Cash: 3% on purchases at Apple and at select merchants (such as Nike, Uber, Walgreens and Hertz) when using Apple Pay; 2% on other purchases made with Apple Pay; 1% on purchases made with the physical titanium card",
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Subject to credit approval; available only to qualifying applicants in the United States; requires a compatible iPhone or iPad. Applying shows an offer without affecting your credit score; accepting results in a hard inquiry.",
    "perks": [
      "Apple Card Monthly Installments on eligible Apple products, with 3% Daily Cash paid up front",
      "Apple Card Family account sharing"
    ],
    "otherFees": [
      "No late fees or over-the-limit fees stated; late or missed payments result in additional interest"
    ],
    "restrictions": [
      "2% and 3% rates require paying with Apple Pay",
      "Must be added to Wallet on a compatible iPhone or iPad to use all features"
    ],
    "highlights": [
      "No annual, foreign transaction, late or over-the-limit fees",
      "3% Daily Cash at Apple and select merchants with Apple Pay",
      "2% Daily Cash on other Apple Pay purchases"
    ],
    "sourceUrls": [
      "https://www.apple.com/apple-card/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.apple.com/apple-card/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for iPhone users who pay with Apple Pay",
      "why": "It has no annual, foreign transaction or late fees and pays 3% Daily Cash at Apple and select merchants and 2% on other Apple Pay purchases.",
      "goodFor": "iPhone owners who use Apple Pay for most purchases and buy Apple products.",
      "watchOut": "Purchases with the physical card earn only 1%. A compatible iPhone or iPad is needed, and late payments still add interest."
    }
  },
  {
    "id": "target-circle-card-credit",
    "brand": "Target",
    "institution": "TD Bank USA, N.A.",
    "product": "Target Circle Card (credit)",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "28.45% variable APR",
      "conditions": "From Target's mail-in credit application disclosure F9100 (R01/2026); varies with the Prime Rate; current rate may differ"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "store",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": "None",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": "5% off at checkout every day at Target in store and online, including on top of Target Circle deals, at in-store Starbucks and on specialty gift cards. Target Mastercard only: 2% on dining and gas and 1% everywhere else outside Target.",
    "welcomeBonus": "$50 in Target Circle Rewards when you spend $50 or more on qualifying purchases within 60 days of approval (in-store and online applications; not mail-in applications)",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Subject to credit approval",
    "perks": [
      "Extended return period on eligible items"
    ],
    "otherFees": [
      "Late payment: up to $41",
      "Returned payment: up to $30",
      "Minimum interest charge: $1.00",
      "Target Mastercard cash advance fee: either $10 or 3% of each cash advance, whichever is greater"
    ],
    "restrictions": [
      "Applicants apply for either the Target Credit Card (store-only) or Target Mastercard; the bank decides which card you receive",
      "5% discount exclusions include alcohol, Target GiftCards, prepaid and third-party gift cards, CVS pharmacy and clinic, and Target Optical",
      "Welcome rewards expire after one year without earning or redeeming"
    ],
    "highlights": [
      "No annual fee",
      "5% off Target purchases at checkout",
      "$50 in Target Circle Rewards after a $50 qualifying spend in 60 days"
    ],
    "sourceUrls": [
      "https://www.target.com/circlecard",
      "https://www.target.com/c/redcard-target-credit-card-rates-fees/-/N-4tgiz?stof=true",
      "https://digitalcontent.target.com/vault/1769580000/CLOUD_d7063cdc-709f-4802-a0ed-65ebf66fc34d.pdf",
      "https://www.target.com/circlecard/credit-rates-and-fees"
    ],
    "rateTable": [
      {
        "label": "Target Mastercard cash advance APR (R01/2026 disclosure)",
        "value": "29.65%"
      }
    ],
    "officialUrl": "https://www.target.com/circlecard",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for regular Target shoppers",
      "why": "It takes 5% off Target purchases at checkout in store and online and has no annual fee.",
      "goodFor": "Shoppers who buy at Target often and pay the balance in full each month.",
      "watchOut": "The disclosed purchase APR is 28.45% variable. The bank decides whether you receive the store-only card or the Mastercard, and some purchases are excluded from the 5% discount."
    }
  },
  {
    "id": "capital-one-quicksilverone",
    "brand": "Capital One",
    "institution": "Capital One, N.A.",
    "product": "Capital One QuicksilverOne Cash Rewards Credit Card",
    "type": "credit-card",
    "rate": {
      "kind": "APR",
      "value": "29.49% variable APR",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "fair-credit",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": "$39",
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": "None",
    "insurance": null,
    "access": null,
    "creditRequirement": "Fair credit",
    "rewards": "Unlimited 1.5% cash back on every purchase, every day",
    "welcomeBonus": null,
    "graduation": "Automatically considered for a higher credit line in as little as 6 months",
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [],
    "otherFees": [],
    "restrictions": [],
    "highlights": [
      "Unlimited 1.5% cash back on every purchase",
      "Offered for fair credit",
      "Automatic credit line review in as little as 6 months",
      "No foreign transaction fees"
    ],
    "sourceUrls": [
      "https://www.capitalone.com/credit-cards/quicksilverone/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.capitalone.com/credit-cards/quicksilverone/",
    "asOf": "2026-12-25 (checked)",
    "termsChanged": "2026-12-25T08:54:00-05:00",
    "editorial": {
      "bestFor": "Best for flat cash back with fair credit",
      "why": "It earns unlimited 1.5% cash back on every purchase and is labeled by the issuer for fair credit, with automatic credit line reviews in as little as 6 months.",
      "goodFor": "People with fair credit who want simple cash back rewards while building their credit line.",
      "watchOut": "It has a $39 annual fee and a 29.49% variable APR. No welcome bonus or introductory APR is shown."
    }
  },
  {
    "id": "chase-business-complete-banking",
    "brand": "Chase",
    "institution": "JPMorgan Chase Bank, N.A.",
    "product": "Chase Business Complete Banking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "No interest",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "business",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$15",
    "monthlyFeeWaiver": "$0 when you meet one each statement period: $2,000 minimum daily ending balance; $2,000 in eligible deposits from Chase QuickAccept or other eligible Chase Payment Solutions transactions; $2,000 in eligible purchases on a Chase for Business credit card; a linked Chase Private Client Checking, JPMorgan Classic Checking or Private Client Checking Plus account; or meeting Chase Military Banking requirements.",
    "minimumDeposit": "None required (new Chase customers must add funds within 90 days of opening)",
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "JPMorgan Chase Bank, N.A. Member FDIC",
    "access": "Chase branches and ATMs, Chase Business Online and the Chase Mobile app; \"Up to 20 paper and teller transactions and $5,000 in-branch cash deposits included each statement cycle.\"",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Online opening for sole proprietorships, corporations and LLCs managed by a single member or manager; other business structures apply at a branch. Branch documents: two forms of ID (one government-issued), a tax ID (SSN, TIN or EIN), legal formation documents and a DBA certificate if applicable.",
    "perks": [
      "Chase QuickAccept card acceptance with same-day deposits at no additional fee (processing fees apply)",
      "Digital invoicing from Chase Business Online or the Chase Mobile app",
      "Chase QuickDeposit, Online Bill Pay and wire transfers (fees may apply)",
      "Associate debit and employee deposit cards on request",
      "Fraud protection: check monitoring and approval, payment limits and alerts"
    ],
    "otherFees": [],
    "restrictions": [
      "20 fee-free checks and banker-assisted deposits and withdrawals per month",
      "$5,000 of in-branch cash deposits per statement cycle without a fee"
    ],
    "highlights": [
      "Five ways to waive the $15 monthly service fee",
      "Built-in card acceptance through Chase QuickAccept with same-day deposits",
      "No minimum opening deposit",
      "$5,000 in-branch cash deposits included each statement cycle"
    ],
    "sourceUrls": [
      "https://www.chase.com/business/banking/checking/business-complete-banking",
      "https://www.chase.com/business/banking/checking"
    ],
    "rateTable": [],
    "officialUrl": "https://www.chase.com/business/banking/checking/business-complete-banking",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for built-in card acceptance",
      "why": "The $15 monthly fee can be waived five ways, including a $2,000 minimum daily balance, and the account includes Chase QuickAccept with same-day deposits at no additional fee.",
      "goodFor": "Small businesses that take card payments and want branch access with modest cash deposits.",
      "watchOut": "Only 20 paper and teller transactions and $5,000 of in-branch cash deposits are included per statement cycle; the product page does not list the fees beyond those limits. QuickAccept processing fees apply."
    }
  },
  {
    "id": "bank-of-america-business-advantage-fundamentals",
    "brand": "Bank of America",
    "institution": "Bank of America, N.A.",
    "product": "Business Advantage Fundamentals Banking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "No interest",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "business",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$16 (\"No monthly fee for the first 12 months\"; then \"$0 or $16 monthly fee\")",
    "monthlyFeeWaiver": "After the first 12 months, meet one each statement cycle: maintain a $5,000 combined average monthly balance in eligible linked business deposit accounts; make at least $500 in new net qualified purchases with your business debit card; or be a Preferred Rewards for Business member (first 4 checking accounts per enrolled business).",
    "minimumDeposit": "None (\"Business checking accounts do not require a minimum deposit amount to open\"); an account not funded within 45 business days is closed",
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Bank of America, N.A., and affiliated banks, Members FDIC",
    "access": "Bank of America financial centers and ATMs, Online and Mobile Banking, Business Advantage 360 dashboard.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Described as \"best for new and smaller businesses with simple banking needs\"; small business products serve businesses with up to $1 million in revenue. Application requires business name and address, an EIN (or SSN for sole proprietors), personal ID and formation documents depending on business structure; requirements vary by ownership type and state.",
    "perks": [
      "Business debit card with $0 Liability Guarantee and digital debit card",
      "Zelle for business",
      "QuickBooks integration",
      "Cash flow monitor and connected apps in Business Advantage 360",
      "Dun & Bradstreet business credit scores, free in Business Advantage 360",
      "Dedicated Small Business Specialists"
    ],
    "otherFees": [],
    "restrictions": [
      "Debit card purchases for the waiver must post to one card account; spend cannot be combined across cards"
    ],
    "highlights": [
      "No monthly fee for the first 12 months",
      "Fee waived afterward with $500 in business debit card purchases or a $5,000 combined balance",
      "No minimum deposit to open",
      "Business Advantage 360 cash flow tools and QuickBooks integration"
    ],
    "sourceUrls": [
      "https://business.bankofamerica.com/en/deposits/checking-accounts"
    ],
    "rateTable": [],
    "officialUrl": "https://business.bankofamerica.com/en/deposits/checking-accounts",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for a fee-free first year",
      "why": "There is no monthly fee for the first 12 months, and afterward the $16 fee is waived with $500 in monthly business debit card purchases or a $5,000 combined average balance.",
      "goodFor": "New and smaller businesses with simple banking needs that want branch access and cash flow tools.",
      "watchOut": "The $16 monthly fee starts after 12 months unless a waiver is met each statement cycle. Free transaction and cash deposit limits are set in the Business Schedule of Fees and were not confirmed here."
    }
  },
  {
    "id": "wells-fargo-initiate-business-checking",
    "brand": "Wells Fargo",
    "institution": "Wells Fargo Bank, N.A.",
    "product": "Initiate Business Checking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "No interest",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "business",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$15",
    "monthlyFeeWaiver": "Avoid the fee each fee period with one of: $2,000 minimum daily balance; $5,000 average combined business deposit balance; or owning a Premier Checking, Private Bank Checking or Private Bank Interest Checking account.",
    "minimumDeposit": "$25",
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Wells Fargo Bank, N.A. Member FDIC",
    "access": "Wells Fargo branches and more than 11,000 ATMs; online and mobile banking with Business Bill Pay and mobile deposit; digital wires and transfers.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Described by Wells Fargo as best for business owners building a foundation with simple payment needs. The $25 opening deposit can be provided later with the required business documents when applying online.",
    "perks": [
      "Online and mobile banking including Business Bill Pay and mobile deposit",
      "24/7 fraud monitoring and Zero Liability protection",
      "Contactless debit card with digital wallet payments, account controls and alerts",
      "Business customer service phone support"
    ],
    "otherFees": [
      "$0.50 for each transaction after the first 100 per fee period",
      "$0.30 per $100 deposited in cash after the first $5,000 per fee period"
    ],
    "restrictions": [
      "No transactions fee for the first 100 transactions per fee period",
      "No cash deposit processing fee for the first $5,000 deposited per fee period"
    ],
    "highlights": [
      "100 transactions per fee period with no transactions fee",
      "First $5,000 in cash deposits per fee period with no processing fee",
      "$15 monthly fee avoidable with a $2,000 minimum daily balance",
      "$25 minimum opening deposit"
    ],
    "sourceUrls": [
      "https://www.wellsfargo.com/biz/checking/initiate/",
      "https://www.wellsfargo.com/biz/checking/compare-checking-accounts/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.wellsfargo.com/biz/checking/initiate/",
    "asOf": "2026-12-15 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for 100 free transactions at a branch",
      "why": "It includes 100 transactions and $5,000 in cash deposits per fee period without transaction or processing fees, and the $15 monthly fee is avoided with a $2,000 minimum daily balance.",
      "goodFor": "New businesses with simple payment needs that want access to Wells Fargo branches and more than 11,000 ATMs.",
      "watchOut": "Each transaction after the first 100 costs $0.50, and cash deposits above $5,000 per fee period cost $0.30 per $100. The $15 fee applies if no waiver is met."
    }
  },
  {
    "id": "us-bank-business-essentials",
    "brand": "U.S. Bank",
    "institution": "U.S. Bank National Association",
    "product": "Business Essentials checking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "No interest",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "business",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0 monthly maintenance fee",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$25",
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "U.S. Bank National Association. Member FDIC",
    "access": "U.S. Bank branches; fee-free transactions at over 13,000 ATMs (an ATM transaction fee may apply at non-U.S. Bank ATMs); online and mobile banking with a business dashboard for cash flow forecasting.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": "$400 bonus with promo code Q4DIG26 for accounts opened between 9/28/2026 and 1/13/2027: deposit at least $5,000 in new money within 30 days, maintain at least $5,000 for 60 days, and complete six qualifying transactions within 60 days. One bonus per business; not for businesses with an existing U.S. Bank business checking account or one closed in the past 12 months.",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [
      "Free first mobile card reader ($89 for each additional reader) with $0 monthly point-of-sale software fee",
      "Free same-day access to card payment funds",
      "Card processing: 2.60% + 10¢ swipe/tap/insert, 3.50% + 15¢ manual, 2.90% + 30¢ online",
      "Business banking dashboard with cash flow forecasting",
      "Live support 24/7/365"
    ],
    "otherFees": [
      "$0.50 for each teller or paper transaction beyond 25 per statement cycle",
      "Optional handheld terminal: $15 monthly hardware rental fee"
    ],
    "restrictions": [
      "Unlimited digital transactions (debit card purchases, ATM transactions, electronic deposits and transfers)",
      "25 free teller and paper transactions per statement cycle; teller deposits and withdrawals count toward the 25"
    ],
    "highlights": [
      "$0 monthly maintenance fee with no balance requirement",
      "Unlimited digital transactions",
      "Free first mobile card reader and same-day access to card funds",
      "$25 minimum opening deposit"
    ],
    "sourceUrls": [
      "https://www.usbank.com/business-banking/banking-products/business-bank-accounts/business-checking-account/business-essentials.html",
      "https://www.usbank.com/business-banking/banking-products/business-bank-accounts/business-checking-account.html"
    ],
    "rateTable": [],
    "officialUrl": "https://www.usbank.com/business-banking/banking-products/business-bank-accounts/business-checking-account/business-essentials.html",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best no-monthly-fee account at a branch bank",
      "why": "It has a $0 monthly maintenance fee with no waiver to meet, unlimited digital transactions, and a free first mobile card reader with same-day access to card payment funds.",
      "goodFor": "Small businesses that bank mostly digitally but want branch access and simple card acceptance.",
      "watchOut": "Only 25 teller and paper transactions per statement cycle are free; each additional one costs $0.50. Card processing fees apply, and the cash deposit allowance is not stated separately."
    }
  },
  {
    "id": "capital-one-basic-business-checking",
    "brand": "Capital One",
    "institution": "Capital One, N.A.",
    "product": "Basic Checking (business)",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "No interest",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "business",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$15",
    "monthlyFeeWaiver": "Waived with $2,000 minimum balance",
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "FDIC insured (\"Your balances are protected up to allowable limits\")",
    "access": "Capital One branches, 70,000+ no-fee ATMs (Capital One and Allpoint), online and mobile banking. Cash deposits at Capital One and select Allpoint ATMs have no fee; teller cash deposits at branches above $5,000 per month cost $1 per $1,000.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Apply online, at a branch or with a dedicated banker. Not intended for clients with annual sales above $10 million. \"Products and services may not be available in all areas and may require a physical bank branch location or a designated banker to sign up.\"",
    "perks": [
      "No-fee digital transactions, including free ACH payments and mobile deposits",
      "Online bill pay",
      "Business debit card"
    ],
    "otherFees": [
      "Teller cash deposits above $5,000 per month: $1 per $1,000",
      "Incoming domestic wire: $15",
      "Outgoing domestic wire: $25",
      "Incoming international wire: $15",
      "Outgoing international wire: $40"
    ],
    "restrictions": [
      "May not be available in all areas",
      "Treasury management not included"
    ],
    "highlights": [
      "No-fee digital transactions including ACH payments and mobile deposits",
      "70,000+ no-fee ATMs",
      "No-fee cash deposits at Capital One and select Allpoint ATMs",
      "$15 monthly fee waived with a $2,000 minimum balance"
    ],
    "sourceUrls": [
      "https://www.capitalone.com/small-business/bank/products/checking/",
      "https://www.capitalone.com/small-business/bank/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.capitalone.com/small-business/bank/products/checking/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for no-fee digital transactions",
      "why": "Digital transactions, ACH payments and mobile deposits carry no fee, cash deposits at Capital One and select Allpoint ATMs are free, and the $15 monthly fee is waived with a $2,000 minimum balance.",
      "goodFor": "Small businesses that pay and get paid mostly electronically and can keep $2,000 in the account.",
      "watchOut": "Incoming domestic wires cost $15 and outgoing $25. Teller cash deposits above $5,000 per month cost $1 per $1,000, and availability may depend on your area or a branch visit."
    }
  },
  {
    "id": "bluevine-business-checking",
    "brand": "Bluevine",
    "institution": "Bluevine Inc. (fintech, not a bank); banking services provided by Coastal Community Bank, Member FDIC",
    "product": "Bluevine Business Checking (Standard plan)",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "1.3% APY",
      "conditions": "Standard plan: 1.3% APY on balances up to $250,000 when you spend $500 per month with the Bluevine Business Debit Mastercard or receive $2,500 per month in customer payments. Plus: 1.75% APY on balances up to $250,000. Premier: 3.3% APY on all balances."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "business",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0 (Standard); Plus $30/month; Premier $95/month",
    "monthlyFeeWaiver": "Plus and Premier fees are described as waivable",
    "minimumDeposit": null,
    "minimumBalanceForRate": "No minimum balance requirement; Standard plan APY requires $500 monthly debit spend or $2,500 monthly customer payments",
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "FDIC insurance up to $3,000,000 per depositor through Coastal Community Bank, Member FDIC, and program banks",
    "access": "Online and mobile only (no branches); MoneyPass ATM network, with a $2.50 Bluevine fee for ATM transactions outside MoneyPass plus any operator fee; mobile check deposit.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Business applicants provide personal information, business details and owner verification for anyone owning 25% or more. Applicants from supported countries outside the U.S. need \"a valid passport, instead of a SSN, and a legal address (physical or non-physical) located in the U.S.\"; not all features are available to international customers.",
    "perks": [
      "No limit on the number of transactions",
      "Up to 50 sub-accounts and up to 50 physical and virtual debit cards",
      "Invoicing, payment links and Tap to Pay",
      "Bill pay with free standard ACH, same-day ACH, check and wire",
      "Team access with dedicated logins",
      "ACH fraud protection"
    ],
    "otherFees": [
      "Outgoing wires: fee of up to $15",
      "$2.50 fee for ATM transactions outside the MoneyPass network"
    ],
    "restrictions": [
      "No branches",
      "Standard plan interest requires meeting a monthly activity requirement and applies to balances up to $250,000"
    ],
    "highlights": [
      "No monthly fee on the Standard plan and no minimum balance requirement",
      "1.3% APY on balances up to $250,000 with monthly activity",
      "FDIC insurance up to $3,000,000 through program banks",
      "Up to 50 sub-accounts"
    ],
    "sourceUrls": [
      "https://www.bluevine.com/business-checking"
    ],
    "rateTable": [
      {
        "label": "Standard ($0/month), up to $250,000, activity requirement",
        "value": "1.3% APY"
      },
      {
        "label": "Plus ($30/month, waivable), up to $250,000",
        "value": "1.75% APY"
      },
      {
        "label": "Premier ($95/month, waivable), all balances",
        "value": "3.3% APY"
      }
    ],
    "officialUrl": "https://www.bluevine.com/business-checking",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for earning interest on business checking",
      "why": "The Standard plan has no monthly fee, no transaction limit and pays 1.3% APY on balances up to $250,000 when you meet a monthly activity requirement, with FDIC insurance up to $3,000,000 through program banks.",
      "goodFor": "Online-first businesses that keep meaningful cash in checking and rarely need a branch or cash deposits.",
      "watchOut": "Bluevine is a fintech, not a bank; deposits are held at Coastal Community Bank and program banks. Standard interest requires $500 in debit spend or $2,500 in customer payments monthly, and out-of-network ATM use costs $2.50."
    }
  },
  {
    "id": "axos-basic-business-checking",
    "brand": "Axos Bank",
    "institution": "Axos Bank",
    "product": "Basic Business Checking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "No interest",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "business",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "No monthly maintenance fees",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "None (\"There is no minimum deposit required for Basic Business Checking\")",
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "FDIC insured up to $250K (FDIC Certificate 35546); coverage can expand up to $265MM through Axos Bank Insured Cash Sweep via IntraFi Network Deposits",
    "access": "Online and mobile (Axos All-In-One Mobile App); unlimited domestic ATM fee reimbursements",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": "$200 welcome bonus with promo code START200 (apply by January 31, 2027), paid up to $50 per calendar month: keep an average daily balance of $3,000 in four of the first five statement cycles. For new Axos Small Business customers whose business was established less than one calendar year before applying; account must be funded within 60 days.",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [
      "Unlimited transactions without transaction fees",
      "Unlimited domestic ATM fee reimbursements",
      "Free domestic and international incoming wires; two domestic outgoing wires reimbursed monthly",
      "QuickBooks sync and statement export from the Axos app"
    ],
    "otherFees": [
      "Early closure fee of up to $200 if the account is closed within 180 days (stated in the bonus terms)"
    ],
    "restrictions": [
      "No branches for everyday banking",
      "Account must be funded within 60 days to avoid automatic closure (bonus terms)"
    ],
    "highlights": [
      "No monthly maintenance fees and no minimum deposit",
      "Unlimited transactions without transaction fees",
      "Unlimited domestic ATM fee reimbursements",
      "Free incoming wires and two outgoing domestic wires reimbursed monthly"
    ],
    "sourceUrls": [
      "https://www.axosbank.com/business/business-checking-accounts/basic-business-checking",
      "https://www.axosbank.com/business/business-checking-accounts"
    ],
    "rateTable": [],
    "officialUrl": "https://www.axosbank.com/business/business-checking-accounts/basic-business-checking",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best free account with unlimited transactions",
      "why": "It has no monthly maintenance fees, no minimum deposit, unlimited transactions without transaction fees and unlimited domestic ATM fee reimbursements, plus free incoming wires.",
      "goodFor": "Online-first small businesses with high transaction counts that do not need branch service.",
      "watchOut": "The page does not explain how to deposit cash. An early closure fee of up to $200 may apply within 180 days under the bonus terms, and the account earns no stated interest."
    }
  },
  {
    "id": "novo-business-checking",
    "brand": "Novo",
    "institution": "Novo Platform Inc. (fintech, not a bank); banking services provided by Middlesex Federal Savings, F.A., Member FDIC",
    "product": "Novo Business Checking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "No interest",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "business",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "None (\"We don't charge a monthly service fee\")",
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "\"Eligible deposits are insured up to $5,000,000 per depositor through Middlesex Federal Savings, F.A., Member FDIC, and other banks in its sweep network.\"",
    "access": "Online and mobile only; Novo charges no ATM fees and reimburses third-party ATM fees monthly, up to $7, at domestic and international ATMs; check deposits subject to limits. Cash deposits are not addressed on the page.",
    "creditRequirement": null,
    "rewards": "Cashback of 2% on eligible debit purchases with a balance of $5,000 or more, 1% below that.",
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Independent businesses of any size, established or new.",
    "perks": [
      "Virtual and physical debit cards",
      "Invoicing with tracking and automatic reminders",
      "Novo Reserves: up to 20 sub-accounts",
      "Free standard ACH; free incoming domestic and international wires",
      "10+ native integrations including Stripe, QuickBooks, Shopify, Square and Xero"
    ],
    "otherFees": [],
    "restrictions": [
      "Checking earns no interest (separate Novo Savings pays 2% APY once the balance is $50,000 or more)",
      "Limits apply to ACH transfers, check deposits, ATM withdrawals and debit card purchases",
      "No branches"
    ],
    "highlights": [
      "No monthly service fee and no minimum balance",
      "Third-party ATM fees reimbursed up to $7 monthly",
      "Built-in invoicing and up to 20 Reserves sub-accounts",
      "Deposits insured up to $5,000,000 through a sweep network"
    ],
    "sourceUrls": [
      "https://www.novo.co/business-checking"
    ],
    "rateTable": [],
    "officialUrl": "https://www.novo.co/business-checking",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for freelancers wanting built-in invoicing",
      "why": "There is no monthly service fee or minimum balance, and the account includes invoicing with automatic reminders, up to 20 Reserves sub-accounts and integrations with Stripe, QuickBooks, Shopify, Square and Xero.",
      "goodFor": "Freelancers and online businesses that work digitally and want accounting and payment integrations.",
      "watchOut": "Novo is a fintech, not a bank; deposits are held through Middlesex Federal Savings, F.A. Checking earns no interest, ATM fee refunds are capped at $7 monthly, and the page does not address cash deposits."
    }
  },
  {
    "id": "relay-business-checking",
    "brand": "Relay",
    "institution": "Relay Financial Technologies Inc. (fintech, not a bank); banking services provided by Thread Bank, Member FDIC",
    "product": "Relay business checking (Starter plan)",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "1.26% APY on savings (Starter)",
      "conditions": "APY applies to Relay savings accounts, not checking: Starter 1.26% APY (interest rate 1.26%), Grow 1.99% APY (interest rate 1.98%), Scale 3.42% APY (interest rate 3.37%). Rates accurate as of 12/10/2026."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "business",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0/month (Starter); Grow $30/month; Scale $120/month, shown at $90/month as a limited-time discount",
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": "No minimum balance",
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "\"Your deposits qualify for up to $3,000,000 in FDIC insurance coverage\" through Thread Bank, Member FDIC, and its sweep program",
    "access": "Online and mobile only",
    "creditRequirement": null,
    "rewards": "Relay credit card cash back: 1% (Starter), 1.25% (Grow), 1.5% (Scale).",
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Plans are positioned by business size (Starter for solopreneurs and startups, Grow for small and medium-sized teams, Scale for large teams).",
    "perks": [
      "Up to 20 checking accounts on Starter and Grow, 50 on Scale",
      "50 credit and debit cards; virtual and plastic debit cards up to 50 per cardholder per checking account",
      "Scale plan: no fee for same-day ACH",
      "Grow plan has a 14-day trial"
    ],
    "otherFees": [],
    "restrictions": [
      "No branches"
    ],
    "highlights": [
      "$0/month Starter plan with no minimum balance",
      "Up to 20 checking accounts on the free plan",
      "Up to $3,000,000 in FDIC insurance coverage",
      "1.26% APY on Starter savings"
    ],
    "sourceUrls": [
      "https://relayfi.com/pricing/"
    ],
    "rateTable": [
      {
        "label": "Starter ($0/month) savings",
        "value": "1.26% APY"
      },
      {
        "label": "Grow ($30/month) savings",
        "value": "1.99% APY"
      },
      {
        "label": "Scale ($90/month limited-time, regular $120) savings",
        "value": "3.42% APY"
      }
    ],
    "officialUrl": "https://relayfi.com/pricing/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for splitting cash across many accounts",
      "why": "The $0 Starter plan includes up to 20 checking accounts with no minimum balance and up to 50 debit cards per cardholder per account, with deposits qualifying for up to $3,000,000 in FDIC coverage.",
      "goodFor": "Small teams that budget by separate accounts, such as taxes, payroll and operating expenses.",
      "watchOut": "Relay is a fintech, not a bank; banking services come from Thread Bank. Higher savings APYs require paid plans at $30 or more per month, and the pricing page does not cover cash deposits or wire fees."
    }
  },
  {
    "id": "navy-federal-free-everyday-checking",
    "brand": "Navy Federal",
    "institution": "Navy Federal Credit Union",
    "product": "Free EveryDay Checking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "0.010% APY",
      "conditions": "Dividend rate 0.010%; no minimum deposit. Rates page effective 11/19/2026; variable."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "credit-union",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0.00",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$0.00",
    "minimumBalanceForRate": null,
    "overdraft": "No overdraft service: $0.00 (ATM and point-of-sale debit transactions that would overdraw are declined at no cost). Overdraft transfer from savings: $0.00. Checking Line of Credit transfer: $0.00. Optional Overdraft Protection Service (OOPS): $20.00, maximum 1 fee per day, no fee on transactions of $20.00 or less or when the overdrawn balance is under $50.00; total overdrafts cannot exceed $500 including fees. Extended overdraft fee: $0.00.",
    "foreignTransactionFee": null,
    "insurance": "Federally insured by NCUA",
    "access": "Navy Federal ATMs $0.00; CO-OP Network ATMs $0.00; non-Navy Federal/non-CO-OP ATMs $1.00 (overseas included), plus any fee from the ATM owner. Branches, online and mobile banking, mobile deposit.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Membership is limited to the military community: active duty members of all branches, Delayed Entry Program, DoD Officer Candidate/ROTC, DoD Reservists, veterans, retirees and annuitants; their family members (parents, grandparents, spouses, siblings, children including adopted and stepchildren, grandchildren) and household members; DoD civilian employees, U.S. Government employees assigned to DoD installations, DoD contractors assigned to U.S. Government installations, and DoD civilian retirees and annuitants. No membership fee is listed. \"A Membership Savings Account with a $5 minimum balance is required to establish and maintain membership.\"",
    "perks": [],
    "otherFees": [
      "Non-Navy Federal/non-CO-OP Network ATM fee: $1.00",
      "Dormant checking account fee: $3.00 after 365 days of inactivity when combined checking and savings balance is under $50.00 and there are no other Navy Federal products",
      "Stop-payment fee: $20.00 ($25.00 for a series of checks)",
      "Checking Line of Credit: $10.00 for payment of a check that exceeds the approved credit limit"
    ],
    "restrictions": [
      "Membership is restricted to the military, veterans, DoD civilians and their families",
      "Free EveryDay Checking does not include ATM fee rebates (other Navy Federal checking accounts rebate up to $10 or $20 per statement period with qualifying direct deposit)"
    ],
    "highlights": [
      "$0.00 monthly service fee and $0.00 minimum deposit to open",
      "Overdrawing debit card transactions are declined at no cost unless you opt in to OOPS",
      "No fee at Navy Federal and CO-OP Network ATMs"
    ],
    "sourceUrls": [
      "https://www.navyfederal.org/checking-savings/checking/everyday-checking.html",
      "https://www.navyfederal.org/checking-savings/checking.html",
      "https://www.navyfederal.org/rates.html",
      "https://www.navyfederal.org/content/dam/nfculibs/pdfs/checking/401c_everyday_checking.pdf",
      "https://www.navyfederal.org/membership/eligibility.html"
    ],
    "rateTable": [
      {
        "label": "Free EveryDay Checking",
        "value": "0.010% APY"
      },
      {
        "label": "Free Active Duty / Free Easy / Free Campus Checking",
        "value": "0.050% APY"
      },
      {
        "label": "Flagship Checking $1,500 - $9,999",
        "value": "0.350% APY"
      },
      {
        "label": "Flagship Checking $10,000 - $24,999",
        "value": "0.400% APY"
      },
      {
        "label": "Flagship Checking $25,000 and over",
        "value": "0.450% APY"
      }
    ],
    "officialUrl": "https://www.navyfederal.org/checking-savings/checking/everyday-checking.html",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for military families wanting no-fee checking",
      "why": "It has a $0.00 monthly service fee and no minimum deposit, charges nothing at Navy Federal and CO-OP Network ATMs, and declines overdrawing debit card transactions at no cost unless you opt in to overdraft coverage.",
      "goodFor": "Servicemembers, veterans, DoD civilians and their family members who want a basic checking account without balance requirements.",
      "watchOut": "Membership is limited to the military community. The APY is 0.010%, out-of-network ATMs cost $1.00 plus the owner's fee, and the optional OOPS overdraft service costs $20.00 per overdraft."
    }
  },
  {
    "id": "navy-federal-share-savings",
    "brand": "Navy Federal",
    "institution": "Navy Federal Credit Union",
    "product": "Share Savings Account (Basic / Membership Savings)",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "0.25% APY",
      "conditions": "Dividend rate 0.25%, compounded and credited monthly. \"Requires only a $5 minimum balance to earn dividends.\" APY accurate as of 11/19/2026; variable."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "credit-union",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$5.00",
    "minimumBalanceForRate": "$5",
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Insured by NCUA (\"Member shares insured by the National Credit Union Administration\")",
    "access": "Access your money at any time; Navy Federal branches and ATMs, online and mobile banking.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Membership is limited to the military community: active duty members of all branches, Delayed Entry Program, DoD Officer Candidate/ROTC, DoD Reservists, veterans, retirees and annuitants; their family members (parents, grandparents, spouses, siblings, children including adopted and stepchildren, grandchildren) and household members; DoD civilian employees, U.S. Government employees assigned to DoD installations, DoD contractors assigned to U.S. Government installations, and DoD civilian retirees and annuitants. No membership fee is listed. \"A Membership Savings Account with a $5 minimum balance is required to establish and maintain membership.\"",
    "perks": [],
    "otherFees": [],
    "restrictions": [
      "Membership is restricted to the military, veterans, DoD civilians and their families",
      "A $5 minimum balance must be kept to establish and maintain membership"
    ],
    "highlights": [
      "$5.00 minimum deposit establishes membership",
      "Dividends compounded and credited monthly",
      "Insured by NCUA"
    ],
    "sourceUrls": [
      "https://www.navyfederal.org/checking-savings/savings.html",
      "https://www.navyfederal.org/checking-savings/savings/emergency-fund.html",
      "https://www.navyfederal.org/rates.html",
      "https://www.navyfederal.org/membership/eligibility.html"
    ],
    "rateTable": [
      {
        "label": "Share Savings, $5.00 minimum",
        "value": "0.25% APY"
      }
    ],
    "officialUrl": "https://www.navyfederal.org/checking-savings/savings.html",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best as the entry account to Navy Federal",
      "why": "A $5.00 deposit opens the share savings account that establishes Navy Federal membership, and it pays 0.25% APY with dividends compounded and credited monthly.",
      "goodFor": "Eligible military, veteran and DoD households who want membership access to Navy Federal's other accounts and loans.",
      "watchOut": "The 0.25% APY is low compared with high-yield savings accounts, and only people in Navy Federal's military-related field of membership can open it."
    }
  },
  {
    "id": "dcu-free-checking",
    "brand": "DCU",
    "institution": "Digital Federal Credit Union, a division of First Technology Federal Credit Union",
    "product": "Free Checking Account",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "No interest",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "credit-union",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0.00",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$0.00",
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Federally insured by NCUA",
    "access": "80k+ surcharge-free ATMs and 5,900+ co-op shared branches; digital banking; Apple Pay, Google Pay, Samsung Pay.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Membership required. Eligible through: a family relationship to a current DCU member; working for or retiring from a participating employer; belonging to (or joining) a participating organization; or living, working, worshiping or attending school in a participating community (Massachusetts: northern Chelmsford, all of Lowell, western Tewksbury, all of Worcester; Oregon: Lane County, and people who work for the State of Oregon). Organizations anyone can join when opening the DCU membership: Computer History Museum (memberships start at $15), Financial Fitness Association (memberships start at $8), New England Chapter PRRT&HS (annual dues $15), Reach Out for Schools (memberships start at $10). $5.00 must stay in Primary Savings to maintain membership.",
    "perks": [
      "Plus benefit level (direct deposit of at least $500 per calendar month; Social Security exempt from the $500 minimum): paid up to two days early and up to $10 per month ($120 per year) in reimbursements of other institutions' ATM fees",
      "Relationship benefit level ($500 direct deposit plus at least 5 qualifying transactions per month): up to $25 per month ($300 per year) in ATM fee reimbursements"
    ],
    "otherFees": [
      "See DCU's Schedule of Fees and Service Charges"
    ],
    "restrictions": [
      "Benefit levels are adjusted automatically, without notice, if qualifications are not maintained",
      "Membership requires eligibility through family, employer, organization or community"
    ],
    "highlights": [
      "$0.00 monthly maintenance fee and $0.00 minimum to open",
      "80k+ surcharge-free ATMs and 5,900+ co-op shared branches",
      "Paycheck up to two days early with qualifying direct deposit",
      "ATM fee reimbursements up to $25 per month at the Relationship level"
    ],
    "sourceUrls": [
      "https://www.dcu.org/bank/checking/free-checking.html",
      "https://www.dcu.org/membership/member-eligibility.html",
      "https://www.firsttechfed.com/merger"
    ],
    "rateTable": [],
    "officialUrl": "https://www.dcu.org/bank/checking/free-checking.html",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for free checking with wide ATM access",
      "why": "There is no monthly maintenance fee and no minimum to open, with 80k+ surcharge-free ATMs, 5,900+ shared branches and ATM fee reimbursements of up to $25 per month at the Relationship benefit level.",
      "goodFor": "People who can route at least $500 a month of direct deposit and want fee-free everyday checking at a credit union.",
      "watchOut": "ATM reimbursements and early pay require $500 monthly direct deposit, plus 5 transactions for the top level. Most people outside DCU's communities must join a partner organization, with memberships starting at $8."
    }
  },
  {
    "id": "dcu-primary-savings",
    "brand": "DCU",
    "institution": "Digital Federal Credit Union, a division of First Technology Federal Credit Union",
    "product": "Primary Savings Account",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "As high as 5.00% APY",
      "conditions": "5.00% APY (4.89% dividend rate) on the first $1,000.00; 0.05% dividend rate on the remaining balance. Rates are variable and may change."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "credit-union",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$0.00",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$5.00",
    "minimumBalanceForRate": "$0.00",
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Federally insured by NCUA",
    "access": "80k+ surcharge-free ATMs and 5,900+ co-op shared branches; digital banking.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Membership required. Eligible through: a family relationship to a current DCU member; working for or retiring from a participating employer; belonging to (or joining) a participating organization; or living, working, worshiping or attending school in a participating community (Massachusetts: northern Chelmsford, all of Lowell, western Tewksbury, all of Worcester; Oregon: Lane County, and people who work for the State of Oregon). Organizations anyone can join when opening the DCU membership: Computer History Museum (memberships start at $15), Financial Fitness Association (memberships start at $8), New England Chapter PRRT&HS (annual dues $15), Reach Out for Schools (memberships start at $10). $5.00 must stay in Primary Savings to maintain membership.",
    "perks": [],
    "otherFees": [
      "\"Fees may reduce earnings on the account\"; see DCU's Schedule of Fees and Service Charges"
    ],
    "restrictions": [
      "The 5.00% APY applies only to the first $1,000.00",
      "$5.00 must remain on deposit to maintain membership status"
    ],
    "highlights": [
      "5.00% APY on the first $1,000.00",
      "$5.00 opens the account and establishes membership",
      "No monthly maintenance fees"
    ],
    "sourceUrls": [
      "https://www.dcu.org/bank/savings/primary-savings.html",
      "https://www.dcu.org/membership/member-eligibility.html"
    ],
    "rateTable": [
      {
        "label": "First $1,000.00",
        "value": "5.00% APY (4.89% dividend rate)"
      },
      {
        "label": "Balance above $1,000.00",
        "value": "0.05% dividend rate"
      }
    ],
    "officialUrl": "https://www.dcu.org/bank/savings/primary-savings.html",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best rate on a first $1,000",
      "why": "It pays 5.00% APY on the first $1,000.00 with a $5.00 opening deposit, no minimum to earn and no monthly maintenance fees.",
      "goodFor": "Savers starting a small emergency fund, or DCU members who need the required membership share account anyway.",
      "watchOut": "Balances above $1,000.00 earn a 0.05% dividend rate. $5.00 must stay on deposit to keep membership, and joining may require a partner-organization membership starting at $8."
    }
  },
  {
    "id": "connexus-xtraordinary-checking",
    "brand": "Connexus",
    "institution": "Connexus Credit Union",
    "product": "Xtraordinary Checking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "Up to 4.50% APY",
      "conditions": "4.50% APY (4.410% dividend rate) on balances up to $25,000 and 0.25% APY above $25,000 when monthly requirements are met: eStatements; at least $500 in direct or ACH deposits from a non-Connexus account; and either 15 debit card purchases or $500 in net debit card spend (ATM transactions do not count). No yield if requirements are not met. APY accurate as of 11/19/2026."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "credit-union",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "None",
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": "No minimum balance; requirements must be met monthly",
    "overdraft": "Free transfers from a linked savings account (set up by phone). Overdraft Line of Credit: $300 to $2,999 limit, 18.00% APR, no annual fee, subject to approval. Privilege Pay: $18 per overdraft paid or $4 per transaction returned unpaid, combined maximum of two fees per account per business day, no fee on overdrafts of $10 or less; debit card and ATM transactions covered only if you opt in.",
    "foreignTransactionFee": null,
    "insurance": "Federally insured by the NCUA",
    "access": "Unlimited Connexus ATMs and Co-op and MoneyPass network ATMs nationwide (a usage fee may still apply); up to $15 per month in ATM surcharge rebates at U.S. ATMs when requirements are met; digital banking and mobile deposit.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": "Up to $300 with promo code XTRABONUS for accounts opened 10/26/2026 through 12/31/2026: meet the account requirements for two calendar months within 120 days of opening; bonus based on average daily balance over those two months ($5,000 - $9,999.99: $100; $10,000 - $14,999.99: $200; $15,000 and above: $300; below $5,000: $0). Not available to existing Connexus checking members or former members whose checking closed on or after 9/1/2025.",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Anyone in the U.S. can join by becoming a member of the Connexus Association through a one-time $5 donation (non-refundable; does not guarantee account approval). No donation is needed for spouses, family and household members of existing members, for employees/retirees/members/students/alumni of listed organizations, or for residents of listed Illinois, Minnesota, Ohio and Wisconsin communities or counties. A $5 deposit into the savings account is required and is returned if membership is cancelled. Primary owner must be 18 or older.",
    "perks": [
      "Up to $15 per month in ATM surcharge rebates (U.S. ATMs only, requirements must be met)"
    ],
    "otherFees": [
      "Privilege Pay: $18 per overdraft paid; $4 per transaction returned unpaid",
      "Other fees: see Connexus Fee Schedule"
    ],
    "restrictions": [
      "One Xtraordinary Checking account per member",
      "No yield and no ATM rebate in any month the requirements are not met",
      "Debit purchases must post by the last calendar day of the month"
    ],
    "highlights": [
      "Up to 4.50% APY on balances up to $25,000",
      "No monthly maintenance fee and no minimum balance",
      "Co-op and MoneyPass ATM networks plus up to $15 monthly ATM rebates",
      "Anyone in the U.S. can join through a one-time $5 Connexus Association donation"
    ],
    "sourceUrls": [
      "https://www.connexuscu.org/accounts/checking",
      "https://www.connexuscu.org/about/membership-eligibility"
    ],
    "rateTable": [
      {
        "label": "Up to $25,000, requirements met",
        "value": "4.50% APY"
      },
      {
        "label": "Above $25,000, requirements met",
        "value": "0.25% APY"
      },
      {
        "label": "Requirements not met",
        "value": "No yield"
      }
    ],
    "officialUrl": "https://www.connexuscu.org/accounts/checking",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for high-yield checking with open membership",
      "why": "It pays up to 4.50% APY on balances up to $25,000 with no monthly fee, and anyone in the U.S. can join through a one-time $5 Connexus Association donation.",
      "goodFor": "People who can send $500 a month by direct or ACH deposit and make 15 debit purchases or $500 in debit spend.",
      "watchOut": "Miss any monthly requirement and the account earns no yield and no ATM rebate that month. Balances above $25,000 earn 0.25% APY, and Privilege Pay overdrafts cost $18 each."
    }
  },
  {
    "id": "connexus-simply-savings",
    "brand": "Connexus",
    "institution": "Connexus Credit Union",
    "product": "Simply Savings Account",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "0.01% APY",
      "conditions": "Minimum daily balance of $100.00 to earn the advertised APY. APY accurate as of 11/19/2026; variable."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "credit-union",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "None stated; $5/month Inactivity Fee only if there is no activity for 12 months, no other accounts or loans, and the month-end balance is under $100",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$5.00",
    "minimumBalanceForRate": "$100.00 minimum daily balance",
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Federally insured by the NCUA",
    "access": "Free contactless Visa debit card for the savings account on request; Co-op and MoneyPass ATM networks nationwide (a usage fee may still apply); digital banking and mobile deposit.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Anyone in the U.S. can join by becoming a member of the Connexus Association through a one-time $5 donation (non-refundable; does not guarantee account approval). No donation is needed for spouses, family and household members of existing members, for employees/retirees/members/students/alumni of listed organizations, or for residents of listed Illinois, Minnesota, Ohio and Wisconsin communities or counties. A $5 deposit into the savings account is required and is returned if membership is cancelled.",
    "perks": [],
    "otherFees": [
      "Inactivity Fee: $5/month (12 months without activity, no other accounts or loans, month-end balance under $100)"
    ],
    "restrictions": [
      "$5 must stay in the account as your share of the credit union (returned if you leave Connexus)"
    ],
    "highlights": [
      "$5.00 opens the account and establishes membership",
      "No maximum balance limit",
      "Co-op and MoneyPass ATM access with a free savings debit card"
    ],
    "sourceUrls": [
      "https://www.connexuscu.org/accounts/savings",
      "https://www.connexuscu.org/about/membership-eligibility"
    ],
    "rateTable": [
      {
        "label": "Daily balance of $100.00 or more",
        "value": "0.01% APY"
      }
    ],
    "officialUrl": "https://www.connexuscu.org/accounts/savings",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best as the membership account for Connexus",
      "why": "A $5.00 deposit opens the share account that makes you a Connexus member-owner, which is the gateway to Xtraordinary Checking and other Connexus products.",
      "goodFor": "People joining Connexus mainly for its checking, certificates or loans who need the required savings share.",
      "watchOut": "It pays only 0.01% APY and requires a $100.00 daily balance to earn it. A $5 monthly inactivity fee can apply to small dormant accounts with no other Connexus relationship."
    }
  },
  {
    "id": "first-tech-rewards-checking",
    "brand": "First Tech",
    "institution": "First Technology Federal Credit Union",
    "product": "First Tech Rewards Checking",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "No interest",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "credit-union",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "None",
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": "No overdraft fees: \"A $0 overdraft fee means you won't be charged a fee when we pay an eligible overdraft.\" Overdrafts are paid at First Tech's discretion and any overdraft balance is due immediately.",
    "foreignTransactionFee": null,
    "insurance": "Insured up to $250,000 by the NCUA",
    "access": "No-fee access to 30,000+ CO-OP ATMs nationwide; more than 5,600 Co-Op shared branches; First Tech locations; online banking and mobile app.",
    "creditRequirement": null,
    "rewards": "When monthly qualifications are met: 1.00% cash back on posted First Tech credit card purchases, up to $30 per month; 0.50% cash back on the minimum scheduled payment made by autopay from a First Tech account to First Tech loans, mortgages and HELOCs, up to $15 per month; reimbursement of out-of-network U.S. ATM fees up to $10 per month.",
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Membership required and subject to approval. You qualify if you: work for one of 1,700+ partner companies (such as Amazon, Microsoft, Intel); live, work or worship in a participating community; work for the State of Oregon; belong to a participating organization (can be joined at a location or within the online application); live in a participating condominium association; or have a family or household member who is already a member. Membership Savings requires a $5 minimum balance.",
    "perks": [
      "Qualification per monthly cycle: at least $1,000 in ACH or direct deposits into Rewards Checking, at least $1,000 aggregate spend on First Tech debit or credit cards, and enrollment in electronic statements; the first monthly cycle qualifies automatically"
    ],
    "otherFees": [],
    "restrictions": [
      "Rewards require meeting all three monthly qualifications",
      "Only the first qualifying Rewards Checking account per primary owner can receive cash back",
      "Card purchases must post before the last day of the calendar month"
    ],
    "highlights": [
      "No monthly fees and no minimum balance requirement",
      "No overdraft fees",
      "No-fee access to 30,000+ CO-OP ATMs nationwide",
      "Up to $10 per month in out-of-network ATM fee reimbursement when qualified"
    ],
    "sourceUrls": [
      "https://www.firsttechfed.com/bank/rewards-checking",
      "https://www.firsttechfed.com/bank/checking",
      "https://www.firsttechfed.com/discover/become-a-member",
      "https://www.firsttechfed.com/merger"
    ],
    "rateTable": [],
    "officialUrl": "https://www.firsttechfed.com/bank/rewards-checking",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for no-overdraft-fee credit union checking",
      "why": "It charges no monthly fees and no overdraft fees, includes no-fee access to 30,000+ CO-OP ATMs, and pays cash back on First Tech credit card purchases and loan autopayments when monthly qualifications are met.",
      "goodFor": "People who already use, or plan to use, a First Tech credit card or loan and can deposit $1,000 a month.",
      "watchOut": "Rewards need $1,000 in monthly deposits, $1,000 in card spend and e-statements. The account's value depends on other First Tech products, and membership requires a qualifying employer, community or organization."
    }
  },
  {
    "id": "first-tech-membership-savings",
    "brand": "First Tech",
    "institution": "First Technology Federal Credit Union",
    "product": "Membership Savings Account",
    "type": "savings",
    "rate": {
      "kind": "APY",
      "value": "Not stated",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "credit-union",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "No monthly account maintenance fees",
    "monthlyFeeWaiver": null,
    "minimumDeposit": "$5 minimum balance required",
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Balances are insured up to $250,000 by the NCUA",
    "access": "Withdraw funds at any time; online banking and mobile app with mobile check deposit; more than 5,600 Co-Op shared branches and 33,000 surcharge-free ATMs.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Membership required and subject to approval. You qualify if you: work for one of 1,700+ partner companies (such as Amazon, Microsoft, Intel); live, work or worship in a participating community; work for the State of Oregon; belong to a participating organization (can be joined at a location or within the online application); live in a participating condominium association; or have a family or household member who is already a member. Membership Savings requires a $5 minimum balance.",
    "perks": [],
    "otherFees": [],
    "restrictions": [
      "$5 minimum balance required for membership"
    ],
    "highlights": [
      "$5 minimum balance establishes First Tech membership",
      "No monthly account maintenance fees",
      "Rewards Savings add-on account pays 3.00% APY on the entire balance"
    ],
    "sourceUrls": [
      "https://www.firsttechfed.com/bank/savings/membership-savings",
      "https://www.firsttechfed.com/bank/rewards-savings",
      "https://www.firsttechfed.com/bank/savings",
      "https://www.firsttechfed.com/discover/become-a-member"
    ],
    "rateTable": [
      {
        "label": "First Tech Rewards Savings (separate account), entire balance",
        "value": "3.00% APY"
      },
      {
        "label": "Start Up Savings (kids and teens), $0.01 - $999.99",
        "value": "4.00% APY"
      },
      {
        "label": "Start Up Savings, $1,000 and above",
        "value": "0.05% APY"
      }
    ],
    "officialUrl": "https://www.firsttechfed.com/bank/savings/membership-savings",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best as the entry account to First Tech",
      "why": "A $5 minimum balance establishes First Tech membership with no monthly maintenance fees, and members can add Rewards Savings, which pays 3.00% APY on the entire balance.",
      "goodFor": "People eligible for First Tech who want access to its Rewards Checking, Rewards Savings and loans.",
      "watchOut": "The Membership Savings dividend rate is not shown on the product page. The 3.00% APY belongs to the separate Rewards Savings account, which has a $25 minimum opening deposit."
    }
  },
  {
    "id": "bank-of-america-advantage-banking-newcomer",
    "brand": "Bank of America",
    "institution": "Bank of America, N.A.",
    "product": "Advantage Banking for Non-U.S. Citizens",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "No interest",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "newcomer",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Bank of America, N.A. Member FDIC",
    "access": "Account opening for non-U.S. citizens is by in-person appointment at a financial center. Interpretation available in over 206 languages through Language Line Services; certified bilingual associates in some centers (such as Spanish, Mandarin and Portuguese).",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "For non-U.S. citizens with a physical address where they reside. \"Bank of America does not require a SSN to open a bank account in the U.S.\" Two unexpired IDs are required. Primary ID examples: foreign passport (with or without a U.S. visa), U.S. permanent resident card with photo, employment authorization ID with photo. Secondary ID examples: foreign driver's license with photo, U.S. driver's license, debit or major credit card with a Visa or Mastercard logo, major retail credit card, U.S. Department of State Diplomat ID, Mexican voter registration card with photo. Address: non-resident aliens need a physical foreign address and a U.S. mailing address; resident aliens need a physical U.S. address. Tax ID if applicable: a Foreign Tax Identification Number, or a U.S. SSN or ITIN. Citizens of countries subject to U.S. sanctions must provide proof of U.S. residency. Process: \"Set an appointment to meet with an associate at a financial center.\" The bank's application FAQ adds that U.S. visa holders currently living in the U.S. may open an account in person at a financial center and must provide both permanent (foreign) and local addresses, as well as an ITIN.",
    "perks": [],
    "otherFees": [],
    "restrictions": [
      "In-person appointment at a financial center required for non-U.S. citizens",
      "The page does not say the account can be opened before arriving in the U.S.",
      "Extra proof of U.S. residency for citizens of sanctioned countries"
    ],
    "highlights": [
      "States that an SSN is not required to open an account",
      "Foreign passport accepted as primary ID, with or without a U.S. visa",
      "Foreign tax ID accepted where a tax ID applies",
      "Interpretation in over 206 languages"
    ],
    "sourceUrls": [
      "https://info.bankofamerica.com/en/international/professional-bank-account",
      "https://www.bankofamerica.com/deposits/applying-for-accounts-faqs/"
    ],
    "rateTable": [],
    "officialUrl": "https://info.bankofamerica.com/en/international/professional-bank-account",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for opening with a foreign passport",
      "why": "Bank of America states it does not require an SSN, accepts a foreign passport as primary ID with or without a U.S. visa, and accepts a foreign tax ID number where a tax ID applies.",
      "goodFor": "International professionals and students already in the U.S. who can visit a financial center with two unexpired IDs.",
      "watchOut": "Opening requires an in-person appointment. Non-resident aliens need both a foreign address and a U.S. mailing address, and the bank's application FAQ says visa holders must provide an ITIN, which differs from the international page."
    }
  },
  {
    "id": "chase-total-checking-newcomer",
    "brand": "Chase",
    "institution": "JPMorgan Chase Bank, N.A.",
    "product": "Chase Total Checking for Non-U.S. Citizens",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "No interest",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "newcomer",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$15",
    "monthlyFeeWaiver": "$0 with one of these each statement period: $500+ in qualifying electronic deposits; $1,500+ balance at the beginning of each day; $5,000+ average beginning day balance in this account or combined with linked qualifying personal deposits or qualifying investments; or linking to a qualifying primary checking account.",
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": "\"No overdraft fee if you're overdrawn by $50 or less at the end of the business day.\"",
    "foreignTransactionFee": null,
    "insurance": "JPMorgan Chase Bank, N.A. Member FDIC; deposits covered up to $250,000 per depositor",
    "access": "More than 14,000 ATMs and 5,000 branches; Chase Mobile app and online banking.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Chase's Acceptable Forms of Identification sheet (© 2024) says to bring a primary and a secondary ID, original and unexpired. For non-U.S. citizens without a Green Card: \"Primary or Secondary ID must contain a U.S. address\"; primary ID is a Matrícula Consular Card, passport with photo, or U.S. Employment Authorization Card with photo; secondary ID can be an additional primary ID, bank statement under 60 days old, U.S. driver's license or state ID with photo, DS-2019, employer ID with photo, employer pay stub/pay check/letter with name and address, foreign national ID, other U.S. federal/state ID, student ID with photo, I-20, or utility bill with name and address under 60 days. Chase recommends having a U.S. address and a valid phone number before opening. International students should bring proof of student status to a branch. Additional requirements may apply for customers from OFAC-sanctioned countries. Chase's education article says non-residents without an SSN can apply for an ITIN, which \"may be used as a substitute for an SSN\" if the bank requires one.",
    "perks": [],
    "otherFees": [],
    "restrictions": [
      "Primary or secondary ID must contain a U.S. address for non-citizens without a Green Card",
      "Documents must be originals; copies and screenshots are not accepted",
      "ID requirements are subject to change; Chase says to contact the local branch",
      "Chase's pages do not address opening from outside the U.S."
    ],
    "highlights": [
      "Passport or Matrícula Consular Card accepted as primary ID",
      "Published ID list specifically for non-citizens without a Green Card",
      "More than 14,000 ATMs and 5,000 branches",
      "No overdraft fee if overdrawn by $50 or less at day's end"
    ],
    "sourceUrls": [
      "https://www.chase.com/personal/checking/total-checking",
      "https://www.chase.com/content/dam/chase-ux/documents/personal/checking/acceptable-forms-of-identification.pdf",
      "https://www.chase.com/personal/banking/education/basics/us-bank-account-for-non-residents"
    ],
    "rateTable": [],
    "officialUrl": "https://www.chase.com/personal/checking/total-checking",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for a clear published ID list",
      "why": "Chase publishes an ID list for non-citizens without a Green Card: a passport, Matrícula Consular Card or U.S. Employment Authorization Card as primary ID, plus a secondary ID such as a utility bill or I-20.",
      "goodFor": "Newcomers who already have a U.S. address and can visit one of Chase's 5,000 branches with original documents.",
      "watchOut": "One of the two IDs must show a U.S. address. The $15 monthly fee applies unless you meet a waiver such as $500 in qualifying electronic deposits. Chase does not say whether an SSN or ITIN is required in every case."
    }
  },
  {
    "id": "wells-fargo-everyday-checking-newcomer",
    "brand": "Wells Fargo",
    "institution": "Wells Fargo Bank, N.A.",
    "product": "Everyday Checking for Non-U.S. Citizens",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "No interest",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "newcomer",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$15",
    "monthlyFeeWaiver": "Avoid the fee with one of these each fee period: $1,500 minimum daily balance; $500 or more in total qualifying electronic deposits; primary account owner is 17 - 24 years old; $5,000 or more in qualifying deposit balances, investment balances, or both; or a qualifying monthly non-civilian military direct deposit with the Worldwide Military Banking program.",
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": "\"Additional fees may apply for services such as overdraft\"; amounts are in the Consumer Account Fee and Information Schedule.",
    "foreignTransactionFee": null,
    "insurance": "FDIC-insured up to the maximum applicable limit (Wells Fargo Bank, N.A. Member FDIC)",
    "access": "Wells Fargo branches and ATMs; Wells Fargo ATMs $0 per withdrawal; non-Wells Fargo ATMs in the U.S. $3 per withdrawal; online and mobile banking.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Online: must be 18 or older and know your Social Security Number (SSN) or Individual Taxpayer Identification Number (ITIN), with a physical U.S. address and your own mobile phone number. Branch: SSN or ITIN and two forms of ID (a primary and a secondary). Non-U.S. citizens without a U.S. taxpayer identification number \"must provide a government issued ID that provides evidence of nationality or residence.\" Primary IDs include: state driver's license or ID card, passport, permanent resident card, employment authorization card, Border Crossing Card, consular card from Colombia, Guatemala or Mexico, El Salvador DUI card, Canadian driver's license or ID card issued in English (Quebec-issued IDs not accepted). Secondary IDs include: any primary ID, ATM/credit/debit card, employee ID, student ID, or ID from a recognized business, educational institution or government agency, domestic or foreign. \"Proof of address is required\"; a separate document in your name such as a utility bill or lease may be required.",
    "perks": [],
    "otherFees": [
      "Non-Wells Fargo ATMs in the U.S.: $3 per withdrawal"
    ],
    "restrictions": [
      "Online applications require an SSN or ITIN and a physical U.S. address",
      "Applicants without a U.S. taxpayer ID must apply at a branch with a government ID showing nationality or residence",
      "Proof of address is required"
    ],
    "highlights": [
      "Accepts passports and consular cards from Colombia, Guatemala or Mexico as primary ID",
      "Published rule for non-U.S. citizens without a U.S. taxpayer ID",
      "ITIN accepted in place of an SSN, including online",
      "Fee avoided with $500 in qualifying electronic deposits"
    ],
    "sourceUrls": [
      "https://www.wellsfargo.com/checking/everyday/",
      "https://www.wellsfargo.com/checking/everyday/identification-required-to-open/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.wellsfargo.com/checking/everyday/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for applying online with an ITIN",
      "why": "Wells Fargo accepts an ITIN instead of an SSN, including online, and lists passports and consular cards from Colombia, Guatemala or Mexico among primary IDs for branch applications.",
      "goodFor": "Newcomers with a U.S. address who have an ITIN, or who can visit a branch with a passport or consular card.",
      "watchOut": "Without an SSN or ITIN you must apply at a branch with government ID showing nationality or residence, and proof of address is required. The $15 monthly fee applies unless a waiver is met; non-Wells Fargo ATMs cost $3."
    }
  },
  {
    "id": "citi-access-checking-newcomer",
    "brand": "Citi",
    "institution": "Citibank, N.A.",
    "product": "Citi Access Checking for Non-U.S. Citizens",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "No interest",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "newcomer",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$5.00",
    "monthlyFeeWaiver": "Waived with at least $250 in direct deposits or other qualifying transactions in a calendar month, for customers age 23 or younger, or for those in a Relationship Tier.",
    "minimumDeposit": "None (\"There is no minimum deposit to open a new checking account with Citi\")",
    "minimumBalanceForRate": null,
    "overdraft": "\"Citi does not charge Overdraft, Returned Item, or Overdraft Protection Transfer fees.\" Access Checking is designed so that transactions that would cause an overdraft are not authorized.",
    "foreignTransactionFee": null,
    "insurance": "FDIC insured up to $250,000 per depositor, for each account ownership category (Citibank, N.A.)",
    "access": "Citi branches and ATMs, Citi Mobile app and Citi Online.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "\"To apply online, you must be a U.S. citizen or a U.S. resident alien and at least 18 years old.\" Applicants provide a physical U.S. address, date of birth and \"applicable identification documentation which may include a Social Security Number\"; an Individual Taxpayer Identification Number may also be used. The product page does not describe a process for non-resident aliens.",
    "perks": [],
    "otherFees": [],
    "restrictions": [
      "Online applications are limited to U.S. citizens and U.S. resident aliens",
      "A physical U.S. address is required",
      "Access Checking has no paper checks (Regular Checking, $15.00 monthly, is the account with check writing)"
    ],
    "highlights": [
      "No overdraft, returned item or overdraft protection transfer fees",
      "$5.00 monthly fee waived with $250 in qualifying monthly deposits",
      "No minimum deposit to open",
      "ITIN may be used"
    ],
    "sourceUrls": [
      "https://www.citi.com/banking/access-checking"
    ],
    "rateTable": [],
    "officialUrl": "https://www.citi.com/banking/access-checking",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best low-fee option for resident aliens",
      "why": "Access Checking costs $5.00 a month, waived with $250 in qualifying monthly deposits, has no minimum opening deposit, and Citi charges no overdraft or returned item fees. An ITIN may be used.",
      "goodFor": "U.S. resident aliens with a physical U.S. address who want a low-cost account without overdraft fees.",
      "watchOut": "Online applications are limited to U.S. citizens and U.S. resident aliens with a physical U.S. address. Citi's product page publishes no steps for non-resident aliens, so a branch or phone inquiry would be needed."
    }
  },
  {
    "id": "hsbc-premier-checking-newcomer",
    "brand": "HSBC",
    "institution": "HSBC Bank USA, N.A.",
    "product": "HSBC Premier checking for Non-U.S. Citizens",
    "type": "checking",
    "rate": {
      "kind": "APY",
      "value": "No interest",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": null,
    "category": "newcomer",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": "$50",
    "monthlyFeeWaiver": "No monthly maintenance fee if you meet at least one: $100,000 total relationship balance in deposits and/or investments; at least $5,000 in total direct deposits per month; an HSBC U.S. residential mortgage; or HSBC Private Bank client status.",
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "HSBC Bank USA, N.A. Member FDIC",
    "access": "HSBC U.S. branches (wealth centers), online and mobile banking; Global Money Account available to hold and convert multiple currencies with no HSBC fees.",
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": "Earn up to $3,000 when you open a new Premier checking account and complete qualifying activities. Offer ends December 31, 2026.",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Must be at least 18 and located in an eligible country or territory (list subject to change): besides the U.S. and its territories, the page lists Argentina, Australia, Bahrain, Bangladesh, Belgium, Bermuda, Brazil, Brunei, Canada, Chile, China, Cyprus, Denmark, Egypt, France, Germany, Greece, Guernsey, Hong Kong, India, Indonesia, Isle of Man, Israel, Japan, Jersey, Kuwait, Lebanon, Luxembourg, Macau, Malaysia, Malta, Mexico, Monaco, New Zealand, Oman, Philippines, Poland, Portugal, Qatar, Singapore, South Africa, Spain, Sri Lanka, Sweden, Switzerland, Taiwan, Thailand, Turkiye, UAE, UK, Uruguay, Venezuela and Vietnam. \"Relocating? Open an account before or after you move, with many destinations covered.\" Documents: proof of identity such as a passport \"valid for at least 6 months\"; proof of permanent address such as a bank statement or utility bill; personal, employment, income and tax details; proof of enrollment if a student. Applicants who do not meet the online criteria can request a call-back. To apply online for a sole account you must have a Social Security Number or be able to complete a valid tax certificate as part of the application.",
    "perks": [],
    "otherFees": [],
    "restrictions": [
      "Premier is HSBC's U.S. retail checking product; a $50 monthly fee applies unless a qualification is met",
      "Account opening depends on your physical location being on HSBC's eligible list",
      "HSBC's site says it is designed for use in the USA and refers non-U.S. residents to cross-border disclosures"
    ],
    "highlights": [
      "Can be opened before or after you move to the U.S.",
      "Passport and proof of permanent address accepted as documents",
      "Available from more than 40 countries and territories",
      "Fee waived with $5,000 in monthly direct deposits"
    ],
    "sourceUrls": [
      "https://www.us.hsbc.com/international-banking/account-opening-availability/",
      "https://www.us.hsbc.com/checking-accounts/products/premier/",
      "https://www.us.hsbc.com/account-opening/frequently-asked-questions/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.us.hsbc.com/account-opening/frequently-asked-questions/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for opening before you arrive",
      "why": "HSBC states you can open a U.S. Premier checking account before or after you move, from a published list of countries, using a passport and proof of your permanent address.",
      "goodFor": "Relocating professionals with high balances or at least $5,000 in monthly direct deposits.",
      "watchOut": "The monthly fee is $50 unless you hold $100,000 in balances, receive $5,000 in monthly direct deposits, have an HSBC U.S. mortgage or are a Private Bank client. Eligibility depends on your physical location."
    }
  },
  {
    "id": "bank-of-america-auto-loan",
    "brand": "Bank of America",
    "institution": "Bank of America, N.A.",
    "product": "Bank of America Auto Loan",
    "type": "auto-loan",
    "rate": {
      "kind": "APR",
      "value": "As low as 5.74% APR (new car, dealer, 60 months)",
      "conditions": "Rates as of Dec. 15, 2026 for a 60-month fixed-rate loan; 'as low as' APR assumes excellent borrower credit history and varies by credit history, approved loan amount, term and state of residence. Displayed rates do not include the BofA Rewards discount of up to 0.50%."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": "Minimum amount financed $7,500 ($8,000 in Minnesota)",
    "loanTerms": "48, 60 or 72 months in the online application; other terms may be discussed with a loan officer",
    "originationFee": "No fee to apply and no loan documentation fee; title and state fees may apply",
    "fundingTime": null,
    "category": "new",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Must be 18 or otherwise able to legally contract for auto financing in the state of residence. Prequalification requires a Bank of America login; others may apply online, by phone or at a financial center.",
    "perks": [
      "BofA Rewards interest rate discount: 0.10% Member, 0.25% Preferred Plus, 0.35% Preferred Honors, 0.50% Premier (maximum 0.50%)",
      "30-day rate lock from the date of original application approval",
      "Network of authorized dealers with an Approval Code to streamline purchase"
    ],
    "otherFees": [
      "No prepayment penalty",
      "Title and state fees may apply"
    ],
    "restrictions": [
      "Vehicles older than 10 calendar years are not eligible",
      "Vehicles with 125,000 miles or more are not eligible",
      "Vehicles valued at less than $6,000 are not eligible",
      "Commercial vehicles such as heavy-duty trucks (450/4500 series) may not be eligible",
      "Vehicles used for commercial and/or business purposes are not eligible",
      "Finances purchases from franchised dealers, electric-vehicle-only manufacturers and many used-vehicle-only dealers (examples given: CarMax, Enterprise Car Sales, Carvana)",
      "New-rate vehicles must never have been titled and have under 10,000 miles",
      "BofA Rewards discount not available on applications sourced from dealerships, manufacturers or third parties",
      "Prequalification only for dealer purchases of new or used vehicles",
      "No financing for purchases from private parties or individual sellers",
      "For refinancing, the vehicle must be titled in an eligible state"
    ],
    "highlights": [
      "Prequalification with no impact to credit score (Bank of America login required)",
      "30-day rate lock",
      "No application or loan documentation fee and no prepayment penalty",
      "Finances dealer purchases and refinancing"
    ],
    "sourceUrls": [
      "https://www.bankofamerica.com/auto-loans/auto-loan-rates/",
      "https://www.bankofamerica.com/auto-loans/auto-refinance-loan/",
      "https://www.bankofamerica.com/auto-loans/auto-loan-faq/",
      "https://www.bankofamerica.com/auto-loans/"
    ],
    "rateTable": [
      {
        "label": "New car (dealer), 60 months",
        "value": "as low as 5.74% APR"
      },
      {
        "label": "Used car (dealer), 60 months",
        "value": "as low as 5.94% APR"
      },
      {
        "label": "Refinance, 60 months",
        "value": "as low as 6.59% APR"
      },
      {
        "label": "Example: new, $54,000, 60 months",
        "value": "60 payments of $1,038 at 5.74% APR"
      },
      {
        "label": "Example: used, $34,000, 60 months",
        "value": "60 payments of $657 at 5.94% APR"
      },
      {
        "label": "Example: refinance, $32,000, 60 months",
        "value": "60 payments of $628 at 6.59% APR"
      }
    ],
    "officialUrl": "https://www.bankofamerica.com/auto-loans/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for existing Bank of America rewards members",
      "why": "Published 60-month rates start at 5.74% APR for new and 5.94% for used dealer purchases, and BofA Rewards members can take up to 0.50% off. Rates are locked for 30 days.",
      "goodFor": "Bank of America customers buying from a dealer who want a rate locked before shopping.",
      "watchOut": "Minimum financed is $7,500, and vehicles over 10 years old, at 125,000 miles or more, valued under $6,000 or used for business are not eligible. It does not finance purchases from private sellers."
    }
  },
  {
    "id": "chase-auto-loan",
    "brand": "Chase",
    "institution": "JPMorgan Chase Bank, N.A.",
    "product": "Chase Auto financing",
    "type": "auto-loan",
    "rate": {
      "kind": "APR",
      "value": "6.09% APR (new car purchase, 60 months, online application); 6.14% APR (used car purchase, 60 months)",
      "conditions": "Rates last updated 12/21/2026, for online applicants with excellent credit history; may vary based on credit history, vehicle, amount and term. Dealership rates and terms may differ; manufacturer promotions not included."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": "Refinance payoff between $4,000 and $99,999",
    "loanTerms": "48- and 60-month examples published",
    "originationFee": "$195 loan origination fee on Indiana applications; other fees not reflected may increase APR",
    "fundingTime": "Most decisions are available within 2-3 hours, but it can take longer",
    "category": "new",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Applicants must be 18 or older; co-applicants allowed. New or used purchases must be made from a dealer in the Chase network.",
    "perks": [
      "Relationship discount: 0.25% off the rate with qualifying Chase or J.P. Morgan balances",
      "Rate locked for 30 days",
      "No down payment required"
    ],
    "otherFees": [
      "Amounts may not include tax, title and registration fees",
      "Dealership taxes and fees not included in published rates"
    ],
    "restrictions": [
      "Vehicle must have no more than 120,000 miles",
      "Vehicle must be 10 years old or newer (5 years or newer for certain makes)",
      "Personal, family or household use only; certain exotic makes, commercial vehicles and motorcycles may be ineligible",
      "No financing for private party purchases",
      "Refinance: at least 12 months remaining, current financing in place at least 91 days, not leased, no salvaged/branded/bonded title, not currently financed with Chase or certain listed lenders"
    ],
    "highlights": [
      "Prequalification with no impact to credit score; a hard inquiry posts before funding",
      "Rate locked for 30 days",
      "Finances new and used dealer purchases and refinancing",
      "0.25% relationship discount available"
    ],
    "sourceUrls": [
      "https://www.chase.com/personal/auto/auto-loans",
      "https://www.chase.com/personal/auto/auto-loan-rates"
    ],
    "rateTable": [
      {
        "label": "New car purchase, 60 months, $45,000",
        "value": "6.09% APR ($871.86/month, $0 down)"
      },
      {
        "label": "Used car purchase (2022 vehicle), 60 months, $30,000",
        "value": "6.14% APR ($581.94/month, $0 down)"
      },
      {
        "label": "Refinance (2022 vehicle), 48 months, $30,000",
        "value": "6.79% APR ($715.47/month)"
      }
    ],
    "officialUrl": "https://www.chase.com/personal/auto/auto-loans",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for dealer purchases within Chase's network",
      "why": "Chase publishes 6.09% APR for a 60-month new car purchase, 6.14% for a 60-month used car purchase and 6.79% for a 48-month refinance, with a 0.25% relationship discount and a 30-day rate lock.",
      "goodFor": "Buyers with excellent credit shopping at a Chase-network dealer, or refinancing a payoff of $4,000 to $99,999.",
      "watchOut": "No private party financing. Vehicles must be 10 years old or newer with no more than 120,000 miles, and Indiana applications carry a $195 origination fee."
    }
  },
  {
    "id": "us-bank-auto-loan",
    "brand": "U.S. Bank",
    "institution": "U.S. Bank National Association",
    "product": "U.S. Bank auto loan (dealer financing, lease buyout and refinance)",
    "type": "auto-loan",
    "rate": {
      "kind": "APR",
      "value": "As low as 6.91% APR (dealer purchase / pre-approval, up to 60 months)",
      "conditions": "Lowest APR requires a term of 60 months or less, credit score of 800 or higher, a vehicle less than 1 year old, a loan amount of $40,000 or more, LTV of 111% to 115.99% and a purchase from a dealer in MN. Fees charged in OH and IN increase the APR. No as-of date shown."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": "Up to 60 months (dealer purchase, refinance); up to 72 months (lease buyout)",
    "originationFee": "$100 origination fee shown in lease buyout and refinance examples; fees in OH and IN increase the APR",
    "fundingTime": null,
    "category": "refinance",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Purchase pre-approval is valid only at U.S. Bank participating dealers. Lease buyouts and refinancing available nationwide excluding Alaska and Hawaii.",
    "perks": [],
    "otherFees": [
      "Title and/or registration fees vary by state"
    ],
    "restrictions": [
      "Lease buyout and refinance not available in Alaska and Hawaii",
      "Refinance: existing loan must have been obtained at least 120 days before application",
      "Pre-approval valid only at participating dealers",
      "Used-car purchases outside participating dealers are directed to a personal loan"
    ],
    "highlights": [
      "Finances buyouts of leases held by U.S. Bank or other institutions",
      "Published starting APRs for purchase, lease buyout and refinance",
      "Refinance and lease buyout offered nationwide except AK and HI"
    ],
    "sourceUrls": [
      "https://www.usbank.com/vehicle-loans/auto-loans.html"
    ],
    "rateTable": [
      {
        "label": "Shop and finance / pre-approval, up to 60 months",
        "value": "as low as 6.91% APR"
      },
      {
        "label": "Lease buyout, up to 72 months",
        "value": "as low as 7.13% APR"
      },
      {
        "label": "Auto refinance, up to 60 months",
        "value": "as low as 6.51% APR"
      },
      {
        "label": "Example: $40,000, 60 months",
        "value": "$813.16/month at 8.11% APR"
      },
      {
        "label": "Example: lease buyout, $30,000, 3-year-old vehicle, 60 months, $100 origination fee",
        "value": "$613.20/month at 8.34% APR"
      },
      {
        "label": "Example: refinance, $30,000, 1-year-old vehicle, 60 months, $100 origination fee",
        "value": "$616.22/month at 8.55% APR"
      }
    ],
    "officialUrl": "https://www.usbank.com/vehicle-loans/auto-loans.html",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for lease buyouts from any lessor",
      "why": "U.S. Bank publishes starting APRs of 6.91% for dealer purchases, 7.13% for lease buyouts and 6.51% for refinancing, and buys out leases held by other institutions.",
      "goodFor": "Borrowers with very high credit scores financing a late-model vehicle, a lease buyout or a refinance outside Alaska and Hawaii.",
      "watchOut": "The lowest APR assumes an 800+ credit score, a $40,000+ loan and a vehicle under one year old; its own examples use 8.11% to 8.55% APR. Purchase pre-approval works only at participating dealers."
    }
  },
  {
    "id": "penfed-auto-loan",
    "brand": "PenFed",
    "institution": "Pentagon Federal Credit Union",
    "product": "PenFed Auto Loan",
    "type": "auto-loan",
    "rate": {
      "kind": "APR",
      "value": "As low as 4.19% APR (new car purchase, 36 months); from 3.39% APR with the PenFed Car Buying Service",
      "conditions": "Rates and offers current as of December 1, 2026. Rates assume excellent borrower credit history; actual APR determined at disbursement. New = original owner, untitled, model year 2025 or newer with less than 7,501 miles; used = pre-owned or over 7,501 miles."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": "Up to $150,000; minimum $15,000 for 61-72 month terms and $20,000 for 73-84 month terms; up to 125% financing",
    "loanTerms": "36 - 84 months (used auto refinance up to 72 months)",
    "originationFee": "None stated; no fees to apply",
    "fundingTime": null,
    "category": "credit-union",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Federally insured by NCUA (applies to deposits)",
    "access": null,
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "PenFed membership (credit union)",
    "perks": [
      "Lower rates through the PenFed Car Buying Service powered by TrueCar (from 3.39% APR new, 36 months)",
      "Up to 125% financing",
      "Automobile Deductible Reimbursement via TrueCar program: up to $500 twice a year (not available in NH or NY)"
    ],
    "otherFees": [
      "No fees to apply or to pay off the loan early"
    ],
    "restrictions": [
      "Purchase loans on automobiles with fewer than 125,000 miles",
      "Vehicle weight and mileage restrictions apply",
      "No internal refinances of an existing PenFed auto loan",
      "Used car advance determined by PenFed using a JD Power value"
    ],
    "highlights": [
      "Pre-qualification with a soft pull that does not affect credit score",
      "Published rate tables for new, used and refinance by term",
      "Up to 125% financing and loans up to $150,000",
      "Car Buying Service available in all 50 states"
    ],
    "sourceUrls": [
      "https://www.penfed.org/auto",
      "https://www.penfed.org/auto/refinance"
    ],
    "rateTable": [
      {
        "label": "New car purchase, 36 months",
        "value": "as low as 4.19% APR"
      },
      {
        "label": "New car purchase, 48 months",
        "value": "as low as 4.59% APR"
      },
      {
        "label": "New car purchase, 60 months",
        "value": "as low as 4.59% APR"
      },
      {
        "label": "New car purchase, 72 months",
        "value": "as low as 5.29% APR"
      },
      {
        "label": "New car purchase, 84 months",
        "value": "as low as 5.29% APR"
      },
      {
        "label": "Used car purchase, 36 months",
        "value": "as low as 4.79% APR"
      },
      {
        "label": "Used car purchase, 48 months",
        "value": "as low as 5.79% APR"
      },
      {
        "label": "Used car purchase, 60 months",
        "value": "as low as 5.79% APR"
      },
      {
        "label": "Used car purchase, 72 months",
        "value": "as low as 5.89% APR"
      },
      {
        "label": "Used car purchase, 84 months",
        "value": "as low as 6.22% APR"
      },
      {
        "label": "New auto refinance, 36 months",
        "value": "as low as 4.19% APR"
      },
      {
        "label": "New auto refinance, 48 months",
        "value": "as low as 4.39% APR"
      },
      {
        "label": "New auto refinance, 60 months",
        "value": "as low as 4.44% APR"
      },
      {
        "label": "New auto refinance, 72 months",
        "value": "as low as 4.79% APR"
      },
      {
        "label": "New auto refinance, 84 months",
        "value": "as low as 5.74% APR"
      },
      {
        "label": "Used auto refinance, 36 months",
        "value": "as low as 4.79% APR"
      },
      {
        "label": "Used auto refinance, 48 months",
        "value": "as low as 5.29% APR"
      },
      {
        "label": "Used auto refinance, 60 months",
        "value": "as low as 5.34% APR"
      },
      {
        "label": "Used auto refinance, 72 months",
        "value": "as low as 5.39% APR"
      },
      {
        "label": "Used auto refinance, 84 months",
        "value": "as low as 6.24% APR"
      },
      {
        "label": "New, Car Buying Service (TrueCar), 36 months",
        "value": "as low as 3.39% APR"
      },
      {
        "label": "New, Car Buying Service (TrueCar), 48 months",
        "value": "as low as 3.99% APR"
      },
      {
        "label": "New, Car Buying Service (TrueCar), 60 months",
        "value": "as low as 3.99% APR"
      },
      {
        "label": "New, Car Buying Service (TrueCar), 72 months",
        "value": "as low as 5.04% APR"
      },
      {
        "label": "New, Car Buying Service (TrueCar), 84 months",
        "value": "as low as 5.29% APR"
      },
      {
        "label": "Used, Car Buying Service (TrueCar), 36 months",
        "value": "as low as 4.44% APR"
      },
      {
        "label": "Used, Car Buying Service (TrueCar), 48 months",
        "value": "as low as 5.54% APR"
      },
      {
        "label": "Used, Car Buying Service (TrueCar), 60 months",
        "value": "as low as 5.54% APR"
      },
      {
        "label": "Used, Car Buying Service (TrueCar), 72 months",
        "value": "as low as 5.64% APR"
      },
      {
        "label": "Used, Car Buying Service (TrueCar), 84 months",
        "value": "as low as 6.22% APR"
      }
    ],
    "officialUrl": "https://www.penfed.org/auto",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for low published credit-union rates",
      "why": "PenFed publishes new-car rates from 4.19% APR and refinance rates from 4.19% at 36 months, dropping to 3.39% through its TrueCar-powered Car Buying Service, with loans up to $150,000.",
      "goodFor": "Borrowers with excellent credit who can join PenFed and want to compare rates by term before applying.",
      "watchOut": "Longer terms need bigger loans: $15,000 minimum for 61-72 months and $20,000 for 73-84 months. Purchase loans require fewer than 125,000 miles, and existing PenFed auto loans cannot be refinanced."
    }
  },
  {
    "id": "navy-federal-auto-loan",
    "brand": "Navy Federal",
    "institution": "Navy Federal Credit Union",
    "product": "Navy Federal Auto Loan",
    "type": "auto-loan",
    "rate": {
      "kind": "APR",
      "value": "As low as 4.19% APR (new vehicle, 12-36 months)",
      "conditions": "Rates as of Nov 19, 2026 ET. 'As low as' APRs assume excellent credit and depend on model year, mileage, term and loan amount. New = 2025 and newer model years with under 7,500 miles (7,500-30,000 miles is late model used); used = 2024 and older model years or any model year over 30,000 miles."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": "Minimum $30,000 for terms over 84 months",
    "loanTerms": "12 - 96 months (terms over 84 months only for vehicles with fewer than 7,500 miles)",
    "originationFee": "No application fee",
    "fundingTime": null,
    "category": "credit-union",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Federally insured by NCUA (applies to deposits)",
    "access": null,
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": "$250 bonus when you refinance a loan of $5,000 or more from another lender (closing between 11/01/2026 and 01/31/2027; loan must stay open at least 90 days)",
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Membership required: open to the armed forces, the DoD, veterans and their families. Members 18 or older in most states.",
    "perks": [
      "Military discount for Active Duty and retired military members",
      "Car Buying Service powered by TRUECar",
      "Preapproval check valid for 90 calendar days"
    ],
    "otherFees": [
      "Mailed loan checks may carry a fee depending on delivery type"
    ],
    "restrictions": [
      "Must be a Navy Federal member to apply",
      "Vehicles 20 years or older (by model year) are subject to Other Eligible Vehicle rates",
      "Vehicle title must be received by Navy Federal within 90 days of purchase",
      "Existing Navy Federal auto loans do not qualify for the refinance bonus",
      "No prequalification: preapproval requires a hard credit inquiry"
    ],
    "highlights": [
      "Terms up to 96 months on new vehicles",
      "Published new and used rates by term, updated daily",
      "$250 refinance bonus through 01/31/2027",
      "No application fee"
    ],
    "sourceUrls": [
      "https://www.navyfederal.org/loans-cards/auto-loans/auto-rates.html",
      "https://www.navyfederal.org/loans-cards/auto-loans.html"
    ],
    "rateTable": [
      {
        "label": "New vehicle, 12-36 months",
        "value": "as low as 4.19% APR"
      },
      {
        "label": "New vehicle, 37-60 months",
        "value": "as low as 5.19% APR"
      },
      {
        "label": "New vehicle, 61-72 months",
        "value": "as low as 5.49% APR"
      },
      {
        "label": "New vehicle, 73-84 months",
        "value": "as low as 6.89% APR"
      },
      {
        "label": "New vehicle, 85-96 months",
        "value": "as low as 8.29% APR"
      },
      {
        "label": "Used vehicle, 12-36 months",
        "value": "as low as 5.09% APR"
      },
      {
        "label": "Used vehicle, 37-60 months",
        "value": "as low as 6.19% APR"
      },
      {
        "label": "Used vehicle, 61-72 months",
        "value": "as low as 6.29% APR"
      },
      {
        "label": "Used vehicle, 73-84 months",
        "value": "as low as 7.88% APR"
      },
      {
        "label": "Used vehicle, 85-96 months",
        "value": "N/A"
      },
      {
        "label": "Example: new, $20,000, 36 months",
        "value": "$594/month at 4.19% APR"
      }
    ],
    "officialUrl": "https://www.navyfederal.org/loans-cards/auto-loans.html",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for military families wanting long terms",
      "why": "Navy Federal publishes new-vehicle rates from 4.19% APR and used from 5.09%, offers terms up to 96 months on new vehicles, and pays a $250 bonus on qualifying refinances through 01/31/2027.",
      "goodFor": "Service members, veterans, DoD personnel and their families who qualify for membership.",
      "watchOut": "Membership is required and there is no soft-pull prequalification; preapproval is a hard inquiry. Terms over 84 months need a $30,000 minimum and a vehicle under 7,500 miles."
    }
  },
  {
    "id": "dcu-auto-loan",
    "brand": "DCU",
    "institution": "Digital Federal Credit Union",
    "product": "DCU Auto Loan",
    "type": "auto-loan",
    "rate": {
      "kind": "APR",
      "value": "As low as 5.24% APR (new or used, up to 65 months)",
      "conditions": "Rates effective November 19, 2026. Published rate includes a 0.50% discount for Plus and Relationship members with direct deposit of at least $500 per calendar month to a DCU checking account and electronic loan payments. Rates depend on credit history, term, Member Benefits Level and payment method."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": "Up to 130% loan-to-value, subject to underwriting",
    "loanTerms": "12 - 84 months",
    "originationFee": "None stated",
    "fundingTime": null,
    "category": "credit-union",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Federally insured by NCUA (applies to deposits)",
    "access": null,
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "DCU membership required to finalize and fund the loan (you can apply before joining). Eligibility through a family relationship to a member, a participating employer or organization, or living, working, worshipping or attending school in a listed community.",
    "perks": [
      "0.50% rate discount for Plus and Relationship members with $500+ monthly direct deposit and electronic payments (already included in published rates)",
      "Same rates for new and used vehicles",
      "Optional GAP coverage for a one-time $850 (must be bought at origination)"
    ],
    "otherFees": [],
    "restrictions": [
      "Does not finance vehicles that are or have been Lemon Law Buyback or Salvage title",
      "Published rate requires direct deposit and electronic payments; rates without the 0.50% discount are higher",
      "Collateral subject to review"
    ],
    "highlights": [
      "Same published APR for new and used vehicles",
      "Refinance rates match purchase rates",
      "Financing up to 130% LTV",
      "Rate table updated with an effective date"
    ],
    "sourceUrls": [
      "https://www.dcu.org/borrow/vehicle-loans/auto-loans.html",
      "https://www.dcu.org/borrow/vehicle-loans/auto-refinance-loans.html"
    ],
    "rateTable": [
      {
        "label": "New or used auto, up to 36 months",
        "value": "5.24% APR"
      },
      {
        "label": "New or used auto, up to 48 months",
        "value": "5.24% APR"
      },
      {
        "label": "New or used auto, up to 65 months",
        "value": "5.24% APR"
      },
      {
        "label": "New or used auto, up to 72 months",
        "value": "5.74% APR"
      },
      {
        "label": "New or used auto, up to 84 months",
        "value": "7.24% APR"
      },
      {
        "label": "Auto refinance, up to 36 months",
        "value": "5.24% APR"
      },
      {
        "label": "Auto refinance, up to 48 months",
        "value": "5.24% APR"
      },
      {
        "label": "Auto refinance, up to 65 months",
        "value": "5.24% APR"
      },
      {
        "label": "Auto refinance, up to 72 months",
        "value": "5.74% APR"
      },
      {
        "label": "Auto refinance, up to 84 months",
        "value": "7.24% APR"
      }
    ],
    "officialUrl": "https://www.dcu.org/borrow/vehicle-loans/auto-loans.html",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for used cars at new-car rates",
      "why": "DCU publishes one rate table for new and used vehicles, from 5.24% APR up to 65 months, and the same rates for refinancing. It finances up to 130% loan-to-value.",
      "goodFor": "Used-car buyers and refinancers who can join DCU and set up direct deposit there.",
      "watchOut": "The published rates already include a 0.50% discount that requires $500 monthly direct deposit to DCU checking and electronic payments. Membership is required to fund the loan."
    }
  },
  {
    "id": "ally-auto-refinance",
    "brand": "Ally",
    "institution": "Ally Financial Inc.",
    "product": "Ally Auto Refinance and Lease Buyout",
    "type": "auto-loan",
    "rate": {
      "kind": "APR",
      "value": "Not stated",
      "conditions": "Ally does not publish APRs; personalized APR options are shown after pre-qualification."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": "36 - 75 months",
    "originationFee": "No application fee and no document fees",
    "fundingTime": "Typically takes a few days",
    "category": "refinance",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": null,
    "creditRequirement": "Minimum income of $2,000 per month; no credit score stated",
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "At least 18 (19 in Alabama); U.S. citizen, resident alien or non-resident alien living in the U.S.; current financing must be with another lender. Purchase financing is arranged through dealers.",
    "perks": [],
    "otherFees": [
      "State title, registration or tax fees may apply"
    ],
    "restrictions": [
      "Refinance not available in Nevada, Vermont or the District of Columbia",
      "Lease buyout not available in DC, Indiana, Nevada, Vermont or Wisconsin",
      "Not for vehicles used primarily for business or commercial purposes",
      "No branded titles (salvage, flood, fire) or unrepaired collision/comprehensive damage",
      "No vehicles with more than one lien",
      "Refinance: current financing must be at least four months old (seven months for lease buyout page)",
      "Cannot refinance an existing Ally loan"
    ],
    "highlights": [
      "Pre-qualification uses a soft credit pull with no score impact",
      "No application or document fees",
      "Refinance and lease buyout loans with 36-75 month terms",
      "Ally reports average savings of $169 per month for customers who refinanced July 2025 - June 2026"
    ],
    "sourceUrls": [
      "https://www.ally.com/auto/auto-refinance/",
      "https://www.ally.com/auto/car-lease-buyout/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.ally.com/auto/auto-refinance/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for soft-pull refinance and lease buyout quotes",
      "why": "Ally lets borrowers pre-qualify for a refinance or lease buyout with a soft credit pull, charges no application or document fees, and offers terms of 36 to 75 months.",
      "goodFor": "Borrowers earning at least $2,000 a month whose current loan is with another lender.",
      "watchOut": "No APRs are published. Refinancing is unavailable in Nevada, Vermont and DC, and lease buyouts also exclude Indiana and Wisconsin. A longer term usually increases total interest."
    }
  },
  {
    "id": "rocket-mortgage",
    "brand": "Rocket Mortgage",
    "institution": "Rocket Mortgage, LLC",
    "product": "Rocket Mortgage home loans",
    "type": "mortgage",
    "rate": {
      "kind": "APR",
      "value": "30-year fixed: 7.375% rate / 7.727% APR",
      "conditions": "Sample purchase rate current as of 4:42 PM UTC on December 21, 2026, with 2 points ($7,000) on a $350,000 loan. Assumes 80% loan-to-value, single-family primary residence, closing costs paid up front, debt-to-income below 43%, credit score of 740 and an escrow account. Rocket says figures are for estimation only."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": "Jumbo Smart loans start at $832,751 (lower 48) and $1,249,126 (AK and HI); no overall minimum stated",
    "loanTerms": "Conventional 30-year and 15-year fixed, ARMs (5, 7 or 10-year fixed period), FHA, VA, Jumbo Smart, HomeReady/Home Possible, ONE+ (1% down), cash-out and rate-and-term refinance, home equity loan, bridge loan, DSCR and non-QM. No USDA.",
    "originationFee": null,
    "fundingTime": null,
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": "Online and app-based application; Rocket Assist chat 24/7; rate estimate in about 3 minutes with no credit impact",
    "creditRequirement": "Rocket Mortgage states it requires a credit score of 620 for most conventional mortgages and 580 for FHA and VA loans.",
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "VA loans only for veterans, surviving spouses and active-duty military. ONE+ and HomeReady/Home Possible have program eligibility rules.",
    "perks": [
      "ONE+ by Rocket Mortgage: buyer puts 1% down and Rocket Mortgage covers an additional 2%"
    ],
    "otherFees": [],
    "restrictions": [
      "Rocket Mortgage states it does not offer USDA loans",
      "Advertised sample rates include roughly 1.75 - 2 discount points"
    ],
    "highlights": [
      "Publishes sample rates, APRs and points daily for conventional, FHA, VA and jumbo",
      "Down payment from 3% conventional, 3.5% FHA, 0% VA, 1% with ONE+",
      "Rate estimate with no credit impact",
      "Also offers bridge, DSCR and non-QM loans"
    ],
    "sourceUrls": [
      "https://www.rocketmortgage.com/mortgage-rates",
      "https://www.rocketmortgage.com/home-loans"
    ],
    "rateTable": [
      {
        "label": "30-year fixed (2 points, $350k loan)",
        "value": "7.375% rate / 7.727% APR"
      },
      {
        "label": "30-year FHA (2 points, $350k loan)",
        "value": "6.75% rate / 7.635% APR"
      },
      {
        "label": "30-year VA (1.75 points, $350k loan)",
        "value": "6.875% rate / 7.282% APR"
      },
      {
        "label": "30-year jumbo fixed (1.75 points, $1,100k loan, 70% LTV)",
        "value": "6.875% rate / 7.113% APR"
      },
      {
        "label": "15-year fixed (1.875 points, $350k loan)",
        "value": "6.625% rate / 7.15% APR"
      },
      {
        "label": "5-year ARM (1.875 points, $350k loan; adjusts every 6 months after year 5, 5% lifetime cap)",
        "value": "7.5% rate / 7.545% APR"
      }
    ],
    "officialUrl": "https://www.rocketmortgage.com/home-loans",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for a fully online mortgage process",
      "why": "Rocket Mortgage publishes daily sample rates with points and states its credit minimums: 620 for most conventional loans and 580 for FHA and VA. Its ONE+ loan needs 1% down, with Rocket covering another 2%.",
      "goodFor": "Buyers who want to apply online and need a low down payment or an FHA or VA loan with a lower credit score.",
      "watchOut": "The sample rates assume a 740 score and about 1.75 to 2 discount points paid at closing, so the no-points rate will be higher. Rocket does not offer USDA loans."
    }
  },
  {
    "id": "chase-home-lending",
    "brand": "Chase",
    "institution": "JPMorgan Chase Bank, N.A.",
    "product": "Chase Home Lending mortgages",
    "type": "mortgage",
    "rate": {
      "kind": "APR",
      "value": "30-year fixed conventional: 7.125% rate / 7.337% APR",
      "conditions": "Sample shown for demonstration purposes: $350,000 loan, 30-year fixed-rate conventional, ZIP code 60629, with 2.091 discount points. Rates as of 9:46 AM ET, December 31st, 2026."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": "Conventional fixed (Standard Agency, 3% down), DreaMaker (3% down), FHA (3.5% down), VA (as low as 0% down), jumbo. USDA not mentioned.",
    "originationFee": null,
    "fundingTime": "On-time closing in as soon as three weeks on eligible products (closing guarantee)",
    "category": "bank",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "JPMorgan Chase Bank, N.A. Member FDIC; NMLS ID 399798",
    "access": "Online application; Homebuyer Assistance Finder tool on chase.com; home lending advisors",
    "creditRequirement": "No minimum score published; Chase describes DreaMaker, FHA and VA loans as having flexible credit score requirements.",
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "All home lending products except IRRRL are subject to credit and property approval. DreaMaker has income limits; homebuyer education is required if all occupying borrowers are first-time buyers.",
    "perks": [
      "Chase Homebuyer Grant: $2,500 or $5,000 for a primary residence in an eligible census tract, on DreaMaker, Standard Agency, FHA and VA loans; applied first to lower the rate, then to fees, then down payment",
      "Closing guarantee: on-time closing for eligible products in as soon as three weeks or you get $5,000, if you qualify"
    ],
    "otherFees": [],
    "restrictions": [
      "Homebuyer Grant is limited to eligible census tracts in select areas",
      "Not all products are available in all states or for all amounts"
    ],
    "highlights": [
      "3% down DreaMaker and Standard Agency loans",
      "FHA with 3.5% down and VA with as low as 0% down",
      "$2,500 or $5,000 Homebuyer Grant in eligible areas",
      "$5,000 on-time closing guarantee on eligible products"
    ],
    "sourceUrls": [
      "https://www.chase.com/personal/mortgage/mortgage-rates",
      "https://www.chase.com/personal/mortgage/affordablelending"
    ],
    "rateTable": [
      {
        "label": "30-year fixed conventional, $350,000 loan, ZIP 60629, 2.091 points",
        "value": "7.125% rate / 7.337% APR"
      }
    ],
    "officialUrl": "https://www.chase.com/personal/mortgage/mortgage-rates",
    "asOf": "2026-12-31 (checked)",
    "termsChanged": "2026-12-31T11:20:00-05:00",
    "editorial": {
      "bestFor": "Best for grants in eligible neighborhoods",
      "why": "Chase offers a $2,500 or $5,000 Homebuyer Grant in eligible census tracts, a 3% down DreaMaker mortgage, and a closing guarantee that pays $5,000 if an eligible loan does not close on time.",
      "goodFor": "Buyers with modest savings purchasing a primary home in an area where the Chase Homebuyer Grant is available.",
      "watchOut": "The published sample rate includes discount points. The grant depends on the property's census tract, DreaMaker has income limits, and the closing guarantee applies only to eligible products and qualifying borrowers."
    }
  },
  {
    "id": "bank-of-america-mortgage",
    "brand": "Bank of America",
    "institution": "Bank of America, N.A.",
    "product": "Bank of America home loans",
    "type": "mortgage",
    "rate": {
      "kind": "APR",
      "value": "30-year fixed: 7.375% rate / 7.620% APR",
      "conditions": "Sample with 0.873 points, based on a $200,000 loan in ZIP code 95464, valid as of 21 Dec 2026 (page rendered 11:56 a.m. Brasília Standard Time, i.e. about 9:56 a.m. ET). Assumes excellent credit, including a credit score of 740 or higher. The rate tool requires a down payment of 5% or more of the purchase price."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": "Rate tool accepts purchase prices of $60,000 - $2.5 million",
    "loanTerms": "Fixed-rate (30, 20, 15-year), ARMs (10y/6m, 7y/6m, 5y/6m), jumbo, FHA, VA, Affordable Loan Solution (3% down), Doctor Loans, HELOC. No USDA listed.",
    "originationFee": "Lender origination fee applies; reduced $100 - $600 for BofA Rewards members",
    "fundingTime": null,
    "category": "bank",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Bank of America, N.A. Member FDIC. Equal Housing Lender; NMLS ID 399802",
    "access": "Apply online through the Digital Mortgage Experience; track and upload documents in Home Loan Navigator; lending specialists by phone, appointment or at branch locations",
    "creditRequirement": "No minimum score published; advertised rates assume a credit score of 740 or higher.",
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Credit and collateral are subject to approval. Affordable Loan Solution mortgage is subject to income limits; mortgage insurance is required on the 3% down fixed-rate mortgage. VA loans for eligible military borrowers.",
    "perks": [
      "America's Home Grant: lender credit of up to $7,500 for non-recurring closing costs or to buy down the rate; no repayment",
      "Down Payment Grant: up to 3% of the purchase price, capped at $10,000, in select markets; first-time homebuyer (no ownership in past three years); no repayment",
      "BofA Rewards origination fee reduction: $100 (Member), $300 (Preferred Plus), $600 (Preferred Honors)",
      "BofA Rewards Premier tier: 0.375% interest rate reduction with PayPlan enrollment, or 0.125% without"
    ],
    "otherFees": [],
    "restrictions": [
      "Down Payment Grant is available in select markets only and not with all mortgage products",
      "PayPlan rate discount is not available on VA or FHA products",
      "Origination fee reduction cannot exceed the lender origination fee",
      "USDA loans are not listed"
    ],
    "highlights": [
      "Up to $7,500 closing cost grant plus up to $10,000 down payment grant in select markets",
      "3% down Affordable Loan Solution mortgage",
      "Prequalification in about 5 minutes; most do not impact your credit score",
      "Publishes rates, APRs and points by ZIP code"
    ],
    "sourceUrls": [
      "https://www.bankofamerica.com/mortgage/mortgage-rates/",
      "https://www.bankofamerica.com/mortgage/home-mortgage/",
      "https://www.bankofamerica.com/mortgage/affordable-housing-programs/"
    ],
    "rateTable": [
      {
        "label": "30-year fixed (0.873 points)",
        "value": "7.375% rate / 7.620% APR"
      },
      {
        "label": "20-year fixed (0.956 points)",
        "value": "7.125% rate / 7.449% APR"
      },
      {
        "label": "15-year fixed (0.987 points)",
        "value": "6.500% rate / 6.899% APR"
      },
      {
        "label": "10y/6m ARM (0.904 points)",
        "value": "6.750% rate / 6.989% APR"
      },
      {
        "label": "7y/6m ARM (0.878 points)",
        "value": "6.500% rate / 6.852% APR"
      },
      {
        "label": "5y/6m ARM (0.851 points)",
        "value": "6.375% rate / 6.829% APR"
      }
    ],
    "officialUrl": "https://www.bankofamerica.com/mortgage/home-mortgage/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for stacking closing and down payment grants",
      "why": "Bank of America lists a closing cost grant of up to $7,500 and a down payment grant of up to $10,000 in select markets, plus origination fee reductions of $100 to $600 for Preferred Rewards members.",
      "goodFor": "First-time buyers in eligible markets and existing Bank of America customers with Preferred Rewards status.",
      "watchOut": "The sample rates assume a 740+ score, a $200,000 loan in one ZIP code and include points. The Down Payment Grant is limited to select markets and first-time buyers, and income limits apply to the 3% down mortgage."
    }
  },
  {
    "id": "wells-fargo-home-mortgage",
    "brand": "Wells Fargo",
    "institution": "Wells Fargo Bank, N.A.",
    "product": "Wells Fargo Home Mortgage",
    "type": "mortgage",
    "rate": {
      "kind": "APR",
      "value": "30-year fixed: 7.375% rate / 7.527% APR",
      "conditions": "Purchase sample based on a home in Austin, TX with a purchase price of $400,000 and a down payment of $80,000; points $2,400. Rates, terms and fees as of 12/31/2026 10:15 AM Eastern Standard Time. Credit score assumption not shown on the summary page."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": "Fixed-rate (30 and 15-year), adjustable-rate (7/6-month ARM), jumbo, 3% down fixed-rate (Dream. Plan. Home.), FHA (as low as 3.5% down), VA; purchase, rate-and-term and cash-out refinance. No USDA listed.",
    "originationFee": null,
    "fundingTime": null,
    "category": "bank",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Wells Fargo Home Mortgage is a division of Wells Fargo Bank, N.A.; NMLSR ID 399801; Equal Housing Lender",
    "access": "Online rate estimate and prequalification; mortgage consultants by phone (1-866-290-0462) and through a local consultant locator",
    "creditRequirement": "No minimum score published; Wells Fargo says FHA and VA guidelines may help borrowers with a lower credit score.",
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Dream. Plan. Home. mortgage is designed for borrowers with income at or below 80% of the area median income where the property is located. Homebuyer Access grant eligibility is confirmed after underwriting.",
    "perks": [
      "Homebuyer Access grant: starting at $5,000 toward the down payment (grant amount varies by location); no repayment; fixed-rate conventional loans on a primary residence only; income limits vary by location",
      "Dream. Plan. Home. closing cost credit: up to $5,000 toward one-time closing costs on a primary residence purchase in certain areas; income limits may apply",
      "Relationship benefits: closing cost credits or interest rate discounts based on new and existing eligible assets with Wells Fargo (not eligible with FHA and VA loans)"
    ],
    "otherFees": [],
    "restrictions": [
      "Homebuyer Access grant cannot be used with non-conforming, government or adjustable-rate loans, or to buy a Wells Fargo REO property",
      "Grant and closing cost credit are available in certain areas only",
      "The grant may be taxable and reported on Form 1099-MISC",
      "USDA loans are not listed"
    ],
    "highlights": [
      "Homebuyer Access down payment grant starting at $5,000 in eligible areas",
      "Up to $5,000 Dream. Plan. Home. closing cost credit",
      "3% down fixed-rate option; FHA from 3.5% down",
      "Rate estimate that does not affect your credit score"
    ],
    "sourceUrls": [
      "https://www.wellsfargo.com/mortgage/rates/",
      "https://www.wellsfargo.com/mortgage/loan-programs/",
      "https://www.wellsfargo.com/mortgage/buying-a-house/affordable-options/"
    ],
    "rateTable": [
      {
        "label": "30-year fixed rate (points $2,400)",
        "value": "7.375% rate / 7.527% APR"
      },
      {
        "label": "15-year fixed rate (points $3,200)",
        "value": "6.500% rate / 6.776% APR"
      },
      {
        "label": "30-year fixed-rate VA (points $2,430)",
        "value": "6.750% rate / 6.973% APR"
      },
      {
        "label": "7/6-month ARM (points $3,200)",
        "value": "6.875% rate / 7.047% APR"
      }
    ],
    "officialUrl": "https://www.wellsfargo.com/mortgage/",
    "asOf": "2026-12-31 (checked)",
    "termsChanged": "2026-12-31T11:20:00-05:00",
    "editorial": {
      "bestFor": "Best for down payment grants",
      "why": "Wells Fargo offers a Homebuyer Access down payment grant starting at $5,000 and a Dream. Plan. Home. closing cost credit of up to $5,000 in certain areas, along with a 3% down fixed-rate mortgage.",
      "goodFor": "Low- to moderate-income buyers of a primary residence in an area where Wells Fargo's grant programs apply.",
      "watchOut": "The grant works only with fixed-rate conventional loans in certain areas and may be taxable. The sample rates assume 20% down on a $400,000 Austin, TX home and include points; relationship discounts exclude FHA and VA loans."
    }
  },
  {
    "id": "navy-federal-mortgage",
    "brand": "Navy Federal",
    "institution": "Navy Federal Credit Union",
    "product": "Navy Federal Credit Union Mortgages",
    "type": "mortgage",
    "rate": {
      "kind": "APR",
      "value": "30-year conventional fixed: 6.875% rate / 7.050% APR (as low as)",
      "conditions": "\"As low as\" rates effective Dec 31, 2026; 0.750 discount points included. Assumes single-family primary residence, 780 FICO and 25% down up to the conforming loan limit. Most loans carry a 1% origination fee. Rates vary by creditworthiness, loan-to-value, occupancy, property type and loan purpose."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": "Jumbo loans are amounts above $832,750 in most states",
    "loanTerms": "Conventional fixed (15/30-year, conforming and jumbo), VA, Homebuyers Choice (0% down), Military Choice (0% down), 3/5 and 5/5 ARMs, home equity loans and HELOCs. No FHA or USDA listed.",
    "originationFee": "1% on most loans; may be waived for a 0.25% higher rate",
    "fundingTime": null,
    "category": "credit-union",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": "Online application and document tracking through HomeSquad; branches and 24/7 member services by phone",
    "creditRequirement": "No minimum score published; Navy Federal says loan programs are available for a range of credit profiles. Advertised rates assume 720-780 FICO.",
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Must be a Navy Federal member before applying. Membership is open to the armed forces, the Department of Defense, veterans and their families. Military Choice requires at least one borrower who is active duty, a reservist or a veteran.",
    "perks": [
      "$1,000 Rate Match Guarantee on purchase and refinance first mortgages: lock with Navy Federal first, send a competitor Loan Estimate within 3 calendar days; paid if Navy Federal cannot match and you close with the competitor",
      "No-Refi Rate Drop: on Homebuyers Choice, Military Choice and 15/30-year jumbo fixed loans, pay $250 to lower the rate after 6 consecutive on-time payments if the reduced rate is at least 0.25% lower (not on cash-out refinances)",
      "0.25% off VA loan rates for eligible servicemembers and veterans on rates locked 11/1/2026 - 11/30/2026",
      "RealtyPlus cash back up to $9,000 when using a program agent (top amount requires a $3 million+ transaction; not available in Iowa, Alaska or Oklahoma)"
    ],
    "otherFees": [
      "Homebuyers Choice and Military Choice: 1.75% funding fee, which can be financed or waived for a 0.375% higher rate"
    ],
    "restrictions": [
      "Only one active Choice loan per member",
      "FHA and USDA loans are not listed among Navy Federal's mortgage products",
      "Rate Match requires identical loan terms and documents submitted on strict deadlines"
    ],
    "highlights": [
      "Publishes daily rates, points and APRs for every loan type",
      "0% down options: VA, Homebuyers Choice and Military Choice",
      "No PMI listed as a feature of its mortgage products",
      "Prequalification letter available through HomeSquad"
    ],
    "sourceUrls": [
      "https://www.navyfederal.org/loans-cards/mortgage/mortgage-rates.html",
      "https://www.navyfederal.org/loans-cards/mortgage.html"
    ],
    "rateTable": [
      {
        "label": "VA loan, 30-year (0.250 point)",
        "value": "6.625% rate / 7.046% APR"
      },
      {
        "label": "VA loan, 15-year (0.375 point)",
        "value": "6.125% rate / 6.813% APR"
      },
      {
        "label": "Conventional fixed, 30-year (0.750 point)",
        "value": "6.875% rate / 7.050% APR"
      },
      {
        "label": "Conventional fixed, 15-year (0.250 point)",
        "value": "6.250% rate / 6.449% APR"
      },
      {
        "label": "Conventional fixed, 30-year jumbo (0.750 point)",
        "value": "7.125% rate / 7.303% APR"
      },
      {
        "label": "Conventional fixed, 15-year jumbo (0.250 point)",
        "value": "6.750% rate / 6.952% APR"
      },
      {
        "label": "Homebuyers Choice, 30-year (0.500 point, 0% down)",
        "value": "7.750% rate / 8.097% APR"
      },
      {
        "label": "Homebuyers Choice, 30-year jumbo (0.500 point)",
        "value": "8.125% rate / 8.480% APR"
      },
      {
        "label": "Military Choice, 30-year (0.500 point, 0% down)",
        "value": "7.625% rate / 7.969% APR"
      },
      {
        "label": "Military Choice, 30-year jumbo (0.500 point)",
        "value": "8.000% rate / 8.352% APR"
      },
      {
        "label": "3/5 ARM, conforming or jumbo (0.250 point)",
        "value": "5.750% rate / 6.720% APR"
      },
      {
        "label": "5/5 ARM, conforming or jumbo (0.250 point)",
        "value": "6.000% rate / 6.657% APR"
      }
    ],
    "officialUrl": "https://www.navyfederal.org/loans-cards/mortgage.html",
    "asOf": "2026-12-31 (checked)",
    "termsChanged": "2026-12-31T11:20:00-05:00",
    "editorial": {
      "bestFor": "Best for military families wanting 0% down",
      "why": "Navy Federal publishes daily rates for VA, conventional and two no-down-payment Choice loans, and backs them with a $1,000 Rate Match Guarantee and a $250 No-Refi Rate Drop on select loans.",
      "goodFor": "Service members, veterans, DoD personnel and their families who qualify for membership and want low or no down payment.",
      "watchOut": "Most loans carry a 1% origination fee, and Choice loans add a 1.75% funding fee unless you take a higher rate. Advertised rates include discount points and assume 720-780 FICO. Membership is required."
    }
  },
  {
    "id": "us-bank-mortgage",
    "brand": "U.S. Bank",
    "institution": "U.S. Bank National Association",
    "product": "U.S. Bank mortgage loans",
    "type": "mortgage",
    "rate": {
      "kind": "APR",
      "value": "30-year conventional fixed: 7.375% rate / 7.511% APR",
      "conditions": "Current as of 12/30/2026 with 0.467 points, a $405,000 loan and a down payment of at least 25%. Assumes a FICO Score of 740+ (680+ for FHA loans), a single-family primary residence, a 45-day lock and purchase of up to one discount point."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": "Conventional fixed (30, 20, 15, 10-year), conforming ARMs (10/6, 7/6), FHA (3.5% down), VA (no down payment), jumbo fixed and jumbo ARMs, Access Home Loan (3% down), HELOC and home equity loans. USDA not listed.",
    "originationFee": null,
    "fundingTime": null,
    "category": "bank",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "Mortgage, home equity and credit products are offered through U.S. Bank National Association. Member FDIC",
    "access": "Online prequalification and application; phone (888-291-2334); mortgage loan officers in person",
    "creditRequirement": "U.S. Bank's first-time buyer page cites a mortgage loan \"with a credit score as low as 620\". Access Home Loan requires a FICO score of at least 640 (680 for properties with more than one unit).",
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Access Home Loan: income at or below area median (no income limit in low-to-moderate income census tracts); borrower must currently live in a majority-minority census tract in Chicago, Fresno, Las Vegas, Little Rock, Los Angeles, Milwaukee, Minneapolis, Oakland, Riverside (CA), Sacramento, San Diego or St. Louis; homebuying course required.",
    "perks": [
      "Access Home Loan: down payment assistance of up to $8,000 or 3% of the purchase price (up to $12,500), whichever is greater, plus a lender credit of up to $5,000 at closing",
      "Prequalification takes about 5 minutes, is free and does not affect your credit"
    ],
    "otherFees": [],
    "restrictions": [
      "Access Home Loan assistance is a deferred loan due when the property is sold or the first mortgage is refinanced or paid off",
      "Access Home Loan borrowers must contribute at least $1,000; lender credit is reduced if closing costs are under $5,000",
      "Not all loan programs are available in all states for all loan amounts"
    ],
    "highlights": [
      "Publishes daily rates, APRs and points for conventional, FHA, VA and jumbo loans",
      "Access Home Loan with 3% down and up to $12,500 in assistance",
      "Free 5-minute prequalification with no credit impact",
      "Also offers HELOCs and home equity loans"
    ],
    "sourceUrls": [
      "https://www.usbank.com/home-loans/mortgage/mortgage-rates.html",
      "https://www.usbank.com/home-loans/mortgage.html",
      "https://www.usbank.com/home-loans/mortgage/access-home-loan.html",
      "https://www.usbank.com/home-loans/mortgage/first-time-home-buyers.html"
    ],
    "rateTable": [
      {
        "label": "Conventional fixed 30-year (0.467 points)",
        "value": "7.375% rate / 7.511% APR"
      },
      {
        "label": "Conventional fixed 20-year (0.866 points)",
        "value": "6.990% rate / 7.216% APR"
      },
      {
        "label": "Conventional fixed 15-year (0.995 points)",
        "value": "6.490% rate / 6.788% APR"
      },
      {
        "label": "Conventional fixed 10-year (0.907 points)",
        "value": "6.750% rate / 7.152% APR"
      },
      {
        "label": "Conforming ARM 10/6 mo (0.890 points)",
        "value": "7.125% rate / 7.221% APR"
      },
      {
        "label": "Conforming ARM 7/6 mo (0.902 points)",
        "value": "6.750% rate / 6.984% APR"
      },
      {
        "label": "FHA 30-year ($270,019 loan, 3.5% down, 0.989 points)",
        "value": "7.125% rate / 8.049% APR"
      },
      {
        "label": "VA 30-year ($383,625 loan, no down payment, 0.978 points)",
        "value": "6.990% rate / 7.393% APR"
      },
      {
        "label": "Jumbo fixed 30-year ($940,000 loan, 25% down, 0.630 points)",
        "value": "7.625% rate / 7.780% APR"
      },
      {
        "label": "Jumbo fixed 20-year (0.810 points)",
        "value": "7.500% rate / 7.723% APR"
      },
      {
        "label": "Jumbo fixed 15-year (0.920 points)",
        "value": "7.250% rate / 7.542% APR"
      },
      {
        "label": "Jumbo ARM 10/1 yr (0.935 points)",
        "value": "7.125% rate / 7.428% APR"
      },
      {
        "label": "Jumbo ARM 7/1 yr (0.850 points)",
        "value": "6.875% rate / 7.340% APR"
      },
      {
        "label": "Jumbo ARM 5/1 yr (0.730 points)",
        "value": "6.750% rate / 7.352% APR"
      }
    ],
    "officialUrl": "https://www.usbank.com/home-loans/mortgage.html",
    "asOf": "2026-12-30 (checked)",
    "termsChanged": "2026-12-30T17:20:00-05:00",
    "editorial": {
      "bestFor": "Best for transparent rates across loan types",
      "why": "U.S. Bank posts daily rates, APRs and points for conventional, FHA, VA and jumbo loans, and its Access Home Loan pairs 3% down with up to $12,500 in assistance and a lender credit of up to $5,000.",
      "goodFor": "Buyers who want to compare many loan types at one bank, and eligible residents of the twelve Access Home Loan markets.",
      "watchOut": "Posted conventional and jumbo rates assume 740+ FICO and at least 25% down. Access Home Loan assistance is a deferred loan that must be repaid when you sell, refinance or pay off the mortgage."
    }
  },
  {
    "id": "pnc-mortgage",
    "brand": "PNC",
    "institution": "PNC Bank, National Association",
    "product": "PNC Bank mortgages",
    "type": "mortgage",
    "rate": {
      "kind": "APR",
      "value": "Personalized quotes only",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": "Fixed-rate, adjustable-rate, jumbo, FHA, VA ($0 down), USDA ($0 down), PNC Community Loan (3% down, no PMI), Fannie Mae 97% program, medical professional loans.",
    "originationFee": null,
    "fundingTime": null,
    "category": "bank",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": "PNC Bank, National Association. Member FDIC; Equal Housing Lender",
    "access": "Online Preliminary Pre-approval (PNC login or guest); Home Insight Planner and Mortgage Application Status Tracker; mortgage loan officers",
    "creditRequirement": "No general minimum published; PNC states its FHA loans accept credit scores as low as 600.",
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "All loans are subject to credit approval and property appraisal. Grant eligibility and maximum amounts vary by property location and are determined by a PNC Mortgage Loan Officer.",
    "perks": [
      "PNC Grant: up to $5,000 on purchase and limited cash-out refinance when the property is in a targeted low- or moderate-income census tract within PNC's Assessment Area",
      "Low to Moderate Income Borrower Grant: up to $3,000; income at or below 80% of area median and property in a low- or moderate-income census tract in PNC's Assessment Area",
      "Low-Income Grant: up to $2,500; income at or below 50% of area median; first-time homebuyers purchasing a primary residence",
      "PNC Community Loan: 3% down, no private mortgage insurance, as little as $500 from the borrower's own funds"
    ],
    "otherFees": [],
    "restrictions": [
      "Using a grant may limit or preclude other discounts or programs",
      "Grant amounts may be considered taxable income; PNC issues the appropriate IRS form",
      "Grants are tied to PNC Bank's Assessment Area"
    ],
    "highlights": [
      "Offers USDA and VA loans with $0 down alongside FHA, jumbo and conventional",
      "Grants of up to $5,000 usable for points, down payment, closing costs or escrow",
      "Community Loan with 3% down and no PMI",
      "Preliminary Pre-approval online without impacting your credit score"
    ],
    "sourceUrls": [
      "https://www.pnc.com/en/personal-banking/borrowing/home-lending/mortgages.html",
      "https://www.pnc.com/en/personal-banking/borrowing/home-lending/mortgage-loans/down-payment-assistance.html"
    ],
    "rateTable": [],
    "officialUrl": "https://www.pnc.com/en/personal-banking/borrowing/home-lending/mortgages.html",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for no-PMI low down payment loans",
      "why": "PNC's Community Loan needs 3% down with no private mortgage insurance and as little as $500 of the borrower's own funds, and PNC grants of up to $5,000 can go toward points, down payment or closing costs.",
      "goodFor": "Low- to moderate-income buyers in PNC's service area, and rural or military buyers seeking USDA or VA loans with $0 down.",
      "watchOut": "Grants depend on property location and income, may be taxable, and can limit other discounts."
    }
  },
  {
    "id": "veterans-united-home-loans",
    "brand": "Veterans United",
    "institution": "Mortgage Research Center, LLC (dba Veterans United Home Loans)",
    "product": "Veterans United VA home loans",
    "type": "mortgage",
    "rate": {
      "kind": "APR",
      "value": "30-year fixed VA purchase: 6.625% rate / 7.077% APR",
      "conditions": "Rates as of Dec 31, 2026, with 1.5625 points ($4,609.38). Assumes a 720 credit score, $295,000 loan, no down payment, 30-day lock, owner-occupied primary residence, 181 days of active regular service, no service-connected disability and no prior VA loan use. APR includes the VA Funding Fee."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": "Sample rates use a $295,000 loan; jumbo is above the conforming limit",
    "loanTerms": "VA purchase (30, 20, 15-year fixed), VA jumbo, VA cash-out refinance, VA Streamline (IRRRL).",
    "originationFee": null,
    "fundingTime": null,
    "category": "va-specialist",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": "Online application and eligibility check; myVeteransUnited app to upload and sign documents and track the loan; headquartered at 1400 Forum Blvd., Columbia, MO",
    "creditRequirement": "the rate tool offers credit tiers from 620-639 up to 720+.",
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "VA loans are for eligible veterans, service members and surviving spouses. Veterans United is a private lender, not a government agency. Licensed in all 50 states.",
    "perks": [],
    "otherFees": [],
    "restrictions": [
      "First-time buyers may not qualify for jumbo products",
      "Manufactured homes are excluded from the advertised rates",
      "Not all loan types are available in every state; Alaska, California and Hawaii may be priced separately for jumbo loans"
    ],
    "highlights": [
      "States it provided more VA Purchase Loans by volume than any other lender as of Oct. 2026",
      "Publishes daily VA purchase, jumbo, cash-out and IRRRL rates with points",
      "0% down VA purchase loans with no PMI",
      "Licensed in all 50 states"
    ],
    "sourceUrls": [
      "https://www.veteransunited.com/va-loans/va-mortgage-rates/",
      "https://www.veteransunited.com/"
    ],
    "rateTable": [
      {
        "label": "30-year fixed VA purchase (1.5625 points)",
        "value": "6.625% rate / 7.077% APR"
      },
      {
        "label": "20-year fixed VA purchase (1.5625 points)",
        "value": "6.625% rate / 7.218% APR"
      },
      {
        "label": "15-year fixed VA purchase (1.5625 points)",
        "value": "5.990% rate / 6.716% APR"
      },
      {
        "label": "30-year fixed VA jumbo purchase (0.7500 points)",
        "value": "6.875% rate / 7.256% APR"
      },
      {
        "label": "30-year VA cash-out refinance (0.1250 points)",
        "value": "7.375% rate / 7.705% APR"
      },
      {
        "label": "30-year VA cash-out jumbo refinance (0.5000 points)",
        "value": "6.990% rate / 7.349% APR"
      },
      {
        "label": "30-year Streamline (IRRRL) refinance (1.8750 points)",
        "value": "6.875% rate / 7.205% APR"
      },
      {
        "label": "30-year Streamline (IRRRL) jumbo refinance (1.8750 points)",
        "value": "6.990% rate / 7.322% APR"
      }
    ],
    "officialUrl": "https://www.veteransunited.com/",
    "asOf": "2026-12-31 (checked)",
    "termsChanged": "2026-12-31T11:20:00-05:00",
    "editorial": {
      "bestFor": "Best for VA loan specialists",
      "why": "Veterans United says it provided more VA home loans by volume than any other lender as of Oct. 2026, and it publishes daily VA purchase, jumbo and refinance rates with the points behind them.",
      "goodFor": "Veterans, service members and surviving spouses who want a VA purchase loan or IRRRL from a lender focused on VA lending.",
      "watchOut": "Advertised rates assume a 720 score and include discount points."
    }
  },
  {
    "id": "penfed-mortgage",
    "brand": "PenFed",
    "institution": "Pentagon Federal Credit Union",
    "product": "PenFed mortgages",
    "type": "mortgage",
    "rate": {
      "kind": "APR",
      "value": "30-year conventional fixed: 6.750% rate / 6.952% APR",
      "conditions": "Rates are updated Monday through Friday at 10:15 a.m. ET (read 12/21/2026). Based on 1.25 discount points, purchase of an existing single-family primary residence, $400,000 loan, 75% loan-to-value, 760 credit score and DTI of 18% or less. Rates quoted require a loan origination fee of 1%, not to exceed $1,995."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": "Sample jumbo loan amount $1,009,000; no overall limits stated",
    "loanTerms": "Conventional fixed, FHA, VA, VA Streamline (IRRRL), jumbo ARM (7/6), refinance, HELOC.",
    "originationFee": "1%, not to exceed $1,995 (conventional, FHA, jumbo); $995 on VA loans; none on VA IRRRL",
    "fundingTime": null,
    "category": "credit-union",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": "Online application and loan portal; mortgage advisors by phone (800-970-7766) Mon-Fri 8 am - 8 pm ET, Sat 9 am - 5 pm ET",
    "creditRequirement": "No minimum score published; advertised rates assume a 760 credit score.",
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Credit union: the site refers to borrowers as members; VA loans require VA eligibility.",
    "perks": [
      "Very Important Buyer (VIB): use a PenFed network agent plus a PenFed mortgage and lender fees are waived (no origination, appraisal, credit report or tax service fee; no escrow waiver fee if eligible)",
      "VIB buyers can refinance within three years of closing with the same fees waived",
      "Power Buyer certification: full upfront approval and Lock While You Shop",
      "HELOC: PenFed pays most closing costs"
    ],
    "otherFees": [
      "HELOC annual fee of $99 on each account anniversary",
      "Appraisal fees average $550 to $850 when an appraisal is required"
    ],
    "restrictions": [
      "Published rates assume 760 credit score and DTI of 18% or less",
      "VIB benefits require using a PenFed network real estate agent",
      "HELOC borrowers pay city, county or state taxes in FL, LA, MD, MN, NY, TN and VA"
    ],
    "highlights": [
      "Origination fee capped: 1% not to exceed $1,995 (flat $995 on VA; none on VA IRRRL)",
      "Publishes conventional, FHA, VA and jumbo ARM rates with full assumptions",
      "As little as 3% down for first-time buyers, 0% with a VA loan",
      "Lender fees waived through the Very Important Buyer program"
    ],
    "sourceUrls": [
      "https://www.penfed.org/mortgage/mortgage-rates",
      "https://www.penfed.org/mortgage"
    ],
    "rateTable": [
      {
        "label": "Conventional 30-year fixed (1.25 points, $400,000, 75% LTV)",
        "value": "6.750% rate / 6.952% APR"
      },
      {
        "label": "FHA 30-year fixed (1.25 points, $400,000, 96.5% LTV)",
        "value": "6.250% rate / 7.172% APR"
      },
      {
        "label": "VA 30-year fixed (1.375 points, $450,000, 95% LTV)",
        "value": "6.250% rate / 6.573% APR"
      },
      {
        "label": "Jumbo ARM (1.375 points, $1,009,000, 70% LTV)",
        "value": "5.750% rate / 6.394% APR"
      },
      {
        "label": "VA Streamline refinance (IRRRL), 30-year (1.0 point, $450,000, 95% LTV)",
        "value": "7.000% rate / 7.176% APR"
      },
      {
        "label": "HELOC (variable; Prime 7.250% as of December 11, 2026)",
        "value": "7.00% APR"
      }
    ],
    "officialUrl": "https://www.penfed.org/mortgage",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for capped origination fees",
      "why": "PenFed states its quoted rates require an origination fee of 1%, not to exceed $1,995, or a flat $995 on VA loans, and it waives lender fees for buyers who use its network agent program.",
      "goodFor": "Credit union members with strong credit who want conventional, FHA, VA or jumbo ARM financing with a clear fee cap.",
      "watchOut": "Published rates assume a 760 score, DTI of 18% or less and 1.0 to 1.25 discount points. The fee waivers require a PenFed network agent, and the only jumbo rate shown is an adjustable-rate loan."
    }
  },
  {
    "id": "loandepot-home-loans",
    "brand": "loanDepot",
    "institution": "loanDepot.com, LLC",
    "product": "loanDepot home loans",
    "type": "mortgage",
    "rate": {
      "kind": "APR",
      "value": "Personalized quotes only",
      "conditions": null
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": "Conventional fixed (10, 15, 20, 30-year) and ARMs, FHA (3.5% down), VA (0% down), jumbo (10% - 20% down), renovation loans, rate-and-term and cash-out refinance, HELOC, home equity loan.",
    "originationFee": null,
    "fundingTime": null,
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": "Online application; licensed lending officers by phone ((888) 337-6888); branch locator on the site",
    "creditRequirement": "No minimum stated; loanDepot says requirements vary by loan program and borrower profile.",
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Licensed in all 50 states plus the District of Columbia (NMLS #174457). VA loans for eligible service members, veterans and surviving spouses.",
    "perks": [
      "Lifetime Guarantee: no lender fee on a future refinance of a loanDepot loan on the same property, using a Lifetime Guarantee certificate (not redeemable within 12 months of issue; not transferable)"
    ],
    "otherFees": [],
    "restrictions": [
      "Lifetime Guarantee excludes purchases, home equity loans and renovation loans",
      "Home equity loan (HELoan) is not available in all states"
    ],
    "highlights": [
      "Licensed in all 50 states and DC",
      "Conventional from 5% down, FHA 3.5%, VA 0%, jumbo 10% - 20%",
      "Offers renovation loans, HELOCs and home equity loans",
      "Lifetime Guarantee waives lender fees on a future refinance"
    ],
    "sourceUrls": [
      "https://www.loandepot.com/home-loans/",
      "https://www.loandepot.com/licensing/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.loandepot.com/home-loans/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for repeat refinancers",
      "why": "loanDepot's Lifetime Guarantee removes the lender fee on a future refinance of a loanDepot loan on the same property, and the company is licensed in all 50 states and DC.",
      "goodFor": "Borrowers nationwide who expect to refinance later, or who want renovation or home equity options from the same lender.",
      "watchOut": "loanDepot publishes no sample rates, so you need a personal quote; its disclosures say APR may include up to 3 points. The Lifetime Guarantee cannot be used within 12 months and excludes purchases."
    }
  },
  {
    "id": "better-mortgage",
    "brand": "Better",
    "institution": "Better Mortgage Corporation",
    "product": "Better Mortgage home loans",
    "type": "mortgage",
    "rate": {
      "kind": "APR",
      "value": "30-year fixed: 6.750% rate / 7.042% APR",
      "conditions": "Estimated rate current as of Dec 30, 2026 with 2.47 points ($8,632), shown for ZIP code 50307. Assumes closing costs paid out of pocket, debt-to-income below 35%, single-family primary residence, 20% down payment and a credit score of 760 or higher. Subject to lender approval and not guaranteed."
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": null,
    "loanTerms": "Conventional fixed (30, 20, 15, 10-year), ARMs (10/6m, 7/6m, 5/6m), FHA, VA, cash-out refinance, HELOC, home equity loans.",
    "originationFee": null,
    "fundingTime": null,
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": "Online only; personalized quote in as little as 3 minutes with no impact to your credit score; phone 415-523-8837",
    "creditRequirement": "published rates assume a credit score of 760 or higher.",
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Products not available in all states. VA loans require VA eligibility.",
    "perks": [
      "Rate match offer: \"Have another rate? Let us match it\""
    ],
    "otherFees": [],
    "restrictions": [
      "Published rates include about 2 to 2.5 discount points",
      "Products are not available in all states",
      "USDA purchase loans are not listed"
    ],
    "highlights": [
      "Publishes rates, APRs and point costs for fixed, FHA and ARM loans",
      "Quote in as little as 3 minutes with no credit impact",
      "Offers HELOCs, home equity loans and cash-out refinance",
      "Also offers VA loans"
    ],
    "sourceUrls": [
      "https://better.com/mortgage-rates",
      "https://better.com/",
      "https://better.com/faq"
    ],
    "rateTable": [
      {
        "label": "30-year fixed (2.47 points, $8,632)",
        "value": "6.750% rate / 7.042% APR"
      },
      {
        "label": "30-year fixed FHA (2.11 points, $7,379)",
        "value": "6.375% rate / 7.424% APR"
      },
      {
        "label": "20-year fixed (2.18 points, $7,615)",
        "value": "6.500% rate / 6.840% APR"
      },
      {
        "label": "15-year fixed (2.02 points, $7,062)",
        "value": "6.125% rate / 6.520% APR"
      },
      {
        "label": "10-year fixed (2.25 points, $7,865)",
        "value": "6.000% rate / 6.609% APR"
      },
      {
        "label": "10/6m ARM (2.23 points, $7,808)",
        "value": "6.625% rate / 6.974% APR"
      },
      {
        "label": "7/6m ARM (2.06 points, $7,224)",
        "value": "6.500% rate / 6.927% APR"
      },
      {
        "label": "5/6m ARM (2.06 points, $7,214)",
        "value": "6.375% rate / 6.921% APR"
      }
    ],
    "officialUrl": "https://better.com/mortgage-rates",
    "asOf": "2026-12-30 (checked)",
    "termsChanged": "2026-12-30T17:20:00-05:00",
    "editorial": {
      "bestFor": "Best for fast online rate quotes",
      "why": "Better shows rates, APRs and the dollar cost of points for eight loan types and offers a personalized quote in as little as 3 minutes with no impact to your credit score.",
      "goodFor": "Buyers comfortable with an online-only lender who have strong credit and a 20% down payment.",
      "watchOut": "The published rates assume a 760+ score, 20% down and roughly 2 to 2.4 points paid at closing. Products are not available in all states, and the rate-match terms are not spelled out."
    }
  },
  {
    "id": "discover-personal-loan",
    "brand": "Discover",
    "institution": "Discover Bank",
    "product": "Discover Personal Loan",
    "type": "personal-loan",
    "rate": {
      "kind": "APR",
      "value": "6.99% - 24.99% APR",
      "conditions": "Range as shown in Discover's on-page comparison table; APR based on creditworthiness"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": "$2,500 - $40,000",
    "loanTerms": "36, 48, 60, 72 or 84 months",
    "originationFee": "None (\"no fees of any kind\")",
    "fundingTime": "Funds can be sent as early as the next business day after acceptance",
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Minimum individual or household annual income of $25,000; over 18; valid US SSN; physical address and active email. Approval depends on income, debt-to-income ratio and credit history.",
    "perks": [],
    "otherFees": [
      "No prepayment penalty"
    ],
    "restrictions": [
      "State restrictions may apply",
      "Funds sent only to checking or savings accounts"
    ],
    "highlights": [
      "No origination fee",
      "Check your rate without impact to credit score (hard inquiry on application)",
      "Terms up to 84 months"
    ],
    "sourceUrls": [
      "https://www.discover.com/personal-loans/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.discover.com/personal-loans/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for no-fee loans up to $40,000",
      "why": "Discover advertises no fees of any kind, terms from 36 to 84 months and funds as early as the next business day after acceptance.",
      "goodFor": "Borrowers with household income of at least $25,000 who want a loan without an origination fee.",
      "watchOut": "The maximum loan is $40,000 and the minimum is $2,500. State restrictions may apply, and applying triggers a hard credit inquiry."
    }
  },
  {
    "id": "upgrade-personal-loan",
    "brand": "Upgrade",
    "institution": "Upgrade, Inc. (loans made by Cross River Bank)",
    "product": "Upgrade Personal Loan",
    "type": "personal-loan",
    "rate": {
      "kind": "APR",
      "value": "7.74% - 35.99% APR",
      "conditions": "Lowest rates require Autopay and paying off a portion of existing debt directly; for certain discounts, collateral may be required"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": "$1,000 - $75,000",
    "loanTerms": "24 - 84 months",
    "originationFee": "1.85% - 9.99%, deducted from the loan proceeds",
    "fundingTime": "Within 1 business day of clearing verifications; may take up to 2 weeks if sent directly to third-party creditors",
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "U.S. citizens, permanent residents, or those living in the U.S. on a valid visa; at least 18 (older in some states); verifiable bank account and email address. Eligibility based on credit score, credit usage and payment history.",
    "perks": [
      "Lower rates for setting up autopay",
      "Lower rates for using the loan to pay existing debt directly",
      "Optional collateral (car or home fixtures) may qualify for certain discounts"
    ],
    "otherFees": [
      "No prepayment fees",
      "Late payment or other fees as noted in the Borrower Agreement"
    ],
    "restrictions": [
      "Certain loan offers may not be available in all states",
      "Joint applications may not be available for all personal loan offers"
    ],
    "highlights": [
      "Loans from $1,000",
      "Terms up to 84 months",
      "Checking your rate is a soft inquiry that won't impact your credit score",
      "No prepayment fees"
    ],
    "sourceUrls": [
      "https://www.upgrade.com/personal-loans/",
      "https://www.upgrade.com/bank-partners/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.upgrade.com/personal-loans/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for small loans with long terms",
      "why": "Upgrade lends from $1,000 to $75,000 with terms from 24 to 84 months and can fund within one business day of clearing verifications.",
      "goodFor": "Borrowers who want a small loan amount or plan to pay creditors directly to get a lower rate.",
      "watchOut": "Every loan carries a 1.85% to 9.99% origination fee deducted from the proceeds, and APRs run as high as 35.99%. The lowest rates require autopay and direct debt payoff."
    }
  },
  {
    "id": "best-egg-personal-loan",
    "brand": "Best Egg",
    "institution": "Best Egg (loans made by Cross River Bank or Column N.A.)",
    "product": "Best Egg Personal Loan",
    "type": "personal-loan",
    "rate": {
      "kind": "APR",
      "value": "7.99% - 35.99% APR",
      "conditions": "APR reflects both the interest rate and an origination fee of 0.99% - 9.99%; depends on credit score, income, debt obligations, loan amount and credit history. Example: a 3-year $10,000 loan at 7.99% APR has 36 monthly payments of $307.08"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": "$2,000 - $50,000",
    "loanTerms": "36 - 60 months",
    "originationFee": "0.99% - 9.99% of the loan amount, deducted from proceeds; at least 4.99% on terms of 4 years or longer",
    "fundingTime": "After successful verification, money can be deposited within 1-3 business days",
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [],
    "otherFees": [
      "No prepayment fees or penalties"
    ],
    "restrictions": [
      "Not available in Iowa, Nebraska, Nevada, Vermont, West Virginia, the District of Columbia or U.S. Territories",
      "Minimum loan amount: Massachusetts $6,500; Ohio $5,001; Georgia $3,001",
      "Only two active Best Egg loans at a time; total Best Egg loan balances cannot exceed $100,000"
    ],
    "highlights": [
      "Checking your rate won't impact your credit score",
      "No prepayment penalty",
      "Loans from $2,000 to $50,000"
    ],
    "sourceUrls": [
      "https://www.bestegg.com/personal-loans/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.bestegg.com/personal-loans/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for mid-size loans from an online lender",
      "why": "Best Egg offers $2,000 to $50,000 with APRs starting at 7.99%, a rate check that does not affect credit scores and no prepayment penalty.",
      "goodFor": "Borrowers comfortable with a three-to-five-year term who live in a state Best Egg serves.",
      "watchOut": "An origination fee of 0.99% to 9.99% is deducted from the proceeds, and it is at least 4.99% on terms of four years or longer. Not available in IA, NE, NV, VT, WV or DC."
    }
  },
  {
    "id": "wells-fargo-personal-loan",
    "brand": "Wells Fargo",
    "institution": "Wells Fargo Bank, N.A.",
    "product": "Wells Fargo Personal Loan",
    "type": "personal-loan",
    "rate": {
      "kind": "APR",
      "value": "6.74% - 25.74% APR",
      "conditions": "Lowest APR is for a loan of at least $10,000 with a 3-year term and includes a 0.25% relationship discount with automatic payments from a Wells Fargo deposit account; based on amount, term and creditworthiness"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": "$3,000 - $100,000",
    "loanTerms": "12 - 84 months",
    "originationFee": "None (no origination fee, no closing fee)",
    "fundingTime": "On average, 97% of customers received their funds the day they signed for their personal loan",
    "category": "bank",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Existing Wells Fargo customers only; must have been a Wells Fargo customer for at least 12 months and meet other applicant requirements.",
    "perks": [
      "0.25% relationship discount with a qualifying Wells Fargo consumer checking account and automatic payments from a Wells Fargo deposit account (one relationship discount per application)"
    ],
    "otherFees": [
      "No prepayment penalty",
      "Late fees may be assessed"
    ],
    "restrictions": [
      "Only offered to existing Wells Fargo customers",
      "If automatic payments are canceled, the interest rate and monthly payment may increase"
    ],
    "highlights": [
      "Loans up to $100,000",
      "No origination fee, closing fee or prepayment penalty",
      "Checking loan options does not affect credit score",
      "Same-day funding for most customers"
    ],
    "sourceUrls": [
      "https://www.wellsfargo.com/personal-loans/",
      "https://www.wellsfargo.com/personal-loans/rates/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.wellsfargo.com/personal-loans/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for existing Wells Fargo customers",
      "why": "Wells Fargo lends $3,000 to $100,000 with no origination fee, terms from 12 to 84 months, and most customers funded the day they sign.",
      "goodFor": "Customers who have banked with Wells Fargo for at least 12 months and need a large loan.",
      "watchOut": "Only existing Wells Fargo customers can apply. The lowest rates include a 0.25% relationship discount that requires a qualifying checking account and automatic payments; canceling autopay may raise the rate."
    }
  },
  {
    "id": "citi-personal-loan",
    "brand": "Citi",
    "institution": "Citibank, N.A.",
    "product": "Citi Personal Loan",
    "type": "personal-loan",
    "rate": {
      "kind": "APR",
      "value": "10.24% - 17.49% APR",
      "conditions": "Rates as of 12-02-2026; the lowest APR assumes excellent credit, a 36- or 48-month term and a 0.25% autopay discount. Your APR also depends on an optional origination fee deducted from the loan proceeds. If you are in default, your APR may increase by 2.00%"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": "$2,000 - $30,000; up to $50,000 exclusively for customers holding Citi credit cards or eligible Citi checking and savings accounts",
    "loanTerms": "12 - 60 months",
    "originationFee": "Optional origination fee, deducted from loan proceeds",
    "fundingTime": "Same business day into an existing Citibank account; up to 2 business days to an external account; checks by mail generally within 5 business days",
    "category": "bank",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "New and existing customers who meet credit and income requirements; at least 18 (21 in Puerto Rico). Co-applicants are not permitted. Existing Citi credit card customers with less than 12 months as a Citi customer and no Citi deposit account are not eligible.",
    "perks": [
      "0.25% APR discount for enrolling in automatic payments at loan origination",
      "Citi banking Relationship Tier customers may be eligible for a discount (only the highest applicable discount applies)"
    ],
    "otherFees": [
      "Optional origination fee, deducted from the loan proceeds; options with $0 fees are available",
      "No late fees",
      "No prepayment penalty"
    ],
    "restrictions": [
      "Co-applicants not permitted",
      "Loan amounts above $30,000 limited to customers holding Citi credit cards or eligible Citi checking and savings accounts",
      "Citi credit card customers with less than 12 months as a Citi customer and no Citi deposit account are not eligible"
    ],
    "highlights": [
      "Options with $0 fees available; no late fees or prepayment penalties",
      "Rate check uses a soft credit inquiry",
      "Same-business-day funding to a Citibank account",
      "Maximum APR of 17.49%"
    ],
    "sourceUrls": [
      "https://www.citi.com/personal-loans"
    ],
    "rateTable": [],
    "officialUrl": "https://www.citi.com/personal-loans",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for low late-fee risk from a big bank",
      "why": "Citi charges no late fees and no prepayment penalty, offers loan options with $0 fees, and its published APR range tops out at 17.49%.",
      "goodFor": "Borrowers who need $2,000 to $30,000 and want predictable costs, especially existing Citi customers.",
      "watchOut": "Some offers carry an optional origination fee that is deducted from the proceeds and raises the APR. Loans above $30,000 are limited to existing Citi customers, co-applicants are not allowed, and the APR may increase by 2.00% if you default."
    }
  },
  {
    "id": "us-bank-personal-loan",
    "brand": "U.S. Bank",
    "institution": "U.S. Bank National Association",
    "product": "U.S. Bank Personal Loan",
    "type": "personal-loan",
    "rate": {
      "kind": "APR",
      "value": "9.24% - 24.99% APR",
      "conditions": "As of November 9, 2026; varies by credit score, loan amount, purpose, term and automatic payment selection. Lowest APR requires a credit score of 800 or greater and includes a discount for automatic payments from a U.S. Bank personal checking or savings account"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": "$1,000 - $50,000 for current U.S. Bank clients; up to $25,000 for non-clients",
    "loanTerms": "12 - 84 months (up to 60 months for non-clients)",
    "originationFee": "None",
    "fundingTime": "Within one to four business days of loan closing, or same-day if eligible (note signed by 9 p.m. ET on a business day; not guaranteed)",
    "category": "bank",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": null,
    "creditRequirement": "No minimum stated; lowest APR tier requires a credit score of 800 or greater",
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Open to clients and non-clients; applicants provide Social Security number, home address and employment information. Joint applicants allowed.",
    "perks": [
      "Rate discount for automatic payments from a U.S. Bank personal checking or savings account (not required for approval)"
    ],
    "otherFees": [
      "No prepayment penalty"
    ],
    "restrictions": [
      "Not all loan programs are available in all states",
      "Non-clients limited to $25,000 and 60 months"
    ],
    "highlights": [
      "No origination fees",
      "Rate check uses a soft credit check",
      "Same-day funding possible",
      "Open to non-customers"
    ],
    "sourceUrls": [
      "https://www.usbank.com/loans-credit-lines/personal-loans-and-lines-of-credit/personal-loan.html"
    ],
    "rateTable": [],
    "officialUrl": "https://www.usbank.com/loans-credit-lines/personal-loans-and-lines-of-credit/personal-loan.html",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best bank loan open to non-customers",
      "why": "U.S. Bank charges no origination fee, lends from $1,000, and accepts applicants who are not current clients, with same-day funding possible.",
      "goodFor": "Borrowers who want a bank loan, particularly U.S. Bank clients who can borrow up to $50,000 for up to 84 months.",
      "watchOut": "Non-clients are capped at $25,000 and 60 months. The lowest APR requires a credit score of 800 or greater plus automatic payments from a U.S. Bank account."
    }
  },
  {
    "id": "navy-federal-personal-loan",
    "brand": "Navy Federal",
    "institution": "Navy Federal Credit Union",
    "product": "Navy Federal Personal Expense Loan",
    "type": "personal-loan",
    "rate": {
      "kind": "APR",
      "value": "8.74% - 18.00% APR",
      "conditions": "Rates are subject to change and based on creditworthiness; range depends on term"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": "$250 - $150,000 (Personal Expense and Home Improvement; loans over $50,000 require a qualified co-applicant); $250 - $50,000 for Debt Consolidation",
    "loanTerms": "Up to 60 months; 61 - 180 months for Home Improvement loans only ($25,000 minimum for 61-84 months, $30,000 minimum for 85-180 months)",
    "originationFee": "None (no application or origination fees)",
    "fundingTime": "Funds deposited in as little as 24 hours; same-day funding available",
    "category": "credit-union",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Must be at least 18 and a Navy Federal member. Membership is open to the armed forces, the DoD, veterans and their families.",
    "perks": [],
    "otherFees": [
      "No prepayment penalty",
      "A late payment fee is charged for missed payments"
    ],
    "restrictions": [
      "Navy Federal membership required",
      "Loans above $50,000 require a qualified co-applicant"
    ],
    "highlights": [
      "Loans from $250",
      "No application or origination fees",
      "Maximum APR of 18.00%",
      "Same-day funding available"
    ],
    "sourceUrls": [
      "https://www.navyfederal.org/loans-cards/personal-loans.html"
    ],
    "rateTable": [
      {
        "label": "Up to 36 months",
        "value": "8.74% - 18.00% APR"
      },
      {
        "label": "37 to 60 months",
        "value": "10.69% - 18.00% APR"
      },
      {
        "label": "61 to 180 months (Home Improvement only)",
        "value": "13.29% - 18.00% APR"
      }
    ],
    "officialUrl": "https://www.navyfederal.org/loans-cards/personal-loans.html",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for military members and small loans",
      "why": "Navy Federal lends as little as $250 with no application or origination fees, a maximum APR of 18.00% and funding in as little as 24 hours.",
      "goodFor": "Service members, veterans, DoD personnel and their families who are, or can become, Navy Federal members.",
      "watchOut": "Membership is required. Terms beyond 60 months are for home improvement loans only, and loans above $50,000 require a qualified co-applicant. A late fee applies."
    }
  },
  {
    "id": "prosper-personal-loan",
    "brand": "Prosper",
    "institution": "Prosper Funding LLC (all personal loans made by WebBank)",
    "product": "Prosper Personal Loan",
    "type": "personal-loan",
    "rate": {
      "kind": "APR",
      "value": "8.99% - 35.99% APR",
      "conditions": "Average APR for 3-year loans funded January 1 - March 31, 2026 was 24.19%"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": "$2,000 - $50,000",
    "loanTerms": "2 - 6 years",
    "originationFee": "1% - 9.99%",
    "fundingTime": "You may receive funds one business day following acceptance of the loan offer, depending on your bank's processing speed",
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": null,
    "creditRequirement": "Credit score of 600 or higher",
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "Credit score of 600 or higher; co-applicants accepted.",
    "perks": [],
    "otherFees": [
      "No prepayment penalty",
      "Late fee may apply"
    ],
    "restrictions": [],
    "highlights": [
      "Minimum credit score of 600 stated",
      "Co-applicants allowed",
      "Checking your rate won't affect your credit score",
      "Funds as soon as one business day"
    ],
    "sourceUrls": [
      "https://www.prosper.com/personal-loans"
    ],
    "rateTable": [],
    "officialUrl": "https://www.prosper.com/personal-loans",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for fair credit with a co-applicant",
      "why": "Prosper states a minimum credit score of 600, accepts co-applicants, and can deliver funds one business day after an offer is accepted.",
      "goodFor": "Borrowers with credit scores around 600 or higher who may benefit from applying with another person.",
      "watchOut": "An origination fee of 1% to 9.99% applies and APRs reach 35.99%. Prosper reports an average APR of 24.19% on three-year loans funded in early 2026."
    }
  },
  {
    "id": "truist-personal-loan",
    "brand": "Truist",
    "institution": "Truist Bank",
    "product": "Truist Unsecured Personal Loan",
    "type": "personal-loan",
    "rate": {
      "kind": "APR",
      "value": "10.34% - 18.74% APR",
      "conditions": "Excellent credit and a term of up to three years required to qualify for lowest rates"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": "$3,500 - $50,000 (minimum may vary in some states)",
    "loanTerms": null,
    "originationFee": null,
    "fundingTime": "Most unsecured loans are funded the same business day",
    "category": "bank",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": null,
    "creditRequirement": "Excellent credit required for lowest rates",
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "At least 18 and meeting applicable credit requirements; joint applicants reviewed equally.",
    "perks": [
      "Rate Beat Program: a rate 0.10 percentage points lower than a competing lender's unsecured loan offer, with conditions"
    ],
    "otherFees": [
      "No penalty for partial or total repayment",
      "Florida documentary stamp tax (slightly more than .0035 times the loan amount) added to the loan amount"
    ],
    "restrictions": [
      "Proceeds cannot be used for business purposes, to consolidate student loan debt, or to purchase securities",
      "Minimum loan amounts may vary by state"
    ],
    "highlights": [
      "Same-business-day funding for most unsecured loans",
      "No prepayment penalty",
      "Rate Beat Program",
      "Maximum APR of 18.74%"
    ],
    "sourceUrls": [
      "https://www.truist.com/loans/personal-loans/unsecured-personal-loans"
    ],
    "rateTable": [],
    "officialUrl": "https://www.truist.com/loans/personal-loans/unsecured-personal-loans",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for fast funding from a bank",
      "why": "Truist says most unsecured loans are funded the same business day, with fixed APRs from 10.34% to 18.74% and no penalty for early repayment.",
      "goodFor": "Borrowers with strong credit who want $3,500 to $50,000 from a traditional bank.",
      "watchOut": "Excellent credit and a term of up to three years are required for the lowest rates. Proceeds cannot be used for business purposes, student loan consolidation or buying securities."
    }
  },
  {
    "id": "avant-personal-loan",
    "brand": "Avant",
    "institution": "Avant, LLC (not the lender; Avant branded credit products are issued by WebBank)",
    "product": "Avant Personal Loan",
    "type": "personal-loan",
    "rate": {
      "kind": "APR",
      "value": "9.95% - 35.99% APR",
      "conditions": "Approval and loan terms vary based on credit determination and state law"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": "$2,000 - $35,000 (minimum amounts vary by state)",
    "loanTerms": "24 - 60 months",
    "originationFee": "Administration fee up to 9.99%, deducted from loan proceeds",
    "fundingTime": "Funds generally sent by ACH for next-business-day delivery if approved by 4:30pm CT, Monday through Friday",
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": null,
    "perks": [],
    "otherFees": [],
    "restrictions": [
      "Minimum loan amounts vary by state",
      "Not available in every state"
    ],
    "highlights": [
      "Next-business-day funding",
      "Checking loan options does not impact credit score",
      "Loans from $2,000"
    ],
    "sourceUrls": [
      "https://www.avant.com/personal-loans/"
    ],
    "rateTable": [],
    "officialUrl": "https://www.avant.com/personal-loans/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": null,
    "editorial": {
      "bestFor": "Best for next-day funding on smaller loans",
      "why": "Avant lends $2,000 to $35,000 over 24 to 60 months and generally sends funds for next-business-day delivery when approved by 4:30pm CT on weekdays.",
      "goodFor": "Borrowers who need a modest loan amount quickly and can accept a higher APR range.",
      "watchOut": "An administration fee of up to 9.99% is deducted from the proceeds but still accrues interest as principal. APRs reach 35.99%, and the maximum loan is $35,000."
    }
  },
  {
    "id": "happy-money-personal-loan",
    "brand": "Happy Money",
    "institution": "Happy Money, Inc. (loans originated by its Lending Partners)",
    "product": "Happy Money Personal Loan",
    "type": "personal-loan",
    "rate": {
      "kind": "APR",
      "value": "8.95% - 35.99% APR",
      "conditions": "Rates accurate as of December 7, 2026 and assume Autopay; without Autopay the rate and APR will be higher. The minimum rate for loan amounts above $15,000 is 8.89% APR. The minimum loan amount and APR may vary by state"
    },
    "earlyWithdrawalPenalty": null,
    "loanAmount": "$5,000 - $50,000",
    "loanTerms": "2 - 7 years",
    "originationFee": "2% - 12% of the loan amount, deducted from proceeds; based on loan amount, term and credit profile",
    "fundingTime": null,
    "category": "online",
    "introApr": null,
    "balanceTransferFee": null,
    "annualFee": null,
    "monthlyFee": null,
    "monthlyFeeWaiver": null,
    "minimumDeposit": null,
    "minimumBalanceForRate": null,
    "overdraft": null,
    "foreignTransactionFee": null,
    "insurance": null,
    "access": null,
    "creditRequirement": null,
    "rewards": null,
    "welcomeBonus": null,
    "graduation": null,
    "reportsToBureaus": null,
    "eligibility": "At least 18 years old with a valid Social Security number and a valid checking account; subject to credit review and approval.",
    "perks": [
      "Lower rate with Autopay"
    ],
    "otherFees": [
      "No application fee",
      "No prepayment or extra-payment fees",
      "Lenders may charge late, bounced check, failed ACH or other fees"
    ],
    "restrictions": [
      "Loans are not offered in Iowa",
      "Proceeds only for personal, family, or household purposes"
    ],
    "highlights": [
      "Checking your rate generates a soft inquiry visible only to you",
      "No prepayment fees",
      "Terms from 2 to 7 years"
    ],
    "sourceUrls": [
      "https://happymoney.com/",
      "https://happymoney.com/rates-and-terms"
    ],
    "rateTable": [],
    "officialUrl": "https://happymoney.com/",
    "asOf": "2026-12-21 (checked)",
    "termsChanged": "2026-12-21",
    "editorial": {
      "bestFor": "Best for paying off credit card debt",
      "why": "Happy Money markets its loan for paying off credit cards, with $5,000 to $50,000, terms of two to seven years and no prepayment fees.",
      "goodFor": "Borrowers consolidating at least $5,000 of card balances who will enroll in autopay.",
      "watchOut": "An origination fee of 2% to 12% is deducted from the proceeds. Rates assume Autopay, and loans are not offered in Iowa."
    }
  }
];

export const productById = (id: string) => products.find((p) => p.id === id);
