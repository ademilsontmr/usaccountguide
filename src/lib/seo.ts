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

  const [pathname, search = ""] = path.split("?");
  let normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  normalized = normalized.replace(/\/+$/, "");

  const suffix = search ? `?${search}` : "";
  if (/\.[a-z0-9]+$/i.test(normalized)) {
    return `${SITE_URL}${normalized}${suffix}`;
  }

  return `${SITE_URL}${normalized}/${suffix}`;
}

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogType?: "website" | "article";
  ogImage?: string;
  noindex?: boolean;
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
  ogImage = OG_IMAGE,
  noindex = false,
}: PageSeoOptions) {
  const url = absoluteUrl(path);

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

export function jsonLdScript(data: Record<string, unknown> | Record<string, unknown>[]) {
  return {
    type: "application/ld+json" as const,
    children: JSON.stringify(data),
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

export const organizationRef = { "@id": ORGANIZATION_ID };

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
  title: "Page not found | LoanWise365",
  description: "The page you're looking for doesn't exist or has been moved.",
  path: "/404",
  noindex: true,
});
