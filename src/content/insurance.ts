/**
 * Insurance Information page copy (Roadmap Phase 9, FR-INSURANCE-001 to FR-INSURANCE-007).
 * General, educational information only. No insurer names, partnership, network, direct billing,
 * claim handling, approval, coverage, deductible, or payment statements (FR-INSURANCE-004).
 * Review status: draft, not approved copy.
 */

export const insurancePage = {
  metaTitle: "Insurance Information | AutoGlass Pro",
  metaDescription:
    "General information on how auto glass work and insurance may relate. Coverage depends on your own policy and insurer.",
  hero: {
    eyebrow: "AutoGlass Pro / Insurance",
    title: "Insurance Information",
    description:
      "General information on how vehicle glass work and insurance may relate, and questions to ask about your own policy.",
    secondaryAction: { label: "Explore Services", href: "/services" },
  },
  /** Visible disclaimer near the top (FR-INSURANCE-003). */
  disclaimer: {
    title: "General information only",
    text: "This page is general information. It is not insurance or legal advice. AutoGlass Pro is a portfolio demonstration: it has no insurance partnerships, does not contact insurers, and does not handle claims.",
  },
  /** General explanation (FR-INSURANCE-001). */
  explanation: {
    heading: {
      eyebrow: "The basics",
      title: "Your policy decides",
    },
    paragraphs: [
      "Some auto insurance policies include terms that relate to vehicle glass. Whether any repair or replacement is covered depends on your own policy and your insurer.",
      "Policies differ, so this page cannot say what yours covers. Your policy documents and your insurer are the sources to check.",
    ],
  },
  /** Neutral steps for a vehicle owner (FR-INSURANCE-002). Shown as an ordered list. */
  steps: {
    heading: {
      eyebrow: "General steps",
      title: "Steps you may consider",
      description: "A general order of things to check. None of these steps is carried out by AutoGlass Pro.",
    },
    items: [
      {
        title: "Review your policy",
        description: "Read your policy documents for any terms that mention glass.",
      },
      {
        title: "Note the damage",
        description: "Write down where the damage is, what it looks like, and when you noticed it.",
      },
      {
        title: "Contact your insurer",
        description: "Ask your insurer how your policy applies and what they need from you.",
      },
      {
        title: "Decide on next steps",
        description: "Use what your insurer tells you to decide how to proceed.",
      },
    ],
  },
  faq: {
    heading: {
      eyebrow: "Insurance questions",
      title: "Questions about insurance",
    },
    items: [
      {
        id: "insurer-partnership",
        question: "Does AutoGlass Pro work with my insurer?",
        answer:
          "No. AutoGlass Pro is a portfolio demonstration. It has no insurance partnerships, does not bill insurers, and does not handle claims.",
      },
      {
        id: "coverage",
        question: "Will my insurance cover glass repair or replacement?",
        answer:
          "That depends on your own policy and your insurer. This page cannot tell you what your policy covers. Your insurer can.",
      },
      {
        id: "contact-first",
        question: "Should I contact my insurer before any glass work?",
        answer: "Your policy documents or your insurer can tell you what they expect and when.",
      },
    ],
  },
} as const;
