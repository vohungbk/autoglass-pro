/**
 * Homepage copy (Roadmap Phase 5). Source: approved Figma Homepage design (node 8004:550)
 * and FRD FR-HOME-001 to FR-HOME-010. Only approved claims. No testimonials, ratings,
 * certifications, prices, warranties or availability promises.
 */

/** Home page metadata (FR-GLOBAL-043, docs/10 Section 4). The description states that it is a demo. */
export const homeMeta = {
  title: "Automotive Glass Services Demo | AutoGlass Pro",
  description:
    "Explore automotive glass repair, replacement, and specialty service information. AutoGlass Pro is a portfolio demonstration, not a real business.",
} as const;

export const heroContent = {
  eyebrow: "AutoGlass Pro / Phoenix Metro, AZ",
  headline: ["Clear Vision", "Starts Here."],
  description:
    "Explore professional automotive glass repair and replacement solutions for your vehicle.",
} as const;

export const servicesOverviewContent = {
  eyebrow: "01 / Service categories",
  title: "Complete Auto Glass Services",
  description:
    "Find the right starting point for glass repair, replacement, or specialty service.",
} as const;

export type ServiceCategory = {
  name: string;
  description: string;
};

export const serviceCategories: ReadonlyArray<ServiceCategory> = [
  {
    name: "Repair",
    description: "Explore repair considerations for eligible automotive glass damage.",
  },
  {
    name: "Replacement",
    description: "Understand replacement options for damaged vehicle glass.",
  },
  {
    name: "Specialty",
    description: "Explore specialty automotive glass service information.",
  },
];

export const featuredServicesContent = {
  eyebrow: "02 / Find your service",
  title: "The right starting point.",
  description:
    "Explore three clear categories, then find the service information relevant to your vehicle.",
} as const;

export const whyContent = {
  eyebrow: "03 / Why AutoGlass Pro",
  title: "Confidence through clarity.",
  description:
    "A considered approach to exploring automotive glass, built around clear information and your next question.",
  points: [
    {
      title: "Clear information",
      description: "Understand the options without unnecessary complexity.",
    },
    {
      title: "Professional presentation",
      description: "Explore service information in a consistent, considered format.",
    },
    {
      title: "Customer-focused guidance",
      description: "Start with the details and questions that matter to you.",
    },
    {
      title: "Convenient exploration",
      description: "Move from service categories to relevant information with ease.",
    },
  ],
} as const;

export const processContent = {
  eyebrow: "04 / Your inquiry journey",
  title: "Our Service Process",
  description: "Three steps to understand your options.",
  steps: [
    {
      title: "Describe Your Vehicle and Glass Issue",
      description:
        "Start with the year, make, and model. Note which piece of glass is damaged and what you see.",
    },
    {
      title: "Review the Appropriate Service",
      description:
        "Compare repair, replacement, or specialty options based on the details you provide.",
    },
    {
      title: "Discuss the Next Steps",
      description:
        "Identify any questions or details you’d want to confirm before deciding how to proceed.",
    },
  ],
} as const;

export const serviceAreasContent = {
  eyebrow: "05 / Phoenix Metro, Arizona",
  title: "Explore Our Service Areas",
  description:
    "Explore eight locations in this Phoenix Metro coverage concept. Actual service availability is not verified.",
} as const;

export const insuranceContent = {
  eyebrow: "06 / Insurance information",
  title: "A little clarity on insurance.",
  description:
    "Explore general insurance information and questions to consider when reviewing your own policy.",
} as const;

export const faqContent = {
  eyebrow: "07 / Good to know",
  title: "Frequently Asked Questions",
  description:
    "Start with these answers about glass damage, quote details, and the service area directory.",
  items: [
    {
      id: "service-types",
      question: "What types of automotive glass services are available?",
      answer:
        "The service directory covers repair, replacement, and specialty services, including ADAS calibration and specialty vehicle options.",
    },
    {
      id: "repair-or-replace",
      question: "How can I tell if windshield damage needs repair or replacement?",
      answer:
        "The type, size, and location of the damage matter. Note where it is on the windshield and describe what you see before comparing your options.",
    },
    {
      id: "quote-information",
      question: "What information should I provide when requesting a quote?",
      answer:
        "Include your vehicle’s year, make, and model, which piece of glass is damaged, and a brief description of the issue.",
    },
    {
      id: "service-area-list",
      question: "Which areas are in the service area directory?",
      answer:
        "The directory includes Phoenix, Scottsdale, Glendale, Peoria, Tempe, Mesa, Chandler, and Gilbert. It does not confirm service availability.",
    },
  ],
} as const;

export const finalCtaContent = {
  eyebrow: "08 / Next step",
  title: "Ready to Explore Your Auto Glass Options?",
  description:
    "Share a few details about your vehicle and the glass issue you’re experiencing.",
} as const;
