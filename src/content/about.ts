/**
 * About Us page copy (Roadmap Phase 9, FR-ABOUT-001 to FR-ABOUT-006).
 * Based on the approved brand description and values (Brand Guidelines Section 4).
 * Review status: draft, not approved copy. It states no founding year, history, team,
 * certification, award, partner, customer number, office, or storefront.
 */

export const aboutPage = {
  metaTitle: "About Us | AutoGlass Pro",
  metaDescription:
    "Learn about the AutoGlass Pro brand, its four values, and how this portfolio demonstration presents a mobile automotive glass service.",
  hero: {
    eyebrow: "AutoGlass Pro / About",
    title: "About Us",
    description:
      "AutoGlass Pro is a modern automotive glass service brand, created as a portfolio demonstration.",
    secondaryAction: { label: "Explore Services", href: "/services" },
  },
  /** Brand introduction (FR-ABOUT-001). */
  introduction: {
    heading: {
      eyebrow: "The brand",
      title: "Professional Automotive Glass Services",
    },
    paragraphs: [
      "AutoGlass Pro presents information and solutions for vehicle glass repair, replacement, and related services. The focus is on professionalism, reliability, safety, and a convenient experience.",
      "The brand promise is in its tagline: Clear Vision. Complete Confidence. The website aims to explain vehicle glass in plain language, so a visitor can understand a problem before taking the next step.",
    ],
  },
  /** The four approved values, names exactly as written (FR-ABOUT-002). */
  values: {
    heading: {
      eyebrow: "Core values",
      title: "What the brand stands for",
      description: "Four values guide how AutoGlass Pro presents its information.",
    },
    items: [
      {
        title: "Professional Service",
        description: "Information and communication are organized and consistent.",
      },
      {
        title: "Customer Confidence",
        description: "Visitors feel informed and reassured before they decide what to do next.",
      },
      {
        title: "Convenient Experience",
        description: "Finding information and asking a question is easy.",
      },
      {
        title: "Automotive Expertise",
        description: "Pages explain vehicle glass clearly, in words an ordinary vehicle owner can follow.",
      },
    ],
  },
  /** How the service works: a mobile service with no storefront (FR-ABOUT-003). */
  serviceModel: {
    heading: {
      eyebrow: "How the service works",
      title: "A mobile service, with no storefront",
      description:
        "AutoGlass Pro is presented as a mobile auto glass service. There is no storefront and no street address.",
    },
    paragraphs: [
      "The website shows how a visitor would explore the glass services, check the listed locations in the Phoenix Metropolitan Area, Arizona, and request a quote.",
      "Availability depends on the vehicle, the request, and the location. Because this is a demonstration, no service is booked or carried out.",
    ],
    actions: [
      { label: "Explore Services", href: "/services" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  /** Demonstration notice (FR-ABOUT-004). The text itself is the shared `demoNotice`. */
  demoNoticeTitle: "Portfolio demonstration",
} as const;
