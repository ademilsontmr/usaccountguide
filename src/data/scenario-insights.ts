/**
 * Computed, scenario-specific content for /scenarios/* pages: sensitivity
 * tables, year-by-year breakdowns, milestones, takeaways and FAQs whose
 * answers are exact figures. Every number comes from the same formulas as the
 * calculators (see data/calculators.ts compute functions), so the pages carry
 * data a reader cannot get from a generic article — and nothing is invented.
 */
import { monthlyPayment } from "@/lib/finance";
import {
  amort,
  crossoverMonth,
  duration,
  halfPaidMonth,
  longDuration,
  pct,
  signed,
  uniqSorted,
  usd,
  usd2,
  YEARLY_COLUMNS,
  yearlyRows,
  type InsightTable,
} from "@/lib/insights";
import type { Scenario } from "./scenarios";
import { HOUSE_PRICES, houseSlug, shortUsd } from "./payment-pages";

export type { InsightTable };

type Values = Partial<
  Record<
    | "amount"
    | "rate"
    | "years"
    | "price"
    | "trade"
    | "tax"
    | "down"
    | "insurance"
    | "payment"
    | "balance"
    | "income"
    | "debts"
    | "dti"
    | "extra",
    number
  >
>;

export interface ScenarioInsights {
  takeaways: string[];
  tables: InsightTable[];
  faqs: { q: string; a: string }[];
  assumptions: string[];
}

/* ------------------------------------------------------------------ */
/* Amortizing loans: personal loans and auto loans                     */
/* ------------------------------------------------------------------ */

