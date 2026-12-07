import type { MetadataRoute } from "next";
import { footerGroups } from "@/content/navigation";
import { absoluteUrl, indexable } from "@/lib/seo";

/** The HTML Sitemap page is for visitors and is never listed in the XML sitemap. */
const htmlSitemapPath = "/sitemap";

/**
 * `/sitemap.xml` (FR-GLOBAL-044, IA-21). It lists only indexable pages. While the site-level
 * indexing switch is off, every page is `noindex`, so the URL set is empty but valid.
 * The Custom 404, the form handler and query-string URLs are never listed.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable) return [];
  const paths = footerGroups.flatMap((group) => group.links.map((link) => link.href));
  return [...new Set(paths)]
    .filter((path) => path !== htmlSitemapPath)
    .map((path) => ({ url: absoluteUrl(path) }));
}
