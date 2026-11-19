import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatDate } from "@/components/editorial-byline";
import { guides } from "@/data/guides";
import { authorBySlug } from "@/data/site";

/** Keep in sync with GUIDES_PER_PAGE in prerender-paths.mjs and scripts/generate-sitemap.mjs. */
export const GUIDES_PER_PAGE = 6;

export const sortedGuides = [...guides].sort(
  (a, b) => b.published.localeCompare(a.published) || a.title.localeCompare(b.title),
);

export const guidesPageCount = Math.max(1, Math.ceil(sortedGuides.length / GUIDES_PER_PAGE));

export function guidesForPage(page: number) {
  const start = (page - 1) * GUIDES_PER_PAGE;
  return sortedGuides.slice(start, start + GUIDES_PER_PAGE);
}

function PageLink({ page, current, children, label }: { page: number; current?: boolean; children: React.ReactNode; label: string }) {
  const className = `inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-md border px-3 text-sm font-medium transition-colors ${
    current ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-accent"
  }`;
  return page <= 1 ? (
    <Link
      to="/guides/"
      activeOptions={{ exact: true, includeSearch: false }}
      aria-label={label}
      aria-current={current ? "page" : undefined}
      className={className}
    >
      {children}
    </Link>
  ) : (
    <Link
      to="/guides/page/$page/"
      params={{ page: String(page) }}
      activeOptions={{ exact: true, includeSearch: false }}
      aria-label={label}
      aria-current={current ? "page" : undefined}
      className={className}
    >
      {children}
    </Link>
  );
}

export function GuidesPagination({ page }: { page: number }) {
  if (guidesPageCount <= 1) return null;
  const pages = Array.from({ length: guidesPageCount }, (_, i) => i + 1);
  return (
    <nav aria-label="Guides pagination" className="mt-12 flex flex-wrap items-center justify-center gap-2">
      {page > 1 ? (
        <PageLink page={page - 1} label="Previous page">
          <ChevronLeft className="size-4" aria-hidden="true" />
          Previous
        </PageLink>
      ) : null}
      {pages.map((p) => (
        <PageLink key={p} page={p} current={p === page} label={`Page ${p}`}>
          {p}
        </PageLink>
      ))}
      {page < guidesPageCount ? (
        <PageLink page={page + 1} label="Next page">
          Next
          <ChevronRight className="size-4" aria-hidden="true" />
        </PageLink>
      ) : null}
    </nav>
  );
}

export function GuidesList({ page }: { page: number }) {
  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-2">
      {guidesForPage(page).map((g) => {
        const author = authorBySlug(g.author);
        return (
          <li key={g.slug}>
            <Link
              to="/guides/$slug/"
              params={{ slug: g.slug }}
              className="flex h-full flex-col rounded-2xl border border-border p-6 shadow-card transition-shadow hover:shadow-lift"
            >
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                <span className="font-semibold text-accent-foreground">{g.category}</span> · {g.readTime} read
              </p>
              <h2 className="mt-2 font-display text-xl leading-snug">{g.title}</h2>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{g.excerpt}</p>
              <p className="mt-4 text-xs text-muted-foreground">
                {author ? `By ${author.name} · ` : ""}Updated <time dateTime={g.updated}>{formatDate(g.updated)}</time>
              </p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
