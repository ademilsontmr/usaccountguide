import { SCENARIO_CONFIGS } from "../../scenario-slugs.mjs";

import { calculatorBySlug, type CalcValues, type Calculator } from "./calculators";
import { currency, percent } from "@/lib/finance";
import { CARD_BALANCES, cardSlug } from "./payment-pages";

export type ScenarioKind = "loan" | "mortgage" | "auto" | "debt" | "affordability" | "extra";

export interface Scenario {
  slug: string;
  kind: ScenarioKind;
  calculatorSlug: string;
  title: string;
  h1: string;
  description: string;
  keywords: string[];
  values: Record<string, number>;
  intro: string[];
  faqs: { q: string; a: string }[];
  related: string[];
  terms: string[];
  guides: string[];
}

function fmtMoney(n: number) {
  return currency(n);
}

function fmtRate(rate: number) {
  return percent(rate);
}

function buildCalcValues(calc: Calculator, overrides: Record<string, number>): CalcValues {
  const values = Object.fromEntries(calc.fields.map((f) => [f.id, f.default])) as CalcValues;
  for (const [key, val] of Object.entries(overrides)) {
    (values as Record<string, number>)[key] = val;
  }
  return values;
}

function relatedSlugs(slug: string, kind: ScenarioKind, limit = 4): string[] {
  // Nearest neighbours by input values (log distance), so every scenario is linked
  // from the ones closest to it instead of everyone linking to the first few.
  type Config = { slug: string; kind: string; values: Record<string, number> };
  const configs = SCENARIO_CONFIGS as Config[];
  const vals = configs.find((s) => s.slug === slug)?.values ?? {};
  const dist = (o: Record<string, number>) =>
    Object.keys(vals).reduce((d, k) => {
      const a = vals[k] ?? 0;
      const b = o[k] ?? 0;
      return a > 0 && b > 0 ? d + Math.abs(Math.log(a / b)) : d;
    }, 0);
  return configs
    .filter((s) => s.kind === kind && s.slug !== slug)
    .map((s) => ({ slug: s.slug, d: dist(s.values) }))
    .sort((x, y) => x.d - y.d)
    .slice(0, limit)
    .map((s) => s.slug);
}

