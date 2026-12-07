/**
 * Demo quote form copy (Roadmap Phase 10, FR-FORM-001 to FR-FORM-085).
 * Field rules follow the user's decisions on OQ-04, OQ-05 and OQ-06 (2026-12-07).
 * Messages follow the FRD Section 9.3 table, adjusted to the approved limits.
 * Review status: draft, except the success sentence, which is approved wording (FR-FORM-052).
 */

export const quoteFormLimits = {
  fullNameMin: 2,
  fullNameMax: 100,
  emailMax: 254,
  phoneDigitsMin: 7,
  phoneDigitsMax: 15,
  cityOrZipMin: 2,
  cityOrZipMax: 100,
  vehicleTextMax: 60,
  yearMin: 1900,
  /** The latest accepted year is the current year plus this value. */
  yearAheadMax: 2,
  descriptionMax: 1000,
} as const;

/** Value of the "Other / Not Listed" location option. */
export const otherLocationValue = "other";

export const quoteFormCopy = {
  /** Shown before the first field (FR-FORM-002). Form-specific; the shared demoNotice is unchanged. */
  notice: {
    title: "Portfolio demonstration form",
    text: "Do not enter real personal information. Nothing you enter is sent to a business or stored.",
  },
  /** Explains the requirement marking once near the top (FR-FORM-036). */
  requiredExplanation:
    "Fields marked (required) must be filled in. Give at least one contact detail: an email address or a phone number. Other fields are optional.",
  labels: {
    fullName: "Full name",
    email: "Email",
    phone: "Phone",
    service: "Service type",
    location: "Service location",
    cityOrZip: "City or ZIP code",
    vehicleMake: "Vehicle make",
    vehicleModel: "Vehicle model",
    vehicleYear: "Vehicle year",
    description: "Issue description",
    preferredContact: "Preferred contact method",
  },
  /** Names used in the error summary where no single field label fits. */
  summaryLabels: {
    contact: "Email or phone",
    privacy: "Privacy acknowledgment",
  },
  /** Requirement text next to the email and phone labels. */
  contactRequirement: "email or phone required",
  hints: {
    phone: "7 to 15 digits. You can use +, spaces, parentheses, hyphens, and periods.",
    vehicleYear: "4 digits, for example 2021.",
    preferredContact: "Shown because you gave both an email address and a phone number.",
  },
  /** Screen reader text after the description counter, for example "12 / 1,000" + this. */
  counterSuffix: "characters used",
  placeholders: {
    service: "Select a service",
    location: "Select a service location",
  },
  otherLocationLabel: "Other / Not Listed",
  preferredContactOptions: [
    { value: "email", label: "Email" },
    { value: "phone", label: "Phone" },
  ],
  privacy: {
    before: "I have read the ",
    linkLabel: "Privacy Policy",
    linkHref: "/privacy-policy",
    after: " and understand this is a portfolio demonstration.",
    requirement: "(required)",
  },
  submit: "Submit demo request",
  submitting: "Submitting…",
  /** Visible while the request is processing (Figma "Demo processing status"). */
  loadingStatus: "Checking your demo request. Nothing is sent to a business.",
  errorSummary: {
    title: (count: number) =>
      count === 1 ? "There is 1 error in the form." : `There are ${count} errors in the form.`,
    intro: "Fix the following:",
  },
  success: {
    title: "Demo request complete",
    /** Approved wording (FR-FORM-052). Do not change. */
    message:
      "This is a portfolio demonstration. Your information has not been sent to a business or stored.",
    reset: "Start a new demo request",
  },
  /** Approved wording (FR-FORM-056). */
  submissionError:
    "Something went wrong. Your information has not been sent anywhere. Please try again.",
  messages: {
    fullNameEmpty: "Enter your full name.",
    fullNameTooLong: "Keep your full name to 100 characters or fewer.",
    emailInvalid: "Enter a valid email address, like name@example.com.",
    emailTooLong: "Keep your email address to 254 characters or fewer.",
    phoneInvalid: "Enter a valid phone number with 7 to 15 digits, like 202-555-0100.",
    contactMissing: "Enter an email address or a phone number.",
    serviceMissing: "Select a service.",
    locationMissing: "Select a service location.",
    cityOrZipInvalid: "Enter a city or ZIP code of 2 to 100 characters.",
    vehicleMakeEmpty: "Enter your vehicle make.",
    vehicleMakeTooLong: "Keep the vehicle make to 60 characters or fewer.",
    vehicleModelEmpty: "Enter your vehicle model.",
    vehicleModelTooLong: "Keep the vehicle model to 60 characters or fewer.",
    vehicleYearInvalid: (maxYear: number) => `Enter a 4-digit year from 1900 to ${maxYear}.`,
    descriptionTooLong: "Keep your description to 1,000 characters or fewer.",
    privacyMissing: "Confirm that you have read the Privacy Policy.",
  },
} as const;
