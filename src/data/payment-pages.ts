import { monthlyPayment } from "@/lib/finance";
import { autoInsights, mortgageInsights, personalInsights, type PaymentInsights } from "@/data/payment-insights";

/**
 * Payment-table pages: one page per loan amount, each with the full grid of
 * rates and terms, so a search such as "$400,000 mortgage at 6.5%" lands on a
 * page that answers it directly and shows the neighbouring rates too.
 *
 * The three *_AMOUNTS arrays are parsed by prerender-paths.mjs and
 * scripts/generate-sitemap.mjs — keep them as plain number literals.
 */
export const MORTGAGE_AMOUNTS = [100000, 125000, 150000, 175000, 200000, 225000, 250000, 275000, 300000, 325000, 350000, 375000, 400000, 425000, 450000, 475000, 500000, 550000, 600000, 650000, 700000, 750000, 800000, 900000, 1000000, 1250000, 1500000, 2000000];
export const AUTO_AMOUNTS = [10000, 15000, 20000, 25000, 30000, 35000, 40000, 45000, 50000, 60000, 70000, 80000];
export const PERSONAL_AMOUNTS = [3000, 5000, 10000, 15000, 20000, 25000, 30000, 40000, 50000, 75000, 100000];
/** Home prices with a "mortgage on a $X house" page (built in house-pages.ts). Parsed like the lists above. */
export const HOUSE_PRICES = [150000, 200000, 250000, 300000, 350000, 400000, 450000, 500000, 550000, 600000, 650000, 700000, 750000, 800000, 900000, 1000000];

/** Content date of the house-price pages; read by scripts/generate-sitemap.mjs. */
export const HOUSE_PAGES_UPDATED = "2026-12-21";
/** First publication of the house-price pages. Fixed: do not move it with updates. */
export const HOUSE_PAGES_PUBLISHED = "2026-11-25";

/** /payments/mortgage-on-400k-house, /payments/mortgage-on-1-million-house */
export const houseSlug = (price: number) =>
  price >= 1_000_000 ? `mortgage-on-${price / 1_000_000}-million-house` : `mortgage-on-${price / 1000}k-house`;

/** Gross salaries with a "how much house can I afford on $X salary" page (built in salary-pages.ts). Parsed like the lists above. */
export const SALARY_INCOMES = [40000, 50000, 60000, 70000, 75000, 80000, 85000, 90000, 95000, 100000, 110000, 120000, 125000, 130000, 140000, 150000, 175000, 200000, 250000, 300000];

/** Content date of the salary pages; read by scripts/generate-sitemap.mjs. */
export const SALARY_PAGES_UPDATED = "2026-12-21";
/** First publication of the salary pages. Fixed: do not move it with updates. */
export const SALARY_PAGES_PUBLISHED = "2026-11-26";

/** /payments/how-much-house-can-i-afford-on-100k-salary */
export const salarySlug = (income: number) => `how-much-house-can-i-afford-on-${income / 1000}k-salary`;

/** HELOC / home equity loan amounts with a "HELOC payment on $X" page (built in heloc-pages.ts). Parsed like the lists above. */
export const HELOC_AMOUNTS = [10000, 15000, 20000, 25000, 30000, 35000, 40000, 50000, 60000, 75000, 100000, 125000, 150000, 200000, 250000];

/** Content date of the HELOC pages; read by scripts/generate-sitemap.mjs. */
export const HELOC_PAGES_UPDATED = "2026-12-21";
/** First publication of the HELOC pages. Fixed: do not move it with updates. */
export const HELOC_PAGES_PUBLISHED = "2026-11-26";

/** /payments/heloc-payment-on-50k */
export const helocSlug = (amount: number) => `heloc-payment-on-${amount / 1000}k`;

/** Credit card balances with a "how long to pay off $X credit card" page (built in card-pages.ts). Parsed like the lists above. */
export const CARD_BALANCES = [1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000, 12000, 15000, 20000, 25000, 30000, 40000, 50000];

/** Content date of the credit card payoff pages; read by scripts/generate-sitemap.mjs. */
export const CARD_PAGES_UPDATED = "2026-12-21";
/** First publication of the credit card payoff pages. Fixed: do not move it with updates. */
export const CARD_PAGES_PUBLISHED = "2026-11-26";

