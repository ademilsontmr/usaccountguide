import { ogImageFor } from "@/lib/seo";

/** Open Graph image for a page path (see ogImageFor). */
export function pageOgImage(path: string): string {
  return ogImageFor(path);
}
