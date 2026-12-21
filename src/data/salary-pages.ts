import { monthlyPayment } from "@/lib/finance";
import { salaryInsights } from "@/data/payment-insights";
import { HOUSE_ASSUMPTIONS } from "./house-pages";
import {
  HOUSE_PRICES,
  houseSlug,
  MORTGAGE_AMOUNTS,
  PAYMENT_KINDS,
  paymentSlug,
  rateLabel,
  SALARY_INCOMES,
  SALARY_PAGES_PUBLISHED,
  SALARY_PAGES_UPDATED,
  salarySlug,
  shortUsd,
  usd,
  usd2,
  type PaymentPageData,
  type PaymentTable,
} from "./payment-pages";

/**
 * "How much house can I afford on a $100K salary?" pages: one per gross salary.
 * They run the house-price pages backwards — from a housing budget set by the
 * 28/36/43% debt-to-income guidelines to the home price it buys, with the same
 * tax, insurance and PMI assumptions (HOUSE_ASSUMPTIONS).
 */
export { SALARY_INCOMES, salarySlug };

const A = HOUSE_ASSUMPTIONS;

export const salaryPageBySlug = (slug: string) => {
  const income = SALARY_INCOMES.find((i) => salarySlug(i) === slug);
  return income === undefined ? undefined : { slug, income };
};

/** Monthly cost per dollar of home price: P&I + PMI on the loan, tax + insurance on the value. */
function costPerDollar(downPct: number, rate: number) {
  const loanShare = 1 - downPct / 100;
  const pmi = downPct < 20 ? (loanShare * A.pmi) / 100 / 12 : 0;
  return loanShare * monthlyPayment(1, rate, 360) + pmi + (A.propertyTax + A.insurance) / 100 / 12;
}

/** Highest home price whose full monthly cost fits `budget`, rounded down to $1,000. */
const priceFor = (budget: number, downPct: number, rate = A.rate) =>
  Math.floor(Math.max(budget, 0) / costPerDollar(downPct, rate) / 1000) * 1000;

function breakdown(price: number, downPct: number, rate = A.rate) {
  const loan = price * (1 - downPct / 100);
  const pi = monthlyPayment(loan, rate, 360);
  const pmi = downPct < 20 ? (loan * A.pmi) / 100 / 12 : 0;
  const tax = (price * A.propertyTax) / 100 / 12;
  const ins = (price * A.insurance) / 100 / 12;
  return { loan, pi, pmi, tax, ins, total: pi + pmi + tax + ins };
}

const pctOf = (part: number, whole: number) =>
  `${((part / whole) * 100).toFixed(1).replace(/\.0$/, "")}%`;

/** House-price pages closest to `price` (one at or below, one above). */
function nearHouses(price: number) {
  const below = [...HOUSE_PRICES].reverse().find((p) => p <= price);
  const above = HOUSE_PRICES.find((p) => p > price);
  return [below, above].filter((p): p is number => p !== undefined);
}

