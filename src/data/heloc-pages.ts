import { monthlyPayment } from "@/lib/finance";
import { helocInsights } from "@/data/payment-insights";
import {
  HELOC_AMOUNTS,
  HELOC_PAGES_PUBLISHED,
  HELOC_PAGES_UPDATED,
  helocSlug,
  PAYMENT_KINDS,
  PERSONAL_AMOUNTS,
  paymentSlug,
  rateLabel,
  shortUsd,
  usd,
  usd2,
  type PaymentPageData,
  type PaymentTable,
} from "./payment-pages";

/**
 * "HELOC payment on $50K" pages: one per amount, covering both ways to borrow
 * against a home — a variable-rate line of credit (interest-only draw period,
 * then amortizing repayment) and a fixed-rate home equity loan.
 */
export { HELOC_AMOUNTS, helocSlug };

/** Illustrative assumptions, stated on every page and on /methodology. */
export const HELOC_ASSUMPTIONS = {
  /** Example variable HELOC rate, near published national averages. */
  helocRate: 7.5,
  /** Example fixed home equity loan rate. */
  loanRate: 8.25,
  /** Interest-only draw period, years. */
  drawYears: 10,
  /** Amortizing repayment period after the draw, years. */
  repayYears: 20,
};

const H = HELOC_ASSUMPTIONS;
const DRAW = H.drawYears * 12;
const REPAY = H.repayYears * 12;

export const helocPageBySlug = (slug: string) => {
  const amount = HELOC_AMOUNTS.find((a) => helocSlug(a) === slug);
  return amount === undefined ? undefined : { slug, amount };
};

const pay = monthlyPayment;
const interestOnly = (amount: number, rate: number) => (amount * rate) / 100 / 12;

/** Total interest on a fully drawn HELOC: interest-only draw period, then amortizing repayment. */
const helocInterest = (amount: number, rate: number) =>
  interestOnly(amount, rate) * DRAW + pay(amount, rate, REPAY) * REPAY - amount;

const loanInterest = (amount: number, rate: number, months: number) =>
  pay(amount, rate, months) * months - amount;