function enrich(config: (typeof SCENARIO_CONFIGS)[number]): Scenario {
  const v = config.values;
  const kind = config.kind as ScenarioKind;

  if (kind === "loan") {
    const { amount, rate, years } = v;
    const title = `$${amount.toLocaleString("en-US")} Loan at ${fmtRate(rate)} for ${years} Years — Payment & Interest`;
    return {
      slug: config.slug,
      kind,
      calculatorSlug: config.calculator,
      title,
      h1: title,
      description: `Monthly payment, total interest and payoff timeline for a $${amount.toLocaleString("en-US")} personal loan at ${fmtRate(rate)} APR over ${years} years. Free amortization breakdown.`,
      keywords: [
        `${amount} loan payment`,
        `${amount} loan ${rate} percent`,
        `personal loan ${years} years`,
        "loan payment calculator",
      ],
      values: v,
      intro: [
        `Borrowing ${fmtMoney(amount)} at ${fmtRate(rate)} over ${years} years produces a fixed monthly payment calculated with standard US amortization. The table below shows your exact payment, total interest and how much of each dollar goes to the lender versus principal.`,
        `Compare this scenario in our [[full loan calculator|/calculators/loan-calculator]] or read [[how loan interest works|/guides/how-loan-interest-works]] to understand why early payments are mostly interest.`,
      ],
      faqs: [
        {
          q: "Does this include origination fees?",
          a: "No. Up-front fees raise your true [[APR|/glossary/apr]]. Use our [[APR calculator|/calculators/apr-calculator]] if fees apply.",
        },
      ],
      related: relatedSlugs(config.slug, kind),
      terms: ["apr", "amortization", "principal"],
      guides: ["how-loan-interest-works", "apr-vs-interest-rate"],
    };
  }

  if (kind === "mortgage") {
    const { price, rate, down, years } = v;
    const title = `$${price.toLocaleString("en-US")} Mortgage at ${fmtRate(rate)} — ${down}% Down, ${years} Years`;
    return {
      slug: config.slug,
      kind,
      calculatorSlug: config.calculator,
      title,
      h1: title,
      description: `Estimated monthly mortgage payment on a $${price.toLocaleString("en-US")} home with ${down}% down at ${fmtRate(rate)} over ${years} years. Includes principal, interest and PMI estimate.`,
      keywords: [
        `${price} mortgage payment`,
        `mortgage ${rate} percent`,
        `${price} home loan calculator`,
        "monthly mortgage payment",
      ],
      values: v,
      intro: [
        `On a ${fmtMoney(price)} purchase with ${down}% down at ${fmtRate(rate)} over ${years} years, most of your early payments go to interest — not equity. The figures below model principal and interest plus estimated taxes, insurance and [[PMI|/glossary/pmi]] where applicable.`,
        `Planning a purchase? Read our [[first-time buyer guide|/guides/first-time-buyer-mortgage-guide]] and check [[debt-to-income|/glossary/debt-to-income]] limits before you apply.`,
      ],
      faqs: [
        {
          q: "Is 20% down required?",
          a: "No, but less than 20% typically triggers PMI until you reach 80% loan-to-value.",
        },
      ],
      related: relatedSlugs(config.slug, kind),
      terms: ["pmi", "amortization", "loan-to-value"],
      guides: ["first-time-buyer-mortgage-guide", "how-loan-interest-works"],
    };
  }

  if (kind === "auto") {
    const { price, rate, years } = v;
    const title = `$${price.toLocaleString("en-US")} Car Loan at ${fmtRate(rate)} — ${years}-Year Payment`;
    return {
      slug: config.slug,
      kind,
      calculatorSlug: config.calculator,
      title,
      h1: title,
      description: `Monthly car payment on a $${price.toLocaleString("en-US")} vehicle at ${fmtRate(rate)} APR over ${years} years, including estimated sales tax and down payment.`,
      keywords: [
        `${price} car payment`,
        `auto loan ${rate} percent`,
        "car loan calculator",
        "car payment calculator",
        `${years} year auto loan`,
      ],
      values: v,
      intro: [
        `Dealer quotes often highlight the monthly payment, not total cost. Financing ${fmtMoney(price)} at ${fmtRate(rate)} over ${years} years adds meaningful interest on top of the sticker price — see the breakdown below.`,
        `Compare dealer financing with credit union pre-approval using our [[car loan calculator|/calculators/auto-loan-calculator]], and see how your credit tier affects the rate in our guide to [[car loan interest rates|/guides/car-loan-interest-rates]].`,
      ],
      faqs: [
        {
          q: "Does this include sales tax?",
          a: "Yes — we estimate tax on the taxable amount after trade-in. Your state's rate may differ.",
        },
        {
          q: "What term is best for a car loan?",
          a: "Shorter terms cost less total interest. Many advisers cap new cars at 60 months and used cars at 48.",
        },
      ],
      related: relatedSlugs(config.slug, kind),
      terms: ["apr", "principal"],
      guides: ["car-loan-interest-rates", "apr-vs-interest-rate"],
    };
  }

  if (kind === "debt") {
    const { balance, rate, payment } = v;
    const title = `Pay Off $${balance.toLocaleString("en-US")} at ${fmtRate(rate)} — $${payment}/Month`;
    return {
      slug: config.slug,
      kind,
      calculatorSlug: config.calculator,
      title,
      h1: title,
      description: `How long to pay off $${balance.toLocaleString("en-US")} at ${fmtRate(rate)} APR with $${payment} monthly payments, and total interest cost.`,
      keywords: [
        `pay off ${balance} credit card`,
        `${balance} debt payoff`,
        "credit card payoff calculator",
        `${rate} apr payoff`,
      ],
      values: v,
      intro: [
        `A ${fmtMoney(balance)} balance at ${fmtRate(rate)} APR with ${fmtMoney(payment)} monthly payments accrues interest every day you carry the debt. The timeline below shows when you become debt-free and how much interest you pay along the way.`,
        `Compare [[snowball vs avalanche|/guides/debt-snowball-vs-avalanche]] strategies or model a higher payment in our [[debt payoff calculator|/calculators/debt-payoff-calculator]].${CARD_BALANCES.includes(balance) ? ` See [[how long to pay off a ${fmtMoney(balance)} credit card|/payments/${cardSlug(balance)}]] at every APR and payment.` : ""}`,
      ],
      faqs: [
        {
          q: "What if my payment is below the monthly interest?",
          a: "The balance grows and the debt never clears. Your payment must exceed the monthly interest charge.",
        },
        {
          q: "Should I pay debt or save first?",
          a: "Keep a small emergency buffer, then attack any balance above ~8% APR before investing.",
        },
      ],
      related: relatedSlugs(config.slug, kind),
      terms: ["debt", "interest", "apr"],
      guides: ["debt-snowball-vs-avalanche"],
    };
  }

  if (kind === "affordability") {
    const { income, rate } = v;
    const title = `How Much House Can I Afford on $${income.toLocaleString("en-US")} Income?`;
    return {
      slug: config.slug,
      kind,
      calculatorSlug: config.calculator,
      title,
      h1: title,
      description: `Estimated home price affordable on $${income.toLocaleString("en-US")} gross annual income at ${fmtRate(rate)} mortgage rate, using standard 43% DTI guidelines.`,
      keywords: [
        `how much house can I afford ${income} income`,
        `home affordability ${income} salary`,
        "mortgage affordability calculator",
        "DTI mortgage limit",
      ],
      values: v,
      intro: [
        `Lenders qualify borrowers on gross income and total monthly obligations — not take-home pay. At ${fmtMoney(income)} annual income and a ${fmtRate(rate)} rate, the estimate below applies a 43% [[debt-to-income|/glossary/debt-to-income]] ceiling minus your existing debts.`,
        `What you qualify for and what is comfortable differ. Our [[first-time buyer guide|/guides/first-time-buyer-mortgage-guide]] recommends capping housing near 28% of gross income.`,
      ],
      faqs: [
        {
          q: "Is 43% DTI the maximum?",
          a: "It is a common qualified-mortgage threshold. Many lenders prefer lower, especially without strong compensating factors.",
        },
        {
          q: "Does this include property taxes?",
          a: "Yes — roughly 22% of the housing budget is reserved for taxes and insurance in this estimate.",
        },
      ],
      related: relatedSlugs(config.slug, kind),
      terms: ["debt-to-income", "pmi", "loan-to-value"],
      guides: ["first-time-buyer-mortgage-guide", "credit-score-and-borrowing-costs"],
    };
  }

  // extra payment
  const { amount, rate, extra: extraPay } = v;
  const title = `$${extraPay}/Month Extra on $${amount.toLocaleString("en-US")} Mortgage at ${fmtRate(rate)}`;
  return {
    slug: config.slug,
    kind: "extra",
    calculatorSlug: config.calculator,
    title,
    h1: title,
    description: `Interest and time saved by paying an extra $${extraPay} per month on a $${amount.toLocaleString("en-US")} mortgage balance at ${fmtRate(rate)}.`,
    keywords: [
      "extra mortgage payment calculator",
      `${extraPay} extra payment savings`,
      "mortgage overpayment calculator",
      "pay off mortgage faster",
    ],
    values: v,
    intro: [
      `Every extra dollar on a ${fmtRate(rate)} mortgage goes straight to [[principal|/glossary/principal]], eliminating all future interest that dollar would have generated. Paying ${fmtMoney(extraPay)} above your required payment can shorten the loan by years.`,
      `See [[how loan interest works|/guides/how-loan-interest-works]] for why overpayments in year one save far more than the same amount in year fifteen.`,
    ],
    faqs: [
      {
        q: "Do all lenders apply overpayments to principal?",
        a: "Most do, but confirm yours does not hold them against future instalments. Some offer recasting for a fee.",
      },
      {
        q: "Is overpaying better than investing?",
        a: "Compare your mortgage rate to expected after-tax investment returns. Overpaying is a guaranteed return at your loan rate.",
      },
    ],
    related: relatedSlugs(config.slug, "extra"),
    terms: ["amortization", "principal"],
    guides: ["how-loan-interest-works"],
  };
}

