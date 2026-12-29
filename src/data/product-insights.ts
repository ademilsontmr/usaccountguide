/**
 * Computed "in dollars" tables for product pages: what the published terms
 * mean for a real balance, loan or month of spending. Rates and fees are always
 * read from the product data, never typed here, so the tables follow every rate
 * check. Reward multipliers are typed next to a pattern that must still match
 * the published rewards text; when it no longer does, the table is left out.
 */
import { displayName, pagedProductById, pagedProducts } from "@/data/product-pages";
import type { FinancialProduct } from "@/data/product-types";
import { versusFor } from "@/data/versus-pages";
import { monthlyPayment } from "@/lib/finance";
import { amort, duration, pct, usd, usd2, type InsightTable } from "@/lib/insights";
import { PRODUCT_INSIGHT_IDS } from "../../product-insight-ids.mjs";

type P = FinancialProduct;

/** Every percentage in a text, as numbers. */
const percents = (text: string | null | undefined) =>
  [...(text ?? "").matchAll(/(\d+(?:\.\d+)?)\s*%/g)].map((m) => Number(m[1]));
/** Largest dollar amount in a text ("$0 first year, then $150" → 150). */
const maxDollars = (text: string | null | undefined) =>
  Math.max(
    0,
    ...[...(text ?? "").matchAll(/\$([\d,]+(?:\.\d+)?)/g)].map((m) =>
      Number(m[1]!.replace(/,/g, "")),
    ),
  );

/* ------------------------------- Auto loans ------------------------------- */

interface AutoRow {
  label: string;
  rate: number;
  months: number;
}

/** Published purchase and refinance rates; the bank's own dollar examples are skipped. */
function autoRows(p: P): AutoRow[] {
  return p.rateTable.flatMap(({ label, value }) => {
    if (/^example/i.test(label)) return [];
    const rate = percents(value)[0];
    const months = [...label.matchAll(/(\d+)\s*months/g)].map((m) => Number(m[1])).at(-1);
    if (rate === undefined || !months) return [];
    // Drop the bank's sample amount and vehicle year: the table uses its own amounts.
    return [
      {
        label: label.replace(/,\s*\$[\d,]+/g, "").replace(/\s*\(\d{4} vehicle\)/, ""),
        rate,
        months,
      },
    ];
  });
}

/** Lowest published new-car purchase rate that covers a 60-month loan. */
function newCar60(p: P): number | undefined {
  return autoRows(p)
    .filter(
      (r) =>
        /^(new\b|shop and finance)/i.test(r.label) &&
        !/refinance|buying service/i.test(r.label) &&
        r.months >= 60,
    )
    .sort((a, b) => a.months - b.months)[0]?.rate;
}

function autoLoan(p: P): InsightTable[] {
  const rows = autoRows(p);
  const amounts = [25_000, 35_000, 45_000];
  const lenders = pagedProducts
    .filter((x) => x.type === "auto-loan")
    .flatMap((x) => {
      const rate = newCar60(x);
      return rate === undefined ? [] : [{ id: x.id, name: displayName(x), rate }];
    })
    .sort((a, b) => a.rate - b.rate);
  const best = lenders[0];
  return [
    ...(rows.length
      ? [
          {
            id: "in-dollars",
            title: `What ${displayName(p)} rates mean per month`,
            intro:
              "Monthly payment at each published rate, using the longest term that rate covers and no extra fees. Published rates usually go to the strongest applicants, so yours may be higher; try your own numbers in the [[auto loan calculator|/calculators/auto-loan-calculator]].",
            columns: [
              "Loan and term",
              "APR",
              ...amounts.map((a) => `${usd(a)} loan`),
              `Interest on ${usd(amounts[1]!)}`,
            ],
            rows: rows.map((r) => [
              r.label,
              pct(r.rate),
              ...amounts.map((a) => usd2(monthlyPayment(a, r.rate, r.months))),
              usd(amort(amounts[1]!, r.rate, r.months).interest),
            ]),
          },
        ]
      : []),
    ...(best && lenders.length > 2 && lenders.some((l) => l.id === p.id)
      ? [
          {
            id: "against-other-lenders",
            title: "The same new-car loan at other lenders",
            intro:
              "A $35,000 new-car loan over 60 months at the lowest rate each lender publishes. Membership, discounts and credit rules differ, so compare real quotes before you choose.",
            columns: ["Lender", "APR", "Monthly payment", "Total interest", "Extra cost vs lowest"],
            rows: lenders.map((l) => {
              const a = amort(35_000, l.rate, 60);
              const extra = a.interest - amort(35_000, best.rate, 60).interest;
              return [
                l.name,
                pct(l.rate),
                usd2(a.payment),
                usd(a.interest),
                extra < 1 ? "—" : usd(extra),
              ];
            }),
            highlight: lenders.findIndex((l) => l.id === p.id),
            highlightLabel: "this page",
          },
        ]
      : []),
  ];
}

