/**
 * Service content (Roadmap Phase 7). One source for navigation, the Services Overview and the
 * 11 service detail pages. Structure follows docs/09 Sections 5, 7 and 9.
 *
 * Review status: every service is "draft". The copy was written in Phase 7 from the content
 * intent in docs/09 Section 5.3 and the rules in Sections 11 and 13. It is not approved copy.
 * No prices, time promises, warranties, certifications, compatibility or safety claims.
 */

/** Editorial status (docs/09 Section 11.3). Only "approved" copy is final. */
export type ReviewStatus = "not-started" | "draft" | "in-review" | "approved";

/** Group on the Services Overview page only (docs/09 Section 5.6, D-04). Not a navigation label. */
export type ServiceGroupId = "repair" | "replacement" | "specialty";

export type ServiceLink = {
  name: string;
  slug: string;
};

export type ContentPoint = {
  title: string;
  description: string;
};

export type ServiceFaqItem = {
  id: string;
  question: string;
  answer: string;
};

/** A link from an overview page to a specific page (docs/09 Section 7.1). */
export type ServiceRoutingLink = {
  slug: string;
  /** Which need the target page fits, in the visitor's words. */
  reason: string;
};

/** A page image. When a service sets none, the page uses its photo from `content/media.ts`. */
export type ServiceImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type ServiceBase = ServiceLink & {
  group: ServiceGroupId;
  reviewStatus: ReviewStatus;
  /** Hero text under the H1: the page's distinct purpose. */
  summary: string;
  /** Card text on the Services Overview. Distinct for each service (FR-SERVICE-001). */
  cardDescription: string;
  /** Meta description (docs/10 Section 4.2). */
  metaDescription: string;
  /** Page-specific introduction paragraphs (FR-SERVICE-012). */
  introduction: ReadonlyArray<string>;
  /** Trademark and non-affiliation note, only where a brand name appears (docs/09 Section 10). */
  trademarkNote?: string;
  /** Page-specific FAQ items (FR-SERVICE-018). */
  faq: ReadonlyArray<ServiceFaqItem>;
  image?: ServiceImage;
};

/** A page about one service. Key points are situations or considerations for that service. */
export type SpecificService = ServiceBase & {
  role: "specific";
  keyPoints: ReadonlyArray<ContentPoint>;
};

/**
 * An overview page (#3, #4, #5). Key points are the routing links and the process is a short
 * decision path, not a procedure (docs/09 Section 5.4, D-02).
 */
export type OverviewService = ServiceBase & {
  role: "overview";
  routing: ReadonlyArray<ServiceRoutingLink>;
  decisionPath: ReadonlyArray<ContentPoint>;
};

export type Service = SpecificService | OverviewService;

const tesla = "Tesla is a trademark of Tesla, Inc. The name is used here only to describe the vehicle. AutoGlass Pro is not affiliated with, authorized by, or endorsed by Tesla.";

