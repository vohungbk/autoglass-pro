/**
 * Contact page copy (Roadmap Phase 9, FR-CONTACT-001 to FR-CONTACT-012).
 * Layout follows the Figma Contact Page (Phase 2.7). From Phase 10 the quote form section holds
 * the demo quote form (FR-FORM-001); its copy is in `quote-form.ts`.
 * Review status: draft, not approved copy.
 */

export const contactPage = {
  metaTitle: "Contact Us | AutoGlass Pro",
  metaDescription:
    "Demo contact details and a demonstration quote form for AutoGlass Pro, a portfolio project. The phone number and email are placeholders, and the form sends nothing to a business.",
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
  /** Quote form section (FR-FORM-001 anchor). */
  quote: {
    id: "quote-form",
    heading: {
      eyebrow: "Quote request",
      title: "Request a quote",
      description: "Try the demo quote form. It shows how a request would work, and it sends nothing to a business.",
    },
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
