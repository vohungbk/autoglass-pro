/**
 * Dropdown options of the quote form, built from the content model so labels stay consistent.
 * Service Type: the 11 services in PRD order (OQ-04). Service Location: the 8 listed locations,
 * then "Other / Not Listed" (FR-FORM-015). Imported by server code only, so the service and
 * location copy is not sent to the browser.
 */

import { locations } from "@/content/locations";
import { otherLocationValue, quoteFormCopy } from "@/content/quote-form";
import { services } from "@/content/services";
import type { QuoteFormOptions } from "@/lib/quote-form";

export type QuoteSelectOption = { value: string; label: string };

export const serviceOptions: ReadonlyArray<QuoteSelectOption> = services.map((service) => ({
  value: service.slug,
  label: service.name,
}));

export const locationOptions: ReadonlyArray<QuoteSelectOption> = [
  ...locations.map((location) => ({ value: location.slug, label: location.name })),
  { value: otherLocationValue, label: quoteFormCopy.otherLocationLabel },
];

/** Allowed values for validation. "Other / Not Listed" is added by the validator. */
export const quoteFormOptions: QuoteFormOptions = {
  services: services.map((service) => service.slug),
  locations: locations.map((location) => location.slug),
};
