/**
 * Authoritative external sources, checked by hand (each URL loaded and its title
 * confirmed on 2026-11-26). Only add URLs you have opened yourself: a broken or
 * wrong citation hurts more than no citation.
 */
import type { CategoryId } from "@/data/calculators";

export type Source = { label: string; href: string };

const CFPB = "https://www.consumerfinance.gov";

export const SOURCES = {
  cfpbAprVsRate: {
    label: "CFPB — What is the difference between a mortgage interest rate and an APR?",
    href: `${CFPB}/ask-cfpb/what-is-the-difference-between-a-mortgage-interest-rate-and-an-apr-en-135/`,
  },
  cfpbLoanApr: {
    label: "CFPB — What is the difference between a loan interest rate and the APR?",
    href: `${CFPB}/ask-cfpb/what-is-the-difference-between-a-loan-interest-rate-and-the-apr-en-733/`,
  },
  cfpbChex: {
    label: "CFPB — Chex Systems and checking account reports",
    href: `${CFPB}/consumer-tools/credit-reports-and-scores/consumer-reporting-companies/companies-list/chex-systems/`,
  },
  ftcGetOutOfDebt: { label: "FTC — How to get out of debt", href: "https://consumer.ftc.gov/articles/how-get-out-debt" },
  ftcDebtReliefScams: {
    label: "FTC — Debt relief and credit repair scams",
    href: "https://www.ftc.gov/news-events/topics/consumer-finance/debt-relief-credit-repair-scams",
  },
  ftcFreeReports: { label: "FTC — Free credit reports", href: "https://consumer.ftc.gov/articles/free-credit-reports" },
  ftcCarFinancing: { label: "FTC — Financing or leasing a car", href: "https://consumer.ftc.gov/articles/financing-or-leasing-car" },
  // hud.gov answers automated requests with a Cloudflare challenge; this URL and its title
  // were confirmed from the search index instead of a direct page load.
  hudHandbook: {
    label: "HUD — Single Family Housing Policy Handbook 4000.1 (FHA)",
    href: "https://www.hud.gov/hud-partners/single-family-handbook-4000-1",
  },
  vaEligibility: { label: "VA — Eligibility for VA home loan programs", href: "https://www.va.gov/housing-assistance/home-loans/eligibility/" },
  sipc: { label: "SIPC — What SIPC protects", href: "https://www.sipc.org/for-investors/what-sipc-protects" },
  myFicoInquiries: {
    label: "myFICO — Do credit inquiries lower your FICO score?",
    href: "https://www.myfico.com/credit-education/credit-reports/does-checking-credit-score-lower-it",
  },
  regZ: { label: "CFPB — Regulation Z (Truth in Lending), 12 CFR 1026", href: `${CFPB}/rules-policy/regulations/1026/` },
  regZ4: { label: "CFPB — 12 CFR 1026.4: finance charge", href: `${CFPB}/rules-policy/regulations/1026/4/` },
  regZ22: {
    label: "CFPB — 12 CFR 1026.22: determination of annual percentage rate",
    href: `${CFPB}/rules-policy/regulations/1026/22/`,
  },
  regZAppJ: { label: "CFPB — Regulation Z Appendix J: APR calculation", href: `${CFPB}/rules-policy/regulations/1026/j/` },
  regZ55: {
    label: "CFPB — 12 CFR 1026.55: limits on raising card APRs and promotional rates",
    href: `${CFPB}/rules-policy/regulations/1026/55/`,
  },
  regDD: { label: "CFPB — Regulation DD (Truth in Savings) and APY", href: `${CFPB}/rules-policy/regulations/1030/a/` },
  qmRule: { label: "CFPB — 12 CFR 1026.43: ability to repay and qualified mortgages", href: `${CFPB}/rules-policy/regulations/1026/43/` },
  fannieAppraisalQuality: {
    label: "Fannie Mae Selling Guide — B4-1.3-12, Appraisal Quality Matters (reconsideration of value)",
    href: "https://selling-guide.fanniemae.com/sel/b4-1.3-12/appraisal-quality-matters",
  },
  regBAppraisalCopies: {
    label: "Cornell Law School — 12 CFR 1002.14: copies of appraisals and other valuations",
    href: "https://www.law.cornell.edu/cfr/text/12/1002.14",
  },
  cfpbDti: { label: "CFPB — What is a debt-to-income ratio?", href: `${CFPB}/ask-cfpb/what-is-a-debt-to-income-ratio-en-1791/` },
  cfpbPmi: {
    label: "CFPB — When can I remove private mortgage insurance (PMI)?",
    href: `${CFPB}/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/`,
  },
  cfpbPrepay: { label: "CFPB — What is a prepayment penalty?", href: `${CFPB}/ask-cfpb/what-is-a-prepayment-penalty-en-1957/` },
  cfpbHome: { label: "CFPB — Buying a house: tools and resources", href: `${CFPB}/owning-a-home/` },
  cfpbLoanEstimate: { label: "CFPB — Loan Estimate explainer", href: `${CFPB}/owning-a-home/loan-estimate/` },
  cfpbAuto: { label: "CFPB — Auto loans", href: `${CFPB}/consumer-tools/auto-loans/` },
  cfpbCards: { label: "CFPB — Credit cards", href: `${CFPB}/consumer-tools/credit-cards/` },
  cfpbConsolidate: {
    label: "CFPB — What do I need to know about consolidating my credit card debt?",
    href: `${CFPB}/ask-cfpb/what-do-i-need-to-know-if-im-thinking-about-consolidating-my-credit-card-debt-en-1861/`,
  },
  cfpbDebtCollection: { label: "CFPB — Debt collection", href: `${CFPB}/consumer-tools/debt-collection/` },
  cfpbCredit: { label: "CFPB — Credit reports and scores", href: `${CFPB}/consumer-tools/credit-reports-and-scores/` },
  cfpbBank: { label: "CFPB — Bank accounts", href: `${CFPB}/consumer-tools/bank-accounts/` },
  cfpbStudent: { label: "CFPB — Student loans", href: `${CFPB}/consumer-tools/student-loans/` },
  annualCreditReport: { label: "AnnualCreditReport.com — free credit reports", href: "https://www.annualcreditreport.com/index.action" },
  fedG19: { label: "Federal Reserve — G.19 Consumer Credit (loan and card rates)", href: "https://www.federalreserve.gov/releases/g19/current/default.htm" },
  freddiePmms: { label: "Freddie Mac — Primary Mortgage Market Survey", href: "https://www.freddiemac.com/pmms" },
  freddieMyHome: { label: "Freddie Mac — My Home: buying, owning and refinancing", href: "https://myhome.freddiemac.com/" },
  fannieDti: {
    label: "Fannie Mae Selling Guide — B3-6-02, Debt-to-Income Ratios",
    href: "https://selling-guide.fanniemae.com/sel/b3-6-02/debt-income-ratios",
  },
  vaHomeLoans: { label: "U.S. Department of Veterans Affairs — VA home loans", href: "https://www.va.gov/housing-assistance/home-loans/" },
  vaFundingFee: {
    label: "VA — Funding fee and closing costs",
    href: "https://www.va.gov/housing-assistance/home-loans/funding-fee-and-closing-costs/",
  },
  usdaGuaranteed: {
    label: "USDA Rural Development — Single Family Housing Guaranteed Loan Program",
    href: "https://www.rd.usda.gov/programs-services/single-family-housing-programs/single-family-housing-guaranteed-loan-program",
  },
  sbaLoans: { label: "U.S. Small Business Administration — Loans", href: "https://www.sba.gov/loans/" },
  irsPub936: { label: "IRS Publication 936 — Home Mortgage Interest Deduction", href: "https://www.irs.gov/publications/p936" },
  irsCarInterest: { label: "IRS — Deduction for car loan interest", href: "https://www.irs.gov/newsroom/treasury-irs-provide-guidance-on-the-new-deduction-for-car-loan-interest-under-the-one-big-beautiful-bill" },
  irsTopic403: { label: "IRS Topic No. 403 — Interest received", href: "https://www.irs.gov/taxtopics/tc403" },
  fdicInsurance: { label: "FDIC — Deposit insurance", href: "https://www.fdic.gov/resources/deposit-insurance" },
  investorCds: {
    label: "Investor.gov (SEC) — Certificates of deposit",
    href: "https://www.investor.gov/introduction-investing/investing-basics/investment-products/certificates-deposit-cds",
  },
  myFico: { label: "myFICO — What's in your credit score", href: "https://www.myfico.com/credit-education/whats-in-your-credit-score" },
  naicLife: { label: "NAIC — Life insurance consumer guide", href: "https://content.naic.org/insurance-topics/life-insurance" },
  bankrateHeloc: { label: "Bankrate — Current HELOC rates", href: "https://www.bankrate.com/home-equity/heloc-rates/" },
  // International student sources: each URL loaded and its title confirmed on 2026-12-16.
  cip1020: {
    label: "eCFR — 31 CFR 1020.220: Customer identification program requirements for banks",
    href: "https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1020/subpart-B/section-1020.220",
  },
  bofaIntlStudent: {
    label: "Bank of America — How to open a bank account as an international student",
    href: "https://info.bankofamerica.com/en/international/student-bank-account",
  },
  chaseIntlStudent: {
    label: "Chase — Opening a bank account as an international student",
    href: "https://www.chase.com/personal/banking/education/basics/bank-accounts-for-international-students",
  },
  wellsFargoIdRequired: {
    label: "Wells Fargo — What you'll need to open an Everyday Checking account",
    href: "https://www.wellsfargo.com/checking/everyday/identification-required-to-open/",
  },
  capitalOneItin: {
    label: "Capital One — How to get a credit card with an ITIN",
    href: "https://www.capitalone.com/learn-grow/money-management/what-is-an-itin/",
  },
  discoverStudentReqs: {
    label: "Discover — Student credit card requirements",
    href: "https://www.discover.com/credit-cards/card-smarts/are-student-credit-cards-only-for-students/",
  },
  cfpbCardAge: {
    label: "CFPB — Can a credit card company consider my age when deciding to lend me a card?",
    href: `${CFPB}/ask-cfpb/can-a-card-issuer-consider-my-age-when-deciding-whether-to-issue-a-credit-card-to-me-en-20/`,
  },
  studyInTheStatesFaq: {
    label: "DHS Study in the States — Frequently asked questions",
    href: "https://studyinthestates.dhs.gov/tools-menu/frequently-asked-questions",
  },
  cbpI94: { label: "CBP — I-94/I-95 official website", href: "https://i94.cbp.dhs.gov/" },
  fsuBanking: {
    label: "Florida State University Center for Global Engagement — Banking",
    href: "https://cge.fsu.edu/living-tallahassee/banking",
  },
  irsItin: {
    label: "IRS — Individual taxpayer identification number (ITIN)",
    href: "https://www.irs.gov/tin/itin/individual-taxpayer-identification-number-itin",
  },
  irsW8ben: { label: "IRS — About Form W-8 BEN", href: "https://www.irs.gov/forms-pubs/about-form-w-8-ben" },
  ftcGovImpersonation: {
    label: "FTC — How to avoid a government impersonation scam",
    href: "https://consumer.ftc.gov/articles/how-avoid-government-impersonation-scam",
  },
  // Guide citations: each URL loaded and its title confirmed on 2026-12-16, except where noted.
  cfpbLoanKinds: {
    label: "CFPB — Understand the different kinds of loans available",
    href: `${CFPB}/owning-a-home/explore/understand-the-different-kinds-of-loans-available/`,
  },
  // The publisher (academic.oup.com) answers automated requests with a bot check; this
  // EconPapers record of the same article (DOI 10.1093/jcr/ucw037) was loaded instead.
  kettleRepayment: {
    label: "Kettle, Trudel, Blanchard and Häubl — Repayment Concentration and Consumer Motivation to Get Out of Debt",
    href: "https://econpapers.repec.org/article/oupjconrs/v_3a43_3ay_3a2016_3ai_3a3_3ap_3a460-477..htm",
  },
  cfpbAmortization: {
    label: "CFPB — What is amortization and how could it affect my auto loan?",
    href: `${CFPB}/ask-cfpb/what-is-amortization-and-how-could-it-affect-my-auto-loan-en-771/`,
  },
  msPmt: { label: "Microsoft Support — PMT function", href: "https://support.microsoft.com/en-us/excel/functions/pmt-function" },
  cfpbExploreRates: { label: "CFPB — Explore interest rates", href: `${CFPB}/owning-a-home/explore-rates/` },
  fannieFixedRate: {
    label: "Fannie Mae Selling Guide — B2-1.4-01, Fixed-Rate Loans",
    href: "https://selling-guide.fanniemae.com/sel/b2-1.4-01/fixed-rate-loans",
  },
  cfpbShouldRefi: {
    label: "CFPB — Should I refinance? (handout)",
    href: "https://files.consumerfinance.gov/f/documents/cfpb_should_i_refinance_handout.pdf",
  },
  cfpbPaymentChecklist: {
    label: "CFPB — Checklist for making your monthly mortgage payment",
    href: "https://files.consumerfinance.gov/f/documents/cfpb_checklist_monthly_mortgage_payment.pdf",
  },
  experianSafm: {
    label: "Experian — State of the Automotive Finance Market, Q3 2026",
    href: "https://www.experian.com/content/dam/noindex/na/us/automotive/finance-trends/2026/experian-safm-q3-2026.pdf",
  },
  fdicEdie: { label: "FDIC — Electronic Deposit Insurance Estimator (EDIE)", href: "https://edie.fdic.gov/" },
  fdicBankFind: { label: "FDIC — BankFind Suite", href: "https://banks.data.fdic.gov/bankfind-suite/bankfind" },
  fdicTrustRule: {
    label: "Federal Register — Simplification of Deposit Insurance Rules (FDIC final rule, 87 FR 4455)",
    href: "https://www.federalregister.gov/documents/2022/01/28/2022-01607/simplification-of-deposit-insurance-rules",
  },
  // ncua.gov answers automated requests and the in-app browser with 403; this URL and its
  // title were confirmed from the search index instead of a direct page load.
  ncuaShareInsurance: { label: "NCUA — Share insurance coverage", href: "https://ncua.gov/consumers/share-insurance-coverage" },
  regD2042: {
    label: "eCFR — 12 CFR 204.2: Regulation D definitions",
    href: "https://www.ecfr.gov/current/title-12/chapter-II/subchapter-A/part-204/section-204.2",
  },
  cfpbCd: { label: "CFPB — What is a certificate of deposit (CD)?", href: `${CFPB}/ask-cfpb/what-is-a-certificate-of-deposit-cd-en-917/` },
  fedRegII: {
    label: "Federal Reserve — Regulation II (Debit Card Interchange Fees and Routing)",
    href: "https://www.federalreserve.gov/paymentsystems/regii-about.htm",
  },
  irsAnn200218: { label: "IRS — Announcement 2002-18", href: "https://www.irs.gov/pub/irs-drop/a-02-18.pdf" },
  regZ6: { label: "CFPB — 12 CFR 1026.6: account-opening disclosures", href: `${CFPB}/rules-policy/regulations/1026/6/` },
  irsBusinessExpenses: {
    label: "IRS — Guide to business expense resources",
    href: "https://www.irs.gov/forms-pubs/guide-to-business-expense-resources",
  },
  fcra1681c: {
    label: "15 U.S. Code § 1681c — Requirements relating to information contained in consumer reports",
    href: "https://www.law.cornell.edu/uscode/text/15/1681c",
  },
  hpa4901: { label: "12 U.S. Code § 4901 — Homeowners Protection Act definitions", href: "https://www.law.cornell.edu/uscode/text/12/4901" },
  freddiePmi: {
    label: "Freddie Mac — What is private mortgage insurance?",
    href: "https://myhome.freddiemac.com/blog/homeownership/20190913-private-mortgage-insurance",
  },
  fannieMiTermination: {
    label: "Fannie Mae Servicing Guide — B-8.1-04, Termination of Conventional Mortgage Insurance",
    href: "https://servicing-guide.fanniemae.com/svc/b-8.1-04/termination-conventional-mortgage-insurance",
  },
  // hud.gov answers automated requests and the in-app browser with a Cloudflare block; this
  // URL and its title were confirmed from the search index instead of a direct page load.
  hudMl202305: {
    label: "HUD — Mortgagee Letter 2023-05: reduction of FHA annual mortgage insurance premium",
    href: "https://www.hud.gov/sites/dfiles/OCHCO/documents/2023-05hsgml.pdf",
  },
  usdaSfhOverview: {
    label: "USDA Rural Development — Single Family Housing Guaranteed Loan Program Overview 101 (January 2026)",
    href: "https://www.rd.usda.gov/media/file/download/usda-rd-sfh-guarantee-loan-program-101-jan-2026.pdf",
  },
  cfpbCreditCheck: {
    label: "CFPB — When will my lender run or obtain a copy of my credit report?",
    href: `${CFPB}/ask-cfpb/when-will-a-lender-run-a-credit-check-or-obtain-a-copy-of-my-credit-report-en-322/`,
  },
  ftcAdvanceFee: { label: "FTC — What to know about advance-fee loans", href: "https://consumer.ftc.gov/articles/what-know-about-advance-fee-loans" },
  cfpbHelocBrochure: {
    label: "CFPB — What you should know about home equity lines of credit (HELOC)",
    href: "https://files.consumerfinance.gov/f/documents/cfpb_heloc-brochure.pdf",
  },
  cfpbHelocFees: {
    label: "CFPB — What fees can my lender charge if I take out a HELOC?",
    href: `${CFPB}/ask-cfpb/what-fees-can-my-lender-charge-if-i-take-out-a-heloc-en-249/`,
  },
  cfpbHelocVsLoan: {
    label: "CFPB — What is the difference between a home equity loan and a HELOC?",
    href: `${CFPB}/ask-cfpb/what-is-the-difference-between-a-home-equity-loan-and-a-home-equity-line-of-credit-heloc-en-247/`,
  },
  ftcHomeEquity: {
    label: "FTC — Home equity loans and home equity lines of credit",
    href: "https://consumer.ftc.gov/articles/home-equity-loans-and-home-equity-lines-credit",
  },
  regZ15: { label: "CFPB — 12 CFR 1026.15: right of rescission", href: `${CFPB}/rules-policy/regulations/1026/15/` },
  regZ40: { label: "CFPB — 12 CFR 1026.40: requirements for home equity plans", href: `${CFPB}/rules-policy/regulations/1026/40/` },
  fedH15: { label: "Federal Reserve — H.15 Selected Interest Rates", href: "https://www.federalreserve.gov/releases/h15/" },
  fomc20261209: {
    label: "Federal Reserve — FOMC statement, December 9, 2026",
    href: "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm",
  },
  plaw11921: { label: "Public Law 119-21 (GovInfo)", href: "https://www.govinfo.gov/content/pkg/PLAW-119publ21/html/PLAW-119publ21.htm" },
  fsaObbbaDefinitions: {
    label: "Federal Student Aid — One Big Beautiful Bill Act: important definitions",
    href: "https://studentaid.gov/announcements-events/big-updates/definitions",
  },
  fsaIdrCourt: {
    label: "Federal Student Aid — IDR plan court actions: impact on borrowers",
    href: "https://studentaid.gov/announcements-events/idr-court-actions",
  },
  fsaIdr: { label: "Federal Student Aid — Income-driven repayment plans", href: "https://studentaid.gov/manage-loans/repayment/plans/income-driven" },
  fsaPslf: { label: "Federal Student Aid — Public Service Loan Forgiveness", href: "https://studentaid.gov/manage-loans/forgiveness-cancellation/public-service" },
  fsaDischarge: { label: "Federal Student Aid — Student loan discharge and forgiveness", href: "https://studentaid.gov/manage-loans/forgiveness-cancellation" },
  fsaRates: { label: "Federal Student Aid — Interest rates and fees for federal student loans", href: "https://studentaid.gov/understand-aid/types/loans/interest-rates" },
  fsaServicers: { label: "Federal Student Aid — Who's my student loan servicer?", href: "https://studentaid.gov/manage-loans/repayment/servicers" },
  fsaConsolidation: { label: "Federal Student Aid — Consolidating student loans", href: "https://studentaid.gov/manage-loans/consolidation" },
  fsaScams: { label: "Federal Student Aid — Avoiding student aid scams", href: "https://studentaid.gov/resources/scams" },
  frDirectLoan2025: {
    label: "Federal Register — William D. Ford Federal Direct Loan Program final rule (90 FR 48966)",
    href: "https://www.federalregister.gov/documents/2025/10/31/2025-19729/william-d-ford-federal-direct-loan-direct-loan-program",
  },
  irsPub4681: { label: "IRS — Publication 4681, Canceled Debts", href: "https://www.irs.gov/publications/p4681" },
  // Immigrant banking guide: loaded and titles confirmed on 2026-12-16 (ssa.gov and
  // consumerfinance.gov through the in-app browser; they refuse automated requests).
  ssaNoncitizens: { label: "SSA — Social Security Numbers for Noncitizens", href: "https://www.ssa.gov/pubs/EN-05-10096.pdf" },
  bofaIntlProfessional: {
    label: "Bank of America — How to open a bank account as an international professional",
    href: "https://info.bankofamerica.com/en/international/professional-bank-account",
  },
  chaseAcceptableId: {
    label: "Chase — Acceptable forms of identification",
    href: "https://www.chase.com/content/dam/chase-ux/documents/personal/checking/acceptable-forms-of-identification.pdf",
  },
  bankOnAccounts: { label: "Bank On — Certified accounts", href: "https://joinbankon.org/accounts/" },
  cfpbRemittanceRights: {
    label: "CFPB — What is a remittance transfer and what are my rights?",
    href: `${CFPB}/ask-cfpb/what-is-a-remittance-transfer-and-what-are-my-rights-en-1161/`,
  },
  // Immigrant credit card guide: loaded and titles confirmed on 2026-12-16 (in-app browser).
  amexGlobalCard: {
    label: "American Express — Global Card Relationship",
    href: "https://www.americanexpress.com/us/customer-service/global-card-relationship/",
  },
  cfpbStartCredit: {
    label: "CFPB — What are some ways to start or rebuild a good credit history?",
    href: `${CFPB}/ask-cfpb/what-are-some-ways-to-start-or-rebuild-a-good-credit-history-en-2155/`,
  },
  // Sending money abroad guide: loaded and titles confirmed on 2026-12-16 (FinCEN pamphlet
  // and FTC alert in the in-app browser).
  irsRemittanceTax: {
    label: "IRS — Treasury, IRS issue proposed regulations on the new remittance transfer tax",
    href: "https://www.irs.gov/newsroom/treasury-irs-issue-proposed-regulations-on-the-new-remittance-transfer-tax-established-under-the-one-big-beautiful-bill",
  },
  irsGiftTaxFaq: {
    label: "IRS — Frequently asked questions on gift taxes",
    href: "https://www.irs.gov/businesses/small-businesses-self-employed/frequently-asked-questions-on-gift-taxes",
  },
  fincenCtrNotice: {
    label: "FinCEN — Notice to Customers: A CTR Reference Guide",
    href: "https://www.fincen.gov/system/files/shared/CTRPamphletBW.pdf",
  },
  fincenCtrFaq: {
    label: "FinCEN — Frequently asked questions regarding the Currency Transaction Report",
    href: "https://www.fincen.gov/resources/frequently-asked-questions-regarding-fincen-currency-transaction-report-ctr",
  },
  ftcHowAskPay: {
    label: "FTC — A way to spot scams: how someone asks you to pay",
    href: "https://consumer.ftc.gov/consumer-alerts/2026/07/way-spot-scams-how-someone-asks-you-pay",
  },
  // Loans for immigrants guide: loaded and titles confirmed on 2026-12-16. hud.gov refuses
  // automated requests and the in-app browser; ML 2025-09 was confirmed via the search index.
  ecfr10026: {
    label: "12 CFR 1002.6 — Rules concerning evaluation of applications",
    href: "https://www.ecfr.gov/current/title-12/chapter-X/part-1002/section-1002.6",
  },
  interagencyNonWorkAuth: {
    label: "FDIC, NCUA and OCC — Interagency Guidance on Lending to Individuals Not Legally Authorized to Work (2026)",
    href: "https://occ.gov/news-issuances/news-releases/2026/nr-ia-2026-57a.pdf",
  },
  hudMl202509: {
    label: "HUD Mortgagee Letter 2025-09 — Revisions to Residency Requirements",
    href: "https://www.hud.gov/sites/default/files/OCHCO/documents/2025-09hsgml.pdf",
  },
  fannieNonCitizen: {
    label: "Fannie Mae Selling Guide B2-2-02 — Non–U.S. Citizen Borrower Eligibility Requirements",
    href: "https://selling-guide.fanniemae.com/sel/b2-2-02/non-us-citizen-borrower-eligibility-requirements",
  },
  upgradePersonalLoans: { label: "Upgrade — Personal loans", href: "https://www.upgrade.com/personal-loans/" },
  cfpbHousingCounselor: { label: "CFPB — Find a housing counselor", href: `${CFPB}/find-a-housing-counselor/` },
  // Immigrant taxes guide: loaded and titles confirmed on 2026-12-16.
  irsResidencyStatus: {
    label: "IRS — Determining an individual's tax residency status",
    href: "https://www.irs.gov/individuals/international-taxpayers/determining-an-individuals-tax-residency-status",
  },
  irsSubstantialPresence: {
    label: "IRS — Substantial presence test",
    href: "https://www.irs.gov/individuals/international-taxpayers/substantial-presence-test",
  },
  irsUsResidents: {
    label: "IRS — Taxation of U.S. residents",
    href: "https://www.irs.gov/individuals/international-taxpayers/taxation-of-us-residents",
  },
  irsNonresidents: {
    label: "IRS — Taxation of nonresident aliens",
    href: "https://www.irs.gov/individuals/international-taxpayers/taxation-of-nonresident-aliens",
  },
  irsI1040nr: { label: "IRS — Instructions for Form 1040-NR", href: "https://www.irs.gov/instructions/i1040nr" },
  irsStudentFica: {
    label: "IRS — Foreign student liability for Social Security and Medicare taxes",
    href: "https://www.irs.gov/individuals/international-taxpayers/foreign-student-liability-for-social-security-and-medicare-taxes",
  },
  irsFbar: {
    label: "IRS — Report of Foreign Bank and Financial Accounts (FBAR)",
    href: "https://www.irs.gov/businesses/small-businesses-self-employed/report-of-foreign-bank-and-financial-accounts-fbar",
  },
  irs8938VsFbar: {
    label: "IRS — Comparison of Form 8938 and FBAR requirements",
    href: "https://www.irs.gov/businesses/comparison-of-form-8938-and-fbar-requirements",
  },
  irsTaxTreaties: { label: "IRS — Tax treaties", href: "https://www.irs.gov/individuals/international-taxpayers/tax-treaties" },
  irsVita: {
    label: "IRS — Free tax return preparation for qualifying taxpayers",
    href: "https://www.irs.gov/individuals/free-tax-return-preparation-for-qualifying-taxpayers",
  },
  // Immigrant health insurance guide: loaded and titles confirmed on 2026-12-16
  // (healthcare.gov and hrsa.gov through the in-app browser).
  hcLawfullyPresent: {
    label: "HealthCare.gov — Coverage for lawfully present immigrants",
    href: "https://www.healthcare.gov/immigrants/lawfully-present-immigrants/",
  },
  hcImmigrants: { label: "HealthCare.gov — Health coverage for immigrants", href: "https://www.healthcare.gov/immigrants/" },
  hcImmigrationStatus: {
    label: "HealthCare.gov — Immigration statuses that qualify for the Marketplace",
    href: "https://www.healthcare.gov/immigrants/immigration-status/",
  },
  hcDates: { label: "HealthCare.gov — When can you get health insurance?", href: "https://www.healthcare.gov/quick-guide/dates-and-deadlines/" },
  hcSep: {
    label: "HealthCare.gov — Getting health coverage outside Open Enrollment",
    href: "https://www.healthcare.gov/coverage-outside-open-enrollment/special-enrollment-period/",
  },
  cmsNoncitizenMedicaid: {
    label: "CMS — Guidance on new limits on federal Medicaid and CHIP funding for certain noncitizens",
    href: "https://www.cms.gov/newsroom/press-releases/cms-issues-guidance-implement-new-limits-federal-medicaid-chip-funding-certain-noncitizens",
  },
  ecfr6214: {
    label: "22 CFR 62.14 — Insurance (exchange visitors)",
    href: "https://www.ecfr.gov/current/title-22/chapter-I/subchapter-G/part-62/subpart-A/section-62.14",
  },
  hcHealthCenters: { label: "HealthCare.gov — Low-cost care at community health centers", href: "https://www.healthcare.gov/community-health-centers/" },
  hrsaFindHealthCenter: { label: "HRSA — Find a Health Center", href: "https://findahealthcenter.hrsa.gov/" },
  cmsEmtala: {
    label: "CMS — Emergency Medical Treatment & Labor Act (EMTALA)",
    href: "https://www.cms.gov/medicare/regulations-guidance/legislation/emergency-medical-treatment-labor-act",
  },
  // Renting guide: loaded and titles confirmed on 2026-12-17 (consumerfinance.gov,
  // consumer.ftc.gov, fanniemae.com and naic.org through the in-app browser).
  cfpbTenantScreening: {
    label: "CFPB — What is a tenant screening report?",
    href: `${CFPB}/ask-cfpb/what-is-a-tenant-screening-report-en-2102/`,
  },
  cfpbTenantDenied: {
    label: "CFPB — What should I do if my rental application is denied because of a tenant screening report?",
    href: `${CFPB}/ask-cfpb/what-should-i-do-if-my-rental-application-is-denied-because-of-a-tenant-screening-report-en-2105/`,
  },
  dojFairHousing: { label: "U.S. Department of Justice — The Fair Housing Act", href: "https://www.justice.gov/crt/fair-housing-act-1" },
  ftcRentalScams: { label: "FTC — Rental listing scams", href: "https://consumer.ftc.gov/articles/rental-listing-scams" },
  naicRenters: {
    label: "NAIC — For rent: protecting your belongings with renters insurance",
    href: "https://content.naic.org/article/consumer-insight-rent-protecting-your-belongings-renters-insurance",
  },
  fannieRentReporting: {
    label: "Fannie Mae — Positive rent payment reporting",
    href: "https://www.fanniemae.com/about-us/what-we-do/positive-rent-payment-reporting",
  },
  // Proof of funds guide: ecfr.gov, studyinthestates.dhs.gov, ice.gov and uscis.gov loaded and
  // titles confirmed on 2026-12-18 in the in-app browser. travel.state.gov answers automated
  // requests with a Cloudflare challenge; the Visitor Visa URL and its wording were confirmed
  // from the search index instead of a direct page load.
  dosVisitorVisa: {
    label: "U.S. Department of State — Visitor visa",
    href: "https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html",
  },
  ecfr4161: {
    label: "22 CFR 41.61 — Students, academic and nonacademic",
    href: "https://www.ecfr.gov/current/title-22/chapter-I/subchapter-E/part-41/subpart-G/section-41.61",
  },
  ecfr2142f: {
    label: "8 CFR 214.2(f) — Academic and language students (F-1)",
    href: "https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-214/subpart-A/section-214.2#p-214.2(f)",
  },
  sitsFinancialAbility: {
    label: "Study in the States (DHS) — Financial ability",
    href: "https://studyinthestates.dhs.gov/students/prepare/financial-ability",
  },
  sitsI20Financial: {
    label: "Study in the States (DHS) — What financial information should be included on the Form I-20?",
    href: "https://studyinthestates.dhs.gov/2017/04/questions-designated-school-officials-what-financial-information-should-be-included-form-i",
  },
  iceI901: { label: "ICE — I-901 SEVIS fee", href: "https://www.ice.gov/sevis/i901" },
  uscisAffidavit: {
    label: "USCIS — Affidavit of support",
    href: "https://www.uscis.gov/green-card/green-card-processes-and-procedures/affidavit-of-support",
  },
  uscisI864p: { label: "USCIS — I-864P, HHS poverty guidelines for affidavit of support", href: "https://www.uscis.gov/i-864p" },
  ecfr213a2: {
    label: "8 CFR 213a.2 — Use of affidavit of support",
    href: "https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-213a/section-213a.2",
  },
  uscisI134: { label: "USCIS — I-134, Declaration of Financial Support", href: "https://www.uscis.gov/i-134" },
  ftcStudentLoanScams: {
    label: "FTC — Student loan scammers won't offer relief",
    href: "https://consumer.ftc.gov/consumer-alerts/2025/06/student-loan-scammers-wont-offer-relief",
  },
  irsTrumpFaq: {
    label: "IRS — Trump Accounts frequently asked questions",
    href: "https://www.irs.gov/faqs/trump-accounts-frequently-asked-questions",
  },
  irsTrumpAccounts: {
    label: "IRS — Trump Accounts",
    href: "https://www.irs.gov/trumpaccounts",
  },
  irsForm4547: {
    label: "IRS — Instructions for Form 4547",
    href: "https://www.irs.gov/instructions/i4547",
  },
  usc530A: {
    label: "26 U.S. Code § 530A — Trump accounts",
    href: "https://www.law.cornell.edu/uscode/text/26/530A",
  },
  frTrumpAccounts: {
    label: "Federal Register — Trump Accounts temporary regulations",
    href: "https://www.govinfo.gov/content/pkg/FR-2026-09-30/html/2026-20026.htm",
  },
  treasuryTrumpLineup: {
    label: "Treasury — Investment lineup for Trump Accounts",
    href: "https://home.treasury.gov/news/press-releases/sb0551",
  },
  trumpAccountsGov: {
    label: "TrumpAccounts.gov",
    href: "https://trumpaccounts.gov/",
  },
  trumpAccountsSpacex: {
    label: "TrumpAccounts.gov — SpaceX shares",
    href: "https://trumpaccounts.gov/news/trump-accounts-receive-spacex-shares-from-elon-musk",
  },
  trumpAccountsTenMillion: {
    label: "TrumpAccounts.gov — Over 10 million accounts claimed",
    href: "https://trumpaccounts.gov/news/10-million-trump-accounts-claimed/",
  },
  trumpAccountsShotwell: {
    label: "TrumpAccounts.gov — First SpaceX shares",
    href: "https://trumpaccounts.gov/news/trump-accounts-receive-first-spacex-shares/",
  },
  // investamerica.org blocks automated requests; URL and title confirmed from the search index.
  investAmericaDell: {
    label: "Invest America — Dell $250 eligibility",
    href: "https://investamerica.org/check-dell-250-eligibility/",
  },
  nprSpacexShares: {
    label: "NPR — 2 SpaceX shares arrive in millions of Trump Accounts",
    href: "https://www.npr.org/2026/12/22/nx-s1-6088651/spacex-shares-children",
  },
  nbcTrumpAccounts: {
    label: "NBC News — Trump boosts child investment accounts",
    href: "https://www.nbcnews.com/politics/trump-administration/trump-boosts-child-investment-accounts-parental-sign-ups-lag-rcna615796",
  },
} satisfies Record<string, Source>;