export function buildHelocPage(slug: string, amount: number): PaymentPageData {
  const K = shortUsd(amount);
  const k = K.replace("$", "").toLowerCase();
  const A = usd(amount);
  const hr = H.helocRate;
  const lr = H.loanRate;
  const io = interestOnly(amount, hr);
  const repay = pay(amount, hr, REPAY);
  const amortNow = pay(amount, hr, REPAY);
  const loan10 = pay(amount, lr, 120);
  const loan15 = pay(amount, lr, 180);
  const loan20 = pay(amount, lr, 240);

  const rates = [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 11];

  const helocByRate: PaymentTable = {
    id: "heloc-by-rate",
    heading: `${K} HELOC payment by interest rate`,
    caption: `${A} fully drawn: interest-only for ${H.drawYears} years, then repaid over ${H.repayYears} years`,
    columns: [
      "Rate",
      "Interest-only (draw period)",
      `Repayment (${H.repayYears} yrs)`,
      "Increase",
      "Total interest",
    ],
    rows: rates.map((r) => {
      const a = interestOnly(amount, r);
      const b = pay(amount, r, REPAY);
      return {
        id: `heloc-${String(r).replace(".", "-")}`,
        cells: [rateLabel(r), usd2(a), usd2(b), `+${usd2(b - a)}`, usd(helocInterest(amount, r))],
      };
    }),
    note: "HELOC rates are variable (usually the prime rate plus a margin), so the payment changes when the rate does. Total interest assumes the full balance is drawn on day one and the rate never changes.",
  };

  const terms = [60, 120, 180, 240, 360];
  const loanByTerm: PaymentTable = {
    id: "home-equity-loan-by-term",
    heading: `${K} home equity loan payment by rate and term`,
    caption: `Fixed-rate ${A} home equity loan, monthly principal and interest`,
    columns: ["Rate", ...terms.map((m) => `${m / 12} years`)],
    rows: rates.map((r) => ({
      id: `loan-${String(r).replace(".", "-")}`,
      cells: [rateLabel(r), ...terms.map((m) => usd2(pay(amount, r, m)))],
    })),
    note: "Home equity loans pay out the full amount at closing and keep the same payment for the whole term.",
  };

  const compare: PaymentTable = {
    id: "heloc-vs-home-equity-loan",
    heading: `HELOC vs home equity loan for ${K}`,
    caption: `HELOC at ${rateLabel(hr)} (variable), home equity loan at ${rateLabel(lr)} (fixed)`,
    columns: ["Option", "Monthly payment", "Paid off in", "Total interest"],
    rows: [
      {
        id: "compare-heloc-io",
        cells: [
          `HELOC, interest-only draw`,
          `${usd2(io)} → ${usd2(repay)}`,
          `${H.drawYears + H.repayYears} years`,
          usd(helocInterest(amount, hr)),
        ],
      },
      {
        id: "compare-heloc-amortizing",
        cells: [
          `HELOC, paying principal from day one`,
          usd2(amortNow),
          `${H.repayYears} years`,
          usd(loanInterest(amount, hr, REPAY)),
        ],
      },
      ...[120, 180, 240].map((m) => ({
        id: `compare-loan-${m / 12}`,
        cells: [
          `Home equity loan, ${m / 12} years`,
          usd2(pay(amount, lr, m)),
          `${m / 12} years`,
          usd(loanInterest(amount, lr, m)),
        ],
      })),
    ],
    note: `The interest-only HELOC row shows the draw-period payment, then the payment once the ${H.repayYears}-year repayment starts. Rates are illustrative, near recent national averages — not offers.`,
  };

  const rateRise: PaymentTable = {
    id: "rate-changes",
    heading: `What a rate change does to a ${K} HELOC`,
    caption: `Starting from ${rateLabel(hr)}; the line's rate follows the prime rate`,
    columns: [
      "Rate change",
      "New rate",
      "Interest-only payment",
      `Repayment (${H.repayYears} yrs)`,
    ],
    rows: [-1, 0, 1, 2, 3].map((d) => {
      const r = hr + d;
      return {
        id: `change-${d}`,
        cells: [
          d === 0
            ? "Today's example"
            : `${d > 0 ? "+" : "−"}${Math.abs(d)} point${Math.abs(d) > 1 ? "s" : ""}`,
          rateLabel(r),
          usd2(interestOnly(amount, r)),
          usd2(pay(amount, r, REPAY)),
        ],
      };
    }),
    note: "Check the lifetime rate cap in your HELOC agreement; some lenders also let you lock part of the balance at a fixed rate.",
  };

  const balances = [0, 100000, 200000, 300000, 400000, 500000];
  const equity: PaymentTable = {
    id: "equity-needed",
    heading: `Home value needed to borrow ${K}`,
    caption: "Minimum home value at common combined loan-to-value (CLTV) limits",
    columns: ["Mortgage balance", "80% CLTV", "85% CLTV", "90% CLTV"],
    rows: balances.map((b) => ({
      id: `balance-${b / 1000}k`,
      cells: [
        usd(b),
        ...[0.8, 0.85, 0.9].map((l) => usd(Math.ceil((b + amount) / l / 1000) * 1000)),
      ],
    })),
    note: "Lenders add your mortgage balance and the new line, then cap the total at 80%–90% of the appraised value. Home values are rounded up to the next $1,000.",
  };

  const personalPage = PERSONAL_AMOUNTS.includes(amount)
    ? paymentSlug("personal", amount)
    : undefined;

  const idx = HELOC_AMOUNTS.indexOf(amount);
  const neighbors = [idx - 2, idx - 1, idx + 1, idx + 2]
    .map((i) => HELOC_AMOUNTS[i])
    .filter((a): a is number => a !== undefined)
    .map((a) => ({ slug: helocSlug(a), label: `HELOC payment on ${shortUsd(a)}` }));

  const intro = [
    `A **${K} HELOC** at ${rateLabel(hr)} costs about **${usd2(io)} a month** while you pay interest only during the ${H.drawYears}-year draw period. When repayment starts, the same balance over ${H.repayYears} years costs **${usd2(repay)} a month** — ${usd2(repay - io)} more. A fixed-rate ${K} **home equity loan** at ${rateLabel(lr)} costs ${usd2(loan10)} over 10 years, ${usd2(loan15)} over 15 or ${usd2(loan20)} over 20.`,
    `The tables below show both options at every rate from 6% to 11%, what happens if the HELOC rate rises, and how much your home must be worth to borrow ${A}. Plug in your own home value, balance and rate with the [[HELOC calculator|/calculators/heloc-calculator]].`,
  ];

  return {
    insights: helocInsights(amount, H.helocRate),
    slug,
    kind: "mortgage",
    amount,
    config: { ...PAYMENT_KINDS.mortgage, calculator: "heloc-calculator" },
    title: `HELOC Payment on ${K}: ${usd(io)}/Month Interest-Only`,
    h1: `HELOC payment on ${K}`,
    crumb: `${K} HELOC`,
    updated: HELOC_PAGES_UPDATED,
    published: HELOC_PAGES_PUBLISHED,
    neighborsHeading: "Other HELOC amounts",
    description: `A ${K} HELOC at ${rateLabel(hr)} costs ${usd2(io)}/month interest-only, then ${usd2(repay)} over ${H.repayYears} years. Home equity loan payments by rate and term.`,
    keywords: [
      `heloc payment on ${k}`,
      `${k} heloc payment`,
      `${k} home equity loan payment`,
      `home equity loan payment on ${amount}`,
      `monthly payment on ${k} heloc`,
      `${amount} heloc interest only payment`,
    ],
    headline: {
      payment: usd2(io),
      rate: rateLabel(hr),
      term: `${H.drawYears}-year draw`,
      totalInterest: usd2(repay),
      totalPaid: usd2(loan15),
      labels: [
        `HELOC interest-only payment at ${rateLabel(hr)}`,
        `After the draw period (${H.repayYears}-year repayment)`,
        `15-year home equity loan at ${rateLabel(lr)}`,
      ],
    },
    intro,
    tables: [helocByRate, loanByTerm, compare, rateRise, equity],
    notes: {
      heading: "Before you borrow against your home",
      items: [
        `**Your home is the collateral** — missed payments can lead to foreclosure, unlike a [[personal loan|/calculators/personal-loan-calculator]] or card.${personalPage ? ` Compare the [[${A} personal loan payment|/payments/${personalPage}]] table.` : ""}`,
        `**Variable vs fixed** — a [[HELOC|/glossary/heloc]] tracks the [[prime rate|/glossary/prime-rate]]; a [[home equity loan|/glossary/home-equity-loan]] locks the rate and payment.`,
        `**Interest-only periods** — paying only interest leaves the balance untouched; see [[interest-only loans|/glossary/interest-only-loan]] and plan for the higher repayment.`,
        `**How much you can borrow** — set by your [[combined loan-to-value|/glossary/loan-to-value]] and your [[equity|/glossary/equity]]; the [[HELOC calculator|/calculators/heloc-calculator]] works it out.`,
        `**Other ways to tap equity** — compare a [[cash-out refinance|/calculators/cash-out-refinance-calculator]], or use the [[debt consolidation calculator|/calculators/debt-consolidation-calculator]] if you are paying off cards.`,
      ],
    },
    faqs: [
      {
        q: `What is the monthly payment on a ${K} HELOC?`,
        a: `At ${rateLabel(hr)}, interest-only payments are ${usd2(io)} a month during the draw period. Paying principal and interest over ${H.repayYears} years costs ${usd2(repay)}. At 6.5% the interest-only payment would be ${usd2(interestOnly(amount, 6.5))}; at 9% it would be ${usd2(interestOnly(amount, 9))}.`,
      },
      {
        q: `What is the payment on a ${K} home equity loan?`,
        a: `At ${rateLabel(lr)} fixed, ${usd2(loan10)} a month over 10 years, ${usd2(loan15)} over 15 years and ${usd2(loan20)} over 20 years. Total interest is ${usd(loanInterest(amount, lr, 120))}, ${usd(loanInterest(amount, lr, 180))} and ${usd(loanInterest(amount, lr, 240))}.`,
      },
      {
        q: "How much does a HELOC payment go up after the draw period?",
        a: `On ${A} at ${rateLabel(hr)}, from ${usd2(io)} to ${usd2(repay)} a month — about ${Math.round((repay / io - 1) * 100)}% more — because principal is repaid over the remaining ${H.repayYears} years. Paying some principal during the draw period softens the jump.`,
      },
      {
        q: `How much equity do I need for a ${K} HELOC?`,
        a: `At an 85% combined loan-to-value limit, your mortgage balance plus ${A} must be no more than 85% of the home's value. With no mortgage that means a home worth at least ${usd(Math.ceil(amount / 0.85 / 1000) * 1000)}; with a $200,000 balance, at least ${usd(Math.ceil((200000 + amount) / 0.85 / 1000) * 1000)}.`,
      },
      {
        q: `Is a HELOC or a home equity loan better for ${K}?`,
        a: `A HELOC suits borrowing in stages or paying back quickly, since you pay interest only on what you draw. A home equity loan suits a one-time expense when you want a fixed rate and payment. Over 20 years the HELOC paying principal from day one costs ${usd(loanInterest(amount, hr, REPAY))} in interest at ${rateLabel(hr)} versus ${usd(loanInterest(amount, lr, 240))} for the loan at ${rateLabel(lr)} — if the HELOC rate does not rise.`,
      },
      {
        q: "Is HELOC interest tax deductible?",
        a: "Only when the money is used to buy, build or substantially improve the home that secures the loan, and within the mortgage-debt limits (IRS Publication 936). Interest on a HELOC used for a car, debts or other expenses is not deductible.",
      },
    ],
    neighbors,
  };
}
