/**
 * Location content data (docs/09 Sections 4, 6 and 11). One record per location page.
 *
 * Readiness: no verified local context exists for any location yet (docs/09 Section 6.4).
 * Every record is therefore a Draft with source status Missing and release status Not Ready.
 * Nothing in a record may be invented to fill the gap: page-specific fields stay empty until
 * a sourced item is recorded and reviewed (docs/09 Section 11.4, docs/10 Section 3.5).
 *
 * Services: OQ-07 Option B (docs/09 Section 8, D-03). No service is assigned to a location,
 * so there is no location-to-service field. Every location page links to `/services` only.
 * Nearby locations: not built (OQ-09, IA-15), so there is no location-to-location field either.
 */

import type { ReviewStatus, ServiceImage } from "@/content/services";

/** Name and slug of a location. Order follows PRD Section 4.2 and is used by the dropdown and footer. */
export type LocationLink = {
  name: string;
  slug: string;
};

/** Source status of a local context item (docs/09 Section 11.3). */
export type SourceStatus = "missing" | "verified";

/** Page release status (docs/09 Section 11.3). A page is Ready only through docs/09 Section 11.4. */
export type ReleaseStatus = "not-ready" | "ready";

/** One fact about the place, with its public source (docs/09 "Local context item", FR-LOCATION-013). */
export type LocalContextItem = {
  statement: string;
  source: { publisher: string; url: string };
  /** ISO date the source was checked. */
  dateChecked: string;
  status: SourceStatus;
};

/** Question and answer that belongs to one location only (FR-LOCATION-016). */
export type LocationFaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type Location = LocationLink & {
  reviewStatus: ReviewStatus;
  /** Missing until at least one local context item is Verified. */
  sourceStatus: SourceStatus;
  releaseStatus: ReleaseStatus;
  /** Hero text under the H1, built on verified local context. Until then the template shows a neutral draft line. */
  heroSummary?: string;
  /** Local introduction built on verified local context (FR-LOCATION-012). Empty until then. */
  introduction: ReadonlyArray<string>;
  /** Verified local context items. Shown only when the list is not empty. */
  localContext: ReadonlyArray<LocalContextItem>;
  /** FAQ items specific to this location. Empty until written from verified context. */
  faq: ReadonlyArray<LocationFaqItem>;
  /** Meta description built on a verified item (docs/10 Section 4). Until then the template uses a draft line. */
  metaDescription?: string;
  /** Optional external map link (FR-LOCATION-019, Could). Not set for any location. */
  externalMapLink?: { label: string; href: string };
  /** Hero image. When none is set, the page uses a shared regional photo from `content/media.ts`. */
  image?: ServiceImage;
};

/** A location with no verified local content yet: Draft, source Missing, Not Ready. */
function draftLocation(name: string, slug: string): Location {
  return {
    name,
    slug,
    reviewStatus: "draft",
    sourceStatus: "missing",
    releaseStatus: "not-ready",
    introduction: [],
    localContext: [],
    faq: [],
  };
}

/** The 8 approved locations (docs/09 Section 4). No other location is added. */
export const locations: ReadonlyArray<Location> = [
  draftLocation("Phoenix", "phoenix"),
  draftLocation("Scottsdale", "scottsdale"),
  draftLocation("Glendale", "glendale"),
  draftLocation("Peoria", "peoria"),
  draftLocation("Tempe", "tempe"),
  draftLocation("Mesa", "mesa"),
  draftLocation("Chandler", "chandler"),
  draftLocation("Gilbert", "gilbert"),
];

export function locationHref(slug: string): string {
  return `/service-areas/${slug}`;
}

export function getLocation(slug: string): Location | undefined {
  return locations.find((location) => location.slug === slug);
}
