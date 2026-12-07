/** One service detail page. Order follows PRD Section 5.1 and is used by the dropdown and footer. */
export type ServiceLink = {
  name: string;
  slug: string;
};

export const services: ReadonlyArray<ServiceLink> = [
  { name: "Windshield Repair", slug: "windshield-repair" },
  { name: "Windshield Replacement", slug: "windshield-replacement" },
  { name: "Auto Glass Repair", slug: "auto-glass-repair" },
  { name: "Auto Glass Replacement", slug: "auto-glass-replacement" },
  { name: "Car Window Replacement", slug: "car-window-replacement" },
  { name: "Window Regulator Repair", slug: "window-regulator-repair" },
  { name: "Rear Glass Replacement", slug: "rear-glass-replacement" },
  { name: "Side Window Replacement", slug: "side-window-replacement" },
  { name: "ADAS Calibration", slug: "adas-calibration" },
  { name: "Tesla Windshield Repair & Replacement", slug: "tesla-windshield-repair-replacement" },
  { name: "RV Windshield Repair & Replacement", slug: "rv-windshield-repair-replacement" },
];

export function serviceHref(slug: string): string {
  return `/services/${slug}`;
}
