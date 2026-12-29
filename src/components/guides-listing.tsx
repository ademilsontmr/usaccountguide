import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatDate } from "@/components/editorial-byline";
import { guideCategories, guideCategoryByName } from "@/data/guide-categories";
import { type Guide, guidesNewestFirst } from "@/data/guides";
import { authorBySlug } from "@/data/site";

/** Keep in sync with GUIDES_PER_PAGE in prerender-paths.mjs and scripts/generate-sitemap.mjs. */
export const GUIDES_PER_PAGE = 6;

export const sortedGuides = guidesNewestFirst;

export const guidesPageCount = Math.max(1, Math.ceil(sortedGuides.length / GUIDES_PER_PAGE));

export function guidesForPage(page: number) {
  const start = (page - 1) * GUIDES_PER_PAGE;
  return sortedGuides.slice(start, start + GUIDES_PER_PAGE);
}

interface PageLinkProps {
  page: number;
  /** Category slug, for the pages of one category; without it, the full guide list. */
  category?: string | undefined;
  current?: boolean;
  children: React.ReactNode;
  label: string;
}

function PageLink({ page, category, current, children, label }: PageLinkProps) {
  const shared = {
    activeOptions: { exact: true, includeSearch: false },
    "aria-label": label,
    "aria-current": current ? ("page" as const) : undefined,
    className: `inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-md border px-3 text-sm font-medium transition-colors ${
      current ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-accent"
    }`,
  };
  if (category) {
    return page <= 1 ? (
      <Link to="/$category/" params={{ category }} {...shared}>
        {children}
      </Link>
    ) : (
      <Link to="/$category/page/$page/" params={{ category, page: String(page) }} {...shared}>
        {children}
      </Link>
    );
  }
  return page <= 1 ? (
    <Link to="/guides/" {...shared}>
      {children}
    </Link>
  ) : (
    <Link to="/guides/page/$page/" params={{ page: String(page) }} {...shared}>
      {children}
    </Link>
  );
}

export function GuidesPagination({
  page,
  pageCount = guidesPageCount,
  category,
}: {
  page: number;
  pageCount?: number;
  category?: string;
}) {
  if (pageCount <= 1) return null;
  const pages = Array.from({ length: pageCount }, (_, i) => i + 1);
  return (
    <nav
      aria-label="Guides pagination"
      className="mt-12 flex flex-wrap items-center justify-center gap-2"
    >
      {page > 1 ? (
        <PageLink page={page - 1} category={category} label="Previous page">
          <ChevronLeft className="size-4" aria-hidden="true" />
          Previous
        </PageLink>
      ) : null}
      {pages.map((p) => (
        <PageLink key={p} page={p} category={category} current={p === page} label={`Page ${p}`}>
          {p}
        </PageLink>
      ))}
      {page < pageCount ? (
        <PageLink page={page + 1} category={category} label="Next page">
          Next
          <ChevronRight className="size-4" aria-hidden="true" />
        </PageLink>
      ) : null}
    </nav>
  );
}

export function GuidesList({ page }: { page: number }) {
  return <GuideCards guides={guidesForPage(page)} />;
}

/** Links to every guide category, for the guide lists. */
export function GuideTopics() {
  return (
    <nav aria-label="Guide topics" className="mt-6">
      <ul className="flex flex-wrap gap-2">
        {guideCategories.map((c) => (
          <li key={c.slug}>
            <a
              href={`/${c.slug}/`}
              className="inline-flex min-h-11 items-center rounded-md border border-border px-4 text-sm font-medium transition-colors hover:bg-accent"
            >
              {c.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** The title link covers the whole card; the category above it is a link of its own. */
export function GuideCards({ guides }: { guides: Guide[] }) {
  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-2">
      {guides.map((g) => {
        const author = authorBySlug(g.author);
        const category = guideCategoryByName(g.category);
        const changed = g.updated > g.published;
        const date = changed ? g.updated : g.published;
        return (
          <li
            key={g.slug}
            className="relative flex h-full flex-col rounded-2xl border border-border p-6 shadow-card transition-shadow hover:shadow-lift"
          >
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              {category ? (
                <a
                  href={`/${category.slug}/`}
                  className="relative z-10 font-semibold text-accent-foreground underline-offset-2 hover:underline"
                >
                  {category.name}
                </a>
              ) : (
                <span className="font-semibold text-accent-foreground">{g.category}</span>
              )}{" "}
              · {g.readTime} read
            </p>
            <h2 className="mt-2 font-display text-xl leading-snug">
              <Link
                to="/guides/$slug/"
                params={{ slug: g.slug }}
                className="after:absolute after:inset-0 after:rounded-2xl"
              >
                {g.title}
              </Link>
            </h2>
            <p className="mt-2 flex-1 text-sm text-muted-foreground">{g.excerpt}</p>
            <p className="mt-4 text-xs text-muted-foreground">
              {author ? `By ${author.name} · ` : ""}
              {changed ? "Updated" : "Published"} <time dateTime={date}>{formatDate(date)}</time>
            </p>
          </li>
        );
      })}
    </ul>
  );
}
