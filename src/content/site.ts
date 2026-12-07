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