const S = SOURCES;

/** Default sources for each calculator category. */
export const CATEGORY_SOURCES: Record<CategoryId, Source[]> = {
  loans: [S.cfpbLoanApr, S.regZAppJ, S.fedG19, S.cfpbPrepay],
  mortgage: [S.cfpbHome, S.cfpbLoanEstimate, S.freddiePmms, S.cfpbDti],
  auto: [S.cfpbAuto, S.ftcCarFinancing, S.fedG19, S.cfpbLoanApr],
  student: [S.cfpbStudent, S.cfpbLoanApr],
  business: [S.sbaLoans, S.regZ],
  debt: [S.cfpbCards, S.cfpbConsolidate, S.ftcGetOutOfDebt, S.ftcDebtReliefScams],
  interest: [S.regDD, S.fdicInsurance, S.investorCds, S.irsTopic403],
  insurance: [S.naicLife],
};

/** Calculator-specific sources, used instead of the category default. */
const CALCULATOR_SOURCES: Record<string, Source[]> = {
  "affordability-calculator": [S.cfpbDti, S.qmRule, S.fannieDti, S.cfpbLoanEstimate],
  "debt-to-income-calculator": [S.cfpbDti, S.qmRule, S.fannieDti],
  "heloc-calculator": [S.irsPub936, S.bankrateHeloc, S.cfpbHome],
  "cash-out-refinance-calculator": [S.freddieMyHome, S.irsPub936, S.cfpbLoanEstimate],
  "refinancing-calculator": [S.freddieMyHome, S.cfpbLoanEstimate, S.freddiePmms],
  "pmi-calculator": [S.cfpbPmi, S.cfpbHome],
  "fha-loan-calculator": [S.hudHandbook, S.cfpbLoanEstimate, S.cfpbPmi],
  "va-loan-calculator": [S.vaEligibility, S.vaFundingFee, S.vaHomeLoans],
  "mortgage-points-calculator": [S.cfpbLoanEstimate, S.cfpbAprVsRate, S.irsPub936],
  "apr-calculator": [S.cfpbLoanApr, S.cfpbAprVsRate, S.regZAppJ],
  "compound-interest-calculator": [S.regDD, S.investorCds, S.irsTopic403],
  "credit-card-payoff-calculator": [S.cfpbCards, S.fedG19, S.cfpbConsolidate, S.regZ],
  "balance-transfer-calculator": [S.cfpbCards, S.regZ55],
  "car-loan-interest-deduction-calculator": [S.irsCarInterest, S.cfpbAuto],
  "early-payoff-calculator": [S.cfpbPrepay, S.cfpbLoanApr],
  "extra-payment-calculator": [S.cfpbPrepay, S.freddieMyHome],
};

