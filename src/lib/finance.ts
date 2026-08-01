export interface AmortRow {
  period: number;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
}

export const currency = (n: number, code = "USD") =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: code,
    maximumFractionDigits: Math.abs(n) >= 1000 ? 0 : 2,
  }).format(Number.isFinite(n) ? n : 0);

export const currency2 = (n: number, code = "USD") =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: code }).format(
    Number.isFinite(n) ? n : 0,
  );

export const percent = (n: number, digits = 2) =>
  `${(Number.isFinite(n) ? n : 0).toFixed(digits)}%`;

/** Standard amortizing payment. rate = annual %, years in years. */
export function monthlyPayment(principal: number, annualRate: number, months: number) {
  if (months <= 0) return 0;
  const r = annualRate / 100 / 12;
  if (r === 0) return principal / months;
  return (principal * r) / (1 - Math.pow(1 + r, -months));
}

export function buildSchedule(
  principal: number,
  annualRate: number,
  months: number,
  extraMonthly = 0,
  balloon = 0,
): AmortRow[] {
  const r = annualRate / 100 / 12;
  const basePayment = monthlyPayment(principal - balloon / Math.pow(1 + r || 1, months), annualRate, months);
  const pay = (Number.isFinite(basePayment) ? basePayment : 0) + extraMonthly;
  const rows: AmortRow[] = [];
  let balance = principal;
  for (let i = 1; i <= months && balance > 0.01; i++) {
    const interest = balance * r;
    let principalPart = pay - interest;
    if (principalPart > balance) principalPart = balance;
    balance = balance - principalPart;
    rows.push({
      period: i,
      payment: principalPart + interest,
      principal: principalPart,
      interest,
      balance: Math.max(balance, 0),
    });
    if (rows.length > 720) break;
  }
  return rows;
}

export function totals(rows: AmortRow[]) {
  return rows.reduce(
    (acc, r) => ({
      interest: acc.interest + r.interest,
      principal: acc.principal + r.principal,
      paid: acc.paid + r.payment,
    }),
    { interest: 0, principal: 0, paid: 0 },
  );
}

/** Effective APR including up-front fees, solved numerically. */
export function aprFromFees(principal: number, fees: number, annualRate: number, months: number) {
  const pay = monthlyPayment(principal, annualRate, months);
  const net = principal - fees;
  if (net <= 0 || pay <= 0) return annualRate;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    const pv = mid === 0 ? pay * months : (pay * (1 - Math.pow(1 + mid, -months))) / mid;
    if (pv > net) lo = mid;
    else hi = mid;
  }
  return ((lo + hi) / 2) * 12 * 100;
}

export function compound(
  principal: number,
  annualRate: number,
  years: number,
  perYear: number,
  contribution = 0,
) {
  const n = perYear;
  const r = annualRate / 100 / n;
  const periods = Math.round(years * n);
  let balance = principal;
  const series: { period: number; balance: number; contributed: number }[] = [];
  let contributed = principal;
  for (let i = 1; i <= periods; i++) {
    balance = balance * (1 + r) + contribution;
    contributed += contribution;
    series.push({ period: i, balance, contributed });
  }
  return { balance, contributed, interest: balance - contributed, series };
}

export function toCSV(rows: AmortRow[]) {
  const head = "Period,Payment,Principal,Interest,Balance";
  const body = rows
    .map((r) =>
      [r.period, r.payment, r.principal, r.interest, r.balance]
        .map((v) => (typeof v === "number" ? v.toFixed(2) : v))
        .join(","),
    )
    .join("\n");
  return `${head}\n${body}`;
}