import type { Metadata } from "next";
import { site } from "@/content/site";

/**
 * Central SEO settings and helpers (Technical Spec 8, docs/10 Sections 4, 6 and 8).
 * Every page builds its metadata and its page-level structured data here, so titles,
 * canonical URLs, Open Graph and the robots directive stay consistent across the 28 routes.
 */

/**
 * Site-level indexing switch (IA-13, IA-22). AutoGlass Pro is a portfolio demonstration, so every
 * page carries `noindex` and the XML sitemap lists no URL. This one value controls both the robots
 * directive of every page and the sitemap contents. Change it only if the indexing policy is
 * reassessed for a real, verified business (IA Section 14.1).
 */
export const indexable = false;

/** Robots directive for every page: `noindex` while the policy applies. Links stay followable. */
export const robotsDirective: NonNullable<Metadata["robots"]> = { index: indexable, follow: true };

const devFallbackOrigin = "http://localhost:3000";
const loopbackHosts = new Set(["localhost", "127.0.0.1", "[::1]", "0.0.0.0"]);

/** Trims the value and removes quotes around it, which are easy to paste into a hosting dashboard. */
function cleanEnv(value: string | undefined): string {
  return (value ?? "").trim().replace(/^(["'])(.*)\1$/, "$2").trim();
}

/**
 * Public site origin from `NEXT_PUBLIC_SITE_URL`, normalized to `protocol://host[:port]`: lowercase,
 * no path, query, fragment or trailing slash. It is never taken from a request host.
 * When it is empty on Vercel, the project's production domain that Vercel provides at build time
 * (`VERCEL_PROJECT_PRODUCTION_URL`) is used instead.
 * In development a missing value falls back to localhost. A production deployment on Vercel stops
 * the build when no valid origin is found or it points to a loopback host, so canonical URLs never
 * use localhost there. Other production builds (for example a local `next build`) warn instead.
 */
function resolveSiteOrigin(): string {
  const vercelProductionHost = cleanEnv(process.env.VERCEL_PROJECT_PRODUCTION_URL);
  const raw =
    cleanEnv(process.env.NEXT_PUBLIC_SITE_URL) ||
    (vercelProductionHost ? `https://${vercelProductionHost}` : "");
  const isProduction = process.env.NODE_ENV === "production";
  const isProductionDeployment = process.env.VERCEL_ENV === "production";

  let origin: string | null = null;
  if (raw) {
    try {
      const url = new URL(raw);
      if (url.protocol === "https:" || url.protocol === "http:") origin = url.origin;
    } catch {
      origin = null;
    }
  }

  const problem = !raw
    ? "NEXT_PUBLIC_SITE_URL is not set"
    : !origin
      ? `NEXT_PUBLIC_SITE_URL is not a valid http(s) URL: "${raw}"`
      : loopbackHosts.has(new URL(origin).hostname)
        ? `NEXT_PUBLIC_SITE_URL points to a loopback host: "${origin}"`
        : null;

  if (problem && isProductionDeployment) {
    throw new Error(`${problem}. Set it to the production origin before deploying.`);
  }
  if (problem && isProduction) {
    console.warn(`[seo] ${problem}. Canonical URLs in this build are not production URLs.`);
  }
  return origin ?? devFallbackOrigin;
}

export const siteOrigin = resolveSiteOrigin();

/**
 * Absolute URL for a site path. The root stays `origin/`. Other paths have no trailing slash,
 * no query string and no fragment, and are lowercase (IA Section 14.5, FR-GLOBAL-043).
 */
export function absoluteUrl(path: string): string {
  const clean = path.split(/[?#]/)[0].toLowerCase().replace(/\/+$/, "");
  return clean === "" ? `${siteOrigin}/` : `${siteOrigin}${clean.startsWith("/") ? clean : `/${clean}`}`;
}

type PageSeoInput = {
  /** Route path, for example `/services/windshield-repair`. */
  path: string;
  /** Full title, already in the `{Page name} | AutoGlass Pro` pattern. */
  title: string;
  description: string;
  /** Structured data type of the page. Directory pages use `CollectionPage`. */
  pageType?: "WebPage" | "CollectionPage";
};

/**
 * Metadata for one page: title, description, self-referencing canonical, Open Graph without an
 * image (OQ-20) and the site-wide robots directive.
 */
export function pageMetadata({ path, title, description }: PageSeoInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: robotsDirective,
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url,
      title,
      description,
    },
  };
}

/** `WebPage` or `CollectionPage` structured data. Only name, description and URL (docs/10 Section 6.1). */
export function pageStructuredData({ path, title, description, pageType = "WebPage" }: PageSeoInput) {
  return {
    "@context": "https://schema.org",
    "@type": pageType,
    name: title,
    description,
    url: absoluteUrl(path),
    inLanguage: "en-US",
    isPartOf: { "@type": "WebSite", name: site.name, url: absoluteUrl("/") },
  };
}

/** `WebSite` structured data for Home: the site name and URL only. No search action. */
export function websiteStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: absoluteUrl("/"),
    inLanguage: "en-US",
  };
}

/** `BreadcrumbList` from the same trail as the visible breadcrumb (FR-GLOBAL-037). */
export function breadcrumbStructuredData(items: ReadonlyArray<{ label: string; href: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href),
    })),
  };
}

/** `FAQPage` from the questions and answers shown on the page. */
export function faqStructuredData(items: ReadonlyArray<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