function amortizingInsights(opts: {
  principal: number;
  rate: number;
  months: number;
  label: string; // "loan" | "car loan"
  termOptions: number[]; // months
}): Omit<ScenarioInsights, "assumptions"> {
  const { principal, rate, months, label, termOptions } = opts;
  const base = amort(principal, rate, months);
  const years = months / 12;

  const rates = uniqSorted(
    [rate - 4, rate - 2, rate - 1, rate, rate + 1, rate + 2, rate + 4].filter((r) => r > 0),
  );
  const rateRows = rates.map((r) => {
    const a = amort(principal, r, months);
    return [pct(r), usd2(a.payment), usd(a.interest), signed(a.interest - base.interest)];
  });

  const terms = uniqSorted([...termOptions, months]);
  const termRows = terms.map((m) => {
    const a = amort(principal, rate, m);
    return [
      `${m} months (${duration(m)})`,
      usd2(a.payment),
      usd(a.interest),
      signed(a.interest - base.interest),
    ];
  });

  const extras = uniqSorted([25, 50, 100, 200].map((e) => (principal >= 30000 ? e * 2 : e)));
  const extraRows = extras.map((e) => {
    const a = amort(principal, rate, months, e);
    return [
      `+${usd(e)}/mo`,
      usd2(a.payment),
      duration(a.schedule.length),
      duration(months - a.schedule.length),
      usd(base.interest - a.interest),
    ];
  });

  const cross = crossoverMonth(base.schedule);
  const half = halfPaidMonth(base.schedule, principal);
  const per1000 = (base.interest / principal) * 1000;
  const lower2 = amort(principal, Math.max(rate - 2, 0.01), months);
  const shorter = months > 24 ? amort(principal, rate, months - 12) : undefined;
  const extra50 = amort(principal, rate, months, extras[1]!);
  const first = base.schedule[0]!;

  const takeaways = [
    `Every $1,000 borrowed at ${pct(rate)} for ${years} years costs **${usd2(per1000)}** in interest — ${usd(base.interest)} on the full ${usd(principal)}.`,
    `Your first payment of ${usd2(base.payment)} is ${usd2(first.interest)} interest and ${usd2(first.principal)} principal (${pct((first.interest / base.payment) * 100, 0)} interest).`,
    cross && cross > 1
      ? `From **month ${cross}** onward, more of each payment goes to principal than to interest.`
      : `Principal outweighs interest from the very first payment, because the rate is low relative to the term.`,
    half ? `Half of the ${label} balance is repaid by **month ${half}** of ${months}.` : "",
    `A rate 2 points lower (${pct(Math.max(rate - 2, 0.01))}) would save **${usd(base.interest - lower2.interest)}** over the full term — shop several lenders before you sign.`,
    shorter
      ? `Taking ${months - 12} months instead of ${months} raises the payment by ${usd2(shorter.payment - base.payment)} but saves **${usd(base.interest - shorter.interest)}** in interest.`
      : "",
  ].filter(Boolean);

  const tables: InsightTable[] = [
    {
      id: "year-by-year",
      title: "Year-by-year breakdown",
      intro: `How the ${usd(principal)} balance falls each year at ${pct(rate)}. Interest is charged on the remaining balance, so the interest column shrinks as you pay down [[principal|/glossary/principal]].`,
      columns: YEARLY_COLUMNS,
      rows: yearlyRows(base.schedule, principal),
    },
    {
      id: "rate-comparison",
      title: `Same ${label}, different interest rates`,
      intro: `${usd(principal)} over ${months} months at nearby rates. Your credit score is the biggest driver of which row you land on — see [[how credit scores affect borrowing costs|/guides/credit-score-and-borrowing-costs]].`,
      columns: ["Rate", "Monthly payment", "Total interest", "vs this scenario"],
      rows: rateRows,
      highlight: rates.indexOf(Math.round(rate * 100) / 100),
    },
    {
      id: "term-comparison",
      title: "Shorter vs longer terms",
      intro: `${usd(principal)} at ${pct(rate)} over different terms. A longer term lowers the payment but keeps the balance outstanding longer, so total interest rises.`,
      columns: ["Term", "Monthly payment", "Total interest", "vs this scenario"],
      rows: termRows,
      highlight: terms.indexOf(months),
    },
    {
      id: "extra-payments",
      title: "Paying a little extra each month",
      intro: `Adding a fixed amount to every payment goes straight to principal. Confirm your lender has no prepayment penalty first; model your own amount in the [[extra payment calculator|/calculators/extra-payment-calculator]].`,
      columns: ["Extra", "New payment", "Paid off in", "Time saved", "Interest saved"],
      rows: extraRows,
    },
  ];

  const faqs = [
    {
      q: `How much interest will I pay on a ${usd(principal)} ${label} at ${pct(rate)} for ${years} years?`,
      a: `${usd(base.interest)} in total, on top of the ${usd(principal)} you borrow, for ${usd(base.paid)} repaid over ${months} payments of ${usd2(base.payment)}. That assumes a fixed rate, no fees and on-time payments.`,
    },
    {
      q: `How much would a lower rate save on this ${label}?`,
      a: `At ${pct(Math.max(rate - 2, 0.01))} instead of ${pct(rate)}, the payment falls to ${usd2(lower2.payment)} and total interest drops by ${usd(base.interest - lower2.interest)}. See the rate table above for other rates.`,
    },
    {
      q: `How much faster is payoff with an extra ${usd(extras[1]!)} a month?`,
      a: `Paying ${usd2(extra50.payment)} instead of ${usd2(base.payment)} clears the ${label} in ${longDuration(extra50.schedule.length)} — ${longDuration(months - extra50.schedule.length)} early — and saves ${usd(base.interest - extra50.interest)} in interest.`,
    },
    ...(shorter
      ? [
          {
            q: `Is a ${months - 12}-month term better than ${months} months?`,
            a: `It costs ${usd2(shorter.payment - base.payment)} more per month but ${usd(base.interest - shorter.interest)} less in total interest. Choose the shorter term only if the higher payment still leaves room in your budget for savings and emergencies.`,
          },
        ]
      : []),
  ];

  return { takeaways, tables, faqs };
}

/* ------------------------------------------------------------------ */
/* Mortgages                                                           */
/* ------------------------------------------------------------------ */

function mortgageMonthly(
  price: number,
  downPct: number,
  rate: number,
  years: number,
  taxPct: number,
  insurance: number,
) {
  const principal = price * (1 - downPct / 100);
  const months = years * 12;
  const a = amort(principal, rate, months);
  const tax = (price * (taxPct / 100)) / 12;
  const ins = insurance / 12;
  const ltv = (principal / price) * 100;
  const pmi = ltv > 80 ? (principal * 0.006) / 12 : 0;
  return { principal, a, tax, ins, pmi, total: a.payment + tax + ins + pmi };
}

