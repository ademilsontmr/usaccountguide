import { calculators, categories } from "@/data/calculators";
import { guides } from "@/data/guides";
import { glossary } from "@/data/glossary";
import { authors } from "@/data/site";
import { absoluteUrl } from "@/lib/seo";

export interface SitemapEntry {
  path: string;
  changefreq: "daily" | "weekly" | "monthly";
  priority: string;
  lastmod?: string;
}

const CONTENT_DATE = "2026-07-28";
const LEGAL_DATE = "2026-08-07";

const LEGAL_PAGES: SitemapEntry[] = [
  { path: "/privacy", changefreq: "monthly", priority: "0.3", lastmod: LEGAL_DATE },
  { path: "/terms", changefreq: "monthly", priority: "0.3", lastmod: LEGAL_DATE },
  { path: "/contact", changefreq: "monthly", priority: "0.4", lastmod: LEGAL_DATE },
  { path: "/disclaimer", changefreq: "monthly", priority: "0.3", lastmod: LEGAL_DATE },
  { path: "/affiliate-disclosure", changefreq: "monthly", priority: "0.3", lastmod: LEGAL_DATE },
];

export function getSitemapEntries(): SitemapEntry[] {
  return [
    { path: "/", changefreq: "weekly", priority: "1.0", lastmod: CONTENT_DATE },
    { path: "/about", changefreq: "monthly", priority: "0.6", lastmod: LEGAL_DATE },
    ...LEGAL_PAGES,
    { path: "/calculators", changefreq: "weekly", priority: "0.9", lastmod: CONTENT_DATE },
    ...categories.map((c) => ({
      path: `/calculators/${c.id}`,
      changefreq: "weekly" as const,
      priority: "0.85",
      lastmod: CONTENT_DATE,
    })),
    ...calculators.map((c) => ({
      path: `/calculators/${c.slug}`,
      changefreq: "monthly" as const,
      priority: c.featured ? "0.9" : "0.8",
      lastmod: c.updated,
    })),
    { path: "/guides", changefreq: "weekly", priority: "0.8", lastmod: CONTENT_DATE },
    ...guides.map((g) => ({
      path: `/guides/${g.slug}`,
      changefreq: "monthly" as const,
      priority: "0.7",
      lastmod: g.updated,
    })),
    { path: "/glossary", changefreq: "weekly", priority: "0.7", lastmod: CONTENT_DATE },
    ...glossary.map((g) => ({
      path: `/glossary/${g.slug}`,
      changefreq: "monthly" as const,
      priority: "0.6",
      lastmod: CONTENT_DATE,
    })),
    { path: "/authors", changefreq: "monthly", priority: "0.5", lastmod: LEGAL_DATE },
    ...authors.map((a) => ({
      path: `/authors/${a.slug}`,
      changefreq: "monthly" as const,
      priority: "0.5",
      lastmod: LEGAL_DATE,
    })),
  ];
}

/** Paths to prerender at build time — high-traffic static and linked content pages. */
export { getPrerenderPaths } from "./prerender-paths";

function lastmodTag(lastmod?: string): string {
  return lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : "";
}

export function buildSitemapXml(): string {
  const entries = getSitemapEntries();

  const urls = entries
    .map(
      (entry) => `  <url>
    <loc>${absoluteUrl(entry.path)}</loc>${lastmodTag(entry.lastmod)}
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
}
