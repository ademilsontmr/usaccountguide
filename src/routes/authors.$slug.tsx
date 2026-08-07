import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { authorBySlug } from "@/data/site";
import { authorProfile, guidesByAuthor, guidesReviewedBy } from "@/lib/authors";
import {
  absoluteUrl,
  breadcrumbSchema,
  jsonLdScript,
  NOT_FOUND_SEO,
  organizationSchema,
  pageSeo,
  personSchema,
} from "@/lib/seo";

export const Route = createFileRoute("/authors/$slug")({
  loader: ({ params }) => {
    const author = authorBySlug(params.slug);
    if (!author) throw notFound();
    return { name: author.name, role: author.role, bio: author.bio };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return NOT_FOUND_SEO;
    const title = `${loaderData.name} — ${loaderData.role} | LoanWise365`;
    const path = `/authors/${params.slug}`;
    const author = authorBySlug(params.slug)!;

    return {
      ...pageSeo({
        title,
        description: loaderData.bio,
        path,
        keywords: [
          author.name,
          author.role,
          "loanwise365 expert",
          "financial analyst",
          author.credentials.split(",")[0]?.trim() ?? "loan expert",
        ],
      }),
      scripts: [
        jsonLdScript([
          {
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            url: absoluteUrl(path),
            mainEntity: {
              ...personSchema(author.name, author.role),
              description: author.bio,
              worksFor: organizationSchema,
            },
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
            { name: author.name, path },
          ]),
        ]),
      ],
    };
  },
  component: AuthorPage,
});

function AuthorPage() {
  const { slug } = Route.useParams();
  const author = authorProfile(slug);
  if (!author) return null;

  const written = guidesByAuthor(slug);
  const reviewed = guidesReviewedBy(slug);

  return (
    <SiteShell>
      <div className="mx-auto max-w-3xl px-4 py-14">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span className="px-2">/</span>
          <Link to="/about" className="hover:text-foreground">About</Link>
        </nav>
        <div className="mt-6 flex items-start gap-5">
          <span className="grid size-16 shrink-0 place-items-center rounded-full bg-primary-soft text-lg font-semibold text-accent-foreground">
            {author.initials}
          </span>
          <div>
            <h1 className="text-4xl">{author.name}</h1>
            <p className="mt-1 text-lg text-muted-foreground">{author.role}</p>
            <p className="mt-1 text-sm text-muted-foreground">{author.credentials}</p>
          </div>
        </div>
        <p className="mt-6 text-lg text-foreground">{author.bio}</p>

        {written.length > 0 && (
          <section className="mt-12">
            <h2 className="font-display text-2xl">Guides written</h2>
            <ul className="mt-4 grid gap-3">
              {written.map((g) => (
                <li key={g.slug}>
                  <Link to="/guides/$slug" params={{ slug: g.slug }} className="block rounded-xl border border-border p-4 hover:bg-accent">
                    <span className="font-medium">{g.title}</span>
                    <span className="block text-sm text-muted-foreground">{g.excerpt}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {reviewed.length > 0 && (
          <section className="mt-12">
            <h2 className="font-display text-2xl">Guides reviewed</h2>
            <ul className="mt-4 grid gap-3">
              {reviewed.map((g) => (
                <li key={g.slug}>
                  <Link to="/guides/$slug" params={{ slug: g.slug }} className="block rounded-xl border border-border p-4 hover:bg-accent">
                    <span className="font-medium">{g.title}</span>
                    <span className="block text-sm text-muted-foreground">{g.excerpt}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-10 text-sm text-muted-foreground">
          Questions about our methodology?{" "}
          <Link to="/contact" className="text-accent-foreground hover:underline">Contact the editorial team</Link>.
        </p>
      </div>
    </SiteShell>
  );
}