export function sourcesForCalculator(slug: string, category?: CategoryId): Source[] {
  return CALCULATOR_SOURCES[slug] ?? (category ? CATEGORY_SOURCES[category] : []);
}

/** Up to `limit` distinct sources drawn from several calculators, in order. */
export function sourcesForCalculators(list: { slug: string; category: CategoryId }[], limit = 4): Source[] {
  const seen = new Set<string>();
  const out: Source[] = [];
  for (const c of list) {
    for (const s of sourcesForCalculator(c.slug, c.category)) {
      if (!seen.has(s.href) && out.length < limit) {
        seen.add(s.href);
        out.push(s);
      }
    }
  }
  return out;
}

/**
 * Guides cite sources as plain text. Map a citation to a verified URL when it names
 * a document we have checked; otherwise it stays plain text.
 */
const CITATION_RULES: [RegExp, string][] = [
  [/HUD Handbook 4000\.1/, S.hudHandbook.href],
  [/VA home loan eligibility/, S.vaEligibility.href],
  [/Federal Trade Commission — How to get out of debt/i, S.ftcGetOutOfDebt.href],
  [/Federal Trade Commission — Free credit reports/i, S.ftcFreeReports.href],
  [/Federal Trade Commission — Financing or leasing a car/i, S.ftcCarFinancing.href],
  [/Chex Systems/i, S.cfpbChex.href],
  [/What SIPC Protects/i, S.sipc.href],
  [/rate shopping|credit inquiries/i, S.myFicoInquiries.href],
  [/FICO score factor/i, S.myFico.href],
  [/Freddie Mac — Refinance guidance/i, S.freddieMyHome.href],
  [/consolidating my credit card debt/i, S.cfpbConsolidate.href],
  [/G\.19/, S.fedG19.href],
  [/Primary Mortgage Market Survey/i, S.freddiePmms.href],
  [/1026\.43|Qualified Mortgage rule/i, S.qmRule.href],
  [/1026\.55/, S.regZ55.href],
  [/1026\.4\b(?!\d)/, S.regZ4.href],
  [/1026\.22\b/, S.regZ22.href],
  [/difference between a mortgage interest rate and an APR/i, S.cfpbAprVsRate.href],
  [/Regulation DD/i, S.regDD.href],
  [/Loan Estimate/i, S.cfpbLoanEstimate.href],
  [/B3-6-02/, S.fannieDti.href],
  [/Consumer Financial Protection Bureau — (What is a )?debt-to-income ratio/i, S.cfpbDti.href],
  [/Consumer Financial Protection Bureau — Prepayment penalties/i, S.cfpbPrepay.href],
  [/Consumer Financial Protection Bureau — Buying a house/i, S.cfpbHome.href],
  [/Consumer Financial Protection Bureau — (Credit reports and scores|How do I get and keep a good credit score)/i, S.cfpbCredit.href],
  [/Consumer Financial Protection Bureau — (Auto loans|Should I refinance my auto loan)/i, S.cfpbAuto.href],
  [/Consumer Financial Protection Bureau — (How do credit card|What is a balance transfer|Credit card fees|Credit card rewards|Deferred interest)/i, S.cfpbCards.href],
  [/Consumer Financial Protection Bureau — (Checklist for opening|Overdraft)/i, S.cfpbBank.href],
  [/AnnualCreditReport/i, S.annualCreditReport.href],
  [/Federal Deposit Insurance Corporation — (Deposit Insurance At A Glance|Deposit insurance coverage)/i, S.fdicInsurance.href],
  [/High-Yield CDs/i, S.investorCds.href],
  [/Topic No\. 403/i, S.irsTopic403.href],
  [/What is in my FICO Scores/i, S.myFico.href],
  [/^Truth in Lending Act \(Regulation Z\)/i, S.regZ.href],
  [/^Credit CARD Act of 2009 and Regulation Z \(12 CFR 1026\)/i, S.regZ.href],
  [/31 CFR 1020\.220/, S.cip1020.href],
  [/^Bank of America — How to open a bank account as an international student/i, S.bofaIntlStudent.href],
  [/^Chase — Opening a bank account as an international student/i, S.chaseIntlStudent.href],
  [/^Wells Fargo — What you'll need to open an Everyday Checking account/i, S.wellsFargoIdRequired.href],
  [/^Capital One — How to get a credit card with an ITIN/i, S.capitalOneItin.href],
  [/^Discover — Student credit card requirements/i, S.discoverStudentReqs.href],
  [/consider my age when deciding/i, S.cfpbCardAge.href],
  // Before the general Study in the States rule, which would otherwise match these.
  [/Study in the States \(DHS\) — Financial ability/i, S.sitsFinancialAbility.href],
  [/financial information should be included on the Form I-20/i, S.sitsI20Financial.href],
  [/Study in the States/i, S.studyInTheStatesFaq.href],
  [/I-94/, S.cbpI94.href],
  [/^Florida State University Center for Global Engagement/i, S.fsuBanking.href],
  [/^Internal Revenue Service — Individual Taxpayer Identification Number/i, S.irsItin.href],
  [/^Internal Revenue Service — (About )?Form W-8 ?BEN/i, S.irsW8ben.href],
  [/government impersonat/i, S.ftcGovImpersonation.href],
  [/When can I remove private mortgage insurance/i, S.cfpbPmi.href],
  [/Understand the different kinds of loans available/i, S.cfpbLoanKinds.href],
  [/Repayment Concentration and Consumer Motivation/i, S.kettleRepayment.href],
  [/What is amortization and how could it affect my auto loan/i, S.cfpbAmortization.href],
  [/^Microsoft Support — PMT function/i, S.msPmt.href],
  [/^Consumer Financial Protection Bureau — Explore interest rates/i, S.cfpbExploreRates.href],
  [/B2-1\.4-01/, S.fannieFixedRate.href],
  [/Should I refinance\?/i, S.cfpbShouldRefi.href],
  [/Checklist for making your monthly mortgage payment/i, S.cfpbPaymentChecklist.href],
  [/State of the Automotive Finance Market/i, S.experianSafm.href],
  [/Electronic Deposit Insurance Estimator/i, S.fdicEdie.href],
  [/BankFind Suite/i, S.fdicBankFind.href],
  [/simplifying deposit insurance for trust accounts/i, S.fdicTrustRule.href],
  [/^National Credit Union Administration — Share insurance/i, S.ncuaShareInsurance.href],
  [/12 CFR 204\.2\b/, S.regD2042.href],
  [/What is a certificate of deposit/i, S.cfpbCd.href],
  [/Regulation II\b/, S.fedRegII.href],
  [/Announcement 2002-18/, S.irsAnn200218.href],
  [/1026\.6\b/, S.regZ6.href],
  [/Guide to business expense resources/i, S.irsBusinessExpenses.href],
  [/15 U\.S\.C\. 1681c/, S.fcra1681c.href],
  [/Homeowners Protection Act/i, S.hpa4901.href],
  [/^Freddie Mac — (What is )?private mortgage insurance/i, S.freddiePmi.href],
  [/B-8\.1-04/, S.fannieMiTermination.href],
  [/Mortgagee Letter 2023-05/i, S.hudMl202305.href],
  [/VA funding fee/i, S.vaFundingFee.href],
  [/Single Family Housing Guaranteed Loan Program/i, S.usdaSfhOverview.href],
  [/Publication 936/, S.irsPub936.href],
  [/When will (a|my) lender run/i, S.cfpbCreditCheck.href],
  [/advance-fee loans/i, S.ftcAdvanceFee.href],
  [/What you should know about home equity lines of credit/i, S.cfpbHelocBrochure.href],
  [/What fees can my lender charge if I take out a HELOC/i, S.cfpbHelocFees.href],
  [/difference between a home equity loan and a HELOC/i, S.cfpbHelocVsLoan.href],
  [/^Federal Trade Commission — Home equity loans and home equity lines of credit/i, S.ftcHomeEquity.href],
  [/1026\.15\b/, S.regZ15.href],
  [/1026\.40\b/, S.regZ40.href],
  [/\bH\.15\b/, S.fedH15.href],
  [/FOMC statement of December 9, 2026/i, S.fomc20261209.href],
  [/^Public Law 119-21/, S.plaw11921.href],
  [/One Big Beautiful Bill Act updates and definitions/i, S.fsaObbbaDefinitions.href],
  [/SAVE Plan has ended/i, S.fsaIdrCourt.href],
  [/^Federal Student Aid — Income-driven repayment plans/i, S.fsaIdr.href],
  [/^Federal Student Aid — Public Service Loan Forgiveness/i, S.fsaPslf.href],
  [/^Federal Student Aid — Student loan discharge and forgiveness/i, S.fsaDischarge.href],
  [/^Federal Student Aid — Interest rates and fees for federal student loans/i, S.fsaRates.href],
  [/^Federal Student Aid — Loan servicers/i, S.fsaServicers.href],
  [/^Federal Student Aid — Direct Consolidation Loan/i, S.fsaConsolidation.href],
  [/^Federal Student Aid — Avoiding scams/i, S.fsaScams.href],
  [/90 FR 48966/, S.frDirectLoan2025.href],
  [/Publication 4681/, S.irsPub4681.href],
  [/Student loan scammers won't offer relief/i, S.ftcStudentLoanScams.href],
  [/Social Security Numbers for Noncitizens/i, S.ssaNoncitizens.href],
  [/^Bank of America — How to open a bank account as an international professional/i, S.bofaIntlProfessional.href],
  [/^Chase — Acceptable forms of identification/i, S.chaseAcceptableId.href],
  [/^Bank On — Certified accounts/i, S.bankOnAccounts.href],
  [/What is a remittance transfer and what are my rights/i, S.cfpbRemittanceRights.href],
  [/^American Express — Global Card Relationship/i, S.amexGlobalCard.href],
  [/ways to start or rebuild a good credit history/i, S.cfpbStartCredit.href],
  [/new remittance transfer tax/i, S.irsRemittanceTax.href],
  [/Frequently asked questions on gift taxes/i, S.irsGiftTaxFaq.href],
  [/A CTR Reference Guide/i, S.fincenCtrNotice.href],
  [/questions regarding the Currency Transaction Report/i, S.fincenCtrFaq.href],
  [/how someone asks you to pay/i, S.ftcHowAskPay.href],
  [/12 CFR 1002\.6\b/, S.ecfr10026.href],
  [/Not Legally Authorized to Work in the United States/i, S.interagencyNonWorkAuth.href],
  [/Mortgagee Letter 2025-09/i, S.hudMl202509.href],
  [/B2-2-02/, S.fannieNonCitizen.href],
  [/^Upgrade — Personal loans/i, S.upgradePersonalLoans.href],
  [/Find a housing counselor/i, S.cfpbHousingCounselor.href],
  [/Determining an individual's tax residency status/i, S.irsResidencyStatus.href],
  [/— Substantial presence test/i, S.irsSubstantialPresence.href],
  [/Taxation of U\.S\. residents/i, S.irsUsResidents.href],
  [/Taxation of nonresident aliens/i, S.irsNonresidents.href],
  [/Instructions for Form 1040-NR/i, S.irsI1040nr.href],
  [/Foreign student liability for Social Security/i, S.irsStudentFica.href],
  [/Report of Foreign Bank and Financial Accounts/i, S.irsFbar.href],
  [/Comparison of Form 8938 and FBAR/i, S.irs8938VsFbar.href],
  [/^Internal Revenue Service — Tax treaties$/i, S.irsTaxTreaties.href],
  [/Free tax return preparation for qualifying taxpayers/i, S.irsVita.href],
  [/Coverage for lawfully present immigrants/i, S.hcLawfullyPresent.href],
  [/^HealthCare\.gov — Health coverage for immigrants$/i, S.hcImmigrants.href],
  [/Immigration statuses that qualify for the Marketplace/i, S.hcImmigrationStatus.href],
  [/^HealthCare\.gov — When can you get health insurance/i, S.hcDates.href],
  [/Getting health coverage outside Open Enrollment/i, S.hcSep.href],
  [/Medicaid and CHIP funding for certain noncitizens/i, S.cmsNoncitizenMedicaid.href],
  [/22 CFR 62\.14/, S.ecfr6214.href],
  [/community health centers/i, S.hcHealthCenters.href],
  [/HRSA — Find a Health Center/i, S.hrsaFindHealthCenter.href],
  [/EMTALA/, S.cmsEmtala.href],
  [/What is a tenant screening report/i, S.cfpbTenantScreening.href],
  [/rental application is denied because of a tenant screening report/i, S.cfpbTenantDenied.href],
  [/— The Fair Housing Act$/i, S.dojFairHousing.href],
  [/Rental listing scams/i, S.ftcRentalScams.href],
  [/protecting your belongings with renters insurance/i, S.naicRenters.href],
  [/Positive rent payment reporting/i, S.fannieRentReporting.href],
  [/^U\.S\. Department of State — Visitor visa$/i, S.dosVisitorVisa.href],
  [/22 CFR 41\.61\b/, S.ecfr4161.href],
  [/8 CFR 214\.2\(f\)/, S.ecfr2142f.href],
  [/^ICE — I-901 SEVIS fee$/i, S.iceI901.href],
  [/^USCIS — Affidavit of support$/i, S.uscisAffidavit.href],
  [/I-864P, HHS poverty guidelines/i, S.uscisI864p.href],
  [/8 CFR 213a\.2\b/, S.ecfr213a2.href],
  [/I-134, Declaration of Financial Support/i, S.uscisI134.href],
  [/^IRS — Trump Accounts frequently asked/i, S.irsTrumpFaq.href],
  [/^IRS — Trump Accounts \(/i, S.irsTrumpAccounts.href],
  [/Form 4547/i, S.irsForm4547.href],
  [/26 U\.S\. Code § 530A/, S.usc530A.href],
  [/Trump Accounts temporary regulations/i, S.frTrumpAccounts.href],
  [/Investment lineup for Trump Accounts/i, S.treasuryTrumpLineup.href],
  [/^TrumpAccounts\.gov — Program information/i, S.trumpAccountsGov.href],
  [/^TrumpAccounts\.gov — SpaceX shares/i, S.trumpAccountsSpacex.href],
  [/^TrumpAccounts\.gov — Over 10 million/i, S.trumpAccountsTenMillion.href],
  [/^TrumpAccounts\.gov — First SpaceX shares/i, S.trumpAccountsShotwell.href],
  [/^Invest America — Dell/i, S.investAmericaDell.href],
  [/via NPR — 2 SpaceX shares/i, S.nprSpacexShares.href],
  [/^NBC News — Trump boosts child/i, S.nbcTrumpAccounts.href],
];

export function citationHref(text: string): string | undefined {
  return CITATION_RULES.find(([re]) => re.test(text))?.[1];
}

/** Glossary terms whose best source is more specific than their calculators' defaults. */
const TERM_SOURCES: Record<string, Source[]> = {
  apr: [S.cfpbLoanApr, S.cfpbAprVsRate, S.regZAppJ],
  apy: [S.regDD, S.fdicInsurance],
  pmi: [S.cfpbPmi, S.cfpbHome],
  "credit-score": [S.myFico, S.cfpbCredit, S.annualCreditReport],
  "credit-report": [S.annualCreditReport, S.ftcFreeReports, S.cfpbCredit],
  "hard-inquiry": [S.myFicoInquiries, S.cfpbCredit],
  "soft-inquiry": [S.myFicoInquiries, S.cfpbCredit],
  "credit-utilization": [S.myFico, S.cfpbCredit],
  "debt-to-income": [S.cfpbDti, S.qmRule, S.fannieDti],
  appraisal: [S.fannieAppraisalQuality, S.regBAppraisalCopies, S.cfpbHome],
  "closing-costs": [S.cfpbLoanEstimate, S.cfpbHome],
  "rate-lock": [S.cfpbLoanEstimate, S.freddiePmms],
  "mortgage-points": [S.cfpbLoanEstimate, S.irsPub936],
  "discount-points": [S.cfpbLoanEstimate, S.irsPub936],
  heloc: [S.irsPub936, S.bankrateHeloc],
  "home-equity-loan": [S.irsPub936, S.cfpbHome],
  "va-loan": [S.vaEligibility, S.vaFundingFee],
  "usda-loan": [S.usdaGuaranteed, S.cfpbHome],
  "fha-loan": [S.hudHandbook, S.cfpbPmi],
  "prepayment-penalty": [S.cfpbPrepay, S.regZ],
  "balance-transfer": [S.cfpbCards, S.regZ55],
  "minimum-payment": [S.cfpbCards, S.regZ],
  "charge-off": [S.cfpbDebtCollection, S.ftcGetOutOfDebt, S.cfpbCredit],
  delinquency: [S.cfpbDebtCollection, S.cfpbCredit],
  "debt-consolidation": [S.cfpbConsolidate, S.ftcGetOutOfDebt, S.ftcDebtReliefScams],
  "compound-interest": [S.regDD, S.investorCds],
  yield: [S.regDD, S.investorCds],
  "prime-rate": [S.fedG19, S.freddiePmms],
  "benchmark-rate": [S.fedG19, S.freddiePmms],
  "property-tax": [S.irsPub936, S.cfpbLoanEstimate],
  deferment: [S.cfpbStudent],
  forbearance: [S.cfpbStudent, S.cfpbHome],
};

export function sourcesForTerm(slug: string, calculators: { slug: string; category: CategoryId }[]): Source[] {
  return TERM_SOURCES[slug] ?? sourcesForCalculators(calculators, 3);
}
