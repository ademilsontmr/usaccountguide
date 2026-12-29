import type { GlossaryTerm } from "./glossary";
import type { Guide } from "./guides";

/**
 * Internal links that no editor has to maintain: when page A lists page B as related,
 * B can link back to A. The pages with the fewest links come first, so a new guide
 * gets links from older ones on the day it is published.
 */

type Linked = { slug: string; related: string[] };

function mentions(items: Linked[]): Map<string, number> {
  const count = new Map<string, number>();
  for (const item of items) for (const r of item.related) count.set(r, (count.get(r) ?? 0) + 1);
  return count;
}

/** `own` in its order, then the pages in `candidates` that are missing, least linked first, up to `limit`. */
function fill<T extends Linked>(own: string[], candidates: T[], all: T[], limit: number): string[] {
  const count = mentions(all);
  const extra = candidates
    .map((c) => c.slug)
    .filter((slug) => !own.includes(slug))
    .sort((a, b) => (count.get(a) ?? 0) - (count.get(b) ?? 0));
  return [...own, ...extra.slice(0, Math.max(0, limit - own.length))];
}

const linksTo = <T extends Linked>(slug: string, items: T[]) =>
  items.filter((item) => item.slug !== slug && item.related.includes(slug));

export const relatedGuideSlugs = (guide: Guide, all: Guide[]) =>
  fill(guide.related, linksTo(guide.slug, all), all, 6);

export const relatedTermSlugs = (term: GlossaryTerm, all: GlossaryTerm[]) =>
  fill(term.related, linksTo(term.slug, all), all, 8);

/** Guides shown on a glossary term: its own, then guides that list the term. */
export const guideSlugsForTerm = (term: GlossaryTerm, all: Guide[]) =>
  fill(
    term.guides ?? [],
    all.filter((g) => g.terms?.includes(term.slug)),
    all,
    4,
  );

/** Guides shown below a calculator: its own, then guides that use the calculator. */
export const guideSlugsForCalculator = (calc: { slug: string; guides?: string[] }, all: Guide[]) =>
  fill(
    calc.guides ?? [],
    all.filter((g) => g.calculators.includes(calc.slug)),
    all,
    4,
  );

/**
 * Guides that help readers of a comparison page, by its path. Labels are written here so the
 * page does not download the guides' text.
 */
export const COMPARISON_GUIDES: Record<string, { slug: string; label: string }[]> = {
  "best-banks/banks-for-foreigners": [
    { slug: "bank-account-for-immigrants", label: "How to open a US bank account as an immigrant" },
    { slug: "proof-of-funds-us-visa", label: "Proof of funds for a US visa" },
    { slug: "send-money-abroad", label: "How to send money abroad from the US" },
    { slug: "renting-for-immigrants", label: "Renting an apartment with no US credit" },
  ],
  "best-banks/international-students": [
    {
      slug: "international-student-money-checklist",
      label: "Money checklist for international students",
    },
    { slug: "proof-of-funds-us-visa", label: "How much money you must show for a US visa" },
    { slug: "health-insurance-for-immigrants", label: "Health insurance options for immigrants" },
    { slug: "renting-for-immigrants", label: "How to rent without a US credit history" },
  ],
  "best-banks/checking-accounts": [
    { slug: "how-long-can-a-bank-hold-a-check", label: "How long a bank can hold a check" },
    { slug: "how-to-switch-banks", label: "How to switch banks step by step" },
  ],
  "best-banks/online-banks": [
    { slug: "how-long-can-a-bank-hold-a-check", label: "Check holds: the federal time limits" },
    { slug: "how-to-switch-banks", label: "Moving your account to a new bank" },
  ],
  "best-banks/teen-checking-accounts": [
    { slug: "trump-accounts", label: "Trump Accounts for children explained" },
    { slug: "how-to-build-credit-score", label: "How to build a credit score" },
  ],
  "best-banks/high-yield-savings-accounts": [
    { slug: "trump-accounts", label: "How Trump Accounts for children work" },
    { slug: "cd-ladder-guide", label: "How to build a CD ladder" },
  ],
  "best-credit-cards/first-credit-card": [
    { slug: "credit-cards-for-immigrants", label: "Credit cards with an ITIN or no US credit" },
    { slug: "dispute-credit-report-errors", label: "How to dispute credit report errors" },
    { slug: "how-to-build-credit-score", label: "How to build your credit score" },
  ],
  "best-credit-cards/secured": [
    { slug: "credit-cards-for-immigrants", label: "Getting a credit card as an immigrant" },
    { slug: "dispute-credit-report-errors", label: "Fixing mistakes on your credit report" },
  ],
  "best-credit-cards/student-credit-cards": [
    {
      slug: "international-student-money-checklist",
      label: "First bank account and card for international students",
    },
    { slug: "credit-cards-for-immigrants", label: "Applying for a card without US credit" },
  ],
  "best-loans/personal-loans": [
    { slug: "how-to-get-a-personal-loan", label: "How to get a personal loan" },
    { slug: "personal-line-of-credit", label: "How a personal line of credit works" },
    { slug: "loans-for-immigrants", label: "Loans for immigrants" },
  ],
  "best-loans/personal-loans-for-bad-credit": [
    { slug: "dispute-credit-report-errors", label: "Dispute errors on your credit report" },
    { slug: "personal-line-of-credit", label: "Personal line of credit vs a loan" },
    { slug: "loans-for-immigrants", label: "Borrowing with little or no US credit" },
  ],
  "best-loans/auto-loans": [
    { slug: "loans-for-immigrants", label: "Car loans and other loans for immigrants" },
    { slug: "new-vs-used-car-financing", label: "Financing a new or a used car" },
  ],
  "best-loans/mortgage-lenders": [
    { slug: "types-of-mortgage-loans", label: "Types of mortgage loans compared" },
    { slug: "mortgage-escrow-shortage", label: "Escrow shortage: why a payment goes up" },
    { slug: "student-loans-and-mortgage-approval", label: "Getting a mortgage with student loans" },
    { slug: "what-is-a-bridge-loan", label: "What a bridge loan is" },
  ],
};
