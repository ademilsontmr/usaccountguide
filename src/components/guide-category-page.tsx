import { GuideCards, GuidesPagination } from "@/components/guides-listing";
import { PageBreadcrumb } from "@/components/page-breadcrumb";
import { SiteShell } from "@/components/site-shell";
import {
  type GuideCategory,
  GUIDE_CATEGORIES_UPDATED,
  GUIDES_PER_CATEGORY_PAGE,
  guideCategories,
  guideCategoryBySlug,
} from "@/data/guide-categories";
import { guidesNewestFirst } from "@/data/guides";
import {
  absoluteUrl,
  breadcrumbSchema,
  displayDate,
  fitTitle,
  itemListSchema,
  jsonLdScript,
  latestDate,
  pageSeo,
  webPageSchema,
} from "@/lib/seo";

const guidesIn = (name: string) => guidesNewestFirst.filter((g) => g.category === name);
const updatedOf = (name: string) =>
  latestDate([GUIDE_CATEGORIES_UPDATED, ...guidesIn(name).map((g) => g.updated)]);
const pageCountOf = (name: string) =>
  Math.max(1, Math.ceil(guidesIn(name).length / GUIDES_PER_CATEGORY_PAGE));
const guidesOnPage = (name: string, page: number) =>
  guidesIn(name).slice((page - 1) * GUIDES_PER_CATEGORY_PAGE, page * GUIDES_PER_CATEGORY_PAGE);
const pathOf = (c: GuideCategory, page: number) =>
  page > 1 ? `/${c.slug}/page/${page}` : `/${c.slug}`;
const crumbs = (c: GuideCategory, page: number) => [
  { name: "Home", path: "/" },
  { name: "Guides", path: "/guides" },
  { name: c.name, path: `/${c.slug}` },
  ...(page > 1 ? [{ name: `Page ${page}`, path: pathOf(c, page) }] : []),
];

/** The category for an address, or undefined when that category or page does not exist. */
export function findCategoryPage(slug: string, pageParam?: string) {
  const c = guideCategoryBySlug(slug);
  if (!c) return undefined;
  if (pageParam === undefined) return { slug, page: 1 };
  const page = Number(pageParam);
  const valid = Number.isInteger(page) && String(page) === pageParam;
  return valid && page >= 2 && page <= pageCountOf(c.name) ? { slug, page } : undefined;
}

export function guideCategoryHead(slug: string, page: number) {
  const c = guideCategoryBySlug(slug)!;
  const path = pathOf(c, page);
  const pageLabel = `Page ${page} of ${pageCountOf(c.name)}`;
  const name = page > 1 ? `${c.h1} — ${pageLabel}` : c.title;
  const title = fitTitle(`${name} | USAccountGuide`, name);
  const description =
    page > 1
      ? `${pageLabel} of our ${c.h1.charAt(0).toLowerCase()}${c.h1.slice(1)}: ${guidesIn(c.name).length} plain-English articles, newest first.`
      : c.description;
  return {
    ...pageSeo({ title, description, path }),
    scripts: [
      jsonLdScript([
        webPageSchema({
          path,
          name,
          description,
          updated: updatedOf(c.name),
          type: "CollectionPage",
          mainEntityId: `${absoluteUrl(path)}#list`,
        }),
        {
          ...itemListSchema(
            page > 1 ? `${c.h1} — page ${page}` : c.h1,
            guidesOnPage(c.name, page).map((g) => ({ name: g.title, path: `/guides/${g.slug}` })),
          ),
          "@id": `${absoluteUrl(path)}#list`,
        },
        breadcrumbSchema(crumbs(c, page)),
      ]),
    ],
  };
}

export function GuideCategoryPage({ slug, page }: { slug: string; page: number }) {
  const c = guideCategoryBySlug(slug);
  if (!c) return null;
  const total = guidesIn(c.name).length;
  const pageCount = pageCountOf(c.name);
  const updated = updatedOf(c.name);
  const linkClass =
    "inline-flex min-h-11 items-center rounded-md border border-border px-4 text-sm font-medium transition-colors hover:bg-accent";
  return (
    <SiteShell>
      <div className="mx-auto max-w-7xl px-4 py-14">
        <PageBreadcrumb items={crumbs(c, page)} />
        <h1 className="mt-4 text-4xl">
          {c.h1}
          {page > 1 ? ` — page ${page}` : ""}
        </h1>
        <p className="subtitle mt-3 max-w-3xl text-lg text-muted-foreground">{c.description}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          {total} guides
          {pageCount > 1 ? ` · Page ${page} of ${pageCount}` : ""} · Updated{" "}
          <time dateTime={updated}>{displayDate(updated)}</time>
        </p>
        {page === 1 ? (
          <div className="mt-6 grid max-w-3xl gap-3 text-foreground">
            {c.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        ) : null}
        <GuideCards guides={guidesOnPage(c.name, page)} />
        <GuidesPagination page={page} pageCount={pageCount} category={c.slug} />

        <section className="mt-12" aria-labelledby="category-tools">
          <h2 id="category-tools" className="font-display text-2xl">
            Calculate and compare
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {c.tools.map((t) => (
              <li key={t.href}>
                <a href={t.href} className={linkClass}>
                  {t.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10" aria-labelledby="other-categories">
          <h2 id="other-categories" className="font-display text-2xl">
            More guides by topic
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {guideCategories
              .filter((o) => o.slug !== c.slug)
              .map((o) => (
                <li key={o.slug}>
                  <a href={`/${o.slug}/`} className={linkClass}>
                    {o.name}
                  </a>
                </li>
              ))}
          </ul>
        </section>
      </div>
    </SiteShell>
  );
}