/** The 11 services in PRD Section 5.1 order. This order is used by the dropdown and the footer. */
export const services: ReadonlyArray<Service> = [
  {
    name: "Windshield Repair",
    slug: "windshield-repair",
    role: "specific",
    group: "repair",
    reviewStatus: "draft",
    summary:
      "Learn when windshield damage may be repairable, how repair differs from replacement, and what a technician looks at.",
    cardDescription: "For chips and small cracks in the windshield that may be repairable, depending on the damage.",
    metaDescription:
      "Learn when windshield damage may be repairable, how repair differs from replacement, and what a technician looks at. A portfolio demonstration.",
    introduction: [
      "Windshield repair treats some kinds of damage, such as a small chip, without replacing the glass. Whether repair is possible depends on the damage and the vehicle.",
      "A technician looks at the damage before deciding. If repair is not suitable, replacement is the other option.",
    ],
    keyPoints: [
      {
        title: "A small chip",
        description: "A chip from a stone or road debris is the kind of damage repair is often considered for. A technician confirms it.",
      },
      {
        title: "A short crack",
        description: "Some cracks may be repairable and others may not. Length, depth, and position all matter.",
      },
      {
        title: "Damage in your line of sight",
        description: "Where the damage sits on the glass can affect whether repair is considered.",
      },
      {
        title: "Damage that is changing",
        description: "If a chip or crack seems to spread, note when you first saw it and how it has changed.",
      },
    ],
    faq: [
      {
        id: "repairable-damage",
        question: "Which windshield damage may be repairable?",
        answer: "It depends on the type, size, and position of the damage. A technician looks at it before saying whether repair is an option.",
      },
      {
        id: "repair-vs-replacement",
        question: "How is repair different from replacement?",
        answer: "Repair treats the existing glass. Replacement removes the windshield and installs new glass. Which one fits depends on the damage and the vehicle.",
      },
      {
        id: "technician-checks",
        question: "What does a technician look at?",
        answer: "The kind of damage, its size, where it is on the windshield, and the condition of the glass around it.",
      },
    ],
  },
  {
    name: "Windshield Replacement",
    slug: "windshield-replacement",
    role: "specific",
    group: "replacement",
    reviewStatus: "draft",
    summary:
      "Learn when a windshield may be replaced instead of repaired, the general steps, and why driver assistance features may matter.",
    cardDescription: "For windshield damage that may not be suitable for repair, when the glass may need to be replaced.",
    metaDescription:
      "Learn when a windshield may be replaced, the general replacement steps, and what to know about driver assistance features. A portfolio demonstration.",
    introduction: [
      "Windshield replacement removes the damaged windshield and installs new glass. It is usually considered when the damage is not suitable for repair. A technician decides based on the damage and the vehicle.",
      "Some vehicles have driver assistance features that use a camera or sensor near the windshield. For those vehicles, extra steps may be relevant after replacement.",
    ],
    keyPoints: [
      {
        title: "Damage that may not be repairable",
        description: "Long cracks, or damage in certain positions, may lead a technician to recommend replacement.",
      },
      {
        title: "Several areas of damage",
        description: "Several chips or cracks across the glass are a reason to ask about replacement.",
      },
      {
        title: "Driver assistance features",
        description: "If your vehicle has features such as lane or collision warnings, mention them when you describe the vehicle.",
      },
      {
        title: "Your vehicle details",
        description: "The year, make, and model help describe the windshield your vehicle uses.",
      },
    ],
    faq: [
      {
        id: "replace-instead-of-repair",
        question: "Why replace a windshield instead of repairing it?",
        answer: "Some damage is not suitable for repair because of its size, type, or position. A technician looks at the damage before recommending either option.",
      },
      {
        id: "general-steps",
        question: "What are the general steps of a replacement?",
        answer: "In general, the damaged windshield is removed, the opening is prepared, and new glass is installed. The details depend on the vehicle.",
      },
      {
        id: "driver-assistance",
        question: "Do driver assistance features matter after replacement?",
        answer: "On some vehicles, cameras or sensors near the windshield may need calibration after replacement. Whether that applies depends on the vehicle.",
      },
    ],
  },
  {
    name: "Auto Glass Repair",
    slug: "auto-glass-repair",
    role: "overview",
    group: "repair",
    reviewStatus: "draft",
    summary: "Find out which vehicle glass problems repair may apply to, and which page explains each one.",
    cardDescription: "An overview of repair topics that points you to the windshield or window mechanism page that fits.",
    metaDescription:
      "See which vehicle glass and window problems repair may apply to, and find the page that explains each one. A portfolio demonstration.",
    introduction: [
      "Auto glass repair covers more than one kind of problem. Damage to the windshield glass and a window that will not move are different issues, and each has its own page.",
      "This page helps you choose where to start. A technician decides case by case whether repair is possible.",
    ],
    routing: [
      { slug: "windshield-repair", reason: "Chips or small cracks in the windshield glass." },
      { slug: "window-regulator-repair", reason: "A window that will not go up or down, or moves unevenly." },
    ],
    decisionPath: [
      {
        title: "Identify the problem",
        description: "Is the glass itself damaged, or does the window not move as it should?",
      },
      {
        title: "Choose the matching page",
        description: "Windshield damage leads to Windshield Repair. A window that will not move leads to Window Regulator Repair.",
      },
      {
        title: "Let a technician confirm",
        description: "A technician looks at the vehicle and decides whether repair is possible.",
      },
    ],
    faq: [
      {
        id: "every-problem-repairable",
        question: "Can every glass problem be repaired?",
        answer: "No. Whether repair is possible depends on the damage and the vehicle. Some problems lead to replacement instead.",
      },
      {
        id: "window-not-moving",
        question: "My window will not move, but the glass looks fine. Where do I start?",
        answer: "That may be a problem with the lifting mechanism rather than the glass. The Window Regulator Repair page explains the difference.",
      },
    ],
  },
  {
    name: "Auto Glass Replacement",
    slug: "auto-glass-replacement",
    role: "overview",
    group: "replacement",
    reviewStatus: "draft",
    summary: "Find out which vehicle glass may be replaced, and which page covers each type of glass.",
    cardDescription: "An overview of replacement by glass type, with a route to the windshield, rear glass, or side window page.",
    metaDescription:
      "See which vehicle glass may be replaced, from the windshield to rear and side glass, and find the page for each type. A portfolio demonstration.",
    introduction: [
      "Vehicles have several kinds of glass, and replacement differs by type. The windshield, the rear glass, and the side windows each have their own page.",
      "Start with the glass that is damaged. Whether replacement is needed depends on the damage and the vehicle.",
    ],
    routing: [
      { slug: "windshield-replacement", reason: "The windshield at the front of the vehicle." },
      { slug: "rear-glass-replacement", reason: "The rear window at the back of the vehicle." },
      { slug: "side-window-replacement", reason: "The door windows and other glass along the sides." },
    ],
    decisionPath: [
      {
        title: "Find the damaged glass",
        description: "Note whether the damage is on the windshield, the rear glass, or a side window.",
      },
      {
        title: "Open the page for that glass",
        description: "Each page explains general considerations for that type of glass.",
      },
      {
        title: "Describe it in your request",
        description: "Include the vehicle details and which glass is damaged.",
      },
    ],
    faq: [
      {
        id: "glass-covered",
        question: "Which vehicle glass does this page cover?",
        answer: "It points to the pages for the windshield, the rear glass, and the side windows.",
      },
      {
        id: "overview-or-specific",
        question: "Should I read this page or a specific page?",
        answer: "If you already know which glass is damaged, go straight to its page. This page helps when you are not sure where to start.",
      },
    ],
  },
  {
    name: "Car Window Replacement",
    slug: "car-window-replacement",
    role: "overview",
    group: "replacement",
    reviewStatus: "draft",
    summary:
      "Find out whether a car window problem is about the glass or the mechanism that moves it, and where to go next.",
    cardDescription: "For broken car windows or windows that will not move, with routes to the side, rear, and mechanism pages.",
    metaDescription:
      "A broken window and a window that will not move are different problems. Find the page that fits yours. A portfolio demonstration.",
    introduction: [
      "A car window problem can be damaged glass, or it can be the mechanism that raises and lowers the window. The two need different information.",
      "This page helps you tell them apart and points you to the page that fits.",
    ],
    routing: [
      { slug: "side-window-replacement", reason: "A side window with broken or damaged glass." },
      { slug: "rear-glass-replacement", reason: "Damaged glass at the back of the vehicle." },
      { slug: "window-regulator-repair", reason: "A window that does not move, even though the glass may be fine." },
    ],
    decisionPath: [
      {
        title: "Look at the glass",
        description: "Is the glass broken, cracked, or missing?",
      },
      {
        title: "Check how the window moves",
        description: "Does the window move slowly, stop partway, drop, or not move at all?",
      },
      {
        title: "Choose glass or mechanism",
        description: "Damaged glass leads to a replacement page. A movement problem may lead to Window Regulator Repair.",
      },
    ],
    faq: [
      {
        id: "stuck-window",
        question: "My window is stuck. Do I need new glass?",
        answer: "Not always. A window that will not move may have a mechanism problem. The Window Regulator Repair page explains the difference.",
      },
      {
        id: "windshield-covered",
        question: "Does this page cover the windshield?",
        answer: "No. Windshield information is on the Windshield Repair and Windshield Replacement pages.",
      },
    ],
  },
  {
    name: "Window Regulator Repair",
    slug: "window-regulator-repair",
    role: "specific",
    group: "repair",
    reviewStatus: "draft",
    summary:
      "Learn what a window regulator is, the general signs of a problem, and how it differs from replacing the glass.",
    cardDescription: "For windows that will not go up or down, which may be a mechanism problem rather than a glass problem.",
    metaDescription:
      "Learn what a window regulator does, the general signs of a problem, and how it differs from replacing window glass. A portfolio demonstration.",
    introduction: [
      "A window regulator is the mechanism inside the door that raises and lowers the window glass. When it has a problem, the glass itself may be undamaged.",
      "This page explains the general signs and how regulator repair differs from replacing the glass. A technician checks the vehicle to find the cause.",
    ],
    keyPoints: [
      {
        title: "The window will not move",
        description: "The window stays in place when you use the switch or handle.",
      },
      {
        title: "Slow or uneven movement",
        description: "The window moves slowly, tilts, or stops partway.",
      },
      {
        title: "Unusual noises",
        description: "You hear grinding, clicking, or other noises when the window moves.",
      },
      {
        title: "The glass drops into the door",
        description: "The window falls or slides down on its own.",
      },
    ],
    faq: [
      {
        id: "mechanism-or-glass",
        question: "Is it the mechanism or the glass?",
        answer: "If the glass is intact but does not move as it should, the problem may be the mechanism. Broken side glass is covered by Side Window Replacement.",
      },
      {
        id: "general-signs",
        question: "What are the general signs of a regulator problem?",
        answer: "A window that will not move, moves unevenly, makes noises, or drops into the door may point to the mechanism.",
      },
      {
        id: "technician-checks",
        question: "What does a technician check?",
        answer: "Usually how the window moves, the switch, and the parts inside the door. The cause depends on the vehicle.",
      },
    ],
  },
  {
    name: "Rear Glass Replacement",
    slug: "rear-glass-replacement",
    role: "specific",
    group: "replacement",
    reviewStatus: "draft",
    summary: "Learn about rear vehicle glass and the general considerations that may apply when it is replaced.",
    cardDescription: "For damage to the glass at the back of the vehicle, with general considerations for rear glass.",
    metaDescription:
      "Learn about rear vehicle glass and the general considerations that may apply when it is replaced. A portfolio demonstration.",
    introduction: [
      "Rear glass is the window at the back of the vehicle. It can differ from other vehicle glass, and the details depend on the vehicle.",
      "This page covers general considerations. A technician confirms what applies to your vehicle.",
    ],
    keyPoints: [
      {
        title: "Broken rear glass",
        description: "Rear glass that is broken or shattered is a reason to look at replacement.",
      },
      {
        title: "Cracks in the rear glass",
        description: "Note where the crack is and how large it looks.",
      },
      {
        title: "Features in the glass",
        description: "Some rear glass may include features such as defroster lines. Mention anything you notice.",
      },
      {
        title: "Your vehicle details",
        description: "The year, make, model, and body style help describe the rear glass.",
      },
    ],
    faq: [
      {
        id: "when-replaced",
        question: "When is rear glass replaced?",
        answer: "Usually when it is broken or cracked. A technician looks at the damage and the vehicle before deciding.",
      },
      {
        id: "different-glass",
        question: "Is rear glass different from other vehicle glass?",
        answer: "It may be. Some rear glass includes features such as defroster lines. What applies depends on the vehicle.",
      },
    ],
  },
  {
    name: "Side Window Replacement",
    slug: "side-window-replacement",
    role: "specific",
    group: "replacement",
    reviewStatus: "draft",
    summary:
      "Learn about side vehicle glass, general considerations for replacing it, and when the problem may be the mechanism instead.",
    cardDescription: "For broken or damaged door and side windows, with general considerations for side glass.",
    metaDescription:
      "Learn about side window glass, general considerations for replacing it, and when the problem may be the mechanism instead. A portfolio demonstration.",
    introduction: [
      "Side windows include the door windows and other glass along the sides of the vehicle. When the glass is broken or damaged, replacement may be considered.",
      "If the glass is intact but the window will not move, the problem may be the mechanism instead. A technician confirms the cause.",
    ],
    keyPoints: [
      {
        title: "Broken side glass",
        description: "A side window that is broken or missing glass is a reason to look at replacement.",
      },
      {
        title: "Cracks or chips",
        description: "Note where the damage is and which window it affects.",
      },
      {
        title: "Which window is affected",
        description: "Front or rear door, left or right side, or another side window.",
      },
      {
        title: "Glass or mechanism",
        description: "If the glass is fine but does not move, the window regulator may be the cause.",
      },
    ],
    faq: [
      {
        id: "side-windows",
        question: "Which windows count as side windows?",
        answer: "Door windows and other glass along the sides of the vehicle. The exact layout depends on the vehicle.",
      },
      {
        id: "window-not-moving",
        question: "My side window will not move. Is the glass the problem?",
        answer: "Not always. If the glass is intact, the problem may be the window regulator. Window Regulator Repair explains it.",
      },
    ],
  },
  {
    name: "ADAS Calibration",
    slug: "adas-calibration",
    role: "specific",
    group: "specialty",
    reviewStatus: "draft",
    summary:
      "A plain-language guide to driver assistance systems and why calibration may be relevant after some glass work.",
    cardDescription: "Plain-language information on driver assistance systems and why calibration may matter after glass work.",
    metaDescription:
      "A plain-language guide to driver assistance systems and why calibration may be relevant after some glass work. A portfolio demonstration.",
    introduction: [
      "ADAS stands for advanced driver assistance systems. These are features that support the driver, such as lane departure or collision warnings. Some of them use a camera or sensor mounted near the windshield.",
      "Calibration means adjusting such a camera or sensor so it reads the road as intended. Whether a vehicle needs calibration after glass work depends on the vehicle and its features.",
    ],
    keyPoints: [
      {
        title: "Driver assistance features",
        description: "Your vehicle may have features such as lane keeping or collision warnings. Check your vehicle documentation if you are not sure.",
      },
      {
        title: "A camera near the windshield",
        description: "Some vehicles have a camera or sensor behind the windshield, near the rear-view mirror.",
      },
      {
        title: "Recent windshield work",
        description: "Calibration may be relevant after a windshield is replaced, depending on the vehicle.",
      },
      {
        title: "Messages from the vehicle",
        description: "Note any driver assistance messages the vehicle shows and mention them in your request.",
      },
    ],
    faq: [
      {
        id: "what-is-adas",
        question: "What is ADAS?",
        answer: "Advanced driver assistance systems are vehicle features that support the driver, such as warnings or steering assistance. Features differ by vehicle.",
      },
      {
        id: "needs-calibration",
        question: "Does my vehicle need calibration?",
        answer: "It depends on the vehicle and its features. Not every vehicle has systems that use the windshield area.",
      },
      {
        id: "why-glass-matters",
        question: "Why might glass work matter for ADAS?",
        answer: "Some cameras and sensors look through the windshield. When the glass is replaced, calibration may be relevant for those vehicles.",
      },
    ],
  },
  {
    name: "Tesla Windshield Repair & Replacement",
    slug: "tesla-windshield-repair-replacement",
    role: "specific",
    group: "specialty",
    reviewStatus: "draft",
    summary: "General information about windshield repair and replacement for Tesla vehicles.",
    cardDescription: "General windshield repair and replacement information for Tesla vehicles. Not affiliated with Tesla.",
    metaDescription:
      "General information about windshield repair and replacement for Tesla vehicles. Not affiliated with Tesla. A portfolio demonstration.",
    introduction: [
      "This page collects general windshield information for owners of Tesla vehicles. It covers the same repair and replacement topics as the general windshield pages, from the point of view of this vehicle.",
      "The details depend on the vehicle. A technician looks at the damage and the vehicle before deciding on repair or replacement.",
    ],
    trademarkNote: tesla,
    keyPoints: [
      {
        title: "Windshield damage",
        description: "Describe chips and cracks as on any vehicle: the type, the size, and where they are.",
      },
      {
        title: "Repair or replacement",
        description: "Whether repair is possible depends on the damage. The general windshield pages explain both options.",
      },
      {
        title: "Your vehicle details",
        description: "Include the model and year when you describe the vehicle.",
      },
      {
        title: "Features near the windshield",
        description: "Mention any cameras or features you know of near the windshield.",
      },
    ],
    faq: [
      {
        id: "why-separate-page",
        question: "Why is there a separate page for Tesla vehicles?",
        answer: "To give Tesla owners a clear starting point. The name only describes the vehicle and does not suggest any relationship with Tesla.",
      },
      {
        id: "authorized",
        question: "Is this service authorized by Tesla?",
        answer: "No. AutoGlass Pro is a portfolio demonstration and is not affiliated with, authorized by, or endorsed by Tesla.",
      },
      {
        id: "request-details",
        question: "What should I include in my request?",
        answer: "The model and year, which glass is damaged, and a short description of what you see.",
      },
    ],
  },
  {
    name: "RV Windshield Repair & Replacement",
    slug: "rv-windshield-repair-replacement",
    role: "specific",
    group: "specialty",
    reviewStatus: "draft",
    summary:
      "General information about windshield repair and replacement for recreational vehicles, which vary in size and type.",
    cardDescription: "General windshield information for recreational vehicles, which vary widely in size and type.",
    metaDescription:
      "General information about windshield repair and replacement for recreational vehicles, which vary in size and type. A portfolio demonstration.",
    introduction: [
      "Recreational vehicles come in many sizes and types, and their windshields vary with them. This page collects general information for RV owners.",
      "Whether a particular RV windshield can be repaired or replaced depends on the vehicle and the request, and it is not guaranteed.",
    ],
    keyPoints: [
      {
        title: "RV type and size",
        description: "Motorhomes and other RVs differ widely. Note the type and the approximate size of the vehicle.",
      },
      {
        title: "Damage on a large windshield",
        description: "Describe where the chip or crack is and how large it looks.",
      },
      {
        title: "One piece or two",
        description: "Some RVs have a one-piece windshield and others have two pieces. Mention which one yours has.",
      },
      {
        title: "Vehicle details",
        description: "Include the year, make, and model of the RV, and of the chassis if you know it.",
      },
    ],
    faq: [
      {
        id: "why-different",
        question: "Why is RV windshield information different?",
        answer: "RVs vary widely in size and type, so their windshields vary as well. General windshield information may not cover every RV.",
      },
      {
        id: "tell-technician",
        question: "What should I tell a technician about my RV?",
        answer: "The year, make, and model, the type of RV, and where the damage is on the windshield.",
      },
    ],
  },
];