/* ----------------------------- Personal loans ----------------------------- */

function personalLoan(p: P): InsightTable[] {
  const [low, high] = percents(p.rate.value);
  if (low === undefined || high === undefined) return [];
  const fees = /deducted/i.test(p.originationFee ?? "")
    ? [...new Set(percents(p.originationFee))].sort((a, b) => a - b)
    : [];
  const tiers = p.rateTable.flatMap(({ label, value }) => {
    const months = Number(/(?:up to|to) (\d+) months/i.exec(label)?.[1]);
    const [lo, hi] = percents(value);
    return months && months <= 60 && lo !== undefined && hi !== undefined
      ? [{ months, lo, hi }]
      : [];
  });
  const terms = tiers.length ? tiers : [36, 60].map((months) => ({ months, lo: low, hi: high }));
  return [
    {
      id: "in-dollars",
      title: `What ${displayName(p)} costs on $10,000`,
      intro: fees.length
        ? "Payments for $10,000 in your hands at the lowest and highest published APR. The APR already includes the origination fee, so the amount you sign for is higher than $10,000. Test other amounts in the [[personal loan calculator|/calculators/personal-loan-calculator]]."
        : "Payments on a $10,000 loan at the lowest and highest published APR for each term. Test other amounts in the [[personal loan calculator|/calculators/personal-loan-calculator]].",
      columns: [
        "Term",
        "APR",
        "Monthly payment",
        fees.length ? "Total cost (interest and fee)" : "Total interest",
        "Total repaid",
      ],
      rows: terms.flatMap((t) =>
        [t.lo, t.hi].map((rate) => {
          const a = amort(10_000, rate, t.months);
          return [duration(t.months), pct(rate), usd2(a.payment), usd(a.interest), usd(a.paid)];
        }),
      ),
      note: "The top rate is what weaker credit can be offered, not a typical rate.",
    },
    ...(fees.length
      ? [
          {
            id: "origination-fee-effect",
            title: "How much of the loan you actually receive",
            intro:
              "The [[origination fee|/glossary/origination-fee]] comes out of the money before it reaches you. If you need an exact sum, for example to clear a card, borrow the amount in the last column.",
            columns: ["Fee", "Taken from $10,000", "You receive", "Borrow this to receive $10,000"],
            rows: fees.map((f) => [
              pct(f),
              usd(100 * f),
              usd(10_000 - 100 * f),
              usd(10_000 / (1 - f / 100)),
            ]),
          },
        ]
      : []),
  ];
}

/* -------------------------------- Deposits -------------------------------- */

/** A single published APY ("3.35%"); undefined for tiers and text. */
const plainApy = (p: P) => {
  const m = /^(\d+(?:\.\d+)?)%(?: APY)?$/.exec(p.rate.value.trim());
  return m ? Number(m[1]) : undefined;
};
const grow = (balance: number, apy: number, years: number) =>
  balance * Math.pow(1 + apy / 100, years) - balance;

