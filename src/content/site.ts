/** Brand strings (Brand Guidelines 3) and demo contact details (PRD 4.1). */
export const site = {
  name: "AutoGlass Pro",
  tagline: "Clear Vision. Complete Confidence.",
  descriptor: "Professional Automotive Glass Services",
} as const;

/** Demo placeholders. They are not real contact channels. */
export const contact = {
  phoneDisplay: "+1 202-555-0147",
  phoneHref: "tel:+12025550147",
  email: "hello@autoglasspro.example",
  emailHref: "mailto:hello@autoglasspro.example",
} as const;

/**
 * One shared demo notice (FR-GLOBAL-024, FR-GLOBAL-046).
 * Provisional wording: the final text is still open (FRD OQ-19). Change it here only.
 */
export const demoNotice =
  "AutoGlass Pro is a portfolio demonstration, not a real business. The phone number and email are placeholders.";

/**
 * Availability qualification, one shared block (docs/09 Section 10, FR-SERVICE-016, IA Section 11.3).
 * Draft wording written in Phase 7; the block needs one approved wording. Change it here only.
 */
export const availabilityNote =
  "Availability depends on the vehicle, the request, and the location. It is not guaranteed, and this portfolio demonstration does not confirm it.";
