import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { formatDate } from "@/components/editorial-byline";
import { authorBySlug } from "@/data/site";
import {
  authorContributions,
  authorProfile,
  calculatorsReviewedBy,
  glossaryReviewedBy,
  guidesByAuthor,
  guidesReviewedBy,
} from "@/lib/authors";
import {
  absoluteUrl,
  authorPersonSchema,
  breadcrumbSchema,
  fitTitle,
  jsonLdScript,
  NOT_FOUND_SEO,
  pageSeo,
} from "@/lib/seo";

export const Route = createFileRoute("/authors/$slug")({
  loader: ({ params }) => {
    const loaderData = loadData(params);
    return { ...loaderData, head: buildHead(loaderData, params) };
  },
  head: ({ loaderData }) => loaderData?.head ?? NOT_FOUND_SEO,
  component: AuthorPage,
});

function loadData(params: { slug: string }) {
  const author = authorBySlug(params.slug);
  if (!author) throw notFound();
  return { name: author.name, role: author.role, bio: author.bio };
}

function buildHead(loaderData: ReturnType<typeof loadData>, params: { slug: string }) {
  const path = `/authors/${params.slug}`;
  const author = authorBySlug(params.slug)!;
  const written = guidesByAuthor(params.slug);
  const reviewed = guidesReviewedBy(params.slug);
  const title = fitTitle(
    `${loaderData.name} — ${loaderData.role} | LoanWise365`,
    `${loaderData.name}, ${loaderData.role}`,
    `${loaderData.name} | LoanWise365`,
  );
  const lastActivity = [...written, ...reviewed]
    .map((g) => g.updated)
    .sort()
    .at(-1);

  return {
    ...pageSeo({
      title,
      description: loaderData.bio,
      path,
      keywords: [author.name, author.role, ...author.expertise, "loanwise365 expert"],
    }),
    scripts: [
      jsonLdScript([
        {
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: absoluteUrl(path),
          name: title,
          ...(lastActivity ? { dateModified: lastActivity } : {}),
          mainEntity: authorPersonSchema(author),
        },
        ...(written.length
          ? [
              {
                "@context": "https://schema.org",
                "@type": "ItemList",
                name: `Articles by ${author.name}`,
                numberOfItems: written.length,
                itemListElement: written.map((g, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  url: absoluteUrl(`/guides/${g.slug}`),
                  name: g.title,
                })),
              },
            ]
          : []),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Our experts", path: "/authors" },
          { name: author.name, path },
        ]),
      ]),
    ],
  };
}

