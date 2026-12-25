/**
 * Head-to-head scoring of two products of the same type, from the terms each
 * institution publishes. Every row shows both published values; a winner is
 * declared only when both values can be read as numbers on the same scale
 * (fees in dollars, rates in percent, intro periods in months). Values that
 * are not comparable (points from different programs, unstated terms) are
 * shown without a winner.
 */
import type { FinancialProduct } from "@/data/product-types";
import { displayName, isCardProduct } from "@/data/product-pages";

export type Side = "a" | "b" | "tie" | null;

export interface HeadToHeadRow {
  id: string;
  label: string;
  a: string;
  b: string;
  winner: Side;
  /** Why the row was decided the way it was (shown under the table). */
  rule: string;
}

export interface HeadToHead {
  rows: HeadToHeadRow[];
  winsA: number;
  winsB: number;
  /** "a", "b" or "tie" over the decided rows. */
  overall: Exclude<Side, null>;
  /** Plain-English verdict. */
  verdict: string;
  chooseA: string[];
  chooseB: string[];
}

const NOT_STATED = "Not stated";

/** First dollar amount in a string ("$1,500+" → 1500). */
function dollars(text: string): number | undefined {
  const m = text.match(/\$\s?(\d[\d,]*(?:\.\d+)?)/);
  return m ? Number(m[1]!.replace(/,/g, "")) : undefined;
}

/** First percentage in a string ("4.20% APY" → 4.2). */
export function percent(text: string): number | undefined {
  const m = text.match(/(\d+(?:\.\d+)?)\s*%/);
  return m ? Number(m[1]) : undefined;
}

const ZERO_WORDS = /^(none|no |\$0(?!\.\d*[1-9])|0%|free|n\/a)/i;

/** A published fee as dollars: "$0", "None", "No monthly fees" → 0; "$95" → 95. */
export function feeDollars(text: string | null): number | undefined {
  if (!text) return undefined;
  const t = text.trim();
  // "$0 intro annual fee for the first year, then $95" → the ongoing fee.
  const then = t.match(/then\s+\$\s?(\d[\d,]*(?:\.\d+)?)/i);
  if (then) return Number(then[1]!.replace(/,/g, ""));
  if (ZERO_WORDS.test(t)) return 0;
  return dollars(t);
}

/** Foreign transaction fee as a percentage. */
function ftfPercent(text: string | null): number | undefined {
  if (!text) return undefined;
  if (/^(none|0%|\$0|no )/i.test(text.trim())) return 0;
  return percent(text);
}

/** APY as a percentage; accounts that pay nothing count as 0%. */
function apy(p: FinancialProduct): number | undefined {
  const v = p.rate.value;
  if (/^(none|no interest|non-interest)/i.test(v.trim())) return 0;
  return percent(v);
}

/** Lowest published purchase APR. */
function aprLow(p: FinancialProduct): number | undefined {
  if (/^none \(no interest\)|^no interest/i.test(p.rate.value.trim())) return 0;
  return percent(p.rate.value);
}

/** Longest 0% intro period, in months (billing cycles count as months). */
function introMonths(p: FinancialProduct): number {
  const text = p.introApr ?? "";
  const months = [
    ...text.matchAll(/0(?:\.0+)?%[^.;]*?(\d{1,2})\s*(?:months|billing cycles)/gi),
  ].map((m) => Number(m[1]));
  return months.length ? Math.max(...months) : 0;
}

/** Overdraft fee in dollars: products that never charge one count as 0. */
function overdraftDollars(text: string | null): number | undefined {
  if (!text) return undefined;
  if (
    /no overdraft|\$0(\.00)? overdraft|does not charge overdraft|no overdraft item fees|fee-free overdraft/i.test(
      text,
    )
  )
    return 0;
  return dollars(text);
}

