import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { LocationDetail } from "@/components/locations/location-detail";
import { getLocation, locationHref, locations, type Location } from "@/content/locations";
import { pageMetadata, pageStructuredData } from "@/lib/seo";
import { draftMetaDescription } from "@/content/locations/pages";

type LocationPageProps = { params: Promise<{ slug: string }> };

/** Only the 8 locations in the content data have a page. Any other slug is a 404 (FR-GLOBAL-041). */
export const dynamicParams = false;

export function generateStaticParams() {
  return locations.map((location) => ({ slug: location.slug }));
}

/** Metadata and page structured data share one source. */
function locationSeo(location: Location) {
  return {
    path: locationHref(location.slug),
    title: `${location.name} Service Area | AutoGlass Pro`,
    description: location.metaDescription ?? draftMetaDescription(location),
  };
}

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocation(slug);
  if (!location) return {};
  return pageMetadata(locationSeo(location));
}

/** Location detail page, built from the content data (FR-LOCATION-010). */
export default async function LocationPage({ params }: LocationPageProps) {
  const { slug } = await params;
  const location = getLocation(slug);
  if (!location) notFound();
  return (
    <>
      <JsonLd data={pageStructuredData(locationSeo(location))} />
      <LocationDetail location={location} />
    </>
  );
}