function mortgageInsights(v: Values): Omit<ScenarioInsights, "assumptions"> {
  const { price, rate, down, years, tax, insurance } = v as Record<
    "price" | "rate" | "down" | "years" | "tax" | "insurance",
    number
  >;
  const base = mortgageMonthly(price, down, rate, years, tax, insurance);
  const principal = base.principal;
  const first = base.a.schedule[0]!;
  const cross = crossoverMonth(base.a.schedule);
  const half = halfPaidMonth(base.a.schedule, principal);

  const rates = uniqSorted(
    [rate - 1, rate - 0.5, rate - 0.25, rate, rate + 0.25, rate + 0.5, rate + 1].filter(
      (r) => r > 0,
    ),
  );
  const rateRows = rates.map((r) => {
    const m = mortgageMonthly(price, down, r, years, tax, insurance);
    return [
      pct(r),
      usd2(m.a.payment),
      usd2(m.total),
      usd(m.a.interest),
      signed(m.a.interest - base.a.interest),
    ];
  });

  const fifteen = mortgageMonthly(price, down, Math.max(rate - 0.5, 0.01), 15, tax, insurance);
  const fifteenSame = mortgageMonthly(price, down, rate, 15, tax, insurance);
  const termRows = [
    [`30 years at ${pct(rate)}`, usd2(base.a.payment), usd(base.a.interest), "—"],
    [
      `15 years at ${pct(rate)}`,
      usd2(fifteenSame.a.payment),
      usd(fifteenSame.a.interest),
      signed(fifteenSame.a.interest - base.a.interest),
    ],
    [
      `15 years at ${pct(Math.max(rate - 0.5, 0.01))}`,
      usd2(fifteen.a.payment),
      usd(fifteen.a.interest),
      signed(fifteen.a.interest - base.a.interest),
    ],
  ];

  const downs = uniqSorted([3, 5, 10, 15, 20, 25]);
  const downRows = downs.map((d) => {
    const m = mortgageMonthly(price, d, rate, years, tax, insurance);
    return [
      `${d}% (${usd((price * d) / 100)})`,
      usd(m.principal),
      m.pmi ? usd2(m.pmi) : "None",
      usd2(m.total),
      usd(m.a.interest),
    ];
  });

  const milestoneYears = [1, 5, 10, 15, 20, 25, 30].filter((y) => y <= years);
  const equityRows = yearlyRows(base.a.schedule, principal, milestoneYears).map((row, i) => {
    const year = milestoneYears[i] ?? years;
    const balance = base.a.schedule[Math.min(year * 12, base.a.schedule.length) - 1]!.balance;
    return [...row.slice(0, 5), usd(price - balance)];
  });

  const quarterPoint = mortgageMonthly(price, down, rate - 0.25, years, tax, insurance);
  const takeaways = [
    `Out of your first ${usd2(base.a.payment)} principal-and-interest payment, **${usd2(first.interest)}** is interest and only ${usd2(first.principal)} builds equity.`,
    cross
      ? `Principal overtakes interest in **month ${cross}** (year ${Math.ceil(cross / 12)}).`
      : "",
    half
      ? `You owe less than half of the ${usd(principal)} loan only after **year ${Math.ceil(half / 12)}**.`
      : "",
    `Over ${years} years you pay **${usd(base.a.interest)}** in interest — ${pct((base.a.interest / price) * 100, 0)} of the home's price.`,
    `Every 0.25-point rate cut saves about **${usd2(base.a.payment - quarterPoint.a.payment)}/month** and ${usd(base.a.interest - quarterPoint.a.interest)} over the loan — the number to weigh against the upfront cost of [[discount points|/calculators/mortgage-points-calculator]], and a reason to compare several lenders.`,
    `A 15-year loan at ${pct(rate)} costs ${usd2(fifteenSame.a.payment - base.a.payment)} more per month but saves **${usd(base.a.interest - fifteenSame.a.interest)}** in interest.`,
  ].filter(Boolean);

  const tables: InsightTable[] = [
    {
      id: "equity-milestones",
      title: "Equity and balance over time",
      intro: `Snapshot of the ${usd(principal)} loan at key anniversaries. "Equity" assumes the home stays worth ${usd(price)}; appreciation would add to it. Learn how [[amortization|/glossary/amortization]] front-loads interest.`,
      columns: [...YEARLY_COLUMNS.slice(0, 5), "Equity"],
      rows: equityRows,
    },
    {
      id: "rate-comparison",
      title: "How the mortgage rate changes your payment",
      intro: `${usd(principal)} borrowed over ${years} years. "Total monthly" adds estimated property tax and insurance${base.pmi ? " and PMI" : ""} from the assumptions below.`,
      columns: [
        "Rate",
        "Principal & interest",
        "Total monthly",
        "Lifetime interest",
        "vs this scenario",
      ],
      rows: rateRows,
      highlight: rates.indexOf(Math.round(rate * 100) / 100),
    },
    {
      id: "term-comparison",
      title: "30-year vs 15-year",
      intro: `15-year mortgages usually price below 30-year loans; the last row assumes an illustrative 0.5-point discount. Compare both in our [[15 vs 30-year mortgage guide|/guides/15-vs-30-year-mortgage]].`,
      columns: ["Loan", "Principal & interest", "Lifetime interest", "vs 30-year"],
      rows: termRows,
      highlight: 0,
    },
    {
      id: "down-payment",
      title: "Different down payments on this home",
      intro: `Below 20% down, conventional loans add [[private mortgage insurance|/glossary/pmi]] until the balance reaches 80% of the home's value. PMI is estimated at 0.6% of the loan per year.`,
      columns: ["Down payment", "Loan amount", "PMI / month", "Total monthly", "Lifetime interest"],
      rows: downRows,
      highlight: downs.indexOf(down),
    },
  ];

  const faqs = [
    {
      q: `What is the monthly payment on a ${usd(price)} house with ${down}% down at ${pct(rate)}?`,
      a: `About ${usd2(base.total)}: ${usd2(base.a.payment)} principal and interest, ${usd2(base.tax)} property tax and ${usd2(base.ins)} insurance${base.pmi ? `, plus ${usd2(base.pmi)} PMI` : ""}. Taxes and insurance vary by county — adjust them in the [[mortgage calculator|/calculators/mortgage-calculator]].`,
    },
    {
      q: `How much interest will I pay over ${years} years?`,
      a: `${usd(base.a.interest)} if you keep the loan to term and make only the scheduled payments — more than ${pct((base.a.interest / principal) * 100, 0)} of the ${usd(principal)} borrowed.`,
    },
    {
      q: `How much income do I need for this mortgage?`,
      a: `Using the common 28% housing guideline, a ${usd2(base.total)} monthly payment needs about ${usd((base.total / 0.28) * 12)} of gross annual income. Lenders also cap total debts near 36–43% of income; see [[debt-to-income ratio|/glossary/debt-to-income]].`,
    },
    {
      q: `How much do I save with a 15-year mortgage instead?`,
      a: `At the same ${pct(rate)} rate, ${usd(base.a.interest - fifteenSame.a.interest)} in interest, for ${usd2(fifteenSame.a.payment - base.a.payment)} more per month.`,
    },
  ];

  return { takeaways, tables, faqs };
}

