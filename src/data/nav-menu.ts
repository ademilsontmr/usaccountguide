/**
 * Header menu. Kept as a small static list (instead of importing the
 * comparison data) so product data is not pulled into every page's bundle.
 * Every href must exist as a prerendered page — the build audit checks links.
 */
import type { CategoryId } from "@/data/calculators";

export interface NavItem {
  to: string;
  label: string;
  menu?: { href: string; label: string }[];
}

export const NAV: NavItem[] = [
  { to: "/calculators", label: "Calculators" },
  {
    to: "/best-banks",
    label: "Best Banks",
    menu: [
      { href: "/best-banks/", label: "Best banks overall" },
      { href: "/best-banks/online-banks/", label: "Online banks" },
      { href: "/best-banks/checking-accounts/", label: "Checking accounts" },
      { href: "/best-banks/high-yield-savings-accounts/", label: "High-yield savings" },
      { href: "/best-banks/cd-rates/", label: "CD rates" },
      { href: "/best-banks/money-market-accounts/", label: "Money market accounts" },
      { href: "/best-banks/no-monthly-fee-banks/", label: "No monthly fee" },
      { href: "/best-banks/student-checking-accounts/", label: "Students and teens" },
      { href: "/best-banks/banking-apps/", label: "Banking apps" },
      { href: "/best-banks/credit-unions/", label: "Credit unions" },
      { href: "/best-banks/small-business-banks/", label: "Small business" },
      { href: "/best-banks/banks-for-foreigners/", label: "For foreigners and newcomers" },
      { href: "/best-banks/accounts/", label: "All bank accounts A–Z" },
      { href: "/institutions/", label: "Browse by bank" },
    ],
  },
  {
    to: "/best-credit-cards",
    label: "Best Credit Cards",
    menu: [
      { href: "/best-credit-cards/", label: "Best cards overall" },
      { href: "/best-credit-cards/cash-back/", label: "Cash back" },
      { href: "/best-credit-cards/travel/", label: "Travel" },
      { href: "/best-credit-cards/no-annual-fee/", label: "No annual fee" },
      { href: "/best-credit-cards/balance-transfer/", label: "Balance transfer and 0% APR" },
      { href: "/best-credit-cards/secured/", label: "Secured" },
      { href: "/best-credit-cards/first-credit-card/", label: "For beginners" },
      { href: "/best-credit-cards/business/", label: "Business" },
      { href: "/best-credit-cards/airline/", label: "Airline" },
      { href: "/best-credit-cards/hotel/", label: "Hotel" },
      { href: "/best-credit-cards/everyday-spending/", label: "Groceries, gas and shopping" },
      { href: "/best-credit-cards/cards/", label: "All credit cards A–Z" },
    ],
  },
  {
    to: "/best-loans",
    label: "Best Loans",
    menu: [
      { href: "/best-loans/", label: "Best loans overall" },
      { href: "/best-loans/personal-loans/", label: "Personal loans" },
      { href: "/best-loans/auto-loans/", label: "Auto loan rates" },
      { href: "/best-loans/used-car-loans/", label: "Used car loans" },
      { href: "/best-loans/auto-loan-refinance/", label: "Auto loan refinance" },
      { href: "/best-loans/mortgage-lenders/", label: "Mortgage lenders" },
      { href: "/best-loans/lenders/", label: "All lenders A–Z" },
    ],
  },
  { to: "/guides", label: "Guides" },
  { to: "/glossary", label: "Glossary" },
  { to: "/about", label: "About" },
];

/**
 * Footer links to the calculator category hubs. Mirrors the `id`/`name` of
 * `categories` in data/calculators.ts, kept here so the site shell (rendered
 * on every page) does not pull all calculator content into the main bundle.
 */
export const CALCULATOR_CATEGORY_LINKS: { id: CategoryId; name: string }[] = [
  { id: "loans", name: "Loans" },
  { id: "mortgage", name: "Mortgage & Home" },
  { id: "auto", name: "Auto" },
  { id: "student", name: "Student" },
  { id: "business", name: "Business" },
  { id: "debt", name: "Debt Payoff" },
  { id: "interest", name: "Interest & Rates" },
  { id: "insurance", name: "Insurance & Protection" },
];
