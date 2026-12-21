import { monthlyPayment } from "@/lib/finance";
import { houseInsights } from "@/data/payment-insights";
import {
  HOUSE_PAGES_PUBLISHED,
  HOUSE_PAGES_UPDATED,
  HOUSE_PRICES,
  houseSlug,
  MORTGAGE_AMOUNTS,
  PAYMENT_KINDS,
  paymentSlug,
  rateLabel,
  SALARY_INCOMES,
  salarySlug,
  shortUsd,
  usd,
  usd2,
  type PaymentPageData,
  type PaymentTable,
} from "./payment-pages";

/**
 * "How much is a mortgage on a $400K house?" pages: one per home price, built
 * around the down payment (the loan-amount tables live on the *-mortgage-payment
 * pages). Every figure is computed from the stated assumptions below.
 * The price list and slugs live in payment-pages.ts (HOUSE_PRICES, houseSlug).
 */
export { HOUSE_PRICES, houseSlug };

/** Illustrative national assumptions, stated on every page. */
export const HOUSE_ASSUMPTIONS = {
  rate: 6.5,
  /** Effective property tax, % of home value per year. */
  propertyTax: 1.0,
  /** Homeowners insurance, % of home value per year. */
  insurance: 0.5,
  /** Private mortgage insurance, % of the loan per year when under 20% down. */
  pmi: 0.6,
  /** Buyer closing costs, % of the loan. */
  closing: 3,
};

const A = HOUSE_ASSUMPTIONS;

export const housePageBySlug = (slug: string) => {
  const price = HOUSE_PRICES.find((p) => houseSlug(p) === slug);
  return price === undefined ? undefined : { slug, price };
};

const pay = monthlyPayment;

interface Cost {
  loan: number;
  pi: number;
  pmi: number;
  tax: number;
  ins: number;
  total: number;
}

function monthlyCost(price: number, downPct: number, rate = A.rate, months = 360): Cost {
  const loan = price * (1 - downPct / 100);
  const pi = pay(loan, rate, months);
  const pmi = downPct < 20 ? (loan * A.pmi) / 100 / 12 : 0;
  const tax = (price * A.propertyTax) / 100 / 12;
  const ins = (price * A.insurance) / 100 / 12;
  return { loan, pi, pmi, tax, ins, total: pi + pmi + tax + ins };
}

/** Gross annual income at which housing costs equal 28% of monthly income. */
const incomeFor = (monthly: number) => (monthly / 0.28) * 12;

function balanceAfter(loan: number, rate: number, months: number, paid: number) {
  const r = rate / 100 / 12;
  return loan * Math.pow(1 + r, paid) - pay(loan, rate, months) * ((Math.pow(1 + r, paid) - 1) / r);
}