/* ------------------------------------------------------------------ */
/* Credit card / revolving debt payoff                                 */
/* ------------------------------------------------------------------ */

function payoff(balance: number, rate: number, payment: number) {
  const r = rate / 100 / 12;
  if (payment <= balance * r) return undefined;
  let bal = balance;
  let months = 0;
  let interest = 0;
  while (bal > 0.01 && months < 720) {
    months++;
    const i = bal * r;
    interest += i;
    bal -= Math.min(payment - i, bal);
  }
  return { months, interest };
}

function debtInsights(v: Values): Omit<ScenarioInsights, "assumptions"> {
  const { balance, rate, payment } = v as Record<"balance" | "rate" | "payment", number>;
  const base = payoff(balance, rate, payment)!;
  const firstInterest = (balance * rate) / 100 / 12;

  const payments = uniqSorted(
    [payment * 0.75, payment, payment * 1.25, payment * 1.5, payment * 2].map(
      (p) => Math.round(p / 5) * 5,
    ),
  );
  const payRows = payments.map((p) => {
    const res = payoff(balance, rate, p);
    return res
      ? [usd(p), duration(res.months), usd(res.interest), signed(res.interest - base.interest)]
      : [usd(p), "Never", "Balance grows", "—"];
  });

  const targets = [12, 24, 36, 48, 60];
  const targetRows = targets.map((m) => {
    const p = monthlyPayment(balance, rate, m);
    return [`${m} months`, usd2(p), usd(p * m - balance)];
  });

  const rates = uniqSorted([0, rate - 10, rate - 5, rate, rate + 4].filter((r) => r >= 0));
  const rateRows = rates.map((r) => {
    const res = payoff(balance, r, payment);
    return res
      ? [pct(r), duration(res.months), usd(res.interest), signed(res.interest - base.interest)]
      : [pct(r), "Never", "—", "—"];
  });

  const plus50 = payoff(balance, rate, payment + 50)!;
  const takeaways = [
    `At ${pct(rate)} APR the balance generates **${usd2(firstInterest)} of interest in the first month** — ${pct((firstInterest / payment) * 100, 0)} of your ${usd(payment)} payment.`,
    `Paying ${usd(payment)} a month clears ${usd(balance)} in **${longDuration(base.months)}**, with ${usd(base.interest)} paid in interest.`,
    `Adding $50 a month (${usd(payment + 50)}) finishes ${longDuration(base.months - plus50.months)} sooner and saves **${usd(base.interest - plus50.interest)}**.`,
    `To be debt-free in 24 months you would need about **${usd2(monthlyPayment(balance, rate, 24))}/month**.`,
    `Moving the balance to a lower rate — a [[balance transfer|/calculators/balance-transfer-calculator]] or [[consolidation loan|/guides/debt-consolidation-loan-guide]] — changes the outcome more than almost anything else; see the rate table.`,
  ];

  const tables: InsightTable[] = [
    {
      id: "payment-comparison",
      title: "How your monthly payment changes the payoff",
      intro: `${usd(balance)} at ${pct(rate)} APR with different fixed payments and no new charges. A payment at or below the monthly interest never clears the debt.`,
      columns: ["Monthly payment", "Debt-free in", "Total interest", "vs this scenario"],
      rows: payRows,
      highlight: payments.indexOf(payment),
    },
    {
      id: "target-date",
      title: "Payment needed to be debt-free by a target date",
      intro: `Pick the deadline you want and the table shows the fixed payment that hits it at ${pct(rate)}.`,
      columns: ["Debt-free in", "Monthly payment", "Total interest"],
      rows: targetRows,
    },
    {
      id: "rate-comparison",
      title: "Same payment, lower APR",
      intro: `Keeping the ${usd(payment)} payment but cutting the rate — for example with an introductory 0% [[balance transfer|/guides/how-to-do-a-balance-transfer]] (fees not included here).`,
      columns: ["APR", "Debt-free in", "Total interest", "vs this scenario"],
      rows: rateRows,
      highlight: rates.indexOf(rate),
    },
  ];

  const faqs = [
    {
      q: `How long does it take to pay off ${usd(balance)} at ${pct(rate)} with ${usd(payment)} a month?`,
      a: `${longDuration(base.months)}, paying ${usd(base.interest)} in interest — ${usd(balance + base.interest)} in total — provided you add no new charges.`,
    },
    {
      q: `What monthly payment pays off ${usd(balance)} in 3 years?`,
      a: `About ${usd2(monthlyPayment(balance, rate, 36))} a month at ${pct(rate)} APR, costing ${usd(monthlyPayment(balance, rate, 36) * 36 - balance)} in interest.`,
    },
    {
      q: "What happens if I only pay the interest each month?",
      a: `Paying ${usd2(firstInterest)} or less keeps the balance at ${usd(balance)} or lets it grow. Any amount above the interest charge reduces the principal.`,
    },
  ];

  return { takeaways, tables, faqs };
}

