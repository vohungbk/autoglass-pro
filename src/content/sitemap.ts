/**
 * HTML Sitemap groups (FR-GLOBAL-042, IA Section 14.4). Built from the footer navigation data,
 * so it does not drift: the other 27 URL routes in Main, Services, Locations, and Legal.
 * The page does not list itself or the Custom 404.
 */

import { footerGroups, type NavLink } from "@/content/navigation";

const sitemapHref = "/sitemap";

/** Footer group heading → sitemap group heading. */
const groupHeadings: Record<string, string> = {
  "Main pages": "Main",
  Services: "Services",
  "Service Areas": "Locations",
  Legal: "Legal",
};

export const sitemapPage = {
  metaTitle: "Sitemap | AutoGlass Pro",
  metaDescription: "Every page of the AutoGlass Pro portfolio demonstration, grouped by type.",
  title: "Sitemap",
  description: "Every page of this website, grouped by type.",
} as const;

export const sitemapGroups: ReadonlyArray<{ heading: string; links: ReadonlyArray<NavLink> }> =
  footerGroups.map((group) => ({
    heading: groupHeadings[group.heading] ?? group.heading,
    links: group.links.filter((link) => link.href !== sitemapHref),
  }));