function deposit(p: P): InsightTable[] {
  const apy = plainApy(p);
  // Token rates (0.001%) would round to "0.00%" and earn cents: nothing worth a table.
  if (apy === undefined || apy < 0.05) return [];
  const teen = p.category === "teen";
  const balances = teen ? [250, 500, 1_000, 2_500] : [1_000, 5_000, 10_000, 25_000, 50_000];
  // Only accounts we already compare head to head, so the two really are alternatives.
  const rivals = versusFor(p.id)
    .map((v) => (v.a.id === p.id ? v.b : v.a))
    .flatMap((x) => {
      const rate = plainApy(x);
      return rate === undefined ? [] : [{ p: x, rate }];
    });
  const all = [{ p, rate: apy }, ...rivals].sort((a, b) => b.rate - a.rate);
  return [
    {
      id: "in-dollars",
      title: `How much ${displayName(p)} pays`,
      intro: `Interest at the published ${pct(apy)} APY with no deposits or withdrawals along the way. The rate is variable, so treat the longer periods as a guide. Add monthly deposits in the [[compound interest calculator|/calculators/compound-interest-calculator]].`,
      columns: ["Balance", "After 1 year", "After 3 years", "After 5 years"],
      rows: balances.map((b) => [usd(b), ...[1, 3, 5].map((y) => usd2(grow(b, apy, y)))]),
    },
    ...(rivals.length
      ? [
          {
            id: "against-alternatives",
            title: "One year of interest on $10,000",
            intro:
              "This account next to the ones readers weigh it against, at each published APY. Check each account's minimums and conditions before moving money for the difference.",
            columns: ["Account", "APY", "Interest in a year", "Monthly fee"],
            rows: all.map((x) => [
              displayName(x.p),
              pct(x.rate),
              usd2(grow(10_000, x.rate, 1)),
              x.p.monthlyFee ?? "Not stated",
            ]),
            highlight: all.findIndex((x) => x.p.id === p.id),
            highlightLabel: "this page",
          },
        ]
      : []),
  ];
}

function certificate(p: P): InsightTable[] {
  const penalty = p.earlyWithdrawalPenalty ?? "";
  const days = {
    short: Number(/1 year or less: (\d+) days/i.exec(penalty)?.[1]),
    mid: Number(/more than 1 year to 5 years: (\d+) days/i.exec(penalty)?.[1]),
    long: Number(/more than 5 years: (\d+) days/i.exec(penalty)?.[1]),
  };
  const known = days.short > 0 && days.mid > 0 && days.long > 0;
  const rows = p.rateTable.flatMap(({ label, value }) => {
    const apy = percents(value)[0];
    const m = /^(\d+)-(month|year)$/i.exec(label.trim());
    if (apy === undefined || !m) return [];
    const months = Number(m[1]) * (/year/i.test(m[2]!) ? 12 : 1);
    const d = months <= 12 ? days.short : months <= 60 ? days.mid : days.long;
    return [
      [
        label,
        pct(apy),
        usd2(grow(10_000, apy, months / 12)),
        ...(known ? [`${d} days`, `About ${usd((10_000 * apy * d) / 36_500)}`] : []),
      ],
    ];
  });
  if (!rows.length) return [];
  return [
    {
      id: "in-dollars",
      title: `What $10,000 earns in a ${displayName(p)}`,
      intro:
        "Interest at maturity for each published term, with interest left in the CD" +
        (known
          ? ", and roughly what closing early would cost. The penalty can eat into your deposit if you leave before earning it."
          : ".") +
        " Splitting money across terms is covered in the [[CD ladder guide|/guides/cd-ladder-guide]].",
      columns: [
        "Term",
        "APY",
        "Interest at maturity",
        ...(known ? ["Early withdrawal penalty", "Penalty on $10,000"] : []),
      ],
      rows,
    },
  ];
}