/** /payments/how-long-to-pay-off-5000-credit-card */
export const cardSlug = (balance: number) => `how-long-to-pay-off-${balance}-credit-card`;

/** Content date of the mortgage, car loan and personal loan payment tables; read by scripts/generate-sitemap.mjs. */
export const PAYMENT_PAGES_UPDATED = "2026-12-21";

export type PaymentKind = "mortgage" | "auto" | "personal";

interface KindConfig {
  kind: PaymentKind;
  suffix: string;
  noun: string;
  amounts: number[];
  rates: number[];
  /** Terms in months. */
  terms: number[];
  /** Illustrative reference rate and term used for the headline figure. */
  refRate: number;
  refTerm: number;
  calculator: string;
  author: string;
  reviewer: string;
}

const range = (from: number, to: number, step: number) =>
  Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => Math.round((from + i * step) * 100) / 100);

export const PAYMENT_KINDS: Record<PaymentKind, KindConfig> = {
  mortgage: {
    kind: "mortgage",
    suffix: "mortgage-payment",
    noun: "mortgage",
    amounts: MORTGAGE_AMOUNTS,
    rates: range(5, 8, 0.25),
    terms: [360, 240, 180],
    refRate: 6.5,
    refTerm: 360,
    calculator: "mortgage-calculator",
    author: "editorial-team",
    reviewer: "editorial-team",
  },
  auto: {
    kind: "auto",
    suffix: "car-loan-payment",
    noun: "car loan",
    amounts: AUTO_AMOUNTS,
    rates: range(4, 14, 1),
    terms: [36, 48, 60, 72, 84],
    refRate: 7,
    refTerm: 60,
    calculator: "auto-loan-calculator",
    author: "editorial-team",
    reviewer: "editorial-team",
  },
  personal: {
    kind: "personal",
    suffix: "personal-loan-payment",
    noun: "personal loan",
    amounts: PERSONAL_AMOUNTS,
    rates: [7, 9, 11, 13, 15, 18, 21, 24, 28, 32, 36],
    terms: [24, 36, 48, 60, 84],
    refRate: 12,
    refTerm: 60,
    calculator: "personal-loan-calculator",
    author: "editorial-team",
    reviewer: "editorial-team",
  },
};

export interface PaymentPage {
  slug: string;
  kind: PaymentKind;
  amount: number;
}

export const paymentSlug = (kind: PaymentKind, amount: number) => `${amount}-${PAYMENT_KINDS[kind].suffix}`;

export const paymentPages: PaymentPage[] = (Object.keys(PAYMENT_KINDS) as PaymentKind[]).flatMap((kind) =>
  PAYMENT_KINDS[kind].amounts.map((amount) => ({ slug: paymentSlug(kind, amount), kind, amount })),
);

export const paymentPageBySlug = (slug: string) => paymentPages.find((p) => p.slug === slug);

export const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
export const usd2 = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });
/** "$400,000" → "$400K", "$1,250,000" → "$1.25M" for compact labels. */
export const shortUsd = (n: number) => (n >= 1_000_000 ? `$${n / 1_000_000}M` : `$${n / 1000}K`);
export const rateLabel = (r: number) => `${r.toFixed(2).replace(/0$/, "").replace(/\.0$/, "")}%`;
export const termLabel = (months: number) => (months % 12 === 0 && months >= 120 ? `${months / 12}-year` : `${months}-month`);

const pay = monthlyPayment;
const interest = (amount: number, rate: number, months: number) => pay(amount, rate, months) * months - amount;

/** Balance left after `paid` monthly payments. */
function balanceAfter(amount: number, rate: number, months: number, paid: number) {
  const r = rate / 100 / 12;
  if (r === 0) return amount * (1 - paid / months);
  return amount * Math.pow(1 + r, paid) - pay(amount, rate, months) * ((Math.pow(1 + r, paid) - 1) / r);
}

/** Months to pay off and total interest when `extra` is added to every payment. */
function payoffWithExtra(amount: number, rate: number, months: number, extra: number) {
  const r = rate / 100 / 12;
  const payment = pay(amount, rate, months) + extra;
  let balance = amount;
  let paidInterest = 0;
  let n = 0;
  while (balance > 0.005 && n < 1200) {
    const i = balance * r;
    paidInterest += i;
    balance = balance + i - Math.min(payment, balance + i);
    n += 1;
  }
  return { months: n, interest: paidInterest };
}

