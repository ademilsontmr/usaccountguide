import { site, type Author } from "@/data/site";

export const SITE_URL = `https://${site.domain}`;
export const OG_IMAGE = `${SITE_URL}/og-default.png`;
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/** Default robots directive for indexable pages (Google-friendly). */
export const ROBOTS_INDEX =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

/** Robots directive for pages that must not appear in search results. */
export const ROBOTS_NOINDEX = "noindex, nofollow";

/** Canonical URL with trailing slash on page paths (matches Cloudflare redirect behavior). */
export function absoluteUrl(path: string): string {
  if (!path || path === "/") return `${SITE_URL}/`;

  const [pathname = "", search = ""] = path.split("?");
  let normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  normalized = normalized.replace(/\/+$/, "");

  const suffix = search ? `?${search}` : "";
  if (/\.[a-z0-9]+$/i.test(normalized)) {
    return `${SITE_URL}${normalized}${suffix}`;
  }

  return `${SITE_URL}${normalized}/${suffix}`;
}

/** Bump when the OG image design changes, so CDNs and social networks refetch. */
const OG_IMAGE_VERSION = 4;

/**
 * Per-page Open Graph image, generated at build time from the prerendered page
 * (scripts/generate-og-images.mjs): /og/<path>.png, and /og/home.png for "/".
 */
export function ogImageFor(path: string): string {
  const normalized = (path.split("?")[0] ?? "").replace(/^\/+|\/+$/g, "");
  return `${SITE_URL}/og/${normalized || "home"}.png?v=${OG_IMAGE_VERSION}`;
}

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogType?: "website" | "article";
  ogImage?: string;
  noindex?: boolean;
  /** ISO dates for article:published_time / article:modified_time (articles only). */
  published?: string | undefined;
  modified?: string | undefined;
  /** article:section (articles only). */
  section?: string | undefined;
}

/** First candidate that fits in a Google SERP title (~60 chars), else the shortest. */
export function fitTitle(...candidates: string[]): string {
  return candidates.find((c) => c.length <= 60) ?? candidates[candidates.length - 1] ?? "";
}

export function formatKeywords(keywords: string[]): string {
  return keywords.join(", ");
}

export function pageSeo({
  title,
  description,
  path,
  keywords,
  ogType = "website",
  ogImage: ogImageOption,
  noindex = false,
  published,
  modified,
  section,
}: PageSeoOptions) {
  const url = absoluteUrl(path);
  // Noindex pages are not prerendered, so they have no generated image.
  const ogImage = ogImageOption ?? (noindex ? OG_IMAGE : ogImageFor(path));

  return {
    meta: [
      { title },
      { name: "description", content: description },
      ...(keywords?.length ? [{ name: "keywords", content: formatKeywords(keywords) }] : []),
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: ogType },
      { property: "og:url", content: url },
      { property: "og:site_name", content: site.name },
      { property: "og:image", content: ogImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: title },
      { property: "og:locale", content: "en_US" },
      ...(ogType === "article" && published
        ? [{ property: "article:published_time", content: published }]
        : []),
      ...(ogType === "article" && modified
        ? [{ property: "article:modified_time", content: modified }]
        : []),
      ...(ogType === "article" && section
        ? [{ property: "article:section", content: section }]
        : []),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: ogImage },
      { name: "twitter:image:alt", content: title },
      ...(noindex
        ? [
            { name: "robots", content: ROBOTS_NOINDEX },
            { name: "googlebot", content: ROBOTS_NOINDEX },
          ]
        : [
            { name: "robots", content: ROBOTS_INDEX },
            { name: "googlebot", content: ROBOTS_INDEX },
          ]),
    ],
    // A noindex page must not declare a canonical (conflicting signals).
    links: noindex ? [] : [{ rel: "canonical", href: url }],
  };
}

/** Schema.org DateTime properties that Google expects with a time and time zone. */
const DATETIME_KEYS = new Set(["datePublished", "dateModified"]);
const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Our content dates are calendar days (YYYY-MM-DD). In JSON-LD, Google flags
 * datePublished/dateModified without a time zone, so pin them to noon US Eastern,
 * which stays on the same calendar day in every US time zone.
 */
function withTimeZone(key: string, value: unknown) {
  if (key === "lastReviewed" && typeof value === "string") return value.slice(0, 10);
  return DATETIME_KEYS.has(key) && typeof value === "string" && DATE_ONLY.test(value)
    ? `${value}T12:00:00-05:00`
    : value;
}

