/**
 * Computed "by the numbers" tables for glossary terms that can be explained
 * with arithmetic. Every figure is calculated from the stated inputs with the
 * same formulas as the calculators; inputs that are conventions or typical
 * ranges (not quotes) are labelled as illustrative in the table text.
 */
import { aprFromFees, buildSchedule, compound, monthlyPayment } from "@/lib/finance";
import {
  amort,
  duration,
  monthsUntilBalance,
  pct,
  signed,
  usd,
  usd2,
  YEARLY_COLUMNS,
  yearlyRows,
  type InsightTable,
} from "@/lib/insights";

export type { InsightTable };

const apy = (apr: number, perYear: number) =>
  (Math.pow(1 + apr / 100 / perYear, perYear) - 1) * 100;

/** Balance and interest when paying a fixed amount (or a rule) on revolving debt. */
function revolvingPayoff(
  balance: number,
  apr: number,
  pay: (bal: number, interest: number) => number,
) {
  const r = apr / 100 / 12;
  let bal = balance;
  let months = 0;
  let interest = 0;
  while (bal > 0.01 && months < 1200) {
    months++;
    const i = bal * r;
    const p = Math.min(Math.max(pay(bal, i), 0), bal + i);
    if (p <= i) return undefined;
    interest += i;
    bal = bal + i - p;
  }
  return { months, interest };
}

const HOME = 400_000;
const RATE = 6.5;