export const scenarios: Scenario[] = SCENARIO_CONFIGS.map(enrich);

export const scenarioBySlug = (slug: string) => scenarios.find((s) => s.slug === slug);

export function getScenarioPaths(): string[] {
  return scenarios.map((s) => `/scenarios/${s.slug}`);
}

export function computeScenario(slug: string) {
  const scenario = scenarioBySlug(slug);
  if (!scenario) return null;
  const calc = calculatorBySlug(scenario.calculatorSlug);
  if (!calc) return null;
  const values = buildCalcValues(calc, scenario.values);
  const output = calc.compute(values);
  return { scenario, calc, values, output };
}

/**
 * Search-result title with the answer in it ("…: $333.67/Month"), so the
 * result shows the number the searcher wants. The on-page H1 keeps the long form.
 */
export function scenarioSeoTitle(s: Scenario, primary: string | undefined): string {
  const v = s.values as Partial<
    Record<"amount" | "rate" | "years" | "price" | "balance" | "payment" | "extra", number>
  >;
  const { amount = 0, rate: r = 0, years = 0, price = 0, balance = 0, payment = 0, extra = 0 } = v;
  const money = (n: number) => `$${n.toLocaleString("en-US")}`;
  const rate = (n: number) => `${Number(n.toFixed(2))}%`;
  if (!primary) return s.title;
  switch (s.kind) {
    case "loan":
      return `${money(amount)} Loan at ${rate(r)} for ${years} Years: ${primary}/Month`;
    case "auto":
      return `${money(price)} Car Loan at ${rate(r)}, ${years} Years: ${primary}/Month`;
    case "debt":
      return `Pay Off ${money(balance)} at ${rate(r)}, $${payment}/Mo: Debt-Free in ${primary}`;
    case "extra":
      return `$${extra} Extra on a ${money(amount)} Mortgage Saves ${primary}`;
    default:
      return s.title;
  }
}

export const scenariosByKind = (kind: ScenarioKind) => scenarios.filter((s) => s.kind === kind);

export const scenariosByCalculator = (calculatorSlug: string) =>
  scenarios.filter((s) => s.calculatorSlug === calculatorSlug);

export const SCENARIO_KIND_LABELS: Record<ScenarioKind, string> = {
  loan: "Personal loans",
  mortgage: "Mortgages",
  auto: "Auto loans",
  debt: "Debt payoff",
  affordability: "Home affordability",
  extra: "Extra payments",
};
