import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { glossary, glossaryCategories, type GlossaryTerm } from "@/data/glossary";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 12;
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function normalize(text: string) {
  return text.toLowerCase().trim();
}

function termMatchesQuery(term: GlossaryTerm, query: string) {
  if (!query) return true;
  const haystack = [
    term.term,
    term.short,
    term.definition,
    term.category,
    ...term.keywords,
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(query);
}

function pageNumbers(current: number, total: number): (number | "ellipsis")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: (number | "ellipsis")[] = [1];
  if (current > 3) pages.push("ellipsis");
  for (let p = Math.max(2, current - 1); p <= Math.min(total - 1, current + 1); p++) {
    pages.push(p);
  }
  if (current < total - 2) pages.push("ellipsis");
  pages.push(total);
  return pages;
}

interface GlossaryIndexViewProps {
  initialQuery?: string;
}

export function GlossaryIndexView({ initialQuery = "" }: GlossaryIndexViewProps) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<string | null>(null);
  const [letter, setLetter] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const normalizedQuery = normalize(query);

  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    for (const g of glossary) {
      const first = g.term.charAt(0).toUpperCase();
      if (/[A-Z]/.test(first)) set.add(first);
    }
    return set;
  }, []);

  const filtered = useMemo(() => {
    return glossary
      .filter((g) => (category ? g.category === category : true))
      .filter((g) => (letter ? g.term.toUpperCase().startsWith(letter) : true))
      .filter((g) => termMatchesQuery(g, normalizedQuery))
      .sort((a, b) => a.term.localeCompare(b.term, "en"));
  }, [category, letter, normalizedQuery]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageStart = (safePage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(pageStart, pageStart + PAGE_SIZE);

  useEffect(() => {
    setPage(1);
  }, [normalizedQuery, category, letter]);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const goToPage = (next: number) => {
    setPage(next);
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const clearFilters = () => {
    setQuery("");
    setCategory(null);
    setLetter(null);
    setPage(1);
  };

  const hasFilters = Boolean(normalizedQuery || category || letter);

  const groupedForIndex = useMemo(() => {
    const sorted = [...glossary].sort((a, b) => a.term.localeCompare(b.term, "en"));
    const groups = new Map<string, GlossaryTerm[]>();
    for (const g of sorted) {
      const key = g.term.charAt(0).toUpperCase();
      const bucket = groups.get(key) ?? [];
      bucket.push(g);
      groups.set(key, bucket);
    }
    return groups;
  }, []);

  return (
    <>
      <div className="sticky top-[69px] z-30 -mx-4 border-b border-border bg-background/95 px-4 py-3 sm:py-4 xl:top-20 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-2.5 sm:gap-4">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search terms — e.g. APR, escrow, DTI…"
              className="pl-9 pr-9"
              aria-label="Search glossary terms"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="size-4" />
              </button>
            ) : null}
          </div>

          <div className="chip-row flex gap-2 sm:flex-wrap" role="group" aria-label="Filter by category">
            <FilterChip active={!category} onClick={() => setCategory(null)}>
              All ({glossary.length})
            </FilterChip>
            {glossaryCategories.map((cat) => {
              const count = glossary.filter((g) => g.category === cat).length;
              return (
                <FilterChip key={cat} active={category === cat} onClick={() => setCategory(cat)}>
                  {cat} ({count})
                </FilterChip>
              );
            })}
          </div>

          {!normalizedQuery ? (
            <div
              className="chip-row flex gap-1 sm:flex-wrap"
              role="group"
              aria-label="Jump to letter"
            >
              <FilterChip active={!letter} onClick={() => setLetter(null)} className="min-w-9 px-2">
                All
              </FilterChip>
              {ALPHABET.map((l) => {
                const enabled = availableLetters.has(l);
                return (
                  <FilterChip
                    key={l}
                    active={letter === l}
                    disabled={!enabled}
                    onClick={() => setLetter(l)}
                    className="min-w-9 px-2"
                  >
                    {l}
                  </FilterChip>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>

      <div ref={resultsRef} className="scroll-mt-36">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            {filtered.length === 0
              ? "No terms match your filters."
              : `Showing ${pageStart + 1}–${Math.min(pageStart + PAGE_SIZE, filtered.length)} of ${filtered.length} terms`}
            {hasFilters ? (
              <>
                {" · "}
                <button
                  type="button"
                  onClick={clearFilters}
                  className="font-medium text-accent-foreground underline underline-offset-2 hover:decoration-2"
                >
                  Clear filters
                </button>
              </>
            ) : null}
          </p>
        </div>

        {pageItems.length > 0 ? (
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {pageItems.map((g) => (
              <li key={g.slug}>
                <Link to="/glossary/$slug/" params={{ slug: g.slug }}>
                  <Card className="h-full p-4 shadow-card transition-shadow hover:shadow-lift">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display text-lg leading-tight">{g.term}</p>
                      <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                        {g.category}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{g.short}</p>
                    <p className="mt-2 line-clamp-2 text-sm text-foreground">{g.definition}</p>
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-8 rounded-xl border border-dashed border-border p-10 text-center">
            <p className="text-muted-foreground">Try a different search or remove filters.</p>
            <Button type="button" variant="outline" className="mt-4" onClick={clearFilters}>
              Reset glossary view
            </Button>
          </div>
        )}

        {totalPages > 1 ? (
          <Pagination className="mt-10">
            <PaginationContent className="flex-wrap justify-center">
              <PaginationItem>
                <PaginationPrevious
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    if (safePage > 1) goToPage(safePage - 1);
                  }}
                  className={safePage <= 1 ? "pointer-events-none opacity-50" : undefined}
                />
              </PaginationItem>
              {pageNumbers(safePage, totalPages).map((p, i) =>
                p === "ellipsis" ? (
                  <PaginationItem key={`e-${i}`}>
                    <PaginationEllipsis />
                  </PaginationItem>
                ) : (
                  <PaginationItem key={p}>
                    <PaginationLink
                      href="#"
                      isActive={p === safePage}
                      onClick={(e) => {
                        e.preventDefault();
                        goToPage(p);
                      }}
                    >
                      {p}
                    </PaginationLink>
                  </PaginationItem>
                ),
              )}
              <PaginationItem>
                <PaginationNext
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    if (safePage < totalPages) goToPage(safePage + 1);
                  }}
                  className={safePage >= totalPages ? "pointer-events-none opacity-50" : undefined}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        ) : null}
      </div>

      <section className="mt-16 border-t border-border pt-12" aria-labelledby="glossary-a-z-index">
        <h2 id="glossary-a-z-index" className="font-display text-2xl">
          A–Z quick index
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          All {glossary.length} terms at a glance — jump directly to any definition.
        </p>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {ALPHABET.filter((l) => groupedForIndex.has(l)).map((l) => (
            <div key={l}>
              <h3 className="font-display text-lg text-accent-foreground">{l}</h3>
              <ul className="mt-2 grid gap-1.5">
                {groupedForIndex.get(l)!.map((g) => (
                  <li key={g.slug}>
                    <Link
                      to="/glossary/$slug/"
                      params={{ slug: g.slug }}
                      className="text-sm text-muted-foreground hover:text-foreground hover:underline"
                    >
                      {g.term}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function FilterChip({
  active,
  disabled,
  onClick,
  className,
  children,
}: {
  active: boolean;
  disabled?: boolean;
  onClick: () => void;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
        disabled && "cursor-not-allowed opacity-40",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-background text-muted-foreground hover:bg-accent hover:text-accent-foreground",
        className,
      )}
    >
      {children}
    </button>
  );
}
