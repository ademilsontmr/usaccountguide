import { monthlyPayment } from "@/lib/finance";
import { SCENARIO_CONFIGS } from "../../scenario-slugs.mjs";
import {
  CARD_BALANCES,
  CARD_PAGES_UPDATED,
  cardSlug,
  HELOC_AMOUNTS,
  helocSlug,
  PAYMENT_KINDS,
  PERSONAL_AMOUNTS,
  paymentSlug,
  rateLabel,
  usd,
  usd2,
  type PaymentPageData,
  type PaymentTable,
} from "./payment-pages";

/**
 * "How long to pay off a $5,000 credit card" pages: one per balance, answering
 * the three questions people search for each balance — the minimum payment, how
 * long minimum payments take, and how much interest the card charges.
 */
export { CARD_BALANCES, cardSlug };

/** Illustrative assumptions, stated on every page and on /methodology. */
export const CARD_ASSUMPTIONS = {
  /** Example APR, near the Federal Reserve G.19 average for accounts assessed interest (22.36% in Q3 2026). */
  apr: 22,
  /** Minimum payment: this share of the balance plus the month's interest... */
  minPct: 0.01,
  /** ...but never less than this many dollars (or the full balance if smaller). */
  minFloor: 35,
  /** Personal loan rate used in the consolidation comparison (G.19 24-month average: 11.90%). */
  loanRate: 12,
};

const C = CARD_ASSUMPTIONS;
const MAX_MONTHS = 1200;

export const cardPageBySlug = (slug: string) => {
  const balance = CARD_BALANCES.find((b) => cardSlug(b) === slug);
  return balance === undefined ? undefined : { slug, balance };
};

type PayRule = (balance: number, interest: number) => number;

/** Month-by-month payoff; months is Infinity when the payment never covers the interest. */
function simulate(balance: number, apr: number, rule: PayRule) {
  const r = apr / 100 / 12;
  let b = balance;
  let months = 0;
  let interest = 0;
  while (b > 0.005) {
    const i = b * r;
    const p = Math.min(rule(b, i), b + i);
    if (p <= i || months >= MAX_MONTHS) return { months: Infinity, interest: Infinity };
    b = b + i - p;
    interest += i;
    months += 1;
  }
  return { months, interest };
}

const minimumRule: PayRule = (b, i) => Math.max(C.minFloor, C.minPct * b + i);
const pctRule =
  (pct: number): PayRule =>
  (b) =>
    Math.max(C.minFloor, pct * b);
const fixedRule =
  (amount: number): PayRule =>
  () =>
    amount;

const firstMinimum = (balance: number, apr: number) =>
  Math.min(balance, Math.max(C.minFloor, C.minPct * balance + (balance * apr) / 1200));

/** "4 yrs 7 mo", "11 months", "Never" */
export function duration(months: number): string {
  if (!Number.isFinite(months)) return "Never";
  const y = Math.floor(months / 12);
  const m = months % 12;
  if (!y) return `${m} month${m === 1 ? "" : "s"}`;
  return `${y} yr${y > 1 ? "s" : ""}${m ? ` ${m} mo` : ""}`;
}

const both = (s: { months: number; interest: number }) =>
  Number.isFinite(s.months) ? `${duration(s.months)} · ${usd(s.interest)}` : "Never paid off";

/** Round to a friendly payment: nearest $5 under $200, nearest $10 above. */
const ceil5 = (n: number) => Math.ceil(n / 5) * 5;
const friendly = (n: number) => (n < 200 ? Math.round(n / 5) * 5 : Math.round(n / 10) * 10);

