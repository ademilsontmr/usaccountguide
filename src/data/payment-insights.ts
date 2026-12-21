import { monthlyPayment } from "@/lib/finance";
import { displayName, pagedProductById, productPath } from "@/data/product-pages";
import type { FinancialProduct } from "@/data/product-types";
import { products } from "@/data/products.generated";

/**
 * Facts that change with the amount on a payment page — loan limits, tax caps,
 * PMI timing and which lenders on this site lend that much — so each page in a
 * series says something its neighbours do not.
 */
export interface PaymentInsights {
  heading: string;
  items: string[];
}

/** FHFA one-unit conforming loan limits (FHFA news release, 11/24/2026). */
export const LOAN_LIMITS = {
  baseline2026: 832_750,
  baseline2027: 855_400,
  ceiling2027: 1_283_100,
  /** Alaska, Hawaii, Guam and the U.S. Virgin Islands. */
  special2027: 1_924_650,
};
const FHFA = "https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-for-2027";

/** Mortgage debt on which interest can be deducted (IRS Publication 936), married filing jointly or single. */
const MORTGAGE_DEBT_LIMIT = 750_000;
/** Yearly cap on the new-car loan interest deduction, tax years 2025–2028. */
const CAR_INTEREST_CAP = 10_000;

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const pct = (n: number) => `${Math.round(n)}%`;

function yearsMonths(months: number) {
  const y = Math.floor(months / 12);
  const m = months % 12;
  return [y ? `${y} year${y > 1 ? "s" : ""}` : "", m ? `${m} month${m > 1 ? "s" : ""}` : ""].filter(Boolean).join(" ") || "0 months";
}

/** Interest paid in the first 12 payments of an amortizing loan. */
export function firstYearInterest(loan: number, rate: number, months: number) {
  const r = rate / 100 / 12;
  const p = monthlyPayment(loan, rate, months);
  let bal = loan;
  let paid = 0;
  for (let i = 0; i < 12 && i < months; i++) {
    const int = bal * r;
    paid += int;
    bal -= p - int;
  }
  return paid;
}

/** Payments until the balance falls to `share` of the home's original value. */
function monthsToShare(loan: number, value: number, rate: number, months: number, share: number) {
  const r = rate / 100 / 12;
  const p = monthlyPayment(loan, rate, months);
  let bal = loan;
  let n = 0;
  while (bal > value * share && n < months) {
    bal -= p - bal * r;
    n++;
  }
  return n;
}

/** Conforming or jumbo, in 2026 and in 2027. */
export function loanLimitItem(loan: number, subject: string) {
  const L = LOAN_LIMITS;
  const src = `[[FHFA|${FHFA}]]`;
  if (loan <= L.baseline2026)
    return `**Conforming everywhere.** ${subject} of ${usd(loan)} is under the ${usd(L.baseline2026)} baseline conforming limit for 2026 and the ${usd(L.baseline2027)} limit for 2027 (${src}), so it can be a standard Fannie Mae or Freddie Mac loan in any county, with the widest choice of lenders and down payments.`;
  if (loan <= L.baseline2027)
    return `**Timing matters at this size.** ${subject} of ${usd(loan)} is above the 2026 baseline limit of ${usd(L.baseline2026)} but under the 2027 limit of ${usd(L.baseline2027)} (${src}). A loan that closes in 2026 is jumbo in most counties; the same loan closing in 2027 can be conforming.`;
  if (loan <= L.ceiling2027)
    return `**Jumbo in most of the country.** ${subject} of ${usd(loan)} is above the ${usd(L.baseline2027)} baseline limit for 2027, so it is a jumbo loan in most counties. It can still be conforming in high-cost counties, where the 2027 limit goes as high as ${usd(L.ceiling2027)} (${src}). Jumbo lenders usually ask for more cash down, more reserves and a higher credit score.`;
  if (loan <= L.special2027)
    return `**Jumbo almost everywhere.** ${subject} of ${usd(loan)} is above the highest 2027 conforming limit in the contiguous U.S., ${usd(L.ceiling2027)}. Only Alaska, Hawaii, Guam and the U.S. Virgin Islands allow conforming loans this large, up to ${usd(L.special2027)} (${src}). Expect jumbo underwriting: larger down payment, cash reserves and a strong credit score.`;
  return `**Jumbo everywhere.** ${subject} of ${usd(loan)} is above every 2027 conforming limit, including the ${usd(L.special2027)} ceiling for Alaska, Hawaii, Guam and the U.S. Virgin Islands (${src}), so only jumbo or portfolio lenders will make it.`;
}