/* ------------------------------------------------------------------ */
/* Home affordability                                                  */
/* ------------------------------------------------------------------ */

function affordable(
  income: number,
  debts: number,
  down: number,
  rate: number,
  years: number,
  dti: number,
) {
  const monthlyIncome = income / 12;
  const available = Math.max((monthlyIncome * dti) / 100 - debts, 0);
  const pi = available * 0.78;
  const months = years * 12;
  const r = rate / 100 / 12;
  const loan = r === 0 ? pi * months : (pi * (1 - Math.pow(1 + r, -months))) / r;
  return { price: loan + down, loan, housing: available, pi };
}

function affordabilityInsights(v: Values): Omit<ScenarioInsights, "assumptions"> {
  const { income, debts, down, rate, years, dti } = v as Record<
    "income" | "debts" | "down" | "rate" | "years" | "dti",
    number
  >;
  const base = affordable(income, debts, down, rate, years, dti);

  const dtis = [28, 36, 43];
  const dtiRows = dtis.map((d) => {
    const a = affordable(income, d === 28 ? 0 : debts, down, rate, years, d);
    return [
      d === 28 ? "28% (housing only)" : `${d}% (all debts)`,
      usd2(a.housing),
      usd(a.loan),
      usd(a.price),
    ];
  });

  const rates = uniqSorted([rate - 1.5, rate - 1, rate - 0.5, rate, rate + 0.5, rate + 1]);
  const rateRows = rates.map((r) => {
    const a = affordable(income, debts, down, r, years, dti);
    return [pct(r), usd(a.loan), usd(a.price), signed(a.price - base.price)];
  });

  const debtLevels = uniqSorted([0, 250, debts, 1000, 1500]);
  const debtRows = debtLevels.map((d) => {
    const a = affordable(income, d, down, rate, years, dti);
    return [usd(d), usd(a.loan), usd(a.price), signed(a.price - base.price)];
  });

  const minus100 = affordable(income, debts + 100, down, rate, years, dti);
  const minus1pt = affordable(income, debts, down, rate - 1, years, dti);
  const comfortable = affordable(income, 0, down, rate, years, 28);
  const takeaways = [
    `At a 43% [[debt-to-income|/glossary/debt-to-income]] limit, ${usd(income)} of income supports about **${usd2(base.housing)}/month** for housing after ${usd(debts)} of other debts.`,
    `That budget points to a home price near **${usd(base.price)}**: a ${usd(base.loan)} loan plus your ${usd(down)} down payment.`,
    `A more conservative 28% housing ratio lowers the target to about **${usd(comfortable.price)}** — often the more comfortable number.`,
    `Every extra $100/month of car, card or student-loan payments cuts your price range by about **${usd(base.price - minus100.price)}**.`,
    `A rate 1 point lower (${pct(rate - 1)}) raises buying power by about **${usd(minus1pt.price - base.price)}**.`,
  ];
  // Nearest home-price page at or below the comfortable budget, for the full monthly cost breakdown.
  const near = [...HOUSE_PRICES].reverse().find((p) => p <= comfortable.price);
  if (near) {
    takeaways.push(
      `See the full monthly cost — tax, insurance and PMI by down payment — of a [[mortgage on a ${shortUsd(near)} house|/payments/${houseSlug(near)}]].`,
    );
  }

  const tables: InsightTable[] = [
    {
      id: "dti-comparison",
      title: "Qualifying limit vs comfortable budget",
      intro: `Lenders test two ratios: housing alone (often 28% of gross income) and all debts together (36–43%). The 28% row ignores other debts by definition.`,
      columns: ["Ratio used", "Housing budget / month", "Maximum loan", "Home price"],
      rows: dtiRows,
      highlight: 2,
    },
    {
      id: "rate-comparison",
      title: "Buying power at different mortgage rates",
      intro: `Same income, debts and ${usd(down)} down payment; only the ${years}-year rate changes.`,
      columns: ["Rate", "Maximum loan", "Home price", "vs this scenario"],
      rows: rateRows,
      highlight: rates.indexOf(rate),
    },
    {
      id: "debt-comparison",
      title: "How existing monthly debts shrink your budget",
      intro: `Paying off a car loan or card before applying can move your range more than a rate change. Check yours with the [[debt-to-income calculator|/calculators/debt-to-income-calculator]].`,
      columns: ["Other debts / month", "Maximum loan", "Home price", "vs this scenario"],
      rows: debtRows,
      highlight: debtLevels.indexOf(debts),
    },
  ];

  const faqs = [
    {
      q: `How much house can I afford making ${usd(income)} a year?`,
      a: `About ${usd(base.price)} with ${usd(down)} down, ${usd(debts)} of monthly debts and a ${pct(rate)} rate, at a 43% debt-to-income limit. At a stricter 28% housing ratio the figure is about ${usd(comfortable.price)}.`,
    },
    {
      q: `What monthly mortgage payment fits a ${usd(income)} salary?`,
      a: `${usd2(base.housing)} including taxes and insurance at the 43% limit, or ${usd2(((income / 12) * 28) / 100)} at 28% of gross income.`,
    },
    {
      q: "Does a bigger down payment change how much I can afford?",
      a: `Yes, dollar for dollar: the loan size is set by your income, so every extra dollar down raises the price you can pay by the same amount — and above 20% down you avoid [[PMI|/glossary/pmi]].`,
    },
  ];

  return { takeaways, tables, faqs };
}