/** Welcome bonus on one scale: cash in dollars, or points/miles with their unit. */
function bonus(p: FinancialProduct): { value: number; unit: string } | undefined {
  const text = p.welcomeBonus;
  if (!text || /^none/i.test(text.trim()) || /^unlimited cashback match/i.test(text.trim()))
    return undefined;
  // "130,000 Hilton Honors Bonus Points" → program "hilton honors points", so only
  // points of the same program (and issuer) are ranked against each other.
  const pts = text.match(/(\d{1,3}(?:,\d{3})+|\d+)\s+([A-Za-z®\s]*?)\s*(points|miles)\b/i);
  if (pts) {
    const program = pts[2]!
      .toLowerCase()
      .replace(/®/g, "")
      .replace(/\bbonus\b/g, "")
      .replace(/\s+/g, " ")
      .trim();
    return {
      value: Number(pts[1]!.replace(/,/g, "")),
      unit: `${p.brand} ${program} ${pts[3]!.toLowerCase()}`,
    };
  }
  const cash = dollars(text);
  return cash !== undefined ? { value: cash, unit: "cash" } : undefined;
}

function short(text: string | null | undefined, max = 90): string {
  if (!text) return NOT_STATED;
  const t = text.trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:(\s]+$/, "")}…`;
}

function decide(
  a: number | undefined,
  b: number | undefined,
  better: "lower" | "higher",
  /** Differences up to this size count as a tie. */
  margin = 0,
): Side {
  if (a === undefined || b === undefined) return null;
  if (Math.abs(a - b) <= margin) return "tie";
  return (better === "lower" ? a < b : a > b) ? "a" : "b";
}

function cardRows(a: FinancialProduct, b: FinancialProduct): HeadToHeadRow[] {
  const ba = bonus(a);
  const bb = bonus(b);
  const sameBonusScale = ba && bb && ba.unit === bb.unit;
  const ia = introMonths(a);
  const ib = introMonths(b);
  return [
    {
      id: "annual-fee",
      label: "Annual fee",
      a: a.annualFee ?? NOT_STATED,
      b: b.annualFee ?? NOT_STATED,
      winner: decide(feeDollars(a.annualFee), feeDollars(b.annualFee), "lower"),
      rule: "Lower ongoing annual fee wins (first-year waivers are ignored).",
    },
    {
      id: "welcome-bonus",
      label: "Welcome bonus",
      a: short(a.welcomeBonus),
      b: short(b.welcomeBonus),
      winner: sameBonusScale ? decide(ba.value, bb.value, "higher") : null,
      rule: "Larger bonus wins only when both are cash, or points of the same program. Points and miles from different programs are not worth the same, so we don't rank them.",
    },
    ...(ia || ib
      ? [
          {
            id: "intro-apr",
            label: "0% intro APR",
            a: a.introApr ? short(a.introApr) : "No intro offer",
            b: b.introApr ? short(b.introApr) : "No intro offer",
            winner: decide(ia, ib, "higher"),
            rule: "Longer 0% intro period wins (purchases or balance transfers, whichever is longer).",
          },
        ]
      : []),
    {
      id: "apr",
      label: "Regular APR",
      a: a.rate.value,
      b: b.rate.value,
      winner: decide(aprLow(a), aprLow(b), "lower", 0.5),
      rule: "Lower starting variable APR wins; gaps of half a point or less count as a tie, since your actual APR depends on your credit.",
    },
    {
      id: "foreign-fee",
      label: "Foreign transaction fee",
      a: short(a.foreignTransactionFee, 40),
      b: short(b.foreignTransactionFee, 40),
      winner: decide(
        ftfPercent(a.foreignTransactionFee),
        ftfPercent(b.foreignTransactionFee),
        "lower",
      ),
      rule: "Lower fee on purchases in a foreign currency wins.",
    },
    {
      id: "rewards",
      label: "Rewards",
      a: short(a.rewards, 140),
      b: short(b.rewards, 140),
      winner: null,
      rule: "Shown for reference: which earns more depends on where you spend.",
    },
    ...(a.creditRequirement || b.creditRequirement
      ? [
          {
            id: "credit",
            label: "Credit needed",
            a: short(a.creditRequirement, 60),
            b: short(b.creditRequirement, 60),
            winner: null as Side,
            rule: "Shown for reference, as each issuer words it.",
          },
        ]
      : []),
  ];
}

function bankRows(a: FinancialProduct, b: FinancialProduct): HeadToHeadRow[] {
  const cd = a.type === "cd";
  return [
    {
      id: "apy",
      label: cd ? "Top APY" : "APY",
      a: a.rate.value,
      b: b.rate.value,
      winner: decide(apy(a), apy(b), "higher"),
      rule: "Higher published APY wins (conditions and tiers are listed on each product page).",
    },
    ...(cd
      ? [
          {
            id: "penalty",
            label: "Early withdrawal penalty",
            a: short(a.earlyWithdrawalPenalty),
            b: short(b.earlyWithdrawalPenalty),
            winner: null as Side,
            rule: "Shown for reference: penalties depend on the term you choose.",
          },
        ]
      : [
          {
            id: "monthly-fee",
            label: "Monthly fee",
            a: short(a.monthlyFee, 60),
            b: short(b.monthlyFee, 60),
            winner: decide(feeDollars(a.monthlyFee), feeDollars(b.monthlyFee), "lower"),
            rule: "Lower monthly fee before any waiver wins.",
          },
        ]),
    {
      id: "minimum-deposit",
      label: "Minimum opening deposit",
      a: short(a.minimumDeposit, 60),
      b: short(b.minimumDeposit, 60),
      winner: decide(feeDollars(a.minimumDeposit), feeDollars(b.minimumDeposit), "lower"),
      rule: "Lower amount needed to open wins.",
    },
    ...(a.overdraft || b.overdraft
      ? [
          {
            id: "overdraft",
            label: "Overdraft fee",
            a: short(a.overdraft),
            b: short(b.overdraft),
            winner: decide(overdraftDollars(a.overdraft), overdraftDollars(b.overdraft), "lower"),
            rule: "Lower overdraft fee per item wins; no overdraft fee counts as $0.",
          },
        ]
      : []),
    {
      id: "insurance",
      label: "Deposit insurance",
      a: short(a.insurance, 60),
      b: short(b.insurance, 60),
      winner: null,
      rule: "Shown for reference.",
    },
    {
      id: "access",
      label: "Branches and ATMs",
      a: short(a.access, 120),
      b: short(b.access, 120),
      winner: null,
      rule: "Shown for reference: which is better depends on whether you need branches.",
    },
  ];
}

/** What each side's win means for a reader, by row. */
const REASON: Record<string, string> = {
  "annual-fee": "you want to pay a lower annual fee",
  "welcome-bonus": "you'll meet the spending requirement and want the bigger welcome bonus",
  "intro-apr": "you need a longer 0% intro period to pay down a purchase or transferred balance",
  apr: "you sometimes carry a balance and want a lower starting APR",
  "foreign-fee": "you travel or buy from merchants abroad",
  apy: "earning the higher rate on your balance is your priority",
  "monthly-fee": "you want to avoid a monthly fee without meeting waiver conditions",
  "minimum-deposit": "you want to open with less money",
  overdraft: "you want lower costs if you overdraw",
};

export function headToHead(a: FinancialProduct, b: FinancialProduct): HeadToHead {
  const rows = isCardProduct(a) ? cardRows(a, b) : bankRows(a, b);
  const winsA = rows.filter((r) => r.winner === "a").length;
  const winsB = rows.filter((r) => r.winner === "b").length;
  const decided = rows.filter(
    (r) => r.winner === "a" || r.winner === "b" || r.winner === "tie",
  ).length;
  const overall = winsA === winsB ? "tie" : winsA > winsB ? "a" : "b";
  const na = displayName(a);
  const nb = displayName(b);
  const verdict =
    overall === "tie" && winsA === 0
      ? `${na} and ${nb} have no clear winner: ${decided ? "every term we can compare directly is tied" : "their published terms can't be compared on one scale"}, so choose by the rewards, access and conditions that suit you.`
      : overall === "tie"
        ? `It's a tie: ${na} and ${nb} each come out ahead on ${winsA} of the ${decided} terms we can compare directly, so the better choice depends on which of those terms matters most to you.`
      : `${overall === "a" ? na : nb} comes out ahead on ${Math.max(winsA, winsB)} of the ${decided} terms we can compare directly, against ${Math.min(winsA, winsB)} for ${overall === "a" ? nb : na}.`;
  const reasons = (side: "a" | "b") =>
    rows.filter((r) => r.winner === side && REASON[r.id]).map((r) => REASON[r.id]!);
  return { rows, winsA, winsB, overall, verdict, chooseA: reasons("a"), chooseB: reasons("b") };
}
