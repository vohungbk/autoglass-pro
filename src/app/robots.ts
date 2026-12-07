import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

/**
 * `/robots.txt` (FR-GLOBAL-044, IA-21). Crawlers may read every page, so they can see the `noindex`
 * directive. Blocking pages here would hide that directive, so there is no `Disallow` rule.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
