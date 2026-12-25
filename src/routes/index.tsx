import { HOME_VERSUS, NAV } from "@/data/nav-menu";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Calculator, HandCoins, House, ShieldCheck } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PRODUCT_PAGES_UPDATED, site, trustSignals } from "@/data/site";
import {
  itemListSchema,
  jsonLdScript,
  organizationSchema,
  pageSeo,
  webPageSchema,
  websiteSchema,
} from "@/lib/seo";

const TITLE = "USAccountGuide — Banking, Credit Cards, Loans & Calculators";
const DESC =
  "Compare U.S. bank accounts, credit cards, loans and mortgages, use free financial calculators and read clear, independent guides.";
const KEYWORDS = [
  "usaccountguide",
  "best bank accounts",
  "best credit cards",
  "personal loans",
  "mortgage rates",
  "financial calculators",
];

/**
 * The homepage shows a handful of calculators, guides and glossary terms. The data
 * modules behind them are large (~140 KB gzipped together), so they are imported
 * dynamically here and reduced to the few fields the page renders. The prerendered
 * HTML carries this summary as loader data, so the first visit never downloads them;
 * they load only on a client-side navigation back to the homepage.
 */
async function homeSummary() {
  const [{ calculators }, { guidesNewestFirst }, { glossary }] = await Promise.all([
    import("@/data/calculators"),
    import("@/data/guides"),
    import("@/data/glossary"),
  ]);
  const card = (c: (typeof calculators)[number]) => ({
    slug: c.slug,
    name: c.name,
    tagline: c.tagline,
  });
  return {
    featured: calculators.filter((c) => c.featured).map(card),
    trending: calculators.filter((c) => c.trending).map(card),
    calculatorCount: calculators.length,
    guides: guidesNewestFirst.slice(0, 4).map((g) => ({
      slug: g.slug,
      title: g.title,
      excerpt: g.excerpt,
      category: g.category,
      readTime: g.readTime,
    })),
    terms: glossary.slice(0, 12).map((g) => ({ slug: g.slug, term: g.term })),
  };
}

export const Route = createFileRoute("/")({
  loader: async () => {
    const home = await homeSummary();
    return {
      home,
      head: {
        ...pageSeo({ title: TITLE, description: DESC, path: "/", keywords: KEYWORDS }),
        scripts: [
          jsonLdScript([
            websiteSchema(DESC),
            organizationSchema,
            webPageSchema({
              path: "/",
              name: TITLE,
              description: DESC,
              updated: PRODUCT_PAGES_UPDATED,
            }),
            itemListSchema(
              "Featured loan and financial calculators",
              home.featured.map((c) => ({ name: c.name, path: `/calculators/${c.slug}` })),
            ),
          ]),
        ],
      },
    };
  },
  head: ({ loaderData }) => loaderData?.head ?? {},
  component: Index,
});

/**
 * Hero shortcut cards. Every href must be a prerendered page. Banks and cards
 * are left out: the two buttons above already lead to those pages.
 */
const HERO_SHORTCUTS = [
  { href: "/best-loans/", label: "Loans", icon: HandCoins },
  { href: "/calculators/mortgage/", label: "Mortgages", icon: House },
  { href: "/calculators/", label: "Calculators", icon: Calculator },
  { href: "/guides/", label: "Guides", icon: BookOpen },
];

const HERO_WIDTHS = [640, 960, 1280, 1476];
const heroSrcSet = (ext: "avif" | "webp") =>
  HERO_WIDTHS.map((w) => `/hero/hero-usa-${w}.${ext} ${w}w`).join(", ");
/*
 * Rendered width of the photo: the fixed-height box on wide screens
 * (40rem or 38.5rem tall x 1476/1066 = 886px or 853px), the full content
 * width below that. Both hero
 * pictures share these sizes so every screen downloads a single file, even
 * though one of the two is hidden.
 */
const HERO_SIZES = "(min-width: 1536px) 886px, (min-width: 1280px) 853px, calc(100vw - 2rem)";

/** Home hero photo (built by scripts/generate-hero-images.mjs): AVIF first, WebP fallback. */
function HeroPicture({ className }: { className: string }) {
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={heroSrcSet("avif")} sizes={HERO_SIZES} />
      <img
        src="/hero/hero-usa-1280.webp"
        srcSet={heroSrcSet("webp")}
        sizes={HERO_SIZES}
        alt=""
        width={1476}
        height={1066}
        fetchPriority="high"
        decoding="async"
        className={className}
      />
    </picture>
  );
}

