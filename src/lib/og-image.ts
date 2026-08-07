import { OG_IMAGE, SITE_URL } from "@/lib/seo";

/** Static OG image for a page path, or the site default. */
export function pageOgImage(path: string): string {
  if (path.startsWith("/calculators/") || path.startsWith("/guides/")) {
    return `${SITE_URL}/og${path}.png`;
  }
  return OG_IMAGE;
}