const yearsMonths = (months: number) => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  return [y ? `${y} yr` : "", m ? `${m} mo` : ""].filter(Boolean).join(" ") || "0 mo";
};

export interface PaymentTable {
  id: string;
  heading: string;
  caption: string;
  columns: string[];
  rows: { id?: string; cells: string[] }[];
  note?: string;
}

export interface PaymentPageData extends PaymentPage {
  config: KindConfig;
  title: string;
  h1: string;
  /** Breadcrumb label; defaults to the amount. */
  crumb?: string;
  /** Overrides the shared content date of the payment tables. */
  updated?: string;
  /** Overrides the shared first-publication date of the payment tables. */
  published?: string;
  /** Heading above the neighbour links; defaults to "Other amounts". */
  neighborsHeading?: string;
  description: string;
  keywords: string[];
  headline: {
    payment: string;
    rate: string;
    term: string;
    totalInterest: string;
    totalPaid: string;
    /** Labels for the three headline figures when they are not payment / interest / total repaid. */
    labels?: [string, string, string];
  };
  intro: string[];
  tables: PaymentTable[];
  notes: { heading: string; items: string[] };
  faqs: { q: string; a: string }[];
  /** Facts specific to this amount (loan limits, tax caps, lenders that lend it). */
  insights?: PaymentInsights;
  neighbors: { slug: string; label: string }[];
}