/** Accounts of the same kind side by side, for checking accounts where the fee matters more than the rate. */
function checkingPeers(p: P): InsightTable[] {
  const kinds = p.category === "business" ? ["business"] : ["teen", "student"];
  const peers = pagedProducts.filter(
    (x) => x.type === "checking" && kinds.includes(x.category ?? ""),
  );
  if (peers.length < 3) return [];
  const business = p.category === "business";
  return [
    {
      id: "against-alternatives",
      title: business
        ? "Business checking fees over a year"
        : "Teen and student checking accounts compared",
      intro: business
        ? "The base monthly fee and what it adds up to in a year when you never meet a waiver."
        : "Published fee and interest on accounts for teens and students. A waiver tied to age ends on a birthday, so look at what the account costs afterwards.",
      columns: ["Account", "Standard monthly fee", "Fee over 12 months", "Interest"],
      rows: peers.map((x) => {
        const fee = Number(
          /\$(\d+(?:\.\d+)?)/.exec(
            /standard \$\d+/i.exec(x.monthlyFee ?? "")?.[0] ?? x.monthlyFee ?? "",
          )?.[1] ?? 0,
        );
        const rate = /^(no interest|none|not stated)/i.test(x.rate.value)
          ? x.rate.value
          : x.rate.value.replace(/\s*\(.*\)/, "");
        return [
          displayName(x),
          fee ? usd2(fee) : "$0",
          fee ? usd2(fee * 12) : "$0",
          rate === "None" ? "No interest" : rate,
        ];
      }),
      highlight: peers.findIndex((x) => x.id === p.id),
      highlightLabel: "this page",
      note: "Most of these fees can be waived; each account's page lists the ways.",
    },
  ];
}

/* ---------------------------------- Cards --------------------------------- */

/** Paying off a transferred balance inside the intro period. */
function balanceTransfer(p: P): InsightTable[] {
  const text = p.introApr ?? "";
  const months = Number(/(\d+) months[^.]*?balance transfers/i.exec(text)?.[1]);
  const fee = percents(p.balanceTransferFee)[0];
  if (!months || fee === undefined || !/^0%/.test(text)) return [];
  const OLD_APR = 24;
  return [
    {
      id: "balance-transfer-math",
      title: `Clearing a balance in the ${months}-month 0% period`,
      intro: `The monthly payment that brings the balance to zero before the regular APR starts, including the ${pct(fee, fee % 1 ? 2 : 0)} transfer fee, next to the same payment on a card charging ${OLD_APR}% (an example rate; use yours in the [[balance transfer calculator|/calculators/balance-transfer-calculator]]).`,
      columns: [
        "Balance moved",
        "Transfer fee",
        "Pay per month",
        `Interest at ${OLD_APR}%, same payment`,
        "Saved after the fee",
      ],
      rows: [2_000, 5_000, 8_000, 12_000].map((b) => {
        const cost = Math.max(5, (b * fee) / 100);
        const pay = (b + cost) / months;
        let bal = b;
        let interest = 0;
        for (let i = 0; i < 1200 && bal > 0.01; i++) {
          const x = (bal * OLD_APR) / 1200;
          interest += x;
          bal = Math.max(0, bal + x - pay);
        }
        return [usd(b), usd(cost), usd2(pay), usd(interest), usd(interest - cost)];
      }),
      note: "Assumes no new purchases, no late payment and approval for the full amount. Transfer deadlines are in the key facts above.",
    },
  ];
}

interface Spend {
  what: string;
  monthly: number;
  rate: number;
}

const SPEND_NOTE =
  "The monthly amounts are an example budget, not an average. Replace them with your own.";

/** Cash back on an example budget, next to a card that pays the same flat rate on everything. */
function cashBack(p: P, pattern: RegExp, spend: Spend[], flat: number): InsightTable[] {
  if (!pattern.test(p.rewards ?? "")) return [];
  const total = spend.reduce((n, s) => n + s.monthly, 0);
  const earned = spend.reduce((n, s) => n + (s.monthly * 12 * s.rate) / 100, 0);
  return [
    {
      id: "rewards-math",
      title: `A year of cash back with ${displayName(p)}`,
      intro: `On ${usd(total)} a month this card would earn ${usd(earned)} a year. A card paying a flat ${pct(flat, flat % 1 ? 1 : 0)} on everything would earn ${usd((total * 12 * flat) / 100)} on the same spending.`,
      columns: ["Spending", "Per month", "Cash back", "Per year"],
      rows: [
        ...spend.map((s) => [
          s.what,
          usd(s.monthly),
          pct(s.rate, s.rate % 1 ? 1 : 0),
          usd((s.monthly * 12 * s.rate) / 100),
        ]),
        ["Total", usd(total), pct((earned / (total * 12)) * 100, 1), usd(earned)],
      ],
      highlight: spend.length,
      note: `${SPEND_NOTE} Welcome bonus not included.`,
    },
  ];
}

