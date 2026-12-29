import { createFileRoute, notFound } from "@tanstack/react-router";
import { GuideCards } from "@/components/guides-listing";
import { PageBreadcrumb } from "@/components/page-breadcrumb";
import { SiteShell } from "@/components/site-shell";
import {
  GUIDE_CATEGORIES_UPDATED,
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
  NOT_FOUND_SEO,
  pageSeo,
  webPageSchema,
} from "@/lib/seo";

/** Guide category pages: /debt/, /credit/, /mortgages/. Any other single word stays a 404. */
export const Route = createFileRoute("/$category")({
  loader: ({ params }) => {
    if (!guideCategoryBySlug(params.category)) throw notFound();
    return { head: buildHead(params.category) };
  },
  head: ({ loaderData }) => loaderData?.head ?? NOT_FOUND_SEO,
  component: GuideCategoryPage,
});

const guidesIn = (name: string) => guidesNewestFirst.filter((g) => g.category === name);
const updatedOf = (name: string) =>
  latestDate([GUIDE_CATEGORIES_UPDATED, ...guidesIn(name).map((g) => g.updated)]);
const crumbs = (c: { name: string; slug: string }) => [
  { name: "Home", path: "/" },
  { name: "Guides", path: "/guides" },
  { name: c.name, path: `/${c.slug}` },
];

function buildHead(slug: string) {
  const c = guideCategoryBySlug(slug)!;
  const path = `/${c.slug}`;
  const title = fitTitle(`${c.title} | USAccountGuide`, c.title);
  return {
    ...pageSeo({ title, description: c.description, path }),
    scripts: [
      jsonLdScript([
        webPageSchema({
          path,
          name: c.title,
          description: c.description,
          updated: updatedOf(c.name),
          type: "CollectionPage",
          mainEntityId: `${absoluteUrl(path)}#list`,
        }),
        {
          ...itemListSchema(
            c.h1,
            guidesIn(c.name).map((g) => ({ name: g.title, path: `/guides/${g.slug}` })),
          ),
          "@id": `${absoluteUrl(path)}#list`,
        },
        breadcrumbSchema(crumbs(c)),
      ]),
    ],
  };
}

function GuideCategoryPage() {
  const c = guideCategoryBySlug(Route.useParams().category);
  if (!c) return null;
  const guides = guidesIn(c.name);
  const updated = updatedOf(c.name);
  const linkClass =
    "inline-flex min-h-11 items-center rounded-md border border-border px-4 text-sm font-medium transition-colors hover:bg-accent";
  return (
    <SiteShell>
      <div className="mx-auto max-w-7xl px-4 py-14">
        <PageBreadcrumb items={crumbs(c)} />
        <h1 className="mt-4 text-4xl">{c.h1}</h1>
        <p className="subtitle mt-3 max-w-3xl text-lg text-muted-foreground">{c.description}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          {guides.length} guides · Updated <time dateTime={updated}>{displayDate(updated)}</time>
        </p>
        <div className="mt-6 grid max-w-3xl gap-3 text-foreground">
          {c.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <GuideCards guides={guides} />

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