export function jsonLdScript(data: Record<string, unknown> | Record<string, unknown>[]) {
  return {
    type: "application/ld+json" as const,
    children: JSON.stringify(data, withTimeZone),
  };
}

/** Strip inline link markup ([[label|/path]] → label) for plain-text contexts like JSON-LD. */
export function stripRichText(text: string): string {
  return text.replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");
}

export function faqPageSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: stripRichText(f.q),
      acceptedAnswer: { "@type": "Answer", text: stripRichText(f.a) },
    })),
  };
}

/**
 * Reference to the site Organization. Most pages do not embed organizationSchema, so the
 * reference carries its own @type: a bare @id is read as Thing, which validators reject
 * for properties such as parentOrganization that expect an Organization.
 */
export const organizationRef = { "@type": "Organization", "@id": ORGANIZATION_ID, name: site.name };

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: site.name,
  url: absoluteUrl("/"),
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/icon-512.png`,
    width: 512,
    height: 512,
  },
  description: site.description,
  email: site.contactEmail,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "editorial",
    email: site.contactEmail,
    availableLanguage: ["English"],
  },
  knowsAbout: [
    "Personal finance",
    "Mortgage lending",
    "Consumer credit",
    "Debt management",
    "Loan calculators",
  ],
};

export function websiteSchema(description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: site.name,
    url: absoluteUrl("/"),
    description,
    publisher: organizationRef,
    // No SearchAction: Google retired the sitelinks search box, and the
    // template URL (/glossary/?q={search_term_string}) was being crawled
    // as a page.
  };
}

export const WEBSITE_ID = `${SITE_URL}/#website`;

interface WebPageSchemaOptions {
  path: string;
  name: string;
  description: string;
  /** ISO date of the last substantive update. */
  updated?: string | undefined;
  reviewer?: Author | undefined;
  /** "@id" of the page's main entity (calculator, term, product…). */
  mainEntityId?: string | undefined;
  type?: "WebPage" | "CollectionPage" | "AboutPage" | "ContactPage";
}

/**
 * WebPage node tying a page to the site, its publisher, review date and main
 * entity, so search engines read the calculator or list as the page's subject.
 */
export function webPageSchema({
  path,
  name,
  description,
  updated,
  reviewer,
  mainEntityId,
  type = "WebPage",
}: WebPageSchemaOptions) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": url,
    url,
    name,
    description,
    inLanguage: "en-US",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: organizationRef,
    ...(updated ? { dateModified: updated, lastReviewed: updated } : {}),
    ...(reviewer ? { reviewedBy: authorPersonSchema(reviewer) } : {}),
    ...(mainEntityId ? { mainEntity: { "@id": mainEntityId } } : {}),
  };
}

export function itemListSchema(name: string, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/**
 * Author / reviewer entity. Pages are signed by the editorial team, so this is
 * an Organization (a department of the publisher) pointing at the methodology
 * page, not a Person.
 */
export function authorPersonSchema(author: Author) {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#editorial-team`,
    name: author.name,
    description: author.bio,
    url: absoluteUrl("/methodology"),
    parentOrganization: organizationRef,
    knowsAbout: author.expertise,
    ...(author.sameAs?.length ? { sameAs: author.sameAs } : {}),
  };
}

export function personSchema(name: string, jobTitle: string) {
  return {
    "@type": "Person",
    name,
    jobTitle,
    worksFor: organizationRef,
  };
}

export const NOT_FOUND_SEO = pageSeo({
  title: "Page not found | USAccountGuide",
  description: "The page you're looking for doesn't exist or has been moved.",
  path: "/404",
  noindex: true,
});

/** Most recent of several ISO dates (YYYY-MM-DD), for a listing's dateModified. */
export function latestDate(dates: string[]): string {
  return dates.reduce((a, b) => (b > a ? b : a), "");
}

/** "2026-11-29" → "November 29, 2026" (UTC, so the day never shifts). */
export function displayDate(iso: string): string {
  return new Date(`${iso.slice(0, 10)}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Keep a meta description in the 110–160 character range Google shows in
 * full: append the first suffix that fits when the text is short, and cut at
 * a word boundary when it is long.
 */
export function fitDescription(text: string, ...suffixes: string[]): string {
  let out = stripRichText(text).replace(/\s+/g, " ").trim();
  for (const suffix of suffixes) {
    if (out.length >= 110) break;
    const next = `${out.replace(/[.\s]*$/, ".")} ${suffix}`;
    if (next.length <= 160) out = next;
  }
  if (out.length > 160) {
    const cut = out.slice(0, 157);
    out = `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "")}…`;
  }
  return out;
}