const builders: Record<string, () => InsightTable[]> = {
  "loan-to-value": () => {
    const downs = [3, 5, 10, 15, 20, 25];
    const toEighty = [5, 10, 15].map((d) => {
      const loan = HOME * (1 - d / 100);
      const rows = buildSchedule(loan, RATE, 360);
      return [
        `${d}% down`,
        pct(100 - d, 0),
        duration(monthsUntilBalance(rows, HOME * 0.8) ?? 360),
        duration(monthsUntilBalance(rows, HOME * 0.78) ?? 360),
      ];
    });
    return [
      {
        id: "ltv-by-down-payment",
        title: "LTV by down payment on a $400,000 home",
        intro:
          "Loan-to-value is simply the loan divided by the home's value. Crossing 80% is the line where conventional loans add [[PMI|/glossary/pmi]] (estimated here at 0.6% of the loan per year).",
        columns: ["Down payment", "Loan amount", "LTV", "PMI needed?", "Est. PMI / month"],
        rows: downs.map((d) => {
          const loan = HOME * (1 - d / 100);
          const ltv = (loan / HOME) * 100;
          return [
            `${d}% (${usd((HOME * d) / 100)})`,
            usd(loan),
            pct(ltv, 0),
            ltv > 80 ? "Yes" : "No",
            ltv > 80 ? usd2((loan * 0.006) / 12) : "—",
          ];
        }),
        highlight: 4,
        highlightLabel: "no PMI",
      },
      {
        id: "ltv-time-to-80",
        title: "How long until you reach 80% and 78% LTV",
        intro:
          "With scheduled payments only, at 6.50% over 30 years and no change in home value. You can ask to cancel PMI at 80% of the original value; under the Homeowners Protection Act it ends automatically at 78%. Extra payments or appreciation get you there sooner.",
        columns: ["Starting point", "Starting LTV", "Reach 80% LTV", "Reach 78% LTV"],
        rows: toEighty,
      },
      {
        id: "cltv-example",
        title: "Combined LTV with a second loan",
        intro:
          "Lenders cap combined LTV (all liens ÷ value) on a [[HELOC|/glossary/heloc]] or [[home equity loan|/glossary/home-equity-loan]]. Here: a $400,000 home with a $280,000 first mortgage (70% LTV).",
        columns: ["Second loan", "Total owed", "Combined LTV"],
        rows: [0, 20_000, 40_000, 60_000, 80_000].map((h) => [
          usd(h),
          usd(280_000 + h),
          pct(((280_000 + h) / HOME) * 100, 0),
        ]),
        note: "Many lenders allow combined LTV up to 80–85% for home equity borrowing; limits vary by lender and credit profile.",
      },
    ];
  },

  appraisal: () => {
    const price = 425_000;
    const values = [425_000, 415_000, 410_000, 400_000, 380_000];
    const loanAt = (value: number, down: number) => Math.min(price, value) * (1 - down);
    return [
      {
        id: "low-appraisal-cash",
        title: "Extra cash needed when a $425,000 home appraises low",
        intro:
          "How much more you would bring to closing to keep the $425,000 price and the same [[loan-to-value ratio|/glossary/loan-to-value]], because the loan is based on the lower number.",
        columns: ["Appraised value", "Gap", "Loan with 10% down", "Extra cash (10% down)", "Extra cash (20% down)"],
        rows: values.map((v) => [
          usd(v),
          v === price ? "—" : usd(price - v),
          usd(loanAt(v, 0.1)),
          v === price ? "—" : usd(loanAt(price, 0.1) - loanAt(v, 0.1)),
          v === price ? "—" : usd(loanAt(price, 0.2) - loanAt(v, 0.2)),
        ]),
        highlight: 2,
        highlightLabel: "the example above",
        note: "Closing costs not included. A buyer putting 20% down can often accept a slightly higher ratio and pay [[PMI|/glossary/pmi]] instead of bringing the cash.",
      },
    ];
  },

  "debt-to-income": () => {
    const incomes = [50_000, 75_000, 100_000, 125_000, 150_000];
    return [
      {
        id: "dti-by-income",
        title: "Monthly debt limits by income",
        intro:
          "DTI compares monthly debt payments with gross (pre-tax) monthly income. These are the maximum monthly payments at the ratios lenders most often use.",
        columns: [
          "Annual income",
          "Monthly income",
          "28% (housing)",
          "36% (all debts)",
          "43% (all debts)",
          "50% (all debts)",
        ],
        rows: incomes.map((inc) => {
          const m = inc / 12;
          return [usd(inc), usd(m), usd(m * 0.28), usd(m * 0.36), usd(m * 0.43), usd(m * 0.5)];
        }),
        note: "These are guidelines, not promises: each loan program sets its own limit, and automated approvals can go up to 50% on conventional loans.",
      },
      {
        id: "dti-worked-example",
        title: "Worked example: $85,000 income",
        intro:
          "Monthly gross income of $7,083. Each row adds one obligation and shows the running back-end DTI.",
        columns: ["Payment added", "Amount", "Total debts", "DTI"],
        rows: (() => {
          const m = 85_000 / 12;
          const items: [string, number][] = [
            ["Mortgage (PITI)", 1_950],
            ["Car loan", 420],
            ["Student loan", 250],
            ["Credit card minimum", 90],
          ];
          let total = 0;
          return items.map(([name, amt]) => {
            total += amt;
            return [name, usd(amt), usd(total), pct((total / m) * 100, 1)];
          });
        })(),
        highlight: 2,
        highlightLabel: "crosses 36%",
      },
    ];
  },

  pmi: () => {
    const loan = 360_000;
    const rows = buildSchedule(loan, RATE, 360);
    return [
      {
        id: "pmi-cost-by-rate",
        title: "What PMI costs on a $360,000 loan",
        intro:
          "PMI is priced as an annual percentage of the loan, set by your credit score and down payment. The range below is illustrative; your quote will differ.",
        columns: ["Annual PMI rate", "Per year", "Per month", "Over 5 years"],
        rows: [0.3, 0.5, 0.6, 0.8, 1.0, 1.5].map((r) => [
          pct(r, 1),
          usd((loan * r) / 100),
          usd2((loan * r) / 100 / 12),
          usd((loan * r * 5) / 100),
        ]),
        highlight: 2,
        highlightLabel: "our calculators' estimate",
      },
      {
        id: "pmi-removal-timeline",
        title: "When PMI can come off (10% down on $400,000)",
        intro:
          "A $360,000 loan at 6.50% over 30 years, home value unchanged. You can request cancellation at 80% of the original value; it ends automatically at 78%.",
        columns: ["Milestone", "Balance target", "Reached after", "PMI paid by then (0.6%/yr)"],
        rows: [
          ["Request cancellation (80%)", 320_000],
          ["Automatic termination (78%)", 312_000],
        ].map(([label, target]) => {
          const m = monthsUntilBalance(rows, target as number) ?? 360;
          return [
            label as string,
            usd(target as number),
            duration(m),
            usd(((loan * 0.006) / 12) * m),
          ];
        }),
        note: "Calculated on the original loan amount; some PMI policies recalculate annually on the declining balance.",
      },
    ];
  },

  apr: () => {
    const loan = 20_000;
    return [
      {
        id: "apr-with-fees",
        title: "How fees turn a 10% rate into a higher APR",
        intro:
          "A $20,000 loan at a 10.00% interest rate over 5 years, with the fee deducted from the money you receive. The payment stays the same; the APR rises because you get less cash for it.",
        columns: [
          "Origination fee",
          "Fee in dollars",
          "Cash you receive",
          "Monthly payment",
          "APR",
        ],
        rows: [0, 1, 3, 5, 8].map((f) => [
          pct(f, 0),
          usd((loan * f) / 100),
          usd(loan - (loan * f) / 100),
          usd2(monthlyPayment(loan, 10, 60)),
          pct(aprFromFees(loan, (loan * f) / 100, 10, 60)),
        ]),
        highlight: 0,
        highlightLabel: "APR = rate",
      },
      {
        id: "apr-term-effect",
        title: "The same 3% fee hurts more on a short loan",
        intro:
          "A 3% fee is spread over fewer payments on a shorter term, so its APR impact is larger.",
        columns: ["Term", "Rate", "APR with 3% fee", "Difference"],
        rows: [12, 36, 60, 84].map((m) => {
          const a = aprFromFees(loan, loan * 0.03, 10, m);
          return [duration(m), pct(10), pct(a), `+${pct(a - 10)}`];
        }),
      },
    ];
  },

  apy: () => [
    {
      id: "apy-by-compounding",
      title: "APR vs APY by compounding frequency",
      intro: "APY = (1 + rate ÷ n)ⁿ − 1, where n is the number of compounding periods per year.",
      columns: ["Stated rate", "Annually", "Monthly", "Daily"],
      rows: [1, 2, 3, 4, 5].map((r) => [pct(r), pct(apy(r, 1)), pct(apy(r, 12)), pct(apy(r, 365))]),
    },
    {
      id: "apy-savings-growth",
      title: "$10,000 in savings at different APYs",
      intro:
        "APY already includes compounding, so one year of interest is simply balance × APY. Before taxes, with no deposits or withdrawals.",
      columns: ["APY", "Interest after 1 year", "Balance", "Interest after 5 years"],
      rows: [0.5, 2, 3.5, 4.5, 5].map((y) => [
        pct(y),
        usd2(10_000 * (y / 100)),
        usd(10_000 * (1 + y / 100)),
        usd(10_000 * (Math.pow(1 + y / 100, 5) - 1)),
      ]),
    },
  ],

  amortization: () => {
    const loan = 300_000;
    const a = amort(loan, RATE, 360);
    return [
      {
        id: "amortization-schedule",
        title: "Amortization of a $300,000, 30-year mortgage at 6.50%",
        intro: `Every payment is ${usd2(a.payment)}. Early payments are mostly interest because interest is charged on a large balance; the principal share grows every month.`,
        columns: YEARLY_COLUMNS,
        rows: yearlyRows(a.schedule, loan, [1, 5, 10, 15, 20, 25, 30]),
      },
      {
        id: "amortization-payment-split",
        title: "How one payment splits over time",
        intro: `The same ${usd2(a.payment)} payment at different points in the loan.`,
        columns: ["Payment number", "Interest", "Principal", "Interest share"],
        rows: [1, 60, 120, 180, 240, 300, 360].map((n) => {
          const r = a.schedule[n - 1]!;
          return [
            `#${n}`,
            usd2(r.interest),
            usd2(r.principal),
            pct((r.interest / r.payment) * 100, 0),
          ];
        }),
      },
    ];
  },

  "compound-interest": () => [
    {
      id: "compound-vs-simple",
      title: "$10,000 at 6% — simple vs compound interest",
      intro:
        "Simple interest is paid on the original amount only; compound interest is also earned on past interest.",
      columns: [
        "Years",
        "Simple interest",
        "Compounded yearly",
        "Compounded monthly",
        "Extra from compounding",
      ],
      rows: [1, 5, 10, 20, 30].map((y) => {
        const simple = 10_000 * (1 + 0.06 * y);
        const yearly = compound(10_000, 6, y, 1).balance;
        const monthly = compound(10_000, 6, y, 12).balance;
        return [`${y}`, usd(simple), usd(yearly), usd(monthly), usd(monthly - simple)];
      }),
    },
    {
      id: "compound-with-contributions",
      title: "Adding $200 a month at 6%",
      intro: "Regular contributions plus monthly compounding, starting from $0.",
      columns: ["Years", "You contributed", "Balance", "Of which interest"],
      rows: [5, 10, 20, 30].map((y) => {
        const c = compound(0, 6, y, 12, 200);
        return [`${y}`, usd(c.contributed), usd(c.balance), usd(c.interest)];
      }),
    },
  ],

  "simple-interest": () => [
    {
      id: "simple-interest-examples",
      title: "Simple interest = principal × rate × time",
      intro: "Interest on $10,000 when it is charged only on the original principal.",
      columns: ["Rate", "1 year", "3 years", "5 years"],
      rows: [3, 5, 8, 12].map((r) => [
        pct(r, 0),
        usd(10_000 * (r / 100)),
        usd(10_000 * (r / 100) * 3),
        usd(10_000 * (r / 100) * 5),
      ]),
    },
    {
      id: "simple-vs-amortizing",
      title: "Simple interest vs an amortizing loan",
      intro:
        "Most installment loans charge interest on the falling balance, so you pay far less than simple interest on the full amount for the whole term. $10,000 at 8%:",
      columns: ["Term", "Simple interest on full amount", "Amortizing loan interest"],
      rows: [12, 36, 60].map((m) => [
        duration(m),
        usd(10_000 * 0.08 * (m / 12)),
        usd(amort(10_000, 8, m).interest),
      ]),
    },
  ],

  "origination-fee": () => {
    const loan = 15_000;
    return [
      {
        id: "origination-fee-cost",
        title: "Origination fees on a $15,000, 4-year loan at 11.90%",
        intro:
          "The fee is usually deducted from the loan, so you repay the full amount but receive less cash — which is why the [[APR|/glossary/apr]] rises.",
        columns: ["Fee", "Fee in dollars", "Cash you receive", "APR"],
        rows: [0, 1, 3, 5, 8].map((f) => [
          pct(f, 0),
          usd((loan * f) / 100),
          usd(loan - (loan * f) / 100),
          pct(aprFromFees(loan, (loan * f) / 100, 11.9, 48)),
        ]),
      },
      {
        id: "origination-fee-gross-up",
        title: "Borrowing enough to net the cash you need",
        intro: "To receive $15,000 after the fee, you must borrow more: needed ÷ (1 − fee).",
        columns: ["Fee", "Amount to borrow", "Extra borrowed"],
        rows: [1, 3, 5, 8].map((f) => {
          const gross = loan / (1 - f / 100);
          return [pct(f, 0), usd(gross), usd(gross - loan)];
        }),
      },
    ];
  },

  refinancing: () => {
    const balance = 300_000;
    const oldPay = monthlyPayment(balance, 7.5, 360);
    return [
      {
        id: "refinance-break-even",
        title: "Refinance break-even on a $300,000 balance",
        intro: `Current loan at 7.50% (${usd2(oldPay)}/month principal and interest), refinanced into a new 30-year loan with $6,000 of closing costs. Break-even = closing costs ÷ monthly saving.`,
        columns: ["New rate", "New payment", "Monthly saving", "Break-even"],
        rows: [7, 6.75, 6.5, 6.25, 6].map((r) => {
          const p = monthlyPayment(balance, r, 360);
          const save = oldPay - p;
          return [pct(r), usd2(p), usd2(save), duration(Math.ceil(6_000 / save))];
        }),
        note: "A new 30-year term restarts amortization; compare total interest, not only the payment, with the [[refinance calculator|/calculators/refinancing-calculator]].",
      },
    ];
  },

  "discount-points": () => pointsTable(),
  "mortgage-points": () => pointsTable(),

  "fixed-rate": () => rateShockTable(),
  "variable-rate": () => rateShockTable(),
  "adjustable-rate-mortgage": () => rateShockTable(),

  "rate-cap": () => {
    const loan = 300_000;
    const start = 6;
    // Each reset re-amortizes the balance left after the previous period.
    const steps: [string, number, number][] = [
      ["Years 1–5 (fixed)", start, 360],
      ["Year 6 (+2 first cap)", start + 2, 300],
      ["Year 7 (+2 periodic cap)", start + 4, 288],
      ["Year 8 (lifetime cap 5)", start + 5, 276],
    ];
    let bal = loan;
    const path = steps.map(([label, r, months], i) => {
      const row = [label, r, bal, months] as const;
      const held = i === 0 ? 60 : 12;
      bal = buildSchedule(bal, r, months)[held - 1]!.balance;
      return row;
    });
    return [
      {
        id: "rate-cap-worst-case",
        title: "Worst case for a 5/1 ARM with 2/2/5 caps",
        intro:
          "Caps limit how far an ARM rate can move: here 2 points at the first adjustment, 2 points per later adjustment and 5 points over the life of the loan. $300,000 starting at 6.00%; each payment is recalculated on the remaining balance and term.",
        columns: ["Period", "Rate", "Monthly P&I", "Change vs start"],
        rows: (() => {
          const first = monthlyPayment(loan, start, 360);
          return path.map(([label, r, bal, months]) => {
            const p = monthlyPayment(bal, r, months);
            return [label, pct(r), usd2(p), signed(p - first)];
          });
        })(),
        note: "Simplified: assumes the index rises enough to hit every cap and ignores payment changes between the dates shown.",
      },
    ];
  },

  "balloon-payment": () => {
    const loan = 30_000;
    return [
      {
        id: "balloon-amounts",
        title: "Balloon due on a $30,000 loan at 8%",
        intro:
          "Payments are calculated as if the loan ran 30 years (or another amortization period), but the remaining balance is due in full at the shorter balloon date.",
        columns: ["Payments based on", "Balloon due after", "Monthly payment", "Balloon amount"],
        rows: [
          [360, 60],
          [360, 84],
          [180, 60],
          [120, 60],
        ].map(([amortMonths, due]) => {
          const rows = buildSchedule(loan, 8, amortMonths!);
          return [
            duration(amortMonths!),
            duration(due!),
            usd2(monthlyPayment(loan, 8, amortMonths!)),
            usd(rows[due! - 1]!.balance),
          ];
        }),
      },
    ];
  },

  equity: () => {
    const price = 400_000;
    const loan = 320_000;
    const rows = buildSchedule(loan, RATE, 360);
    return [
      {
        id: "equity-growth",
        title: "Equity after buying a $400,000 home with 20% down",
        intro:
          "Equity = home value − loan balance. It grows from paying down principal and from any appreciation. Loan at 6.50% over 30 years.",
        columns: [
          "Year",
          "Loan balance",
          "Equity (no appreciation)",
          "Equity (3%/yr appreciation)",
        ],
        rows: [0, 1, 5, 10, 15, 20].map((y) => {
          const bal = y === 0 ? loan : rows[y * 12 - 1]!.balance;
          return [
            y === 0 ? "At purchase" : `Year ${y}`,
            usd(bal),
            usd(price - bal),
            usd(price * Math.pow(1.03, y) - bal),
          ];
        }),
        note: "Appreciation is illustrative; home values can also fall.",
      },
    ];
  },

  heloc: () => equityAccessTable(),
  "home-equity-loan": () => equityAccessTable(),

  "down-payment": () => {
    const prices = [300_000, 400_000, 500_000];
    return [
      {
        id: "down-payment-amounts",
        title: "Down payment amounts by home price",
        intro:
          "3% is the common conventional minimum, 3.5% the FHA minimum and 20% avoids [[PMI|/glossary/pmi]] on a conventional loan.",
        columns: ["Home price", "3%", "3.5%", "5%", "10%", "20%"],
        rows: prices.map((p) => [usd(p), ...[3, 3.5, 5, 10, 20].map((d) => usd((p * d) / 100))]),
      },
      {
        id: "down-payment-monthly",
        title: "How the down payment changes the monthly cost ($400,000 home, 6.50%)",
        intro:
          "Principal and interest plus estimated PMI (0.6% of the loan per year) when putting down less than 20%.",
        columns: ["Down payment", "Loan", "P&I", "PMI", "P&I + PMI"],
        rows: [3, 5, 10, 20].map((d) => {
          const loan = 400_000 * (1 - d / 100);
          const pi = monthlyPayment(loan, RATE, 360);
          const pmi = d < 20 ? (loan * 0.006) / 12 : 0;
          return [pct(d, 0), usd(loan), usd2(pi), pmi ? usd2(pmi) : "—", usd2(pi + pmi)];
        }),
      },
    ];
  },

  "closing-costs": () => [
    {
      id: "closing-costs-range",
      title: "Closing costs at 2%–5% of the loan",
      intro:
        "A common rule of thumb for buyer closing costs is 2% to 5% of the loan amount; your Loan Estimate lists the actual figures.",
      columns: ["Loan amount", "2%", "3%", "4%", "5%"],
      rows: [200_000, 300_000, 400_000, 500_000].map((l) => [
        usd(l),
        ...[2, 3, 4, 5].map((p) => usd((l * p) / 100)),
      ]),
    },
  ],

  piti: () => {
    const rows = [300_000, 400_000, 500_000].map((price) => {
      const loan = price * 0.8;
      const pi = monthlyPayment(loan, RATE, 360);
      const tax = (price * 0.011) / 12;
      const ins = 1_600 / 12;
      return [usd(price), usd2(pi), usd2(tax), usd2(ins), usd2(pi + tax + ins)];
    });
    return [
      {
        id: "piti-breakdown",
        title: "PITI on homes with 20% down at 6.50%",
        intro:
          "Principal and interest plus property tax (1.1% of value per year) and $1,600 a year of homeowners insurance. Both vary widely by location.",
        columns: ["Home price", "Principal & interest", "Taxes", "Insurance", "PITI"],
        rows,
      },
    ];
  },

  "property-tax": () => [
    {
      id: "property-tax-by-rate",
      title: "Property tax by effective rate",
      intro:
        "Annual and monthly tax at different effective rates. Compare your state in the [[state mortgage calculators|/calculators/mortgage-calculator]].",
      columns: [
        "Effective rate",
        "$300,000 home",
        "$400,000 home",
        "$500,000 home",
        "Monthly on $400,000",
      ],
      rows: [0.5, 0.8, 1.1, 1.5, 2].map((r) => [
        pct(r, 1),
        usd(3_000 * r),
        usd(4_000 * r),
        usd(5_000 * r),
        usd2((4_000 * r) / 12),
      ]),
    },
  ],

  "credit-utilization": () => [
    {
      id: "utilization-by-balance",
      title: "Utilization on a $10,000 total credit limit",
      intro:
        "Utilization = card balances ÷ credit limits. Common guidance is to stay below 30%, and lower is better for scoring.",
      columns: ["Balances reported", "Utilization", "Guidance"],
      rows: [500, 1_000, 2_500, 3_000, 5_000, 8_000].map((b) => {
        const u = (b / 10_000) * 100;
        return [
          usd(b),
          pct(u, 0),
          u <= 10 ? "Excellent" : u <= 30 ? "Good" : u <= 50 ? "High" : "Very high",
        ];
      }),
    },
    {
      id: "utilization-limit-change",
      title: "Same $3,000 balance, different limits",
      intro:
        "Closing a card shrinks your total limit and can raise utilization even if you owe the same.",
      columns: ["Total limit", "Utilization"],
      rows: [5_000, 10_000, 15_000, 20_000].map((l) => [usd(l), pct((3_000 / l) * 100, 0)]),
    },
  ],

  "minimum-payment": () => {
    const balance = 5_000;
    const apr = 22;
    const rules: [string, (bal: number, i: number) => number][] = [
      ["1% of balance + interest (min $25)", (bal, i) => Math.max(bal * 0.01 + i, 25)],
      ["2% of balance (min $25)", (bal) => Math.max(bal * 0.02, 25)],
      ["3% of balance (min $25)", (bal) => Math.max(bal * 0.03, 25)],
      ["Fixed $150", () => 150],
      ["Fixed $250", () => 250],
    ];
    return [
      {
        id: "minimum-payment-cost",
        title: "Paying the minimum on $5,000 at 22% APR",
        intro:
          "Card issuers set their own minimum-payment formulas; the first rows show common examples, which shrink as the balance falls. Fixed payments clear the debt far faster.",
        columns: ["Payment rule", "First payment", "Debt-free in", "Total interest"],
        rows: rules.map(([label, rule]) => {
          const firstInterest = (balance * apr) / 100 / 12;
          const res = revolvingPayoff(balance, apr, rule);
          return [
            label,
            usd2(rule(balance, firstInterest)),
            res ? duration(res.months) : "Never",
            res ? usd(res.interest) : "—",
          ];
        }),
        note: "Assumes no new purchases or fees.",
      },
    ];
  },

  "balance-transfer": () => {
    const balance = 8_000;
    const pay = 400;
    const stay = revolvingPayoff(balance, 24, () => pay)!;
    return [
      {
        id: "balance-transfer-savings",
        title: "Moving $8,000 from a 24% card, paying $400 a month",
        intro: `Staying put costs ${usd(stay.interest)} in interest over ${duration(stay.months)}. A transfer fee is added to the balance; after the 0% period ends the rate below applies.`,
        columns: [
          "Offer",
          "Fee",
          "Interest after promo",
          "Total cost (fee + interest)",
          "Saving vs staying",
        ],
        rows: (
          [
            ["0% for 12 months, 3% fee", 3, 12],
            ["0% for 15 months, 3% fee", 3, 15],
            ["0% for 18 months, 5% fee", 5, 18],
            ["0% for 21 months, 5% fee", 5, 21],
          ] as const
        ).map(([label, fee, promo]) => {
          let bal = balance * (1 + fee / 100);
          let interest = 0;
          let m = 0;
          while (bal > 0.01 && m < 600) {
            m++;
            const i = m > promo ? (bal * 24) / 100 / 12 : 0;
            interest += i;
            bal = bal + i - Math.min(pay, bal + i);
          }
          const cost = (balance * fee) / 100 + interest;
          return [
            label,
            usd((balance * fee) / 100),
            usd(interest),
            usd(cost),
            usd(stay.interest - cost),
          ];
        }),
        note: "Assumes the post-promo rate is also 24% and no new purchases. Offers and fees vary by issuer and credit profile.",
      },
    ];
  },

  "interest-only-loan": () => {
    const loan = 400_000;
    const io = (loan * RATE) / 100 / 12;
    const after = monthlyPayment(loan, RATE, 240);
    const full = monthlyPayment(loan, RATE, 360);
    return [
      {
        id: "interest-only-payment-jump",
        title: "Interest-only for 10 years on $400,000 at 6.50%",
        intro:
          "During the interest-only period the balance does not fall. Afterwards the full balance must be repaid over the remaining 20 years.",
        columns: ["Loan", "Years 1–10", "Years 11–30", "Total interest"],
        rows: [
          ["10-year interest-only", usd2(io), usd2(after), usd(io * 120 + (after * 240 - loan))],
          ["Standard 30-year", usd2(full), usd2(full), usd(full * 360 - loan)],
        ],
      },
    ];
  },

  "negative-amortization": () => {
    const loan = 300_000;
    const r = RATE / 100 / 12;
    const interest = loan * r;
    return [
      {
        id: "negative-amortization-growth",
        title: "When the payment is below the interest",
        intro: `On $300,000 at 6.50%, the first month's interest is ${usd2(interest)}. Paying less adds the shortfall to the balance.`,
        columns: [
          "Monthly payment",
          "Shortfall (month 1)",
          "Balance after 1 year",
          "Balance after 5 years",
        ],
        rows: [1_200, 1_400, 1_600, interest].map((p) => {
          let bal = loan;
          const at: number[] = [];
          for (let m = 1; m <= 60; m++) {
            bal = bal + bal * r - p;
            if (m === 12 || m === 60) at.push(bal);
          }
          return [usd2(p), usd2(Math.max(interest - p, 0)), usd(at[0]!), usd(at[1]!)];
        }),
      },
    ];
  },

  "loan-term": () => termTable(25_000, 9),
  "installment-loan": () => termTable(10_000, 12),
  "personal-loan": () => termTable(15_000, 12),

  "debt-consolidation": () => {
    const cards = [
      ["Card A", 4_000, 24],
      ["Card B", 3_000, 21],
      ["Card C", 2_000, 18],
    ] as const;
    const total = cards.reduce((s, c) => s + c[1], 0);
    const blended = cards.reduce((s, c) => s + c[1] * c[2], 0) / total;
    const cardsCost = amort(total, blended, 36);
    return [
      {
        id: "consolidation-comparison",
        title: "Three cards vs one consolidation loan",
        intro: `${usd(total)} across three cards (weighted average ${pct(blended)} APR), paid off over 36 months either way. The loan rows include a 3% origination fee added to what you repay.`,
        columns: ["Option", "Rate", "Monthly payment", "Interest + fees", "vs keeping cards"],
        rows: [
          ["Keep the cards", blended, 0],
          ["Loan at 10%", 10, 3],
          ["Loan at 14%", 14, 3],
          ["Loan at 18%", 18, 3],
        ].map(([label, rate, fee]) => {
          const principal = total * (1 + (fee as number) / 100);
          const a = amort(principal, rate as number, 36);
          const cost = a.interest + (principal - total);
          return [
            label as string,
            pct(rate as number),
            usd2(a.payment),
            usd(cost),
            signed(cost - cardsCost.interest),
          ];
        }),
        highlight: 0,
        highlightLabel: "baseline",
        note: "Consolidation only helps if the cards are not run up again.",
      },
    ];
  },
};