export function buildPaymentPage(page: PaymentPage): PaymentPageData {
  const config = PAYMENT_KINDS[page.kind];
  const { amount } = page;
  const { rates, terms, refRate, refTerm, noun } = config;
  const A = usd(amount);
  const refPay = pay(amount, refRate, refTerm);
  const refInterest = interest(amount, refRate, refTerm);
  const lowRate = rates[0]!;
  const highRate = rates[rates.length - 1]!;
  const idx = config.amounts.indexOf(amount);

  const rateTable: PaymentTable = {
    id: "by-rate",
    heading: `${A} ${noun} payment by interest rate`,
    caption: `Monthly principal and interest on a ${A} ${noun}`,
    columns: ["Rate", ...terms.map(termLabel)],
    rows: rates.map((r) => ({
      id: `rate-${String(r).replace(".", "-")}`,
      cells: [rateLabel(r), ...terms.map((t) => usd2(pay(amount, r, t)))],
    })),
    note: "Principal and interest only. Payments are the same for any lender at the same rate and term.",
  };

  const interestTable: PaymentTable = {
    id: "total-interest",
    heading: `Total interest on a ${A} ${noun}`,
    caption: `Interest paid over the full term on ${A}`,
    columns: ["Rate", ...terms.map(termLabel)],
    rows: rates.map((r) => ({ cells: [rateLabel(r), ...terms.map((t) => usd(interest(amount, r, t)))] })),
  };

  const extras = page.kind === "mortgage" ? [100, 250, 500] : page.kind === "auto" ? [50, 100, 200] : [25, 50, 100];
  const extraTable: PaymentTable = {
    id: "extra-payments",
    heading: "What extra payments save",
    caption: `Paying extra each month on ${A} at ${rateLabel(refRate)} over ${termLabel(refTerm).replace("-", " ")}s`,
    columns: ["Extra per month", "Paid off in", "Time saved", "Interest saved"],
    rows: extras.map((extra) => {
      const result = payoffWithExtra(amount, refRate, refTerm, extra);
      return {
        cells: [`+${usd(extra)}`, yearsMonths(result.months), yearsMonths(refTerm - result.months), usd(refInterest - result.interest)],
      };
    }),
  };

  const checkpoints = (page.kind === "mortgage" ? [12, 60, 120, 180, 240, 300, 360] : [12, 24, 36, 48, 60]).filter((m) => m <= refTerm);
  const balanceTable: PaymentTable = {
    id: "balance",
    heading: "How the balance falls",
    caption: `Remaining balance on ${A} at ${rateLabel(refRate)}, ${termLabel(refTerm)} term`,
    columns: ["After", "Balance left", "Principal repaid", "Interest paid so far"],
    rows: checkpoints.map((m) => {
      const left = Math.max(0, balanceAfter(amount, refRate, refTerm, m));
      return { cells: [yearsMonths(m), usd(left), usd(amount - left), usd(refPay * m - (amount - left))] };
    }),
  };

  const tables: PaymentTable[] = [rateTable, interestTable];
  let notes: PaymentPageData["notes"];
  const faqs: PaymentPageData["faqs"] = [];
  let intro: string[];
  let title: string;
  let description: string;
  let keywords: string[];
  const plain = amount.toLocaleString("en-US");
  const short = shortUsd(amount);

  if (page.kind === "mortgage") {
    const pay15 = pay(amount, refRate, 180);
    title = `${A} Mortgage Payment: ${usd(refPay)}/Month at ${rateLabel(refRate)}`;
    description = `A ${A} mortgage costs ${usd2(refPay)} a month at ${rateLabel(refRate)} over 30 years. See payments from ${rateLabel(lowRate)} to ${rateLabel(highRate)} for 30, 20 and 15 years.`;
    keywords = [`${plain} mortgage payment`, `${short.replace("$", "")} mortgage payment`, `monthly payment on ${plain} mortgage`, `${plain} mortgage at ${refRate} percent`, `${plain} mortgage 30 years`, `income needed for ${plain} mortgage`];
    intro = [
      `The monthly principal-and-interest payment on a **${A} mortgage** is **${usd2(refPay)}** at ${rateLabel(refRate)} over 30 years, or ${usd2(pay15)} over 15 years. Your own payment depends on the rate you lock, so the table below shows every quarter-point from ${rateLabel(lowRate)} to ${rateLabel(highRate)}.`,
      `These figures cover the loan only. Property tax, homeowners insurance, mortgage insurance and HOA dues are added on top and vary by location — use the [[mortgage calculator|/calculators/mortgage-calculator]] or pick your state for local taxes.`,
    ];
    const incomeRates = rates.filter((r) => Number.isInteger(r * 2));
    tables.push({
      id: "income-needed",
      heading: `Income needed for a ${A} mortgage`,
      caption: "Gross income at which the 30-year payment equals 28% of monthly income",
      columns: ["Rate", "Payment (P&I)", "Monthly income", "Annual income"],
      rows: incomeRates.map((r) => {
        const p = pay(amount, r, 360);
        return { cells: [rateLabel(r), usd2(p), usd(p / 0.28), usd((p / 0.28) * 12)] };
      }),
      note: "Uses the common 28% housing guideline on principal and interest only. Taxes, insurance and other debts raise the income a lender will want — check with the debt-to-income calculator.",
    });
    tables.push({
      id: "down-payment",
      heading: `If ${A} is the home price, not the loan`,
      caption: `Loan amount and 30-year payment at ${rateLabel(refRate)} for a ${A} home`,
      columns: ["Down payment", "Cash down", "Loan amount", "Payment (P&I)"],
      rows: [3, 3.5, 5, 10, 20].map((d) => {
        const loan = amount * (1 - d / 100);
        return { cells: [`${d}%`, usd(amount * (d / 100)), usd(loan), usd2(pay(loan, refRate, 360))] };
      }),
      note: "Below 20% down, conventional loans normally add private mortgage insurance; FHA loans (3.5% down) add their own mortgage insurance premiums.",
    });
    tables.push(balanceTable, extraTable);
    notes = {
      heading: "What is not in these payments",
      items: [
        "**Property tax** — set by your county and state; see the [[state mortgage calculators|/calculators/mortgage-calculator]].",
        "**Homeowners insurance** — required by lenders.",
        "**Mortgage insurance** — PMI on conventional loans under 20% down ([[PMI calculator|/calculators/pmi-calculator]]), or FHA premiums ([[FHA loan calculator|/calculators/fha-loan-calculator]]).",
        "**HOA or condo dues**, where they apply.",
        "**Closing costs and points** — compare with the [[mortgage points calculator|/calculators/mortgage-points-calculator]].",
        ...(HOUSE_PRICES.includes(amount)
          ? [`**Is ${A} the home price?** See [[how much a mortgage on a ${short} house costs|/payments/${houseSlug(amount)}]] with down payment, taxes, PMI and income needed.`]
          : []),
      ],
    };
    const p20 = pay(amount, refRate, 240);
    faqs.push(
      { q: `What is the monthly payment on a ${A} mortgage?`, a: `At ${rateLabel(refRate)}, principal and interest are ${usd2(refPay)} a month over 30 years, ${usd2(p20)} over 20 years and ${usd2(pay15)} over 15 years. Taxes and insurance are extra.` },
      { q: `How much income do I need for a ${A} mortgage?`, a: `Using the 28% guideline on a 30-year loan at ${rateLabel(refRate)}, about ${usd((refPay / 0.28) * 12)} a year (${usd(refPay / 0.28)} a month) before taxes and insurance are added. Lenders also look at your total debt-to-income ratio.` },
      { q: `How much interest will I pay on a ${A} mortgage?`, a: `Over 30 years at ${rateLabel(refRate)} the interest totals ${usd(refInterest)}, for ${usd(amount + refInterest)} repaid in all. Over 15 years it is ${usd(interest(amount, refRate, 180))}.` },
      { q: `How much does a 1% rate change move the payment on ${A}?`, a: `On a 30-year loan, going from ${rateLabel(refRate - 0.5)} to ${rateLabel(refRate + 0.5)} raises the payment from ${usd2(pay(amount, refRate - 0.5, 360))} to ${usd2(pay(amount, refRate + 0.5, 360))} — ${usd2(pay(amount, refRate + 0.5, 360) - pay(amount, refRate - 0.5, 360))} more each month.` },
      { q: `Is a 15-year or 30-year term better for ${A}?`, a: `The 15-year payment is ${usd2(pay15 - refPay)} higher at ${rateLabel(refRate)} but saves ${usd(refInterest - interest(amount, refRate, 180))} in interest. Choose the shortest term whose payment you can comfortably sustain.` },
    );
  } else if (page.kind === "auto") {
    title = `${A} Car Loan Payment: ${usd(refPay)}/Month at ${rateLabel(refRate)}`;
    description = `A ${A} car loan costs ${usd2(refPay)} a month at ${rateLabel(refRate)} over 60 months. See payments from ${rateLabel(lowRate)} to ${rateLabel(highRate)} for 36 to 84 months.`;
    keywords = [`${plain} car loan payment`, `${short.replace("$", "")} car payment`, `monthly payment on ${plain} car loan`, `${plain} auto loan 60 months`, `${plain} car loan 72 months`];
    intro = [
      `A **${A} car loan** costs **${usd2(refPay)} a month** at ${rateLabel(refRate)} APR over 60 months, with ${usd(refInterest)} of interest in total. The table shows the payment at every rate from ${rateLabel(lowRate)} to ${rateLabel(highRate)} and for terms of 36 to 84 months.`,
      `New-car loans usually sit at the lower rates and used-car loans higher, depending on your credit. Compare what lenders publish in [[best auto loan rates|/best-loans/auto-loans]], or enter your own trade-in and taxes in the [[auto loan calculator|/calculators/auto-loan-calculator]].`,
    ];
    tables.push({
      id: "income-check",
      heading: "Does the payment fit your budget?",
      caption: `Income at which the ${A} loan payment at ${rateLabel(refRate)} equals 10% of gross pay`,
      columns: ["Term", "Payment", "Monthly income", "Annual income"],
      rows: terms.map((t) => {
        const p = pay(amount, refRate, t);
        return { cells: [termLabel(t), usd2(p), usd(p / 0.1), usd((p / 0.1) * 12)] };
      }),
      note: "A common guideline keeps the car payment near 10% of gross income, with insurance and fuel on top. Try the car affordability calculator for a fuller check.",
    });
    tables.push({
      id: "price-with-down",
      heading: `If ${A} is the car's price`,
      caption: `Amount financed and 60-month payment at ${rateLabel(refRate)} on a ${A} car`,
      columns: ["Down payment", "Cash down", "Amount financed", "Payment"],
      rows: [0, 10, 20].map((d) => {
        const loan = amount * (1 - d / 100);
        return { cells: [`${d}%`, usd(amount * (d / 100)), usd(loan), usd2(pay(loan, refRate, 60))] };
      }),
      note: "Sales tax, registration and dealer fees are extra and are often rolled into the loan.",
    });
    tables.push(balanceTable, extraTable);
    notes = {
      heading: "Before you sign",
      items: [
        "**Compare the total cost, not just the payment** — a longer term lowers the payment and raises the interest.",
        "**Get preapproved** by a bank or credit union so the dealer has a rate to beat.",
        "**Check negative equity** — on long terms the car can be worth less than you owe. See [[new vs used car financing|/guides/new-vs-used-car-financing]].",
        "**Already have a loan?** See [[how to refinance an auto loan|/guides/how-to-refinance-an-auto-loan]].",
        "**Leasing instead?** Compare with the [[lease vs buy calculator|/calculators/lease-vs-buy-calculator]].",
        "**Buying new and U.S.-assembled?** For 2025–2028 up to $10,000 a year of the interest may be tax deductible — estimate it with the [[car loan interest deduction calculator|/calculators/car-loan-interest-deduction-calculator]].",
      ],
    };
    const p72 = pay(amount, refRate, 72);
    faqs.push(
      { q: `What is the monthly payment on a ${A} car loan?`, a: `At ${rateLabel(refRate)} APR it is ${usd2(pay(amount, refRate, 48))} over 48 months, ${usd2(refPay)} over 60 months and ${usd2(p72)} over 72 months.` },
      { q: `How much interest will I pay on a ${A} car loan?`, a: `At ${rateLabel(refRate)} APR: ${usd(interest(amount, refRate, 48))} over 48 months, ${usd(refInterest)} over 60 months and ${usd(interest(amount, refRate, 72))} over 72 months.` },
      { q: `Is 72 months too long for a ${A} car loan?`, a: `It lowers the payment by ${usd2(refPay - p72)} compared with 60 months, but adds ${usd(interest(amount, refRate, 72) - refInterest)} in interest at ${rateLabel(refRate)} and keeps you owing more than the car is worth for longer.` },
      { q: `What income do I need for a ${A} car loan?`, a: `With the 10% guideline and a 60-month loan at ${rateLabel(refRate)}, about ${usd((refPay / 0.1) * 12)} a year in gross income. Lenders also consider your other debts.` },
      { q: `How does my credit score change the payment on ${A}?`, a: `Over 60 months, the payment is ${usd2(pay(amount, lowRate, 60))} at ${rateLabel(lowRate)} and ${usd2(pay(amount, highRate, 60))} at ${rateLabel(highRate)} — a difference of ${usd(interest(amount, highRate, 60) - interest(amount, lowRate, 60))} in total interest.` },
    );
  } else {
    const cardRate = 24;
    title = `${A} Personal Loan Payment: ${usd(refPay)}/Month at ${rateLabel(refRate)}`;
    description = `A ${A} personal loan costs ${usd2(refPay)} a month at ${rateLabel(refRate)} APR over 5 years. See payments from ${rateLabel(lowRate)} to ${rateLabel(highRate)} for 2 to 7 years.`;
    keywords = [`${plain} personal loan payment`, `${short.replace("$", "")} loan payment`, `monthly payment on ${plain} loan`, `${plain} loan 5 years`, `${plain} personal loan interest`];
    intro = [
      `A **${A} personal loan** costs **${usd2(refPay)} a month** at ${rateLabel(refRate)} APR over five years, with ${usd(refInterest)} of interest in total. Personal loan rates vary widely with credit, so the table covers ${rateLabel(lowRate)} to ${rateLabel(highRate)} and terms from two to seven years.`,
      `See the APR ranges lenders publish in [[best personal loans|/best-loans/personal-loans]], and model fees or a different term in the [[personal loan calculator|/calculators/personal-loan-calculator]].`,
    ];
    tables.push({
      id: "origination-fee",
      heading: "What an origination fee does",
      caption: `Cash received from a ${A} loan after an origination fee`,
      columns: ["Fee", "Fee amount", "You receive", "Borrow this to net " + A],
      rows: [0, 3, 5, 8, 10].map((f) => ({
        cells: [`${f}%`, usd(amount * (f / 100)), usd(amount * (1 - f / 100)), usd(amount / (1 - f / 100))],
      })),
      note: "The fee is deducted from the loan proceeds, while payments are calculated on the full loan amount. It is already reflected in a lender's APR.",
    });
    const cardPay = pay(amount, cardRate, refTerm);
    tables.push({
      id: "vs-credit-card",
      heading: `Loan vs paying ${A} on a credit card`,
      caption: `Clearing ${A} in ${termLabel(refTerm).replace("-", " ")}s: personal loan rates vs a ${cardRate}% APR card`,
      columns: ["Option", "Monthly payment", "Total interest", "Interest saved vs card"],
      rows: [
        { cells: [`Credit card at ${cardRate}%`, usd2(cardPay), usd(interest(amount, cardRate, refTerm)), "—"] },
        ...[9, 12, 15, 18].map((r) => ({
          cells: [`Loan at ${rateLabel(r)}`, usd2(pay(amount, r, refTerm)), usd(interest(amount, r, refTerm)), usd(interest(amount, cardRate, refTerm) - interest(amount, r, refTerm))],
        })),
      ],
      note: "Assumes a fixed card payment that clears the balance in the same time with no new purchases.",
    });
    tables.push(balanceTable, extraTable);
    notes = {
      heading: "Before you borrow",
      items: [
        "**Compare by APR**, which includes the origination fee — see [[APR vs interest rate|/guides/apr-vs-interest-rate]].",
        "**Prequalify with several lenders**; a soft inquiry does not affect your score.",
        "**Consolidating cards?** Read the [[debt consolidation loan guide|/guides/debt-consolidation-loan-guide]] and compare [[balance transfer cards|/best-credit-cards/balance-transfer]].",
        "**Check affordability** with the [[debt-to-income calculator|/calculators/debt-to-income-calculator]].",
      ],
    };
    faqs.push(
      { q: `What is the monthly payment on a ${A} personal loan?`, a: `At ${rateLabel(refRate)} APR it is ${usd2(pay(amount, refRate, 36))} over 3 years and ${usd2(refPay)} over 5 years. At ${rateLabel(18)} it is ${usd2(pay(amount, 18, 36))} and ${usd2(pay(amount, 18, 60))}.` },
      { q: `How much interest will I pay on a ${A} personal loan?`, a: `Over 5 years: ${usd(interest(amount, 9, 60))} at 9%, ${usd(refInterest)} at ${rateLabel(refRate)} and ${usd(interest(amount, 24, 60))} at 24%.` },
      { q: `Is a 3-year or 5-year term better for ${A}?`, a: `At ${rateLabel(refRate)}, three years costs ${usd2(pay(amount, refRate, 36) - refPay)} more a month but saves ${usd(refInterest - interest(amount, refRate, 36))} in interest.` },
      { q: `How much would a 5% origination fee cost on ${A}?`, a: `${usd(amount * 0.05)} is deducted, so you receive ${usd(amount * 0.95)} while repaying the full ${A} plus interest.` },
      { q: `Is a ${A} personal loan cheaper than a credit card?`, a: `Usually. Clearing ${A} in 5 years costs ${usd(interest(amount, cardRate, 60))} in interest at a ${cardRate}% card APR, against ${usd(refInterest)} with a loan at ${rateLabel(refRate)}.` },
    );
  }

  const neighbors = [config.amounts[idx - 2], config.amounts[idx - 1], config.amounts[idx + 1], config.amounts[idx + 2]]
    .filter((a): a is number => a !== undefined)
    .map((a) => ({ slug: paymentSlug(page.kind, a), label: `${usd(a)} ${noun}` }));

  return {
    insights: page.kind === "mortgage" ? mortgageInsights(amount, refRate) : page.kind === "auto" ? autoInsights(amount, refRate, refTerm) : personalInsights(amount, refRate, refTerm),
    ...page,
    config,
    title,
    h1: `${A} ${noun} payment`,
    description,
    keywords,
    headline: {
      payment: usd2(refPay),
      rate: rateLabel(refRate),
      term: termLabel(refTerm),
      totalInterest: usd(refInterest),
      totalPaid: usd(amount + refInterest),
    },
    intro,
    tables,
    notes,
    faqs,
    neighbors,
  };
}

export const KIND_HUB: Record<PaymentKind, { heading: string; blurb: string }> = {
  mortgage: { heading: "Mortgage payments by loan amount", blurb: "Monthly principal and interest from 5% to 8%, for 30, 20 and 15 years." },
  auto: { heading: "Car loan payments by amount", blurb: "Payments from 4% to 14% APR over 36 to 84 months." },
  personal: { heading: "Personal loan payments by amount", blurb: "Payments from 7% to 36% APR over 2 to 7 years." },
};
