/**
 * Shared building blocks for computed content (scenario and glossary pages):
 * the table shape rendered by <InsightTableView>, number formatting and
 * amortization helpers. Figures use the same formulas as the calculators.
 */
import {
  buildSchedule,
  currency2,
  monthlyPayment,
  percent,
  totals,
  type AmortRow,
} from "@/lib/finance";

export interface InsightTable {
  id: string;
  title: string;
  /** Rich text ([[label|/path]] links, **bold**). */
  intro: string;
  columns: string[];
  rows: string[][];
  /** Index of the row to highlight (the case the page is about). */
  highlight?: number;
  /** Label shown next to the highlighted row. */
  highlightLabel?: string;
  note?: string;
}

const wholeUsd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
export const usd = (n: number) => wholeUsd.format(Number.isFinite(n) ? n : 0);
export const usd2 = (n: number) => currency2(n);
export const pct = (n: number, d = 2) => percent(n, d);
export const signed = (n: number) =>
  Math.round(n) === 0 ? "—" : `${n > 0 ? "+" : "−"}${usd(Math.abs(n))}`;
export const duration = (months: number) => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  if (!y) return `${m} mo`;
  return m ? `${y} yr ${m} mo` : `${y} yr`;
};
export const longDuration = (months: number) => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const ys = y ? `${y} year${y === 1 ? "" : "s"}` : "";
  const ms = m ? `${m} month${m === 1 ? "" : "s"}` : "";
  return [ys, ms].filter(Boolean).join(" and ") || "0 months";
};
export const uniqSorted = (xs: number[]) =>
  [...new Set(xs.map((x) => Math.round(x * 100) / 100))].sort((a, b) => a - b);

export interface Amort {
  payment: number;
  schedule: AmortRow[];
  interest: number;
  paid: number;
}

export function amort(principal: number, rate: number, months: number, extra = 0): Amort {
  const schedule = buildSchedule(principal, rate, months, extra);
  const t = totals(schedule);
  return {
    payment: monthlyPayment(principal, rate, months) + extra,
    schedule,
    interest: t.interest,
    paid: t.paid,
  };
}

/** First month in which the principal share of the payment exceeds the interest share. */
export const crossoverMonth = (rows: AmortRow[]) =>
  rows.find((r) => r.principal > r.interest)?.period;
/** First month by which at least half of the original principal has been repaid. */
export const halfPaidMonth = (rows: AmortRow[], principal: number) =>
  rows.find((r) => r.balance <= principal / 2)?.period;

export const YEARLY_COLUMNS = [
  "Year",
  "Principal paid",
  "Interest paid",
  "Interest to date",
  "Balance left",
  "Paid off",
];

export function yearlyRows(rows: AmortRow[], principal: number, years?: number[]) {
  const out: string[][] = [];
  const lastYear = Math.ceil(rows.length / 12);
  const wanted = years ?? Array.from({ length: lastYear }, (_, i) => i + 1);
  let cumInterest = 0;
  for (let y = 1; y <= lastYear; y++) {
    const slice = rows.slice((y - 1) * 12, y * 12);
    const p = slice.reduce((s, r) => s + r.principal, 0);
    const i = slice.reduce((s, r) => s + r.interest, 0);
    cumInterest += i;
    const end = slice.at(-1)?.balance ?? 0;
    if (!wanted.includes(y) && y !== lastYear) continue;
    out.push([
      `Year ${y}`,
      usd(p),
      usd(i),
      usd(cumInterest),
      usd(end),
      pct(((principal - end) / principal) * 100, 0),
    ]);
  }
  return out;
}

/** Months of on-schedule payments until the balance first falls to `target` or below. */
export const monthsUntilBalance = (rows: AmortRow[], target: number) =>
  rows.find((r) => r.balance <= target)?.period;
