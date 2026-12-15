import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUp,
  BadgeCheck,
  Calculator,
  ChevronDown,
  Menu,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { ShareBar } from "@/components/share-bar";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  CALCULATOR_CATEGORY_LINKS,
  FOOTER_COLUMNS,
  FOOTER_COMPANY_LINKS,
  NAV,
} from "@/data/nav-menu";
import { site } from "@/data/site";

const nav = NAV;

export function SiteShell({ children, share = true }: { children: ReactNode; share?: boolean }) {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
          <Link to="/" className="flex items-center gap-2 font-semibold">
            <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
              <TrendingUp className="size-4" aria-hidden="true" />
            </span>
            <span className="font-display text-lg tracking-tight">{site.name}</span>
          </Link>
          <nav aria-label="Primary" className="hidden items-center lg:flex">
            {nav.map((n) => (
              <div key={n.to} className="group relative">
                <Link
                  to={n.to}
                  className="flex items-center gap-1 rounded-md px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                  activeProps={{ className: "text-foreground" }}
                >
                  {n.label}
                  {n.menu ? <ChevronDown className="size-3.5" aria-hidden="true" /> : null}
                </Link>
                {n.menu ? (
                  <div className="invisible absolute left-0 top-full z-50 w-64 pt-1 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="rounded-xl border border-border bg-background p-2 shadow-lift">
                      {n.menu.map((m) => (
                        <li key={m.href}>
                          <a
                            href={m.href}
                            className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                          >
                            {m.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild size="sm" className="hidden lg:inline-flex">
              <Link to="/calculators/$slug/" params={{ slug: "loan-calculator" }}>Calculate now</Link>
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="min-h-11 min-w-11 lg:hidden"
                  aria-label="Open menu"
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 overflow-y-auto">
                <nav aria-label="Mobile" className="mt-10 grid gap-1">
                  {nav.map((n) =>
                    n.menu ? (
                      <details key={n.to} className="group/m">
                        <summary className="flex cursor-pointer list-none items-center justify-between rounded-md px-3 py-3 text-base font-medium hover:bg-accent">
                          {n.label}
                          <ChevronDown
                            className="size-4 transition-transform group-open/m:rotate-180"
                            aria-hidden="true"
                          />
                        </summary>
                        <ul className="mb-2 ml-3 grid border-l border-border pl-2">
                          {n.menu.map((m) => (
                            <li key={m.href}>
                              <a
                                href={m.href}
                                className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent"
                              >
                                {m.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </details>
                    ) : (
                      <Link
                        key={n.to}
                        to={n.to}
                        className="rounded-md px-3 py-3 text-base font-medium hover:bg-accent"
                      >
                        {n.label}
                      </Link>
                    ),
                  )}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
        {share && <ShareBar />}
      </main>
      <SiteFooter />
    </div>
  );
}

const FOOTER_BADGES = [
  { icon: BadgeCheck, label: "Free, no sign-up" },
  { icon: Calculator, label: "Formulas published" },
  { icon: ShieldCheck, label: "No paid rankings" },
];

function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4">
        {/* Brand band */}
        <div className="grid gap-6 border-b border-border py-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <a href="/" className="inline-flex items-center gap-2 font-semibold">
              <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
                <TrendingUp className="size-4" aria-hidden="true" />
              </span>
              <span className="font-display text-lg tracking-tight">{site.name}</span>
            </a>
            <p className="mt-3 max-w-md text-sm text-muted-foreground">
              {site.tagline}. Independent calculators, payment tables and plain-English guides, with
              every formula and source published.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {FOOTER_BADGES.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground"
                >
                  <Icon className="size-3.5 text-primary" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Button asChild>
              <a href="/calculators/loan-calculator/">
                Calculate now
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="/methodology/">How we calculate</a>
            </Button>
          </div>
        </div>

        {/* Link columns: two per row on phones, four on desktop */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-10 lg:grid-cols-4">
          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.heading} aria-label={`Footer: ${col.heading}`}>
              <p className="text-xs font-semibold uppercase tracking-wide text-foreground">
                {col.heading}
              </p>
              <ul className="mt-4 grid gap-2.5 text-sm text-muted-foreground">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="transition-colors hover:text-foreground">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Topic chips */}
        <nav aria-label="Footer: calculator topics" className="border-t border-border py-8">
          <p className="text-xs font-semibold uppercase tracking-wide text-foreground">
            Calculators by topic
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {CALCULATOR_CATEGORY_LINKS.map((c) => (
              <li key={c.id}>
                <a
                  href={`/calculators/${c.id}/`}
                  className="inline-block rounded-full border border-border bg-background px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Disclosure */}
        <div className="rounded-xl border border-border bg-background p-5 text-xs leading-relaxed text-muted-foreground">
          <p>
            <span className="font-semibold text-foreground">
              Educational information, not financial advice.
            </span>{" "}
            {site.name} is not a lender and does not make credit decisions. Results are estimates
            from published formulas; your actual rate, payment and terms come from the lender.
            Products and rates on comparison pages can change after our last review, so confirm them
            with the institution.
          </p>
          <p className="mt-2">
            The site is funded by display ads from Google AdSense. No bank, card issuer or lender
            pays for placement or ranking — see our{" "}
            <a
              href="/affiliate-disclosure/"
              className="text-foreground underline underline-offset-2"
            >
              advertising and affiliate disclosure
            </a>{" "}
            and{" "}
            <a href="/how-we-compare/" className="text-foreground underline underline-offset-2">
              how we compare
            </a>
            .
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-8 border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-xs text-muted-foreground lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <nav aria-label="Footer: company and legal">
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {FOOTER_COMPANY_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition-colors hover:text-foreground">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#main-content"
                  className="inline-flex items-center gap-1 font-medium text-foreground"
                >
                  Back to top
                  <ArrowUp className="size-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
