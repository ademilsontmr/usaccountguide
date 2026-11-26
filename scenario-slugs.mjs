/**
 * Curated programmatic SEO scenarios — single source for sitemap + prerender.
 * High-intent US finance long-tail queries (loan/mortgage/auto/debt/affordability).
 */

function loan(amount, rate, years) {
  const rateSlug = String(rate).replace(".", "-");
  return {
    slug: `personal-loan-${amount}-at-${rateSlug}-percent-${years}-years`,
    kind: "loan",
    calculator: "loan-calculator",
    values: { amount, rate, years },
  };
}

function mortgage(price, rate, down = 20, years = 30) {
  const rateSlug = String(rate).replace(".", "-");
  return {
    slug: `mortgage-${price}-home-${down}-down-${rateSlug}-percent-${years}-years`,
    kind: "mortgage",
    calculator: "mortgage-calculator",
    values: { price, rate, down, years, tax: 1.1, insurance: 1600 },
  };
}

function auto(price, rate, years = 5, downPct = 10) {
  const rateSlug = String(rate).replace(".", "-");
  const down = Math.round(price * (downPct / 100));
  return {
    slug: `auto-loan-${price}-at-${rateSlug}-percent-${years}-years`,
    kind: "auto",
    calculator: "auto-loan-calculator",
    values: { price, down, rate, years, trade: 0, tax: 7 },
  };
}

function debt(balance, rate, payment) {
  const rateSlug = String(rate).replace(".", "-");
  return {
    slug: `debt-payoff-${balance}-at-${rateSlug}-percent-${payment}-monthly`,
    kind: "debt",
    calculator: "debt-payoff-calculator",
    values: { balance, rate, payment },
  };
}

function afford(income, debts = 600, down = 60000, rate = 6.35) {
  const rateSlug = String(rate).replace(".", "-");
  return {
    slug: `home-affordability-${income}-income-${rateSlug}-percent-rate`,
    kind: "affordability",
    calculator: "affordability-calculator",
    values: { income, debts, down, rate, years: 30, dti: 43 },
  };
}

function extra(amount, rate, years, extraPay) {
  const rateSlug = String(rate).replace(".", "-");
  return {
    slug: `extra-payment-${amount}-balance-${extraPay}-month-at-${rateSlug}-percent`,
    kind: "extra",
    calculator: "extra-payment-calculator",
    values: { amount, rate, years, extra: extraPay },
  };
}

/** @type {Array<{ slug: string; kind: string; calculator: string; values: Record<string, number> }>} */
export const SCENARIO_CONFIGS = [
  // Personal loans — common US search combos
  loan(5000, 12, 3),
  loan(5000, 18, 5),
  loan(10000, 8, 5),
  loan(10000, 12, 5),
  loan(10000, 18, 7),
  loan(15000, 10, 5),
  loan(15000, 12, 5),
  loan(15000, 15, 7),
  loan(20000, 8, 5),
  loan(20000, 10, 5),
  loan(20000, 12, 7),
  loan(25000, 8.5, 5),
  loan(25000, 11, 5),
  loan(30000, 9, 5),
  loan(50000, 7, 5),
  loan(50000, 10, 7),

  // Mortgages by home price live on /payments/mortgage-on-<price>-house (see RETIRED_SCENARIO_REDIRECTS).

  // Auto loans
  auto(20000, 5.9, 5),
  auto(25000, 6.5, 5),
  auto(30000, 7, 5),
  auto(35000, 7.5, 6),
  auto(40000, 8, 6),
  auto(45000, 6, 5),
  auto(55000, 7, 6),

  // Credit card / debt payoff
  debt(3000, 24, 100),
  debt(5000, 22, 150),
  debt(5000, 18, 200),
  debt(7500, 22, 250),
  debt(10000, 22, 300),
  debt(10000, 18, 350),
  debt(15000, 20, 400),
  debt(20000, 16, 500),

  // Home affordability by income lives on /payments/how-much-house-can-i-afford-on-<salary>-salary
  // (see RETIRED_AFFORDABILITY_SCENARIOS).

  // Extra mortgage payments
  extra(280000, 6.25, 27, 250),
  extra(320000, 6.5, 28, 300),
  extra(400000, 7, 29, 500),
];

/**
 * Mortgage scenarios (one page per price × rate) were merged into the home-price
 * pages, which show every rate and down payment together. public/_redirects sends
 * each old URL there with a 301; keep this list and that file in sync.
 */
export const RETIRED_MORTGAGE_SCENARIOS = [
  [250000, 6],
  [250000, 6.5],
  [250000, 7],
  [300000, 6],
  [300000, 6.25],
  [300000, 6.5],
  [300000, 7],
  [350000, 6],
  [350000, 6.5],
  [350000, 7],
  [400000, 6.5],
  [400000, 7],
  [450000, 6.5],
  [500000, 6.5],
  [500000, 7],
].map(([price, rate]) => ({ from: mortgage(price, rate).slug, price }));

/**
 * Affordability scenarios (one income each, with fixed debts and down payment) were
 * merged into the salary pages, which compare down payments, debt levels and rates.
 * public/_redirects sends each old URL there with a 301; keep both in sync.
 */
export const RETIRED_AFFORDABILITY_SCENARIOS = [
  [60000, 400, 30000],
  [75000, 500, 40000],
  [85000, 600, 50000],
  [95000, 600, 60000],
  [100000, 700, 65000],
  [120000, 800, 80000],
  [150000, 1000, 100000],
].map(([income, debts, down]) => ({ from: afford(income, debts, down).slug, income }));

/** Last content change to scenario pages (sitemap lastmod). Bump when they change. */
export const SCENARIOS_UPDATED = "2026-11-26";

export const SCENARIO_SLUGS = SCENARIO_CONFIGS.map((s) => s.slug);