export function serviceHref(slug: string): string {
  return `/services/${slug}`;
}

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

/** Lookup for slugs written in content files. Throws on a typo so a broken link fails the build. */
export function serviceBySlug(slug: string): Service {
  const service = getService(slug);
  if (!service) throw new Error(`Unknown service slug: ${slug}`);
  return service;
}

/** Services Overview groups (docs/09 Section 5.6). Each service is in exactly one group. */
export const serviceGroups: ReadonlyArray<{
  id: ServiceGroupId;
  label: string;
  description: string;
}> = [
  { id: "repair", label: "Repair", description: "Damage or problems that repair may address." },
  { id: "replacement", label: "Replacement", description: "Vehicle glass that may need to be replaced." },
  { id: "specialty", label: "Specialty", description: "Calibration and vehicle-specific information." },
];

/** Card order inside each group, as listed in docs/09 Section 5.6. */
const groupOrder: Record<ServiceGroupId, ReadonlyArray<string>> = {
  repair: ["windshield-repair", "window-regulator-repair", "auto-glass-repair"],
  replacement: [
    "windshield-replacement",
    "rear-glass-replacement",
    "side-window-replacement",
    "auto-glass-replacement",
    "car-window-replacement",
  ],
  specialty: ["adas-calibration", "tesla-windshield-repair-replacement", "rv-windshield-repair-replacement"],
};

