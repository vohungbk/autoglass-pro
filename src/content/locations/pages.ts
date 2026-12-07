/**
 * Page copy for the Service Areas Overview and the shared parts of the location detail template
 * (Roadmap Phase 8). Section structure follows the Figma Service Areas designs (Phase 2.6) and
 * FR-LOCATION-001 to FR-LOCATION-021. Review status: draft, not approved copy.
 *
 * The `draft…` lines below stand in for page-specific content that needs verified local context.
 * They state no local fact and no availability, and they are replaced by the location's own
 * content once it exists (docs/09 Section 6.4).
 */

import { availabilityNote } from "@/content/site";
import { locations, type Location } from "@/content/locations";

const region = "Phoenix Metropolitan Area, Arizona";
const regionShort = "Phoenix Metro, Arizona";

const exploreServices = { label: "Explore Services", href: "/services" } as const;

export const serviceAreasOverviewPage = {
  metaTitle: "Service Areas | AutoGlass Pro",
  metaDescription:
    "See the eight locations listed in this portfolio demonstration, all in the Phoenix Metropolitan Area, Arizona, and what to do if your city is not listed.",
  hero: {
    title: "Phoenix Metro Service Areas",
    description:
      "Find your location in the Phoenix Metropolitan Area, Arizona. Explore the area pages, then visit the service guide for automotive glass information.",
    secondaryAction: exploreServices,
  },
  /** Region statement (FR-LOCATION-002) and coverage qualification. */
  coverage: {
    heading: {
      eyebrow: regionShort,
      title: "Start with your location.",
      description: `This demonstration lists eight locations, all in the ${region}. The area pages introduce each location. They do not confirm service at a specific address.`,
    },
    note: {
      title: "Check the details before you plan",
      text: `${availabilityNote} No physical storefront is represented by these area pages.`,
    },
  },
  /** City not listed guidance (FR-LOCATION-003). Before Phase 10 it points to the Contact page only. */
  notListed: {
    title: "City not listed?",
    text: "Use the Contact page to ask about your request. Asking about a city that is not listed does not confirm availability there.",
    action: { label: "Go to the Contact page", href: "/contact" },
  },
  directory: {
    heading: {
      eyebrow: "Area directory",
      title: "Find your area.",
      description: "Choose a location to open its page.",
    },
    cardMeta: regionShort,
    linkLabel: "View location details",
  },
  services: {
    heading: {
      eyebrow: "Explore services",
      title: "Your service guide, in one place.",
      description:
        "Visit the Services Overview for automotive glass information. Location pages do not assign or restrict services.",
    },
    action: exploreServices,
  },
  faq: {
    heading: {
      eyebrow: "Area questions",
      title: "Service area questions",
      description: "A few things to know before exploring a location.",
    },
    items: [
      {
        id: "included-locations",
        question: "Which locations are included?",
        answer: `${listNames(locations)}. All eight are in the ${region}.`,
      },
      {
        id: "storefront",
        question: "Does a location page mean there is a storefront?",
        answer: "No. The area pages do not list a physical storefront or a business address.",
      },
      {
        id: "check-coverage",
        question: "How can I check coverage and services?",
        answer:
          "Start with the Services Overview. Availability depends on the vehicle, the request, and the location, and this portfolio demonstration does not confirm it.",
      },
    ],
  },
} as const;

/** Shared parts of the location detail template (Figma "Location Detail Template"). */
export const locationDetailSections = {
  heroSecondaryAction: exploreServices,
  introductionTitle: "A local starting point.",
  localContextTitle: "Local context",
  /** Services section with the availability qualification (FR-LOCATION-014, FR-LOCATION-015). */
  coverage: {
    heading: {
      eyebrow: "Coverage information",
      title: "Know what to confirm.",
      description: "A location page is not a guarantee of service at an address.",
    },
    availabilityTitle: "Availability",
    storefrontTitle: "An area page, not a storefront listing",
    action: exploreServices,
  },
  faqTitleSuffix: "auto glass questions",
} as const;

/** H1 of a location page (Figma "Auto Glass. Phoenix."). Names the location, no availability wording. */
export function locationHeroTitle(location: Location): string {
  return `Auto Glass. ${location.name}.`;
}

export function locationEyebrow(location: Location): string {
  return `${location.name}, Arizona`;
}

/** Draft hero line until a verified hero summary exists. */
export function draftHeroSummary(location: Location): string {
  return `Explore automotive glass information for ${location.name}, one of eight listed locations in the ${region}.`;
}

/** Draft introduction until a verified local introduction exists. States that it is missing. */
export function draftIntroduction(location: Location): string {
  return `Verified local information for ${location.name} has not been added to this page yet. Until it is, the shared service guide is the place to start.`;
}

/** Draft meta description until one can be built on a verified item (docs/10 Section 4). */
export function draftMetaDescription(location: Location): string {
  return `${location.name} is one of eight listed locations in the ${region}, in this portfolio demonstration. Availability depends on the vehicle and the request.`;
}

/** Storefront and service-assignment note of the coverage section (docs/09 Section 6.3, D-03). */
export function storefrontNote(location: Location): string {
  return `No physical address or storefront is listed for ${location.name}. No services are assigned to or excluded from this location.`;
}

/** General FAQ items shown after the location's own items (Figma "Location-specific FAQ"). */
export function generalLocationFaq(location: Location) {
  return [
    {
      id: `${location.slug}-explore-services`,
      question: "Where can I explore automotive glass services?",
      answer: `Start with the Services Overview. This page does not assign services to ${location.name} or confirm their availability.`,
    },
    {
      id: `${location.slug}-storefront`,
      question: `Does this page list a ${location.name} storefront?`,
      answer: "No. This portfolio demonstration does not list a physical storefront or a business address.",
    },
  ];
}

function listNames(items: ReadonlyArray<Location>): string {
  const names = items.map((item) => item.name);
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}