/** How much of the first year's mortgage interest falls under the $750,000 debt limit. */
export function deductionItem(loan: number, rate: number) {
  const first = firstYearInterest(loan, rate, 360);
  const src = "[[IRS Publication 936|https://www.irs.gov/publications/p936]]";
  if (loan <= MORTGAGE_DEBT_LIMIT)
    return `**Tax deduction.** Year-one interest on ${usd(loan)} at ${rate}% is about ${usd(first)}. The whole loan is under the ${usd(MORTGAGE_DEBT_LIMIT)} mortgage-debt limit, so all of that interest counts if you itemize (${src}) — worth checking against the standard deduction, which many buyers end up taking instead.`;
  const share = MORTGAGE_DEBT_LIMIT / loan;
  return `**Only part of the interest is deductible.** Year-one interest on ${usd(loan)} at ${rate}% is about ${usd(first)}, but interest is deductible only on the first ${usd(MORTGAGE_DEBT_LIMIT)} of mortgage debt (${src}). That is ${pct(share * 100)} of this loan, so roughly ${usd(first * share)} of the first year's interest can be deducted if you itemize.`;
}

/** When PMI can be dropped (80%) and when it ends automatically (78%) on a 30-year loan. */
export function pmiItem(price: number, downPct: number, rate: number) {
  const loan = price * (1 - downPct / 100);
  const ask = monthsToShare(loan, price, rate, 360, 0.8);
  const auto = monthsToShare(loan, price, rate, 360, 0.78);
  return `**When PMI goes away.** With ${downPct}% down on ${usd(price)} (a ${usd(loan)} loan at ${rate}%), scheduled payments bring the balance to 80% of the original value after ${yearsMonths(ask)}, when you can ask the lender to cancel PMI, and to 78% after ${yearsMonths(auto)}, when it must end automatically ([[CFPB|https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/]]). Extra principal payments or a higher appraisal can get you there sooner.`;
}

/** Lowest and highest amount a product states it lends, parsed from its loanAmount text. */
function amountRange(p: FinancialProduct): { min: number; max: number } | null {
  const nums = [...(p.loanAmount ?? "").matchAll(/\$([\d,]+)/g)].map((m) => Number(m[1]!.replace(/,/g, "")));
  if (nums.length < 2) return null;
  return { min: Math.min(...nums), max: Math.max(...nums) };
}

const link = (p: FinancialProduct) => `[[${displayName(p)}|${productPath(p)}]]`;

