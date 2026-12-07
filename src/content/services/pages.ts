/**
 * Page copy for the Services Overview and the shared parts of the service detail template
 * (Roadmap Phase 7). Section structure follows the Figma Services designs (Phase 2.5) and
 * FR-SERVICE-001 to FR-SERVICE-022. Review status: draft, not approved copy.
 */

import { finalCtaContent, heroContent, processContent } from "@/content/home";
import { locations } from "@/content/locations";
import { serviceBySlug, serviceHref } from "@/content/services";

function serviceLink(slug: string) {
  return { label: serviceBySlug(slug).name, href: serviceHref(slug) };
}

/** Hero eyebrow shared with the Homepage hero (Figma Services designs). */
export const servicesHeroEyebrow = heroContent.eyebrow;

export const servicesOverviewPage = {
  metaTitle: "Auto Glass Services | AutoGlass Pro",
  metaDescription:
    "See the glass services in this demonstration and find the page that fits your vehicle's problem.",
  hero: {
    title: "Auto Glass Services",
    description:
      "Explore 11 automotive glass services. Find the information relevant to your vehicle, then take the next step.",
  },
  categories: {
    eyebrow: "Service categories",
    title: "Three ways to start",
    description: "Jump to the group that matches what you need.",
  },
  directory: {
    eyebrow: "Service directory",
    title: "Find your service.",
    description: "All 11 services, grouped by Repair, Replacement, and Specialty.",
  },
  guidance: {
    eyebrow: "Choosing a service",
    title: "Repair or replacement?",
    description: "Start with the problem you see. These pointers lead to the page that explains it.",
    items: [
      {
        title: "A chip or crack in the windshield",
        description: "Start with Windshield Repair. If the damage may not be repairable, Windshield Replacement covers the other option.",
        links: [
          serviceLink("windshield-repair"),
          serviceLink("windshield-replacement"),
        ],
      },
      {
        title: "A broken side window",
        description: "Side Window Replacement covers damaged door and side glass.",
        links: [serviceLink("side-window-replacement")],
      },
      {
        title: "A window that will not move",
        description: "The glass may be fine. Window Regulator Repair explains the mechanism.",
        links: [serviceLink("window-regulator-repair")],
      },
      {
        title: "Damaged rear glass",
        description: "Rear Glass Replacement covers the window at the back of the vehicle.",
        links: [serviceLink("rear-glass-replacement")],
      },
      {
        title: "Not sure where to start",
        description: "The overview pages help you choose by problem or by type of glass.",
        links: [
          serviceLink("auto-glass-repair"),
          serviceLink("auto-glass-replacement"),
          serviceLink("car-window-replacement"),
        ],
      },
      {
        title: "Questions about insurance",
        description: "General insurance information and questions to consider about your own policy.",
        links: [{ label: "Insurance information", href: "/insurance" }],
      },
    ],
  },
  faq: {
    heading: {
      eyebrow: "Good to know",
      title: "Questions about the services",
    },
    items: [
      {
        id: "groups",
        question: "How are the services grouped?",
        answer: "Into Repair, Replacement, and Specialty. The groups only organize this page. Each service has its own page.",
      },
      {
        id: "overview-pages",
        question: "What is the difference between overview and specific pages?",
        answer: "Auto Glass Repair, Auto Glass Replacement, and Car Window Replacement help you choose. The other pages explain one service in more detail.",
      },
      {
        id: "listing-availability",
        question: "Does a listed service mean it is available?",
        answer: "No. Availability depends on the vehicle, the request, and the location. This page does not confirm it.",
      },
    ],
  },
} as const;

/** Section headings of the service detail template (Figma "Service Detail Template"). */
export const serviceDetailSections = {
  introduction: { eyebrow: "Service overview", title: "A clearer starting point." },
  keyPoints: {
    eyebrow: "Symptoms and situations",
    title: "What are you noticing?",
    description: "Describe the issue before exploring your options.",
  },
  routing: {
    eyebrow: "Choose a page",
    title: "Which page fits your need?",
    description: "Each page below covers one part of this topic in more detail.",
  },
  decisionPath: {
    eyebrow: "Decision path",
    title: "How to choose",
    description: "A short path to the page that fits. It is not a service procedure.",
  },
  related: {
    title: "Related services",
    description: "Other pages that may help with the same problem.",
  },
  faqEyebrow: "Service FAQ",
} as const;

/** Shared inquiry journey (Figma "Service process · Shared inquiry journey"). Same steps as the Homepage. */
export const inquiryJourney = {
  heading: {
    eyebrow: "Your inquiry journey",
    title: processContent.title,
    description: processContent.description,
  },
  steps: processContent.steps,
} as const;

/** Service Areas introduction on service pages (FR-SERVICE-016). City names are plain text, not links. */
export const serviceAreasIntro = {
  eyebrow: "Phoenix Metro, Arizona",
  title: "Explore our service areas.",
  locations: locations.map((location) => location.name).join(" · "),
  actionLabel: "View Service Areas",
  actionHref: "/service-areas",
} as const;

/** Quote CTA heading on service pages. Same wording as the Homepage final CTA, without its section number. */
export const serviceQuoteCta = {
  eyebrow: "Next step",
  title: finalCtaContent.title,
  description: finalCtaContent.description,
} as const;