export function buildSalaryPage(slug: string, income: number): PaymentPageData {
  const K = shortUsd(income);
  const k = K.replace("$", "").toLowerCase();
  const I = usd(income);
  const rate = A.rate;
  const r = rateLabel(rate);
  const monthly = income / 12;
  const h28 = monthly * 0.28;
  const h36 = monthly * 0.36;
  const h43 = monthly * 0.43;

  const p10 = priceFor(h28, 10);
  const p20 = priceFor(h28, 20);
  const p3 = priceFor(h28, 3);
  const p43 = priceFor(h43, 10);
  const b10 = breakdown(p10, 10);
  const perDebt100 = priceFor(100, 10);

  const downs = [3, 5, 10, 20];
  const byDown: PaymentTable = {
    id: "by-down-payment",
    heading: `House you can afford on a ${K} salary by down payment`,
    caption: `Housing cost held at 28% of ${I} gross income (${usd2(h28)}/month), 30-year fixed at ${r}`,
    columns: ["Down payment", "Home price", "Loan", "Cash down", "Cash to close", "Monthly cost"],
    rows: downs.map((d) => {
      const price = priceFor(h28, d);
      const c = breakdown(price, d);
      const down = (price * d) / 100;
      return {
        id: `down-${d}`,
        cells: [
          `${d}%`,
          usd(price),
          usd(c.loan),
          usd(down),
          usd(down + (c.loan * A.closing) / 100),
          usd2(c.total),
        ],
      };
    }),
    note: `Monthly cost includes principal and interest, property tax (${A.propertyTax}% of value a year), homeowners insurance (${A.insurance}%) and PMI (${A.pmi}% of the loan a year) below 20% down. Cash to close adds ${A.closing}% of the loan for closing costs. Home prices are rounded down to the nearest $1,000.`,
  };

  const guidelines: PaymentTable = {
    id: "by-guideline",
    heading: `${K} salary: conservative vs maximum home price`,
    caption: `10% down at ${r}, 30-year fixed, no other monthly debts`,
    columns: ["Guideline", "Housing budget / month", "Home price"],
    rows: [
      { label: "2.5× salary", price: income * 2.5 },
      { label: "28% of income (housing)", budget: h28 },
      { label: "3× salary", price: income * 3 },
      { label: "36% of income (all debts)", budget: h36 },
      { label: "43% of income (lender maximum)", budget: h43 },
    ]
      .map((g) => {
        const price = g.price ?? priceFor(g.budget ?? 0, 10);
        const budget = g.budget ?? breakdown(price, 10).total;
        return { label: g.label, price, budget };
      })
      .sort((a, b) => a.price - b.price)
      .map((g) => ({ cells: [g.label, usd2(g.budget), usd(g.price)] })),
    note: "The 28% and 36% ratios are the classic underwriting guidelines; 43% was the qualified-mortgage reference limit and many lenders still use it as a ceiling. Salary multiples ignore rates, taxes and debts, so treat them as a rough check only.",
  };

  const debtLevels = [0, 250, 500, 750, 1000, 1500];
  const byDebts: PaymentTable = {
    id: "by-debts",
    heading: "How car, student and card payments lower your budget",
    caption: `${I} salary, 10% down at ${r}. The 28/36 budget is the lower of 28% of income or 36% minus other debts`,
    columns: [
      "Other debts / month",
      "28/36 housing budget",
      "28/36 home price",
      "43% housing budget",
      "43% home price",
    ],
    rows: debtLevels.map((d) => {
      const conservative = Math.max(Math.min(h28, h36 - d), 0);
      const max = Math.max(h43 - d, 0);
      return {
        id: `debts-${d}`,
        cells: [
          usd(d),
          usd2(conservative),
          usd(priceFor(conservative, 10)),
          usd2(max),
          usd(priceFor(max, 10)),
        ],
      };
    }),
    note: `Every $100 a month of other debt payments takes about ${usd(perDebt100)} off the home price once the total-debt limit binds. Check your own ratio with the debt-to-income calculator.`,
  };

  const rates = [5.5, 5.75, 6, 6.25, 6.5, 6.75, 7, 7.25, 7.5];
  const byRate: PaymentTable = {
    id: "by-rate",
    heading: `Home price on a ${K} salary by mortgage rate`,
    caption: `Same ${usd2(h28)} monthly housing budget (28% of income), 30-year fixed`,
    columns: [
      "Rate",
      "Home price, 10% down",
      "Loan, 10% down",
      "Home price, 20% down",
      "Loan, 20% down",
    ],
    rows: rates.map((rt) => {
      const a = priceFor(h28, 10, rt);
      const b = priceFor(h28, 20, rt);
      return {
        id: `rate-${String(rt).replace(".", "-")}`,
        cells: [rateLabel(rt), usd(a), usd(a * 0.9), usd(b), usd(b * 0.8)],
      };
    }),
    note: "Rates are illustrative, not offers. Each quarter point changes the price you can afford by roughly 2%.",
  };

  const payment: PaymentTable = {
    id: "payment-breakdown",
    heading: `Monthly payment on a ${usd(p10)} home with 10% down`,
    caption: `${usd(b10.loan)} loan at ${r} for 30 years`,
    columns: ["Cost", "Per month", "Per year", "Share of gross income"],
    rows: [
      ["Principal & interest", b10.pi],
      ["PMI", b10.pmi],
      ["Property tax", b10.tax],
      ["Homeowners insurance", b10.ins],
      ["Total housing cost", b10.total],
    ].map(([label, v]) => ({
      cells: [
        label as string,
        usd2(v as number),
        usd((v as number) * 12),
        pctOf(v as number, monthly),
      ],
    })),
    note: "HOA dues, utilities and maintenance (often budgeted at 1% of the home's value a year) come on top.",
  };

  const houses = nearHouses(p10);
  const loanPage = MORTGAGE_AMOUNTS.reduce((best, a) =>
    Math.abs(a - b10.loan) < Math.abs(best - b10.loan) ? a : best,
  );

  const idx = SALARY_INCOMES.indexOf(income);
  const neighbors = [idx - 2, idx - 1, idx + 1, idx + 2]
    .map((i) => SALARY_INCOMES[i])
    .filter((i): i is number => i !== undefined)
    .map((i) => ({ slug: salarySlug(i), label: `House on a ${shortUsd(i)} salary` }));

  const intro = [
    `On a **${K} salary** you can comfortably afford a home of about **${usd(p10)}** with 10% down and a 30-year fixed rate of ${r}. That keeps the full housing cost — mortgage, property tax, insurance and PMI — at 28% of your ${usd2(monthly)} gross monthly income, or **${usd2(h28)} a month**. With 20% down the price rises to about ${usd(p20)}; with 3% down it is about ${usd(p3)}.`,
    `Lenders may approve more: at a 43% debt-to-income limit and no other debts, the same salary stretches to about ${usd(p43)}. The tables below show where each guideline lands, how much car, student-loan and card payments take off, and how the rate moves your price. Enter your own debts and down payment in the [[affordability calculator|/calculators/affordability-calculator]].`,
  ];

  return {
    insights: salaryInsights(income, p10, rate),
    slug,
    kind: "mortgage",
    amount: income,
    config: { ...PAYMENT_KINDS.mortgage, calculator: "affordability-calculator" },
    title: `How Much House Can I Afford on a ${K} Salary? (${shortUsd(p10)})`,
    h1: `How much house can I afford on a ${K} salary?`,
    crumb: `${K} salary`,
    updated: SALARY_PAGES_UPDATED,
    published: SALARY_PAGES_PUBLISHED,
    neighborsHeading: "Other salaries",
    description: `On a ${K} salary you can afford about a ${usd(p10)} home with 10% down at ${r} (28% rule), or up to ${usd(p43)} at 43% DTI. Tables by down payment, debts and rate.`,
    keywords: [
      `how much house can i afford on ${k} salary`,
      `how much house can i afford with a ${k} salary`,
      `how much house can i afford making ${k} a year`,
      `how much mortgage can i get with ${k} salary`,
      `${income} salary how much house`,
      `mortgage on ${k} salary`,
    ],
    headline: {
      payment: usd(p10),
      rate: r,
      term: "30-year",
      totalInterest: usd2(h28),
      totalPaid: usd(p43),
      labels: [
        `Home price at 28% of income, 10% down, ${r}`,
        "Monthly housing budget (28% of income)",
        "Lender maximum at 43% DTI, no other debts",
      ],
    },
    intro,
    tables: [byDown, guidelines, byDebts, byRate, payment],
    notes: {
      heading: "What moves your number",
      items: [
        `**Other debts** — lenders count car, student-loan and minimum card payments; see your ratio with the [[debt-to-income calculator|/calculators/debt-to-income-calculator]] and the [[debt-to-income|/glossary/debt-to-income]] guide.`,
        `**Down payment** — each extra dollar down raises the price you can afford by roughly 80–85 cents (tax and insurance grow with the price), and 20% down removes [[PMI|/glossary/pmi]]. FHA loans allow 3.5% down with their own premiums ([[FHA loan calculator|/calculators/fha-loan-calculator]]).`,
        `**Property tax** — from about 0.3% to over 2% of value depending on the state, which can move the price by tens of thousands; set yours in the [[mortgage calculator|/calculators/mortgage-calculator]].`,
        ...houses.map(
          (p) =>
            `**Full cost of a ${shortUsd(p)} house** — payment by down payment, income needed and cash to close on the [[mortgage on a ${shortUsd(p)} house|/payments/${houseSlug(p)}]] page.`,
        ),
        `**Loan-size tables** — every rate and term for a ${usd(loanPage)} loan on the [[${usd(loanPage)} mortgage payment|/payments/${paymentSlug("mortgage", loanPage)}]] page.`,
        `**Buying a car too?** Check what fits next to the mortgage with the [[car affordability calculator|/calculators/car-affordability-calculator]].`,
      ],
    },
    faqs: [
      {
        q: `How much house can I afford on a ${K} salary?`,
        a: `About ${usd(p10)} with 10% down at ${r}, keeping housing costs to 28% of gross income (${usd2(h28)} a month). With 20% down it is about ${usd(p20)}. If you have no other debts, lenders may approve up to about ${usd(p43)} at a 43% debt-to-income ratio.`,
      },
      {
        q: `What mortgage payment can I afford making ${I} a year?`,
        a: `Your gross monthly income is ${usd2(monthly)}. The 28% guideline puts total housing cost at ${usd2(h28)} a month, the 36% total-debt guideline at ${usd2(h36)} including other debts, and a 43% lender ceiling at ${usd2(h43)}.`,
      },
      {
        q: `How much mortgage can I get with a ${K} salary?`,
        a: `With 10% down at ${r}, a loan of about ${usd(b10.loan)} keeps you at the 28% guideline, and about ${usd(p43 * 0.9)} is the most at 43% DTI with no other debts. Your credit score, debts and the lender's own limits decide the final figure.`,
      },
      {
        q: `Is 3 times my salary a good rule for a ${K} income?`,
        a: `Three times ${I} is ${usd(income * 3)}, compared with ${usd(p10)} from the 28% rule at ${r} with 10% down. Salary multiples ignore rates, taxes and debts, so at today's rates they can overstate or understate what fits your budget.`,
      },
      {
        q: "How much do car or student loan payments reduce what I can afford?",
        a: `Once the total-debt limit binds, each $100 of monthly payments cuts the home price by about ${usd(perDebt100)} at ${r} with 10% down. Paying off a car loan before applying can raise your budget more than a lower rate.`,
      },
      {
        q: `How much do I need for a down payment on a ${K} salary?`,
        a: `For the ${usd(p10)} home, 10% down is ${usd(p10 * 0.1)} plus about ${usd((b10.loan * A.closing) / 100)} in closing costs. With 3% down on a ${usd(p3)} home you need ${usd(p3 * 0.03)} down, and PMI is added until you reach 20% equity.`,
      },
    ],
    neighbors,
  };
}
