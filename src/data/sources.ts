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