/* ------------------------------------------------------------------ */
/* Extra mortgage payments                                             */
/* ------------------------------------------------------------------ */

function extraInsights(v: Values): Omit<ScenarioInsights, "assumptions"> {
  const { amount, rate, years, extra } = v as Record<"amount" | "rate" | "years" | "extra", number>;
  const months = years * 12;
  const base = amort(amount, rate, months);
  const withExtra = amort(amount, rate, months, extra);
  const saved = base.interest - withExtra.interest;
  const totalExtra = extra * withExtra.schedule.length;

  const extras = uniqSorted([50, 100, extra / 2, extra, extra * 2, 1000]);
  const extraRows = extras.map((e) => {
    const a = amort(amount, rate, months, e);
    return [
      `+${usd(e)}/mo`,
      duration(a.schedule.length),
      duration(months - a.schedule.length),
      usd(base.interest - a.interest),
    ];
  });

  const checkpoints = [1, 5, 10, 15, 20].filter((y) => y * 12 <= withExtra.schedule.length);
  const gap = (y: number) =>
    base.schedule[y * 12 - 1]!.balance - withExtra.schedule[y * 12 - 1]!.balance;
  const yearRows = checkpoints.map((y) => [
    `Year ${y}`,
    usd(base.schedule[y * 12 - 1]!.balance),
    usd(withExtra.schedule[y * 12 - 1]!.balance),
    usd(gap(y)),
  ]);
  const lastCheckpoint = checkpoints.at(-1)!;

  const takeaways = [
    `An extra ${usd(extra)} a month on ${usd(amount)} at ${pct(rate)} saves **${usd(saved)}** in interest and ends the loan **${longDuration(months - withExtra.schedule.length)} early**.`,
    `You put in about ${usd(totalExtra)} of extra payments over the life of the loan — each extra dollar saves **${usd2(saved / totalExtra)}** in interest.`,
    `That works like a guaranteed return equal to your ${pct(rate)} mortgage rate, with no market risk (a little less if you itemize and deduct mortgage interest).`,
    `By year ${lastCheckpoint} you already owe **${usd(gap(lastCheckpoint))} less** than on the regular schedule.`,
  ];

  const tables: InsightTable[] = [
    {
      id: "extra-comparison",
      title: "Different extra payment amounts",
      intro: `${usd(amount)} at ${pct(rate)} with ${years} years remaining. The required payment stays ${usd2(base.payment)}; the extra goes straight to [[principal|/glossary/principal]].`,
      columns: ["Extra each month", "Paid off in", "Time saved", "Interest saved"],
      rows: extraRows,
      highlight: extras.indexOf(extra),
    },
    {
      id: "balance-comparison",
      title: "Remaining balance with and without the extra payment",
      intro: `How far ahead of schedule you are at each anniversary.`,
      columns: ["Year", "Balance (scheduled)", `Balance (+${usd(extra)}/mo)`, "Ahead by"],
      rows: yearRows,
    },
  ];

  const faqs = [
    {
      q: `How much do I save paying ${usd(extra)} extra a month on a ${usd(amount)} mortgage?`,
      a: `${usd(saved)} in interest at ${pct(rate)}, and the loan ends after ${longDuration(withExtra.schedule.length)} instead of ${longDuration(months)}.`,
    },
    {
      q: "Is it better to pay extra monthly or make one lump sum a year?",
      a: `Monthly is slightly better because each dollar stops accruing interest sooner, but ${usd(extra * 12)} once a year early in the year comes close. What matters most is starting early.`,
    },
    {
      q: "Should I pay extra on my mortgage or invest?",
      a: `Paying extra earns a certain ${pct(rate)}. Investing may earn more over long periods but with risk. Most planners suggest an emergency fund and any employer retirement match first.`,
    },
  ];

  return { takeaways, tables, faqs };
}

