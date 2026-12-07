/**
 * Privacy Policy and Terms & Conditions copy (Roadmap Phase 9, FR-LEGAL-001 to FR-LEGAL-012).
 * Original demonstration text. Review status: draft. It has not been reviewed by a lawyer.
 *
 * Statements about the quote form describe the form built in Phase 10 (FR-FORM-070 to FR-FORM-072).
 * Keep them in step with the form. The hosting statement must be checked against the deployed setup
 * (OQ-11, FR-LEGAL-007).
 */

import { contact } from "@/content/site";

export type LegalSection = {
  id: string;
  title: string;
  paragraphs: ReadonlyArray<string>;
  list?: ReadonlyArray<string>;
  /** Paragraphs shown after the list. */
  afterList?: ReadonlyArray<string>;
};

export type LegalPageContent = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  /** Format "Month D, YYYY" (FR-LEGAL-004). Change it when the content changes. */
  lastUpdated: string;
  sections: ReadonlyArray<LegalSection>;
  /** Cross links to the other legal page and Contact (FR-LEGAL-011). */
  related: ReadonlyArray<{ label: string; href: string }>;
};

/** Shown at the top of both pages, with the shared demo notice (FR-LEGAL-002, FR-LEGAL-003). */
export const legalNotice = {
  title: "Portfolio demonstration. Not legal advice.",
  text: "This page is draft text written for a portfolio demonstration. It is not legal advice and has not been reviewed by a lawyer.",
} as const;

const placeholderEmail = `The email address ${contact.email} is a placeholder. It is not a real contact channel, and messages to it are not read.`;

export const privacyPolicy: LegalPageContent = {
  metaTitle: "Privacy Policy | AutoGlass Pro",
  metaDescription:
    "How the AutoGlass Pro portfolio demonstration handles information, including the demo quote form.",
  title: "Privacy Policy",
  lastUpdated: "December 7, 2026",
  sections: [
    {
      id: "demonstration-status",
      title: "Demonstration status",
      paragraphs: [
        "AutoGlass Pro is a portfolio demonstration, not a real operating business. No business receives information through this website.",
      ],
    },
    {
      id: "form-information",
      title: "Information the demo form asks for",
      paragraphs: [
        "The demo quote form on the Contact page asks for the following:",
      ],
      list: [
        "Full name.",
        "Email address or phone number. At least one is needed.",
        "Service type.",
        "Service location, and a city or ZIP code if you choose Other / Not Listed.",
        "Vehicle make and model, and the vehicle year (optional).",
        "A description of the issue (optional).",
        "Preferred contact method (optional). It is shown only when you give both an email address and a phone number.",
        "A confirmation that you have read this Privacy Policy.",
      ],
    },
    {
      id: "form-handling",
      title: "How the demo form handles information",
      paragraphs: [
        "The form checks the information in your browser and on the website's server only to show a demonstration response. The form does not:",
      ],
      list: [
        "Store the information in a database, file, or other storage.",
        "Write the information to application logs.",
        "Send the information by email or forward it to another service.",
        "Send the information to a business.",
      ],
      afterList: [
        "After a successful demo request the form clears the information you entered. Do not enter real personal information.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies and analytics",
      paragraphs: ["This website does not add analytics tools or advertising cookies."],
    },
    {
      id: "hosting",
      title: "Hosting and technical data",
      paragraphs: [
        "The hosting platform that serves this website may record standard technical request data. This statement will be checked against the deployed setup.",
      ],
    },
    {
      id: "contact",
      title: "Contact",
      paragraphs: [placeholderEmail],
    },
    {
      id: "changes",
      title: "Changes to this page",
      paragraphs: ["This page changes when the website changes. The date at the top shows the last update."],
    },
  ],
  related: [
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Contact Us", href: "/contact" },
  ],
};

export const termsPage: LegalPageContent = {
  metaTitle: "Terms & Conditions | AutoGlass Pro",
  metaDescription:
    "Terms for viewing the AutoGlass Pro portfolio demonstration. No real services, offers, or bookings are provided.",
  title: "Terms & Conditions",
  lastUpdated: "December 7, 2026",
  sections: [
    {
      id: "demonstration-status",
      title: "Demonstration status",
      paragraphs: [
        "AutoGlass Pro is a portfolio demonstration, not a real operating business. The business, its contact details, and its content are fictional.",
      ],
    },
    {
      id: "use-of-site",
      title: "Use of the site",
      paragraphs: [
        "The website is provided for viewing as a portfolio project. Do not enter real personal information in any form on the site.",
      ],
    },
    {
      id: "no-services",
      title: "No real services or offers",
      paragraphs: [
        "No service is offered, sold, booked, or carried out through this website. Service and location pages are general information, not offers.",
        "Nothing on the site is a price, warranty, guarantee, or commitment. The site does not confirm availability for any vehicle or location.",
      ],
    },
    {
      id: "information",
      title: "General information",
      paragraphs: [
        "Content on the site is general information and may be incomplete. It is not professional, legal, or insurance advice. AutoGlass Pro has no insurance partnerships.",
      ],
    },
    {
      id: "content-trademarks",
      title: "Content and trademarks",
      paragraphs: [
        "The text and design were written for this project. The AutoGlass Pro name and tagline are creative project decisions. Trademark registration has not been checked.",
        "Vehicle and manufacturer names are used only to describe vehicles. Their use does not imply any affiliation or endorsement.",
      ],
    },
    {
      id: "contact",
      title: "Contact",
      paragraphs: [placeholderEmail],
    },
  ],
  related: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Contact Us", href: "/contact" },
  ],
};
