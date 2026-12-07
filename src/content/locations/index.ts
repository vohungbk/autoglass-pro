/** One location detail page. Order follows PRD Section 4.2 and is used by the dropdown and footer. */
export type LocationLink = {
  name: string;
  slug: string;
};

export const locations: ReadonlyArray<LocationLink> = [
  { name: "Phoenix", slug: "phoenix" },
  { name: "Scottsdale", slug: "scottsdale" },
  { name: "Glendale", slug: "glendale" },
  { name: "Peoria", slug: "peoria" },
  { name: "Tempe", slug: "tempe" },
  { name: "Mesa", slug: "mesa" },
  { name: "Chandler", slug: "chandler" },
  { name: "Gilbert", slug: "gilbert" },
];

export function locationHref(slug: string): string {
  return `/service-areas/${slug}`;
}