export function buildHousePage(slug: string, price: number): PaymentPageData {
  const P = usd(price);
  const K = shortUsd(price);
  const rate = A.rate;
  const r = rateLabel(rate);
  const c20 = monthlyCost(price, 20);
  const c10 = monthlyCost(price, 10);
  const c5 = monthlyCost(price, 5);
  const c3 = monthlyCost(price, 3);
  const interest20 = c20.pi * 360 - c20.loan;
  const pi15 = pay(c20.loan, rate, 180);
  const interest15 = pi15 * 180 - c20.loan;
  const downs = [3, 5, 10, 15, 20, 25];

  const byDown: PaymentTable = {
    id: "by-down-payment",
    heading: `Monthly cost of a ${K} house by down payment`,
    caption: `${P} home, 30-year fixed at ${r}, with property tax, insurance and PMI`,
    columns: [
      "Down payment",
      "Cash down",
      "Loan",
      "Principal & interest",
      "PMI",
      "Tax + insurance",
      "Total per month",
    ],
    rows: downs.map((d) => {
      const c = monthlyCost(price, d);
      return {
        id: `down-${d}`,
        cells: [
          `${d}%`,
          usd((price * d) / 100),
          usd(c.loan),
          usd2(c.pi),
          c.pmi ? usd2(c.pmi) : "—",
          usd2(c.tax + c.ins),
          usd2(c.total),
        ],
      };
    }),
    note: `Property tax at ${A.propertyTax}% and insurance at ${A.insurance}% of the home's value a year, PMI at ${A.pmi}% of the loan a year below 20% down. All three vary widely by state and insurer.`,
  };

  const rates = [5.5, 5.75, 6, 6.25, 6.5, 6.75, 7, 7.25, 7.5];
  const byRate: PaymentTable = {
    id: "by-rate",
    heading: `Payment on a ${K} house by interest rate`,
    caption: `${P} home with 20% down (${usd(c20.loan)} loan)`,
    columns: [
      "Rate",
      "30-year P&I",
      "15-year P&I",
      "30-year total with tax & insurance",
      "10% down, 30-year total",
    ],
    rows: rates.map((rt) => {
      const a = monthlyCost(price, 20, rt);
      const b = monthlyCost(price, 10, rt);
      return {
        id: `rate-${String(rt).replace(".", "-")}`,
        cells: [
          rateLabel(rt),
          usd2(a.pi),
          usd2(pay(a.loan, rt, 180)),
          usd2(a.total),
          usd2(b.total),
        ],
      };
    }),
    note: "The 10% down column includes PMI. Rates are illustrative, not offers.",
  };

  const income: PaymentTable = {
    id: "income-needed",
    heading: `Income needed to afford a ${K} house`,
    caption: `Gross income at which the full monthly cost is 28% of income, 30-year loan`,
    columns: ["Down payment", ...[6, 6.5, 7].map((rt) => `At ${rateLabel(rt)}`)],
    rows: [3, 5, 10, 20].map((d) => ({
      cells: [
        `${d}% down`,
        ...[6, 6.5, 7].map((rt) => usd(incomeFor(monthlyCost(price, d, rt).total))),
      ],
    })),
    note: "Based on the 28% housing guideline. Lenders also cap total debt (car, student and card payments included) at around 36%–43% of income, so existing debts raise the income you need.",
  };

  const cash: PaymentTable = {
    id: "cash-to-close",
    heading: `Cash needed to buy a ${K} house`,
    caption: `Down payment plus estimated closing costs (${A.closing}% of the loan)`,
    columns: ["Down payment", "Down payment amount", "Closing costs", "Cash to close"],
    rows: [3, 5, 10, 20].map((d) => {
      const loan = price * (1 - d / 100);
      const down = (price * d) / 100;
      const closing = (loan * A.closing) / 100;
      return { cells: [`${d}%`, usd(down), usd(closing), usd(down + closing)] };
    }),
    note: "Closing costs commonly run 2%–5% of the loan; your Loan Estimate lists the real figures. Seller credits and assistance programs can reduce the cash you bring.",
  };

  const equity: PaymentTable = {
    id: "equity",
    heading: "Equity and interest over time (20% down)",
    caption: `${usd(c20.loan)} loan at ${r}, 30-year vs 15-year, home value unchanged`,
    columns: ["After", "30-year balance", "30-year equity", "15-year balance", "15-year equity"],
    rows: [12, 60, 120, 180].map((m) => {
      const b30 = balanceAfter(c20.loan, rate, 360, m);
      const b15 = Math.max(0, balanceAfter(c20.loan, rate, 180, m));
      return { cells: [`${m / 12} yr`, usd(b30), usd(price - b30), usd(b15), usd(price - b15)] };
    }),
    note: `Total interest over the full term: ${usd(interest20)} on the 30-year loan vs ${usd(interest15)} on the 15-year loan.`,
  };

  const loanPage = MORTGAGE_AMOUNTS.includes(c20.loan)
    ? paymentSlug("mortgage", c20.loan)
    : undefined;
  const pricePage = MORTGAGE_AMOUNTS.includes(price) ? paymentSlug("mortgage", price) : undefined;

  const intro = [
    `A **${K} house** costs about **${usd2(c20.total)} a month** with 20% down (${usd(price * 0.2)}) and a 30-year fixed rate of ${r}: ${usd2(c20.pi)} of principal and interest plus about ${usd2(c20.tax + c20.ins)} for property tax and insurance. With 10% down it is about ${usd2(c10.total)} including PMI, and with 3% down about ${usd2(c3.total)}.`,
    `The tables below break that down by down payment and rate, show the income lenders typically want and the cash you need at closing. Taxes and insurance here are national-average style estimates — enter your own in the [[mortgage calculator|/calculators/mortgage-calculator]] or pick your state for local property tax.`,
  ];

  const idx = HOUSE_PRICES.indexOf(price);
  const neighbors = [
    HOUSE_PRICES[idx - 2],
    HOUSE_PRICES[idx - 1],
    HOUSE_PRICES[idx + 1],
    HOUSE_PRICES[idx + 2],
  ]
    .filter((p): p is number => p !== undefined)
    .map((p) => ({ slug: houseSlug(p), label: `Mortgage on a ${shortUsd(p)} house` }));

  // Salary page closest to the income this price needs with 10% down.
  const needed10 = incomeFor(c10.total);
  const closest = SALARY_INCOMES.reduce((best, i) =>
    Math.abs(i - needed10) < Math.abs(best - needed10) ? i : best,
  );
  const salaryNear = Math.abs(closest - needed10) / needed10 <= 0.2 ? closest : undefined;
  const plain = price.toLocaleString("en-US");
  const k = K.replace("$", "").toLowerCase();

  return {
    insights: houseInsights(price, A.rate),
    slug,
    kind: "mortgage",
    amount: price,
    config: { ...PAYMENT_KINDS.mortgage, calculator: "mortgage-calculator" },
    title: `How Much Is a Mortgage on a ${K} House? (${usd(c20.total)}/mo)`,
    h1: `How much is a mortgage on a ${K} house?`,
    crumb: `${K} house`,
    updated: HOUSE_PAGES_UPDATED,
    published: HOUSE_PAGES_PUBLISHED,
    neighborsHeading: "Other home prices",
    description: `A ${K} house costs about ${usd2(c20.total)}/month with 20% down at ${r} (30 years), or ${usd2(c10.total)} with 10% down. Payments by rate, income needed and cash to close.`,
    keywords: [
      `mortgage on a ${k} house`,
      `how much is a mortgage on a ${k} house`,
      `monthly payment on a ${k} house`,
      `${plain} house payment`,
      `income to afford a ${k} house`,
      `down payment on a ${k} house`,
    ],
    headline: {
      payment: usd2(c20.total),
      rate: r,
      term: "30-year",
      totalInterest: usd(incomeFor(c20.total)),
      totalPaid: usd(price * 0.2 + (c20.loan * A.closing) / 100),
      labels: [
        `Monthly cost with 20% down at ${r}`,
        "Income needed (28% rule)",
        "Cash to close with 20% down",
      ],
    },
    intro,
    tables: [byDown, byRate, income, cash, equity],
    notes: {
      heading: "What changes your real payment",
      items: [
        `**Property tax** — from about 0.3% to over 2% of value depending on the state; see the [[state mortgage calculators|/calculators/mortgage-calculator]].`,
        `**Mortgage insurance** — PMI ends once you reach 20%–22% equity ([[PMI calculator|/calculators/pmi-calculator]]). FHA loans need 3.5% down but charge their own premiums ([[FHA loan calculator|/calculators/fha-loan-calculator]]).`,
        `**Your rate** — credit score, points and loan type all move it; compare buying points with the [[mortgage points calculator|/calculators/mortgage-points-calculator]].`,
        `**Your budget** — check the full picture with the [[affordability calculator|/calculators/affordability-calculator]] and [[debt-to-income calculator|/calculators/debt-to-income-calculator]].`,
        ...(loanPage
          ? [
              `**Loan-amount tables** — every rate and term for the ${usd(c20.loan)} loan on the [[${usd(c20.loan)} mortgage payment|/payments/${loanPage}]] page.`,
            ]
          : []),
        ...(pricePage
          ? [
              `**Borrowing the full ${P}?** See the [[${P} mortgage payment|/payments/${pricePage}]] table.`,
            ]
          : []),
        ...(salaryNear
          ? [
              `**Starting from your salary?** See [[how much house you can afford on a ${shortUsd(salaryNear)} salary|/payments/${salarySlug(salaryNear)}]].`,
            ]
          : []),
        `**Terms used** — [[PITI|/glossary/piti]], [[loan-to-value|/glossary/loan-to-value]], [[closing costs|/glossary/closing-costs]].`,
      ],
    },
    faqs: [
      {
        q: `How much is a mortgage on a ${K} house?`,
        a: `With 20% down and a 30-year fixed rate of ${r}, principal and interest are ${usd2(c20.pi)} a month. Adding estimated property tax and insurance brings it to about ${usd2(c20.total)}. With 10% down the total is about ${usd2(c10.total)} including PMI.`,
      },
      {
        q: `How much do I need to make to afford a ${K} house?`,
        a: `Keeping housing costs at 28% of gross income, about ${usd(incomeFor(c20.total))} a year with 20% down at ${r}, or ${usd(incomeFor(c5.total))} with 5% down. Other debts raise that figure.`,
      },
      {
        q: `How much is the down payment on a ${K} house?`,
        a: `${usd(price * 0.03)} at 3% (conventional minimum), ${usd(price * 0.035)} at 3.5% (FHA), ${usd(price * 0.1)} at 10% and ${usd(price * 0.2)} at 20%, which avoids PMI. Add roughly ${usd((price * 0.8 * A.closing) / 100)}–${usd((price * 0.97 * A.closing) / 100)} for closing costs.`,
      },
      {
        q: `What is the monthly payment on a ${K} house with 5% down?`,
        a: `About ${usd2(c5.total)} at ${r} over 30 years: ${usd2(c5.pi)} principal and interest on a ${usd(c5.loan)} loan, ${usd2(c5.pmi)} PMI and ${usd2(c5.tax + c5.ins)} tax and insurance.`,
      },
      {
        q: `Should I get a 15-year or 30-year mortgage on a ${K} house?`,
        a: `With 20% down at ${r}, the 15-year payment is ${usd2(pi15)} versus ${usd2(c20.pi)} — ${usd2(pi15 - c20.pi)} more a month — but it saves ${usd(interest20 - interest15)} in interest. In practice 15-year rates are usually somewhat lower, which widens the saving.`,
      },
    ],
    neighbors,
  };
}
