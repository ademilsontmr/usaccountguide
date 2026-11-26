import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, TrendingUp } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { CALCULATOR_CATEGORY_LINKS, FOOTER_COLUMNS, FOOTER_COMPANY_LINKS, NAV } from "@/data/nav-menu";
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
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <p className="font-display text-lg">{site.name}</p>
            <p className="mt-2 text-sm text-muted-foreground">{site.tagline}</p>
            <p className="mt-4 text-sm text-muted-foreground">
              Every figure is calculated from published formulas and sources —{" "}
              <a href="/methodology/" className="text-foreground underline-offset-2 hover:underline">
                see how
              </a>
              .
            </p>
          </div>
          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.heading} aria-label={`Footer: ${col.heading}`}>
              <p className="text-sm font-semibold">{col.heading}</p>
              <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="hover:text-foreground">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <nav aria-label="Footer: calculator topics" className="mx-auto max-w-6xl px-4 pb-8">
          <p className="text-sm font-semibold">Calculators by topic</p>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
            {CALCULATOR_CATEGORY_LINKS.map((c) => (
              <li key={c.id}>
                <a href={`/calculators/${c.id}/`} className="hover:text-foreground">
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="border-t border-border">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {site.name}. Educational information only — not financial advice.
            </p>
            <nav aria-label="Footer: company and legal">
              <ul className="flex flex-wrap gap-x-4 gap-y-2">
                {FOOTER_COMPANY_LINKS.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="hover:text-foreground">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}