function pointsTable(): InsightTable[] {
  const loan = 400_000;
  const base = monthlyPayment(loan, 7, 360);
  return [
    {
      id: "points-break-even",
      title: "Buying points on a $400,000 loan",
      intro:
        "One point costs 1% of the loan. The rate cut per point varies by lender; this table assumes an illustrative 0.25 percentage points per point from a 7.00% starting rate.",
      columns: ["Points", "Upfront cost", "Rate", "P&I payment", "Monthly saving", "Break-even"],
      rows: [0, 1, 2, 3].map((p) => {
        const rate = 7 - p * 0.25;
        const pay = monthlyPayment(loan, rate, 360);
        const save = base - pay;
        return [
          `${p}`,
          usd(loan * p * 0.01),
          pct(rate),
          usd2(pay),
          save ? usd2(save) : "—",
          save ? duration(Math.ceil((loan * p * 0.01) / save)) : "—",
        ];
      }),
      note: "Points pay off only if you keep the loan past the break-even date — selling or refinancing sooner loses money.",
    },
  ];
}

function rateShockTable(): InsightTable[] {
  const loan = 350_000;
  const start = 6;
  const bal = buildSchedule(loan, start, 360)[59]!.balance;
  const first = monthlyPayment(loan, start, 360);
  return [
    {
      id: "rate-change-payment",
      title: "What a rate change does to the payment",
      intro: `A $350,000, 30-year loan starting at 6.00% (${usd2(first)}/month). A fixed rate keeps that payment; a variable rate is recalculated on the remaining ${usd(bal)} balance and 25 years when it resets after year 5.`,
      columns: ["Rate after reset", "New payment", "Change per month", "Change per year"],
      rows: [5, 6, 7, 8, 9, 10, 11].map((r) => {
        const p = monthlyPayment(bal, r, 300);
        return [pct(r), usd2(p), signed(p - first), signed((p - first) * 12)];
      }),
      highlight: 1,
      highlightLabel: "unchanged",
    },
  ];
}