/** Points or miles on an example budget and what it takes to cover the annual fee. */
function points(p: P, pattern: RegExp, unit: string, spend: Spend[]): InsightTable[] {
  if (!pattern.test(p.rewards ?? "")) return [];
  const fee = maxDollars(p.annualFee);
  const earned = spend.reduce((n, s) => n + s.monthly * 12 * s.rate, 0);
  const n = (x: number) => Math.round(x).toLocaleString("en-US");
  return [
    {
      id: "rewards-math",
      title: `Does ${displayName(p)} cover its annual fee?`,
      intro: `If each ${unit.replace(/s$/, "")} is worth 1 cent to you, it takes ${n(fee * 100)} ${unit} a year to cover the ${usd(fee)} fee. The example budget below earns ${n(earned)}, worth ${usd(earned / 100)}, or ${earned / 100 >= fee ? `${usd(earned / 100 - fee)} more than` : `${usd(fee - earned / 100)} less than`} the fee before any perks.`,
      columns: [
        "Spending",
        "Per month",
        "Rate",
        `${unit[0]!.toUpperCase()}${unit.slice(1)} per year`,
      ],
      rows: [
        ...spend.map((s) => [s.what, usd(s.monthly), `${s.rate}x`, n(s.monthly * 12 * s.rate)]),
        ["Total", usd(spend.reduce((a, s) => a + s.monthly, 0)), "", n(earned)],
      ],
      highlight: spend.length,
      note: `${SPEND_NOTE} The 1-cent value is an assumption: it changes with how you redeem. Welcome bonus not included.`,
    },
  ];
}

const carryCost = (p: P): InsightTable[] => {
  const apr = percents(p.rate.value)[0];
  if (apr === undefined) return [];
  return [
    {
      id: "in-dollars",
      title: "What carrying a balance would cost",
      intro: `At the published ${pct(apr)} APR, interest builds quickly on even a small balance. Paid in full by the due date, purchases cost nothing extra and still [[build your credit|/guides/how-to-build-credit-score]].`,
      columns: ["Balance carried", "Interest in one month", "Interest over 12 months"],
      rows: [100, 200, 500, 1_000].map((b) => [
        usd(b),
        usd2((b * apr) / 1200),
        usd2((b * apr) / 100),
      ]),
      note: "Simple estimate on a steady balance; daily compounding makes the real cost slightly higher.",
    },
  ];
};

const s = (what: string, monthly: number, rate: number): Spend => ({ what, monthly, rate });

