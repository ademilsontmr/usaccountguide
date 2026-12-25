import type { GuideContent } from "@/data/guides";

/**
 * A real financial product as published by its institution. Every value is
 * copied from the institution's own pages (see `sourceUrls`) on the `asOf`
 * date; `null` means the institution does not state it.
 */
export interface FinancialProduct {
  id: string;
  /** Short consumer brand used for names and institution pages, e.g. "Chase". */
  brand: string;
  institution: string;
  product: string;
  type: "savings" | "checking" | "money-market" | "cd" | "credit-card" | "personal-loan" | "auto-loan" | "mortgage";
  /** Cards: cash-back, travel, airline, hotel, balance-transfer, business, secured, starter, student, store, fair-credit. Accounts: online, traditional, credit-union, fintech, student, teen. */
  category: string | null;
  rate: { kind: "APY" | "APR"; value: string; conditions: string | null };
  /** Rate tiers or CD terms, e.g. [{ label: "12-month", value: "4.00% APY" }]. */
  rateTable: { label: string; value: string }[];
  earlyWithdrawalPenalty: string | null;
  /** Loans only. */
  loanAmount: string | null;
  loanTerms: string | null;
  originationFee: string | null;
  fundingTime: string | null;
  introApr: string | null;
  balanceTransferFee: string | null;
  annualFee: string | null;
  monthlyFee: string | null;
  monthlyFeeWaiver: string | null;
  minimumDeposit: string | null;
  minimumBalanceForRate: string | null;
  overdraft: string | null;
  foreignTransactionFee: string | null;
  insurance: string | null;
  access: string | null;
  creditRequirement: string | null;
  rewards: string | null;
  welcomeBonus: string | null;
  perks: string[];
  graduation: string | null;
  reportsToBureaus: string | null;
  eligibility: string | null;
  otherFees: string[];
  restrictions: string[];
  highlights: string[];
  officialUrl: string;
  sourceUrls: string[];
  asOf: string;
  /** Date (YYYY-MM-DD) the published terms last actually changed; null if unchanged since the pages were built. */
  termsChanged: string | null; // date, or date and New York time when the daily check found the change
  /** Default editorial summary, used where a comparison page has no custom pick text. */
  editorial: Omit<ProductPick, "productId"> | null;
}

/** Our editorial pick of a product for one comparison page. */
export interface ProductPick {
  productId: string;
  /** Short label, e.g. "Best for no-fee everyday banking". */
  bestFor: string;
  /** Why it earned a place, tied to the published methodology. */
  why: string;
  /** The consumer profile it suits. */
  goodFor: string;
  /** Conditions, extra costs or restrictions a reader must know. */
  watchOut: string;
}

export type ComparisonHub = "best-banks" | "best-credit-cards" | "best-loans";

export interface ComparisonPage {
  hub: ComparisonHub;
  /** "" for the hub page itself. */
  slug: string;
  title: string;
  h1: string;
  description: string;
  keywords: string[];
  author: string;
  reviewer: string;
  published: string;
  updated: string;
  intro: string[];
  keyTakeaways: string[];
  picks: ProductPick[];
  sections: { id: string; heading: string; body: GuideContent[] }[];
  faqs: { q: string; a: string }[];
  related: { hub: ComparisonHub; slug: string }[];
}
