import type { GuideContent } from "@/data/guides";

/**
 * A real financial product as published by its institution. Every value is
 * copied from the institution's own pages (see `sourceUrls`) on the `asOf`
 * date; `null` means the institution does not state it.
 */
export interface FinancialProduct {
  id: string;
  institution: string;
  product: string;
  type: "savings" | "checking" | "credit-card";
  /** cash-back | travel | secured | starter | student (cards only). */
  category: string | null;
  rate: { kind: "APY" | "APR"; value: string; conditions: string | null };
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

export type ComparisonHub = "best-banks" | "best-credit-cards";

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