function equityAccessTable(): InsightTable[] {
  const value = 450_000;
  return [
    {
      id: "equity-borrowing-limit",
      title: "How much equity you can borrow ($450,000 home)",
      intro:
        "Lenders limit combined loan-to-value (first mortgage + new loan ÷ value), commonly to 80–85%. Available = value × limit − mortgage balance.",
      columns: [
        "Mortgage balance",
        "Current LTV",
        "Available at 80% CLTV",
        "Available at 85% CLTV",
      ],
      rows: [150_000, 225_000, 300_000, 350_000].map((b) => [
        usd(b),
        pct((b / value) * 100, 0),
        usd(Math.max(value * 0.8 - b, 0)),
        usd(Math.max(value * 0.85 - b, 0)),
      ]),
    },
    {
      id: "equity-borrowing-cost",
      title: "Monthly cost of borrowing $50,000 against your home",
      intro:
        "Fully amortizing payments; a HELOC in its draw period may allow interest-only payments instead — see the [[HELOC payment on $50K|/payments/heloc-payment-on-50k]] tables for both.",
      columns: ["Rate", "10-year term", "15-year term", "20-year term"],
      rows: [7, 8, 9, 10].map((r) => [
        pct(r),
        ...[120, 180, 240].map((m) => usd2(monthlyPayment(50_000, r, m))),
      ]),
    },
  ];
}

function termTable(loan: number, rate: number): InsightTable[] {
  return [
    {
      id: "term-comparison",
      title: `${usd(loan)} at ${pct(rate)} over different terms`,
      intro:
        "A longer term lowers the monthly payment but keeps the balance outstanding longer, so total interest rises.",
      columns: ["Term", "Monthly payment", "Total interest", "Total repaid"],
      rows: [24, 36, 48, 60, 72, 84].map((m) => {
        const a = amort(loan, rate, m);
        return [duration(m), usd2(a.payment), usd(a.interest), usd(a.paid)];
      }),
    },
  ];
}

export function glossaryInsights(slug: string): InsightTable[] {
  return builders[slug]?.() ?? [];
}