/** Personal lenders on this site whose published range covers `amount`. */
export function personalLendersItem(amount: number, purpose: string) {
  const all = products.filter((p) => p.type === "personal-loan" && pagedProductById(p.id) && amountRange(p));
  const fits = all.filter((p) => {
    const r = amountRange(p)!;
    return amount >= r.min && amount <= r.max;
  });
  const tooSmall = all.filter((p) => amount < amountRange(p)!.min);
  if (!fits.length)
    return `**No personal lender we track goes this high.** None of the ${all.length} personal lenders on this site publishes a maximum of ${usd(amount)} or more, so ${purpose} this size usually means a secured option — a home equity loan or HELOC, or borrowing against savings or investments.`;
  const names = fits.map(link).join(", ");
  const caveats = fits
    .filter((p) => {
      const r = amountRange(p)!;
      const nums = [...(p.loanAmount ?? "").matchAll(/\$([\d,]+)/g)].map((m) => Number(m[1]!.replace(/,/g, "")));
      const inner = nums.filter((n) => n > r.min && n < r.max);
      return inner.length > 0 && amount > Math.min(...inner);
    })
    .map((p) => `${displayName(p)}: ${p.loanAmount}`);
  return `**Who lends ${usd(amount)} unsecured.** Of the ${all.length} personal lenders we track, ${fits.length} publish a range that includes ${usd(amount)}: ${names}.${caveats.length ? ` Conditions apply above their standard limit — ${caveats.join("; ")}.` : ""}${tooSmall.length ? ` ${tooSmall.length === 1 ? "One lender starts" : `${tooSmall.length} lenders start`} above this amount (${tooSmall.map((p) => `${displayName(p)} from ${usd(amountRange(p)!.min)}`).join(", ")}).` : ""}`;
}

export function mortgageInsights(amount: number, rate: number): PaymentInsights {
  return {
    heading: `What changes at ${usd(amount)}`,
    items: [loanLimitItem(amount, "A loan"), deductionItem(amount, rate), pmiItem(amount / 0.9, 10, rate).replace(`on ${usd(amount / 0.9)}`, `on a ${usd(Math.round(amount / 0.9))} home`)],
  };
}

export function houseInsights(price: number, rate: number): PaymentInsights {
  const loan10 = price * 0.9;
  return {
    heading: `What changes for a ${usd(price)} home`,
    items: [loanLimitItem(loan10, "With 10% down, the loan"), pmiItem(price, 10, rate), deductionItem(loan10, rate)],
  };
}

export function salaryInsights(income: number, price: number, rate: number): PaymentInsights {
  const loan = price * 0.9;
  const down = price * 0.1;
  return {
    heading: `What changes on a ${usd(income)} salary`,
    items: [
      loanLimitItem(loan, `The ${usd(price)} home with 10% down needs a loan`),
      `**Saving the down payment.** Ten percent down on ${usd(price)} is ${usd(down)}, or ${(down / income).toFixed(1)} times the gross salary. Saving 15% of a ${usd(income)} salary, that takes about ${yearsMonths(Math.ceil((down / (income * 0.15)) * 12))} before closing costs.`,
      pmiItem(price, 10, rate),
      deductionItem(loan, rate),
    ],
  };
}

export function autoInsights(amount: number, rate: number, term: number): PaymentInsights {
  const first = firstYearInterest(amount, rate, term);
  const items = [
    `**Car loan interest deduction.** Year-one interest on ${usd(amount)} at ${rate}% over ${term} months is about ${usd(first)} — ${first <= CAR_INTEREST_CAP ? `under the ${usd(CAR_INTEREST_CAP)} yearly cap, so all of it can count` : `above the ${usd(CAR_INTEREST_CAP)} yearly cap, so only ${usd(CAR_INTEREST_CAP)} can count`} for a new, U.S.-assembled vehicle bought for personal use in 2025–2028, subject to income limits ([[IRS|https://www.irs.gov/newsroom/treasury-irs-provide-guidance-on-the-new-deduction-for-car-loan-interest-under-the-one-big-beautiful-bill]]).`,
  ];
  const penfed = pagedProductById("penfed-auto-loan");
  if (penfed)
    items.push(
      amount < 15_000
        ? `**Shorter terms only at some lenders.** ${link(penfed)} requires at least $15,000 for 61–72 month terms and $20,000 for 73–84 months, so ${usd(amount)} tops out at 60 months there.`
        : amount < 20_000
          ? `**Up to 72 months at PenFed.** ${link(penfed)} lends ${usd(amount)} for up to 72 months; its 73–84 month terms start at $20,000.`
          : `**Every term is open.** ${usd(amount)} clears ${link(penfed)}'s minimums for long terms ($15,000 for 61–72 months, $20,000 for 73–84 months).`,
    );
  const navy = pagedProductById("navy-federal-auto-loan");
  if (navy)
    items.push(
      amount >= 30_000
        ? `**Terms past 84 months.** ${link(navy)} offers terms over 84 months from $30,000, which ${usd(amount)} meets — but a longer term adds interest and keeps you owing more than the car is worth for longer.`
        : `**Terms past 84 months need $30,000.** ${link(navy)} reserves terms over 84 months for loans of $30,000 or more, ${usd(30_000 - amount)} above this amount — usually a good limit to live with, since stretching the term adds interest.`,
    );
  const pay48 = monthlyPayment(amount, rate, 48);
  const income = (pay48 / 0.1) * 12;
  items.push(
    `**The 20/4/10 check.** The rule of thumb is 20% down, a loan of no more than 4 years and car payments under 10% of gross income. Financing ${usd(amount)} over 48 months at ${rate}% costs ${usd(pay48)} a month, which fits under 10% from a gross income of about ${usd(income)} a year. Following the 20% down part too, ${usd(amount)} financed means a car priced around ${usd(amount / 0.8)}.`,
  );
  const bofa = pagedProductById("bank-of-america-auto-loan");
  if (bofa && amount < 7_500) items.push(`**Below some minimums.** ${link(bofa)} finances at least $7,500.`);
  return { heading: `What changes at ${usd(amount)}`, items };
}

