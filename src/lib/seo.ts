import { site } from "@/data/site";

export const SITE_URL = `https://${site.domain}`;
export const OG_IMAGE = `${SITE_URL}/og-default.png`;

/** Default robots directive for indexable pages (Google-friendly). */
export const ROBOTS_INDEX =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

/** Robots directive for pages that must not appear in search results. */
export const ROBOTS_NOINDEX = "noindex, nofollow";

export function absoluteUrl(path: string): string {
  if (!path || path === "/") return `${SITE_URL}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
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
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: ogImage },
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
    links: [{ rel: "canonical", href: url }],
  };
}

export function jsonLdScript(data: Record<string, unknown> | Record<string, unknown>[]) {
  return {
    type: "application/ld+json" as const,
    children: JSON.stringify(data),
  };
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: SITE_URL,
  description: site.description,
};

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

export function personSchema(name: string, jobTitle: string) {
  return {
    "@type": "Person",
    name,
    jobTitle,
  };
}

export const NOT_FOUND_SEO = pageSeo({
  title: "Page not found | LoanWise365",
  description: "The page you're looking for doesn't exist or has been moved.",
  path: "/404",
  noindex: true,
});