export function buildCardPage(slug: string, balance: number): PaymentPageData {
  const B = usd(balance);
  const apr = C.apr;
  const monthInterest = (balance * apr) / 1200;
  const firstMin = firstMinimum(balance, apr);
  const minOnly = simulate(balance, apr, minimumRule);
  const minYears = Math.round(minOnly.months / 12);
  const fixed = friendly(balance * 0.04);
  const fixedRun = simulate(balance, apr, fixedRule(fixed));
  const in36 = monthlyPayment(balance, apr, 36);

  const minimumFormulas: PaymentTable = {
    id: "minimum-payment",
    heading: `Minimum payment on a ${B} credit card`,
    caption: `${B} balance at ${rateLabel(apr)} APR, no new purchases, paying only the minimum each month`,
    columns: ["Minimum payment formula", "First payment", "Time to pay off", "Total interest"],
    rows: [
      {
        id: "min-1pct-interest",
        label: "1% of balance + interest",
        rule: minimumRule,
        note: `(most large issuers; $${C.minFloor} floor)`,
      },
      {
        id: "min-2pct",
        label: "2% of balance",
        rule: pctRule(0.02),
        note: `($${C.minFloor} floor)`,
      },
      {
        id: "min-3pct",
        label: "3% of balance",
        rule: pctRule(0.03),
        note: `($${C.minFloor} floor)`,
      },
    ].map(({ id, label, rule, note }) => {
      const s = simulate(balance, apr, rule);
      return {
        id,
        cells: [
          `${label} ${note}`,
          usd2(Math.min(balance, rule(balance, monthInterest))),
          duration(s.months),
          Number.isFinite(s.interest) ? usd(s.interest) : "—",
        ],
      };
    }),
    note: "Minimum payments shrink as the balance falls, which is why paying only the minimum takes so long; a 2%-of-balance minimum barely covers interest at this APR. Your statement shows your card's exact formula and, by law, how long minimum payments would take.",
  };

  const pcts = [0.03, 0.04, 0.05, 0.075, 0.1];
  const amounts = [...new Set([ceil5(firstMin), ...pcts.map((p) => friendly(balance * p))])]
    .filter((a) => a > monthInterest)
    .sort((a, b) => a - b);
  const fixedTable: PaymentTable = {
    id: "fixed-payment",
    heading: `How long to pay off ${B} with a fixed payment`,
    caption: `${B} at ${rateLabel(apr)} APR, same payment every month, no new purchases`,
    columns: ["Monthly payment", "Time to pay off", "Total interest", "Total paid"],
    rows: amounts.map((a) => {
      const s = simulate(balance, apr, fixedRule(a));
      return {
        id: `fixed-${a}`,
        cells: [
          `${usd(a)}${a === ceil5(firstMin) ? " (first minimum, held fixed)" : ""}`,
          duration(s.months),
          usd(s.interest),
          usd(balance + s.interest),
        ],
      };
    }),
    note: "Keeping the payment fixed at the first minimum, instead of letting it shrink, cuts years off the payoff.",
  };

  const targets = [6, 12, 18, 24, 36, 48, 60];
  const targetTable: PaymentTable = {
    id: "payment-to-be-debt-free",
    heading: `Payment needed to pay off ${B} by a deadline`,
    caption: `${B} at ${rateLabel(apr)} APR`,
    columns: ["Debt-free in", "Monthly payment", "Total interest"],
    rows: targets.map((m) => {
      const p = monthlyPayment(balance, apr, m);
      return { id: `target-${m}`, cells: [duration(m), usd2(p), usd(p * m - balance)] };
    }),
  };

  const aprs = [15, 18, 20, 22, 24, 26, 28, 30];
  const aprTable: PaymentTable = {
    id: "interest-by-apr",
    heading: `How much interest a ${B} balance costs by APR`,
    caption: `Interest in the first month, the first minimum payment (1% + interest), and payoff with minimums vs ${usd(fixed)} a month`,
    columns: [
      "APR",
      "Interest, month 1",
      "First minimum",
      "Minimums only: time · interest",
      `${usd(fixed)}/month: time · interest`,
    ],
    rows: aprs.map((r) => ({
      id: `apr-${r}`,
      cells: [
        rateLabel(r),
        usd2((balance * r) / 1200),
        usd2(firstMinimum(balance, r)),
        both(simulate(balance, r, minimumRule)),
        both(simulate(balance, r, fixedRule(fixed))),
      ],
    })),
    note: "Card interest is charged daily on the average balance; dividing the APR by 12 gives a close monthly estimate.",
  };

  const btFee3 = balance * 0.03;
  const btFee5 = balance * 0.05;
  const loan36 = monthlyPayment(balance, C.loanRate, 36);
  const consolidate: PaymentTable = {
    id: "consolidation-options",
    heading: `Ways to pay off ${B} faster`,
    caption: `Total cost of clearing ${B} with each option, assuming no new charges`,
    columns: ["Option", "Monthly payment", "Paid off in", "Interest + fees"],
    rows: [
      {
        id: "opt-card",
        cells: [
          `Keep it on the card (${rateLabel(apr)})`,
          usd2(in36),
          "3 years",
          usd(in36 * 36 - balance),
        ],
      },
      {
        id: "opt-loan",
        cells: [
          `Personal loan at ${rateLabel(C.loanRate)}, no fee`,
          usd2(loan36),
          "3 years",
          usd(loan36 * 36 - balance),
        ],
      },
      {
        id: "opt-bt-18",
        cells: [
          "Balance transfer: 0% for 18 months, 3% fee",
          usd2((balance + btFee3) / 18),
          "18 months",
          usd(btFee3),
        ],
      },
      {
        id: "opt-bt-21",
        cells: [
          "Balance transfer: 0% for 21 months, 5% fee",
          usd2((balance + btFee5) / 21),
          "21 months",
          usd(btFee5),
        ],
      },
    ],
    note: "Personal loans may charge an origination fee and balance transfer offers need good credit and a credit limit high enough for the balance. Any amount left when a 0% period ends is charged the card's regular APR.",
  };

  const debtScenarios = (
    SCENARIO_CONFIGS as {
      slug: string;
      kind: string;
      values: { balance?: number; rate?: number; payment?: number };
    }[]
  )
    .filter((s) => s.kind === "debt" && s.values.balance === balance)
    .map(
      (s) => `[[${B} at ${s.values.rate}% paying $${s.values.payment}/month|/scenarios/${s.slug}]]`,
    );

  const idx = CARD_BALANCES.indexOf(balance);
  const neighbors = [idx - 2, idx - 1, idx + 1, idx + 2]
    .map((i) => CARD_BALANCES[i])
    .filter((b): b is number => b !== undefined)
    .map((b) => ({ slug: cardSlug(b), label: `Pay off ${usd(b)} credit card` }));

  const intro = [
    `Paying only the minimum on a **${B} credit card** at ${rateLabel(apr)} APR takes **${duration(minOnly.months)}** and costs **${usd(minOnly.interest)} in interest**. The first minimum payment is about **${usd2(firstMin)}**, of which ${usd2(monthInterest)} is interest. Paying a fixed **${usd(fixed)} a month** instead clears it in ${duration(fixedRun.months)} with ${usd(fixedRun.interest)} of interest, and ${usd2(in36)} a month clears it in 3 years.`,
    `The tables show how minimum payment formulas compare, how long any fixed payment takes, the payment needed for a deadline, the interest at every APR from 15% to 30%, and what a balance transfer or personal loan would save. Try your own balance, APR and payment in the [[credit card payoff calculator|/calculators/credit-card-payoff-calculator]].`,
  ];

  const k = balance >= 1000 ? `${balance / 1000}k` : String(balance);

  return {
    slug,
    kind: "personal",
    amount: balance,
    config: { ...PAYMENT_KINDS.personal, calculator: "credit-card-payoff-calculator" },
    title: `How Long to Pay Off a ${B} Credit Card? (${minYears} Yrs on Min)`,
    h1: `How long to pay off a ${B} credit card`,
    crumb: `${B} credit card`,
    updated: CARD_PAGES_UPDATED,
    neighborsHeading: "Other balances",
    description: `Minimum payments on ${B} at ${rateLabel(apr)} APR take ${duration(minOnly.months)} and cost ${usd(minOnly.interest)} interest; ${usd(fixed)}/month takes ${duration(fixedRun.months)}. Payoff and interest tables.`,
    keywords: [
      `how long to pay off ${balance} credit card`,
      `how long to pay off ${k} credit card debt`,
      `minimum payment on ${balance} credit card`,
      `how much interest on ${balance} credit card`,
      `pay off ${balance} credit card debt`,
      `${balance} credit card payoff`,
    ],
    headline: {
      payment: usd2(firstMin),
      rate: rateLabel(apr),
      term: "minimum payment",
      totalInterest: duration(minOnly.months),
      totalPaid: usd(minOnly.interest),
      labels: [
        `First minimum payment at ${rateLabel(apr)} APR`,
        "Time to pay off with minimums only",
        "Interest paid with minimums only",
      ],
    },
    intro,
    tables: [minimumFormulas, fixedTable, targetTable, aprTable, consolidate],
    notes: {
      heading: "How to pay it off faster",
      items: [
        `**Pay a fixed amount, not the minimum** — the [[minimum payment|/glossary/minimum-payment]] falls as the balance falls, stretching the payoff; holding the payment steady does the opposite. See [[how credit card interest works|/guides/credit-card-interest-explained]].`,
        `**Move the balance to 0%** — a [[balance transfer|/glossary/balance-transfer]] stops interest for 12–21 months; the [[balance transfer calculator|/calculators/balance-transfer-calculator]] shows whether the fee is worth it, and the [[balance transfer guide|/guides/how-to-do-a-balance-transfer]] covers the catches.`,
        `**Consolidate at a lower rate** — a [[debt consolidation loan|/guides/debt-consolidation-loan-guide]] fixes the rate and end date; compare offers with the [[debt consolidation calculator|/calculators/debt-consolidation-calculator]].${PERSONAL_AMOUNTS.includes(balance) ? ` See the [[${B} personal loan payment|/payments/${paymentSlug("personal", balance)}]] table.` : ""}${HELOC_AMOUNTS.includes(balance) ? ` Homeowners can compare a [[${B} HELOC|/payments/${helocSlug(balance)}]], though it puts the home at risk.` : ""}`,
        `**Several cards?** Choose an order with [[debt snowball vs avalanche|/guides/debt-snowball-vs-avalanche]] and plan it in the [[debt payoff calculator|/calculators/debt-payoff-calculator]].${debtScenarios.length ? ` Worked examples: ${debtScenarios.join(", ")}.` : ""}`,
        `**Watch your utilization** — paying the balance down lowers your [[credit utilization|/glossary/credit-utilization]], one of the biggest factors in your [[credit score|/glossary/credit-score]].`,
      ],
    },
    faqs: [
      {
        q: `How long does it take to pay off ${B} on a credit card?`,
        a: `At ${rateLabel(apr)} APR with no new purchases: ${duration(minOnly.months)} paying only the minimum (1% of the balance plus interest), ${duration(fixedRun.months)} paying ${usd(fixed)} a month, and 3 years paying ${usd2(in36)} a month.`,
      },
      {
        q: `What is the minimum payment on a ${B} credit card?`,
        a: `About ${usd2(firstMin)} at ${rateLabel(apr)} APR on the common formula of 1% of the balance plus that month's interest. Cards that use 2% or 3% of the balance would ask for ${usd2(Math.max(C.minFloor, balance * 0.02))} or ${usd2(Math.max(C.minFloor, balance * 0.03))}. Your statement shows the exact amount.`,
      },
      {
        q: `How much interest does a ${B} credit card balance cost per month?`,
        a: `About ${usd2(monthInterest)} in the first month at ${rateLabel(apr)} APR (${B} × ${apr}% ÷ 12). At 18% it would be ${usd2((balance * 18) / 1200)}; at 28%, ${usd2((balance * 28) / 1200)}. Interest falls as the balance is paid down.`,
      },
      {
        q: `How much do I need to pay to clear ${B} in a year?`,
        a: `${usd2(monthlyPayment(balance, apr, 12))} a month for 12 months at ${rateLabel(apr)} APR, with ${usd(monthlyPayment(balance, apr, 12) * 12 - balance)} of interest. To finish in two years, ${usd2(monthlyPayment(balance, apr, 24))} a month.`,
      },
      {
        q: "Why does paying the minimum take so long?",
        a: `Most of each minimum payment is interest: on ${B} at ${rateLabel(apr)}, ${usd2(monthInterest)} of the first ${usd2(firstMin)} payment is interest. And because the minimum is recalculated from the falling balance, the payment shrinks too, so the principal comes down more slowly every month.`,
      },
      {
        q: `Is it better to use a balance transfer or a personal loan for ${B}?`,
        a: `A 0% balance transfer with a 3% fee costs about ${usd(btFee3)} if you clear the balance within the promotional period (${usd2((balance + btFee3) / 18)} a month over 18 months). A personal loan at ${rateLabel(C.loanRate)} over 3 years costs ${usd(loan36 * 36 - balance)} in interest but has a fixed end date and no rate jump. Either beats ${usd(in36 * 36 - balance)} of interest on the card over the same 3 years.`,
      },
    ],
    neighbors,
  };
}