export function personalInsights(amount: number, rate: number, term: number): PaymentInsights {
  const fee = (f: number) => amount * (f / 100);
  return {
    heading: `What changes at ${usd(amount)}`,
    items: [
      personalLendersItem(amount, "a loan"),
      `**Origination fees at this size.** Many lenders deduct a fee from the proceeds: at 1% you receive ${usd(amount - fee(1))}, at 5% ${usd(amount - fee(5))} and at 10% ${usd(amount - fee(10))}. To end up with ${usd(amount)} in hand after a 5% fee you would need to borrow about ${usd(amount / 0.95)}.`,
      `**First-year cost.** At ${rate}% over ${term} months, about ${usd(firstYearInterest(amount, rate, term))} of the first year's payments is interest.`,
    ],
  };
}

export function helocInsights(amount: number, rate: number): PaymentInsights {
  const room = MORTGAGE_DEBT_LIMIT - amount;
  const items = [
    `**Deductible only for the home, and only up to a limit.** Interest-only payments on ${usd(amount)} at ${rate}% come to about ${usd((amount * rate) / 100)} a year. That interest is deductible only if you itemize and spend the money to buy, build or substantially improve the home, and only on up to ${usd(MORTGAGE_DEBT_LIMIT)} of total mortgage debt ([[IRS Publication 936|https://www.irs.gov/publications/p936]]). With ${usd(amount)} on the line, all of it stays under the limit only if your first mortgage balance is ${usd(room)} or less.`,
    personalLendersItem(amount, "borrowing"),
  ];
  return { heading: `What changes at ${usd(amount)}`, items };
}

export function cardInsights(balance: number, apr: number): PaymentInsights {
  const monthly = (balance * apr) / 100 / 12;
  const saved15 = monthly * 15;
  return {
    heading: `What changes with a ${usd(balance)} balance`,
    items: [
      `**What the balance costs to carry.** At ${apr}% APR, ${usd(balance)} adds about ${usd(monthly)} of interest a month, or ${usd(monthly * 12)} a year if the balance stays where it is.`,
      `**Balance transfer math.** A typical 3% to 5% transfer fee on ${usd(balance)} is ${usd(balance * 0.03)} to ${usd(balance * 0.05)}. A 15-month 0% offer avoids up to about ${usd(saved15)} of interest at ${apr}% — the fee pays for itself ${saved15 > balance * 0.05 ? "even at 5%" : "only if you pay most of the balance off during the offer"}. The new card's credit limit has to be high enough to take the whole ${usd(balance)}.`,
      personalLendersItem(balance, "consolidating a balance"),
    ],
  };
}