const CARDS: Record<string, (p: P) => InsightTable[]> = {
  "citi-diamond-preferred-card": balanceTransfer,
  "wells-fargo-reflect-card": balanceTransfer,
  "chase-slate-card": balanceTransfer,
  "capital-one-platinum-secured": carryCost,
  "capital-one-quicksilver": (p) => [
    ...cashBack(
      p,
      /unlimited 1\.5% cash back on every purchase/i,
      [s("Everyday purchases", 1_500, 1.5), s("Hotels and cars via Capital One Travel", 100, 5)],
      2,
    ),
    ...balanceTransfer(p),
  ],
  "capital-one-savor-cash-rewards": (p) =>
    cashBack(
      p,
      /3% cash back at grocery stores, on dining, entertainment and popular streaming services; 1% on all other/i,
      [
        s("Groceries", 500, 3),
        s("Dining and entertainment", 300, 3),
        s("Streaming", 40, 3),
        s("Everything else", 760, 1),
      ],
      1.5,
    ),
  "apple-card": (p) =>
    cashBack(
      p,
      /3% on purchases at Apple.*2% on other purchases made with Apple Pay; 1% on purchases made with the physical/i,
      [
        s("Apple and select merchants with Apple Pay", 100, 3),
        s("Other Apple Pay purchases", 800, 2),
        s("Physical card", 600, 1),
      ],
      1.5,
    ),
  "costco-anywhere-visa-by-citi": (p) =>
    cashBack(
      p,
      /5% cash back on gas at Costco and 4% on other eligible gas.*first \$7,000.*3% on restaurants.*2% on all other purchases from Costco/i,
      [
        s("Gas at Costco", 200, 5),
        s("Restaurants and travel", 300, 3),
        s("Costco and Costco.com", 400, 2),
        s("Everything else", 700, 1),
      ],
      2,
    ),
  "chase-sapphire-preferred": (p) =>
    points(
      p,
      /3x on dining;.*3x on top streaming services and online grocery.*2x on all other travel; 1x on all other/i,
      "points",
      [
        s("Dining", 400, 3),
        s("Online grocery and streaming", 200, 3),
        s("Travel booked directly", 150, 2),
        s("Everything else", 850, 1),
      ],
    ),
  "delta-skymiles-gold-amex": (p) =>
    points(
      p,
      /2X miles at restaurants.*U\.S\. supermarkets.*directly with Delta; 1X on other/i,
      "miles",
      [
        s("Restaurants", 300, 2),
        s("U.S. supermarkets", 500, 2),
        s("Delta purchases", 100, 2),
        s("Everything else", 700, 1),
      ],
    ),
  "citi-aadvantage-platinum-select": (p) =>
    points(
      p,
      /2 AAdvantage miles per \$1 on eligible American Airlines.*restaurants.*gas stations; 1 mile per \$1/i,
      "miles",
      [
        s("American Airlines", 100, 2),
        s("Restaurants", 300, 2),
        s("Gas stations", 200, 2),
        s("Everything else", 1_000, 1),
      ],
    ),
  "amex-business-gold": (p) =>
    points(
      p,
      /4X Membership Rewards points in the 2 categories.*3X on flights.*1X on other/i,
      "points",
      [
        s("Top category (e.g. online advertising)", 1_500, 4),
        s("Second category (e.g. software)", 700, 4),
        s("Flights via AmexTravel.com", 300, 3),
        s("Everything else", 1_500, 1),
      ],
    ),
  "chime-card-secured": (p) => {
    if (
      !/5% cash back for Chime Prime members, 2% for Chime Plus members, on up to \$1,500/i.test(
        p.rewards ?? "",
      )
    )
      return [];
    return [
      {
        id: "rewards-math",
        title: "Chime Card cash back by membership level",
        intro:
          "Cash back depends on your Chime status and stops at $1,500 of eligible purchases. Without Plus or Prime status, the published terms list no cash back.",
        columns: ["Eligible purchases", "Chime Plus", "Chime Prime"],
        rows: [500, 1_000, 1_500, 2_500].map((b) => [
          usd(b),
          usd2(Math.min(b, 1_500) * 0.02),
          usd2(Math.min(b, 1_500) * 0.05),
        ]),
      },
    ];
  },
};

const covered = new Set<string>(PRODUCT_INSIGHT_IDS);

/** Tables for one product page; empty for products without them. */
export function productInsights(p: P): InsightTable[] {
  if (!covered.has(p.id) || !pagedProductById(p.id)) return [];
  switch (p.type) {
    case "auto-loan":
      return autoLoan(p);
    case "personal-loan":
      return personalLoan(p);
    case "cd":
      return certificate(p);
    case "savings":
      return deposit(p);
    case "checking":
      return [
        ...deposit(p),
        ...(/^(teen|student|business)$/.test(p.category ?? "") ? checkingPeers(p) : []),
      ];
    case "credit-card":
      return CARDS[p.id]?.(p) ?? [];
    default:
      return [];
  }
}