function GuideList({ items }: { items: ReturnType<typeof guidesByAuthor> }) {
  return (
    <ul className="mt-4 grid gap-3">
      {items.map((g) => (
        <li key={g.slug}>
          <Link
            to="/guides/$slug/"
            params={{ slug: g.slug }}
            className="block rounded-xl border border-border p-4 transition-colors hover:bg-accent"
          >
            <span className="text-xs uppercase tracking-wide text-muted-foreground">
              {g.category} · {g.readTime} read · Updated{" "}
              <time dateTime={g.updated}>{formatDate(g.updated)}</time>
            </span>
            <span className="mt-1 block font-medium">{g.title}</span>
            <span className="mt-1 block text-sm text-muted-foreground">{g.excerpt}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function AuthorPage() {
  const { slug } = Route.useParams();
  const author = authorProfile(slug);
  if (!author) return null;

  const written = guidesByAuthor(slug);
  const reviewed = guidesReviewedBy(slug);
  const reviewedCalculators = calculatorsReviewedBy(slug);
  const reviewedTerms = glossaryReviewedBy(slug);
  const counts = authorContributions(slug);
  const firstName = author.name.split(" ")[0];

  const stats = [
    { label: "Articles written", value: counts.written },
    { label: "Articles reviewed", value: counts.reviewed },
    { label: "Calculators reviewed", value: counts.calculators },
    { label: "Glossary terms reviewed", value: counts.glossary },
  ].filter((s) => s.value > 0);

  return (
    <SiteShell>
      <div className="mx-auto max-w-4xl px-4 py-14">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">
            Home
          </Link>
          <span className="px-2">/</span>
          <Link to="/authors/" className="hover:text-foreground">
            Our experts
          </Link>
        </nav>

        <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-start">
          <span
            aria-hidden="true"
            className="grid size-20 shrink-0 place-items-center rounded-full bg-primary font-display text-2xl text-primary-foreground"
          >
            {author.initials}
          </span>
          <div>
            <h1 className="text-4xl">{author.name}</h1>
            <p className="mt-1 text-lg text-accent-foreground">{author.role}</p>
            <p className="mt-1 text-sm font-medium text-foreground">{author.credentials}</p>
          </div>
        </div>

        <p className="mt-6 text-lg leading-relaxed text-foreground">{author.bio}</p>

        <section aria-labelledby="expertise" className="mt-8">
          <h2 id="expertise" className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Areas of expertise
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {author.expertise.map((topic) => (
              <li key={topic} className="rounded-full border border-border bg-surface px-3 py-1 text-sm">
                {topic}
              </li>
            ))}
          </ul>
        </section>

        {author.sameAs?.length ? (
          <section aria-labelledby="profiles" className="mt-6">
            <h2 id="profiles" className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Professional profiles
            </h2>
            <ul className="mt-3 flex flex-wrap gap-4 text-sm">
              {author.sameAs.map((url) => (
                <li key={url}>
                  <a
                    href={url}
                    rel="me noopener noreferrer"
                    target="_blank"
                    className="text-accent-foreground hover:underline"
                  >
                    {new URL(url).hostname.replace(/^www\./, "")}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {stats.length ? (
          <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-border p-4">
                <dt className="text-xs text-muted-foreground">{s.label}</dt>
                <dd className="mt-1 font-display text-3xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        {written.length > 0 && (
          <section className="mt-12" aria-labelledby="articles-written">
            <h2 id="articles-written" className="font-display text-2xl">
              Articles by {firstName}
            </h2>
            <GuideList items={written} />
          </section>
        )}

        {reviewed.length > 0 && (
          <section className="mt-12" aria-labelledby="articles-reviewed">
            <h2 id="articles-reviewed" className="font-display text-2xl">
              Articles reviewed by {firstName}
            </h2>
            <GuideList items={reviewed} />
          </section>
        )}

        {reviewedCalculators.length > 0 && (
          <section className="mt-12" aria-labelledby="calculators-reviewed">
            <h2 id="calculators-reviewed" className="font-display text-2xl">
              Calculators reviewed by {firstName}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {firstName} checks the formulas, defaults and worked examples behind each of these calculators.
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {reviewedCalculators.map((c) => (
                <li key={c.slug}>
                  <Link
                    to="/calculators/$slug/"
                    params={{ slug: c.slug }}
                    className="block h-full rounded-xl border border-border p-4 transition-colors hover:bg-accent"
                  >
                    <span className="font-medium">{c.name}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{c.tagline}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {reviewedTerms.length > 0 && (
          <section className="mt-12" aria-labelledby="glossary-reviewed">
            <h2 id="glossary-reviewed" className="font-display text-2xl">
              Glossary definitions reviewed by {firstName}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {reviewedTerms.map((t) => (
                <li key={t.slug}>
                  <Link
                    to="/glossary/$slug/"
                    params={{ slug: t.slug }}
                    className="inline-block rounded-full border border-border px-3 py-1.5 text-sm hover:bg-accent"
                  >
                    {t.term}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-12 rounded-xl border border-border bg-surface p-5 text-sm text-muted-foreground">
          Every article is written by a named specialist and checked by a second credentialed reviewer. Read our{" "}
          <Link to="/about/" hash="editorial-policy" className="text-accent-foreground hover:underline">
            editorial policy
          </Link>{" "}
          or{" "}
          <Link to="/contact/" className="text-accent-foreground hover:underline">
            contact the editorial team
          </Link>
          .
        </p>
      </div>
    </SiteShell>
  );
}