export function servicesInGroup(group: ServiceGroupId): ReadonlyArray<Service> {
  return groupOrder[group].map(serviceBySlug);
}

/**
 * Approved related-service relationships (docs/09 Section 7.2). Directional, never to itself.
 * The Proposed / Needs Review rows P-01 to P-08 (Section 7.3) are not listed and not published.
 */
const approvedRelationships: ReadonlyArray<{ id: string; source: string; target: string }> = [
  { id: "R-01", source: "windshield-repair", target: "windshield-replacement" },
  { id: "R-02", source: "windshield-replacement", target: "windshield-repair" },
  { id: "R-03", source: "window-regulator-repair", target: "side-window-replacement" },
  { id: "R-04", source: "side-window-replacement", target: "window-regulator-repair" },
  { id: "R-05", source: "adas-calibration", target: "windshield-replacement" },
  { id: "R-06", source: "tesla-windshield-repair-replacement", target: "windshield-replacement" },
  { id: "R-07", source: "tesla-windshield-repair-replacement", target: "windshield-repair" },
  { id: "R-08", source: "rv-windshield-repair-replacement", target: "windshield-replacement" },
  { id: "R-09", source: "rv-windshield-repair-replacement", target: "windshield-repair" },
  { id: "R-10", source: "rear-glass-replacement", target: "auto-glass-replacement" },
  { id: "R-11", source: "side-window-replacement", target: "car-window-replacement" },
];

/** Related services of a page, in the order of the approved list. Empty for #3, #4 and #5. */
export function relatedServices(slug: string): ReadonlyArray<Service> {
  return approvedRelationships
    .filter((relationship) => relationship.source === slug && relationship.target !== slug)
    .map((relationship) => serviceBySlug(relationship.target));
}

/** Routing targets of an overview page, resolved to their services (docs/09 Section 7.1). */
export function routingTargets(service: OverviewService) {
  return service.routing.map((link) => ({ service: serviceBySlug(link.slug), reason: link.reason }));
}
