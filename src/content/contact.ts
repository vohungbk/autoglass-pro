/**
 * Contact page copy (Roadmap Phase 9, FR-CONTACT-001 to FR-CONTACT-012).
 * Layout follows the Figma Contact Page (Phase 2.7). Before Phase 10 the quote form section
 * holds only the "form not available yet" message, with no form control (FR-CONTACT-012).
 * Review status: draft, not approved copy.
 */

export const contactPage = {
  metaTitle: "Contact Us | AutoGlass Pro",
  metaDescription:
    "Demo contact details for AutoGlass Pro, a portfolio demonstration. The phone number and email are placeholders, and the quote form is not available yet.",
  hero: {
    eyebrow: "AutoGlass Pro / Contact",
    title: "Contact Us",
    description:
      "Demo contact details for an automotive glass service concept in the Phoenix Metropolitan Area, Arizona.",
    asideTitle: "A demonstration, not an operating business.",
  },
  details: {
    heading: {
      eyebrow: "Demo contact",
      title: "Contact information",
      description: "These details are for demonstration only. They do not connect you with an operating business.",
    },
    cardTitle: "Demo phone and email",
    scope: {
      title: "Geographic scope",
      value: "Phoenix Metropolitan Area, Arizona, USA",
      note: "Project scope only. It is not a storefront, a physical office, or a confirmation of service availability.",
    },
  },
  /** Quote form section (FR-FORM-001 anchor). Holds the unavailable message until Phase 10. */
  quote: {
    id: "quote-form",
    heading: {
      eyebrow: "Quote request",
      title: "Request a quote",
    },
    /** Same wording as the Phase 4 shell (FR-CONTACT-012). */
    unavailableMessage: "The quote form is not available yet.",
  },
  /** Links to related pages (FR-CONTACT-011). */
  related: {
    heading: { title: "Other pages" },
    links: [
      { label: "Services", href: "/services" },
      { label: "Insurance Information", href: "/insurance" },
      { label: "Privacy Policy", href: "/privacy-policy" },
    ],
  },
} as const;