/* ------------------------------------------------------------------ */

export function scenarioInsights(s: Scenario): ScenarioInsights {
  const out = computeInsights(s);
  return { ...out, tables: out.tables.map((t) => ({ ...t, highlightLabel: "this scenario" })) };
}

function computeInsights(s: Scenario): ScenarioInsights {
  const v = s.values as Values;
  switch (s.kind) {
    case "loan":
      return {
        ...amortizingInsights({
          principal: v.amount!,
          rate: v.rate!,
          months: v.years! * 12,
          label: "loan",
          termOptions: [24, 36, 48, 60, 72, 84],
        }),
        assumptions: [
          "Fixed interest rate for the whole term, compounded monthly.",
          "No origination or other fees; fees would raise the effective APR.",
          "Every payment made on time; no deferrals or late charges.",
        ],
      };
    case "auto": {
      const taxable = Math.max(v.price! - v.trade!, 0);
      const tax = (taxable * v.tax!) / 100;
      const principal = Math.max(v.price! + tax - v.down! - v.trade!, 0);
      return {
        ...amortizingInsights({
          principal,
          rate: v.rate!,
          months: v.years! * 12,
          label: "car loan",
          termOptions: [36, 48, 60, 72, 84],
        }),
        assumptions: [
          `Vehicle price ${usd(v.price!)}, ${usd(v.down!)} down (${pct((v.down! / v.price!) * 100, 0)}), no trade-in.`,
          `Sales tax of ${pct(v.tax!, 1)} (${usd(tax)}) rolled into the loan, so ${usd(principal)} is financed.`,
          "Fixed APR, monthly payments; dealer fees, registration and add-ons not included.",
        ],
      };
    }
    case "mortgage":
      return {
        ...mortgageInsights(v),
        assumptions: [
          `Property tax ${pct(v.tax!, 1)} of the price per year and homeowners insurance ${usd(v.insurance!)} per year.`,
          "PMI, when the down payment is under 20%, estimated at 0.6% of the loan per year.",
          "Fixed-rate conventional loan; closing costs and HOA dues not included.",
        ],
      };
    case "debt":
      return {
        ...debtInsights(v),
        assumptions: [
          "Fixed APR with interest charged monthly on the remaining balance.",
          "The same payment every month and no new purchases on the account.",
          "Late fees and minimum-payment rules of your card issuer not modelled.",
        ],
      };
    case "affordability":
      return {
        ...affordabilityInsights(v),
        assumptions: [
          `${v.dti}% maximum debt-to-income ratio on gross income, ${usd(v.debts!)} of other monthly debts.`,
          "About 22% of the housing payment reserved for property tax and insurance.",
          `${v.years}-year fixed mortgage at ${pct(v.rate!)}, ${usd(v.down!)} down payment.`,
        ],
      };
    case "extra":
      return {
        ...extraInsights(v),
        assumptions: [
          `${usd(v.amount!)} balance with ${v.years} years left at a fixed ${pct(v.rate!)}.`,
          "Extra payments applied to principal the month they are made.",
          "Taxes, insurance and escrow are separate and unaffected.",
        ],
      };
  }
}