function Index() {
  const { featured, trending, calculatorCount, guides, terms } = Route.useLoaderData().home;
  return (
    <SiteShell>
      <section className="relative overflow-hidden border-b border-border bg-[linear-gradient(180deg,#E2EDFD_0%,#F3F8FE_38%,#FAFCFE_100%)]">
        {/* Photo: right half on wide screens, faded into the background on its left and bottom edges.
            Fixed height, so it never resizes with the text; it fades out behind the shortcuts. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 hidden aspect-[1476/1066] h-[38.5rem] xl:block 2xl:h-[40rem] [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent_2%,rgb(0_0_0/0.12)_12%,rgb(0_0_0/0.5)_26%,#000_44%),linear-gradient(to_bottom,#000_80%,transparent_100%)]"
        >
          <HeroPicture className="size-full object-cover object-right-top" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 pb-7 pt-6 sm:pb-10 sm:pt-12">
          <div className="max-w-2xl xl:max-w-[38rem] 2xl:max-w-[42rem]">
            <p className="hidden max-w-full items-center gap-1.5 whitespace-nowrap rounded-full border border-[#D5E0EE] bg-white/70 px-2.5 py-2 text-[clamp(10px,3.05vw,14px)] font-medium text-[#334155] sm:inline-flex sm:gap-2.5 sm:px-4 sm:text-[15px]">
              <ShieldCheck
                className="size-4 shrink-0 text-[#1E63C6] sm:size-5"
                aria-hidden="true"
              />
              <span>
                Independent <span className="mx-0.5 text-[#94A3B8] sm:mx-1">·</span> Expert Guides{" "}
                <span className="mx-0.5 text-[#94A3B8] sm:mx-1">·</span> No Lender Payments
              </span>
            </p>
            <h1 className="text-[2.125rem] font-semibold leading-[1.08] tracking-tight text-[#0B2D5B] sm:mt-6 sm:text-6xl 2xl:text-[4.25rem]">
              Make Smarter <br className="hidden sm:block" />
              Financial Decisions <br className="hidden sm:block" />
              in the{" "}
              <span className="whitespace-nowrap text-[#1E63C6]">
                United{" "}
                <span className="relative inline-block">
                  States
                  <svg
                    viewBox="0 0 214 14"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="absolute -bottom-[0.14em] left-0 h-[0.2em] w-full"
                  >
                    <path
                      d="M3 10 C60 2, 150 1, 211 6"
                      fill="none"
                      stroke="#E31837"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </h1>
            <p className="subtitle mt-4 text-lg leading-relaxed text-[#4B5563] sm:mt-7 sm:text-xl">
              Compare banking, credit cards, loans and mortgages, use free financial calculators,
              and get clear, independent guides to reach your financial goals with confidence.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:gap-4">
              <a
                href="/best-banks/"
                className="btn flex min-h-[3.25rem] items-center justify-center rounded-[10px] transition-colors sm:min-h-14 sm:min-w-52 sm:px-6 sm:text-lg bg-cta px-2 text-center text-[15px] hover:bg-cta/90 leading-tight text-cta-foreground"
              >
                Compare banks
              </a>
              <a
                href="/best-credit-cards/"
                className="btn flex min-h-[3.25rem] items-center justify-center rounded-[10px] transition-colors sm:min-h-14 sm:min-w-52 sm:px-6 sm:text-lg bg-[#1E63C6] px-2 text-center text-[15px] hover:bg-[#1A56AD] leading-tight text-white"
              >
                Compare cards
              </a>
            </div>
          </div>
          {/* Phones and tablets: the photo sits between the buttons and the shortcuts */}
          <HeroPicture className="mt-5 h-48 w-full sm:mt-8 rounded-2xl object-cover object-[70%_20%] sm:h-72 lg:h-80 xl:hidden" />
          <nav aria-label="Browse by topic" className="mt-4 sm:mt-6 xl:mt-8">
            <ul className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4 xl:flex">
              {HERO_SHORTCUTS.map(({ href, label, icon: Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="flex h-14 items-center justify-start gap-2.5 sm:h-[4.5rem] sm:justify-center sm:gap-3 whitespace-nowrap rounded-2xl border border-[#E3EAF4] bg-white/95 px-3 font-display text-[15px] font-semibold text-[#0B2D5B] shadow-[0_8px_24px_-14px_rgba(11,45,91,0.35)] transition-shadow hover:shadow-[0_12px_28px_-12px_rgba(11,45,91,0.45)] sm:text-lg xl:h-[5.5rem] xl:px-5 xl:text-xl"
                  >
                    <Icon
                      className="size-6 shrink-0 sm:size-8 text-[#1E63C6] xl:size-10"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:py-16">
        <h2 className="font-display text-3xl">Featured calculators</h2>
        <div className="mt-4 grid gap-2.5 sm:mt-6 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {featured.map((c) => (
            <Link key={c.slug} to="/calculators/$slug/" params={{ slug: c.slug }}>
              <Card className="relative h-full p-4 pr-11 shadow-card transition-shadow hover:shadow-lift max-sm:bg-background max-sm:shadow-none sm:p-6">
                <h3 className="font-display text-base sm:text-xl">{c.name}</h3>
                <p className="mt-0.5 text-sm text-muted-foreground sm:mt-2">{c.tagline}</p>
                <ArrowRight
                  className="absolute right-4 top-1/2 size-5 -translate-y-1/2 text-accent-foreground sm:hidden"
                  aria-hidden="true"
                />
                <span className="mt-4 hidden items-center gap-1 text-sm font-medium text-accent-foreground sm:inline-flex">
                  Open <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </Card>
            </Link>
          ))}
        </div>
        <div className="mt-4 grid gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:gap-3">
          <Button asChild variant="outline">
            <Link to="/calculators/">Browse all {calculatorCount} calculators</Link>
          </Button>
          <Button asChild variant="outline">
            <a href="/payments/">Payment tables by amount</a>
          </Button>
        </div>
      </section>

      <section className="px-4 pb-8 sm:hidden" aria-labelledby="home-afford">
        <div className="rounded-2xl bg-[#0B2D5B] p-6 text-white">
          <h2 id="home-afford" className="text-2xl leading-tight">
            How much house can you afford?
          </h2>
          <p className="mt-2 text-[#D5DFF0]">
            Enter your income, debts and down payment to see a price range that fits your budget.
          </p>
          <a
            href="/calculators/affordability-calculator/"
            className="btn mt-4 flex min-h-12 items-center justify-center rounded-[10px] bg-cta px-4 text-cta-foreground"
          >
            Check what you can afford
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-8 sm:pb-16" aria-labelledby="compare-products">
        <h2 id="compare-products" className="font-display text-3xl">
          Compare banks, credit cards and loans
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Side-by-side comparisons built from each institution&apos;s published terms — rates, fees,
          requirements and who each product suits.
        </p>
        <div className="mt-4 grid gap-2.5 sm:mt-6 sm:gap-4 md:grid-cols-3">
          {[
            ...NAV.filter((n) => n.menu).map((n) => ({ ...n, links: n.menu!.slice(1, 8) })),
            ...HOME_VERSUS,
          ].map((n) => (
            <Card
              key={n.to}
              className="p-4 shadow-card max-sm:bg-background max-sm:shadow-none sm:p-6"
            >
              <h3 className="font-display text-xl">
                <a href={`${n.to}/`} className="hover:underline">
                  {n.label}
                </a>
              </h3>
              <ul className="mt-1 grid text-sm max-sm:grid-cols-2 max-sm:gap-x-3 max-sm:leading-snug sm:mt-3 sm:gap-2">
                {n.links.map((m) => (
                  <li key={m.href}>
                    <a
                      href={m.href}
                      className="text-muted-foreground hover:text-foreground hover:underline max-sm:flex max-sm:min-h-11 max-sm:items-center"
                    >
                      {m.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={`${n.to}/`}
                className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-accent-foreground max-sm:min-h-11 sm:mt-4"
              >
                See all <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-5 px-4 py-7 sm:gap-6 sm:py-12 lg:grid-cols-4">
          {trustSignals.map((t) => (
            <div key={t.label}>
              <p className="font-medium">{t.label}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:gap-10 sm:py-16 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl">Latest guides</h2>
          <ul className="mt-4 grid gap-2.5 sm:mt-6 sm:gap-4">
            {guides.map((g) => (
              <li key={g.slug}>
                <Link
                  to="/guides/$slug/"
                  params={{ slug: g.slug }}
                  className="block rounded-xl border border-border p-4 hover:bg-accent sm:p-5"
                >
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">
                    {g.category} · {g.readTime}
                  </p>
                  <p className="mt-1 font-medium">{g.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{g.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-3xl">Trending now</h2>
          <ul className="mt-4 grid gap-2.5 sm:mt-6 sm:gap-3">
            {trending.map((c) => (
              <li key={c.slug}>
                <Link
                  to="/calculators/$slug/"
                  params={{ slug: c.slug }}
                  className="block rounded-xl border border-border p-4 hover:bg-accent"
                >
                  <span className="font-medium">{c.name}</span>
                  <span className="block text-sm text-muted-foreground">{c.tagline}</span>
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="mt-8 font-display text-3xl sm:mt-10">Glossary</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {terms.map((g) => (
              <Link
                key={g.slug}
                to="/glossary/$slug/"
                params={{ slug: g.slug }}
                className="rounded-full border border-border px-3 py-1.5 text-sm hover:bg-accent max-sm:inline-flex max-sm:min-h-11 max-sm:items-center max-sm:px-4"
              >
                {g.term}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
