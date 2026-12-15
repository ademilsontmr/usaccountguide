/**
 * Retired /scenarios/* pages. They were merged into the /payments/* tables, which cover
 * every rate and term for the same amount. Nothing here is rendered any more: these lists
 * record each old URL and the page its 301 in public/_redirects points to.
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

/**
 * Every /scenarios/* page has been retired. Each one was a single amount × rate × term
 * that the matching /payments/* table already covers in full, so the two competed for the
 * same searches. public/_redirects sends each old URL to that table with a 301 (and
 * /scenarios/ to /payments/); keep these lists and that file in sync.
 */
const personal = (to) => ({ to: `/payments/${to}-personal-loan-payment/` });
const car = (to) => ({ to: `/payments/${to}-car-loan-payment/` });
const card = (to) => ({ to: `/payments/how-long-to-pay-off-${to}-credit-card/` });
const EXTRA_CALCULATOR = { to: "/calculators/extra-payment-calculator/" };

export const RETIRED_LOAN_SCENARIOS = [
  [loan(5000, 12, 3), personal(5000)],
  [loan(5000, 18, 5), personal(5000)],
  [loan(10000, 8, 5), personal(10000)],
  [loan(10000, 12, 5), personal(10000)],
  [loan(10000, 18, 7), personal(10000)],
  [loan(15000, 10, 5), personal(15000)],
  [loan(15000, 12, 5), personal(15000)],
  [loan(15000, 15, 7), personal(15000)],
  [loan(20000, 8, 5), personal(20000)],
  [loan(20000, 10, 5), personal(20000)],
  [loan(20000, 12, 7), personal(20000)],
  [loan(25000, 8.5, 5), personal(25000)],
  [loan(25000, 11, 5), personal(25000)],
  [loan(30000, 9, 5), personal(30000)],
  [loan(50000, 7, 5), personal(50000)],
  [loan(50000, 10, 7), personal(50000)],

  // Car price pages; $55,000 with 10% down is a $49,500 loan, so it goes to the $50,000 table.
  [auto(20000, 5.9, 5), car(20000)],
  [auto(25000, 6.5, 5), car(25000)],
  [auto(30000, 7, 5), car(30000)],
  [auto(35000, 7.5, 6), car(35000)],
  [auto(40000, 8, 6), car(40000)],
  [auto(45000, 6, 5), car(45000)],
  [auto(55000, 7, 6), car(50000)],

  // Card payoff pages already table every fixed payment; $7,500 goes to the nearest page, $8,000.
  [debt(3000, 24, 100), card(3000)],
  [debt(5000, 22, 150), card(5000)],
  [debt(5000, 18, 200), card(5000)],
  [debt(7500, 22, 250), card(8000)],
  [debt(10000, 22, 300), card(10000)],
  [debt(10000, 18, 350), card(10000)],
  [debt(15000, 20, 400), card(15000)],
  [debt(20000, 16, 500), card(20000)],

  [extra(280000, 6.25, 27, 250), EXTRA_CALCULATOR],
  [extra(320000, 6.5, 28, 300), EXTRA_CALCULATOR],
  [extra(400000, 7, 29, 500), EXTRA_CALCULATOR],
].map(([scenario, { to }]) => ({ from: scenario.slug, to }));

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

/** Every retired scenario URL and where its 301 points. */
export const RETIRED_SCENARIO_REDIRECTS = [
  ...RETIRED_MORTGAGE_SCENARIOS.map(({ from, price }) => ({
    from,
    to: `/payments/mortgage-on-${price / 1000}k-house/`,
  })),
  ...RETIRED_AFFORDABILITY_SCENARIOS.map(({ from, income }) => ({
    from,
    to: `/payments/how-much-house-can-i-afford-on-${income / 1000}k-salary/`,
  })),
  ...RETIRED_LOAN_SCENARIOS,
];
