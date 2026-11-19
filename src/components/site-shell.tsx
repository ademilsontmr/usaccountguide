import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, TrendingUp } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { categories } from "@/data/calculators";
import { NAV } from "@/data/nav-menu";
import { site } from "@/data/site";

const nav = NAV;

export function SiteShell({ children }: { children: ReactNode }) {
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
                          <a href={m.href} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground">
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
              <Link to="/calculators/loan-calculator">Calculate now</Link>
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="min-h-11 min-w-11 lg:hidden" aria-label="Open menu">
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
                          <ChevronDown className="size-4 transition-transform group-open/m:rotate-180" aria-hidden="true" />
                        </summary>
                        <ul className="mb-2 ml-3 grid border-l border-border pl-2">
                          {n.menu.map((m) => (
                            <li key={m.href}>
                              <a href={m.href} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent">
                                {m.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </details>
                    ) : (
                      <Link key={n.to} to={n.to} className="rounded-md px-3 py-3 text-base font-medium hover:bg-accent">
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
      </main>
      <footer className="border-t border-border bg-surface">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-lg">{site.name}</p>
            <p className="mt-2 text-sm text-muted-foreground">{site.tagline}</p>
          </div>
          <div>
            <p className="text-sm font-semibold">Calculators</p>
            <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
              <li><Link to="/calculators/loan-calculator" className="hover:text-foreground">Loan Calculator</Link></li>
              <li><Link to="/calculators/mortgage-calculator" className="hover:text-foreground">Mortgage Calculator</Link></li>
              <li><Link to="/calculators/auto-loan-calculator" className="hover:text-foreground">Car Loan Calculator</Link></li>
              <li><Link to="/calculators" className="hover:text-foreground">All calculators</Link></li>
            </ul>
            <ul className="mt-4 grid gap-2 text-sm text-muted-foreground">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link to="/calculators/$slug" params={{ slug: c.id }} className="hover:text-foreground">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold">Learn</p>
            <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
              <li><Link to="/guides" className="hover:text-foreground">Financial guides</Link></li>
              <li><a href="/payments/" className="hover:text-foreground">Payment tables by amount</a></li>
              <li><Link to="/scenarios" className="hover:text-foreground">Payment scenarios</Link></li>
              <li><Link to="/best-banks/" className="hover:text-foreground">Best banks</Link></li>
              <li><Link to="/best-credit-cards/" className="hover:text-foreground">Best credit cards</Link></li>
              <li><a href="/best-loans/" className="hover:text-foreground">Best loans</a></li>
              <li><a href="/best-credit-cards/cards/" className="hover:text-foreground">All credit cards</a></li>
              <li><a href="/best-banks/accounts/" className="hover:text-foreground">All bank accounts</a></li>
              <li><a href="/institutions/" className="hover:text-foreground">Banks & issuers</a></li>
              <li><Link to="/glossary" className="hover:text-foreground">Glossary</Link></li>
              <li><Link to="/authors" className="hover:text-foreground">Our experts</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold">Trust</p>
            <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
              <li><Link to="/about" className="hover:text-foreground">About & editorial policy</Link></li>
              <li><Link to="/how-we-compare/" className="hover:text-foreground">How we compare</Link></li>
              <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
              <li><Link to="/privacy" className="hover:text-foreground">Privacy policy</Link></li>
              <li><Link to="/terms" className="hover:text-foreground">Terms of use</Link></li>
              <li><Link to="/disclaimer" className="hover:text-foreground">Disclaimer</Link></li>
              <li><Link to="/affiliate-disclosure" className="hover:text-foreground">Affiliate disclosure</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border px-4 py-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {site.name}. Educational information only — not financial advice.
        </div>
      </footer>
    </div>
  );
}