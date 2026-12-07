/**
 * Shared quote form rules (FR-FORM-010 to FR-FORM-022, OQ-04, OQ-05, OQ-06).
 * The client form and the server route handler both call `validateQuoteForm`, so the rules
 * cannot drift. Pure functions only: nothing here stores, logs, or sends a value.
 */

import { otherLocationValue, quoteFormCopy, quoteFormLimits as limits } from "@/content/quote-form";

export type QuoteFormValues = {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  location: string;
  cityOrZip: string;
  vehicleMake: string;
  vehicleModel: string;
  vehicleYear: string;
  description: string;
  /** "", "email" or "phone". Ignored unless both contact details are valid (FR-FORM-021). */
  preferredContact: string;
  privacy: boolean;
};

export type QuoteFieldName = keyof QuoteFormValues;

/**
 * Field errors. `contact` is the shared error when neither email nor phone is given (FR-FORM-040).
 * It is shown once and attached to both fields.
 */
export type QuoteFormErrors = Partial<Record<QuoteFieldName | "contact", string>>;

/** Allowed values of the two dropdowns, from the content model. */
export type QuoteFormOptions = {
  services: ReadonlyArray<string>;
  locations: ReadonlyArray<string>;
};

export const emptyQuoteFormValues: QuoteFormValues = {
  fullName: "",
  email: "",
  phone: "",
  service: "",
  location: "",
  cityOrZip: "",
  vehicleMake: "",
  vehicleModel: "",
  vehicleYear: "",
  description: "",
  preferredContact: "",
  privacy: false,
};

/** Visual and focus order of the fields. Used to focus the first invalid field (FR-FORM-031). */
export const quoteFieldOrder: ReadonlyArray<QuoteFieldName> = [
  "fullName",
  "email",
  "phone",
  "service",
  "location",
  "cityOrZip",
  "vehicleMake",
  "vehicleModel",
  "vehicleYear",
  "description",
  "preferredContact",
  "privacy",
];

/** Allowed Preferred Contact Method values. No option is preselected. */
export const preferredContactValues: ReadonlyArray<string> = ["", "email", "phone"];

/** Ordinary email shape: one "@", no spaces, a dot in the domain. Not a strict RFC check. */
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Digits with an optional leading "+", and only spaces, parentheses, hyphens and periods between. */
const phonePattern = /^\+?[\d\s().-]+$/;

export function isValidEmail(raw: string): boolean {
  const value = raw.trim();
  return value.length > 0 && value.length <= limits.emailMax && emailPattern.test(value);
}

/**
 * A phone is valid when it uses only the allowed characters and has 7 to 15 digits.
 * Formatting characters are removed only to count digits; any other character makes it invalid.
 */
export function isValidPhone(raw: string): boolean {
  const value = raw.trim();
  if (!phonePattern.test(value)) return false;
  const digits = value.replace(/\D/g, "").length;
  return digits >= limits.phoneDigitsMin && digits <= limits.phoneDigitsMax;
}

/** Preferred Contact Method is shown and used only when both contact details are valid. */
export function showsPreferredContact(values: Pick<QuoteFormValues, "email" | "phone">): boolean {
  return isValidEmail(values.email) && isValidPhone(values.phone);
}

/** City or ZIP is shown and required only with "Other / Not Listed" (FR-FORM-016). */
export function showsCityOrZip(values: Pick<QuoteFormValues, "location">): boolean {
  return values.location === otherLocationValue;
}

export function latestVehicleYear(now: Date = new Date()): number {
  return now.getFullYear() + limits.yearAheadMax;
}

/** Applies every rule to trimmed values. Returns an empty object when the form is valid. */
export function validateQuoteForm(
  values: QuoteFormValues,
  options: QuoteFormOptions,
  now: Date = new Date(),
): QuoteFormErrors {
  const messages = quoteFormCopy.messages;
  const errors: QuoteFormErrors = {};

  const fullName = values.fullName.trim();
  if (fullName.length < limits.fullNameMin) errors.fullName = messages.fullNameEmpty;
  else if (fullName.length > limits.fullNameMax) errors.fullName = messages.fullNameTooLong;

  // OQ-06: at least one valid contact detail, and every filled detail must be valid.
  const email = values.email.trim();
  const phone = values.phone.trim();
  if (email.length === 0 && phone.length === 0) {
    errors.contact = messages.contactMissing;
  } else {
    if (email.length > limits.emailMax) errors.email = messages.emailTooLong;
    else if (email.length > 0 && !isValidEmail(email)) errors.email = messages.emailInvalid;
    if (phone.length > 0 && !isValidPhone(phone)) errors.phone = messages.phoneInvalid;
  }

  if (!options.services.includes(values.service)) errors.service = messages.serviceMissing;

  const locationValues = [...options.locations, otherLocationValue];
  if (!locationValues.includes(values.location)) errors.location = messages.locationMissing;

  if (showsCityOrZip(values)) {
    const cityOrZip = values.cityOrZip.trim();
    if (cityOrZip.length < limits.cityOrZipMin || cityOrZip.length > limits.cityOrZipMax) {
      errors.cityOrZip = messages.cityOrZipInvalid;
    }
  }

  const make = values.vehicleMake.trim();
  if (make.length === 0) errors.vehicleMake = messages.vehicleMakeEmpty;
  else if (make.length > limits.vehicleTextMax) errors.vehicleMake = messages.vehicleMakeTooLong;

  const model = values.vehicleModel.trim();
  if (model.length === 0) errors.vehicleModel = messages.vehicleModelEmpty;
  else if (model.length > limits.vehicleTextMax) errors.vehicleModel = messages.vehicleModelTooLong;

  const year = values.vehicleYear.trim();
  if (year.length > 0) {
    const maxYear = latestVehicleYear(now);
    const number = Number(year);
    if (!/^\d{4}$/.test(year) || number < limits.yearMin || number > maxYear) {
      errors.vehicleYear = messages.vehicleYearInvalid(maxYear);
    }
  }

  if (values.description.trim().length > limits.descriptionMax) {
    errors.description = messages.descriptionTooLong;
  }

  if (!values.privacy) errors.privacy = messages.privacyMissing;

  return errors;
}

/** Number of distinct problems, for the error summary (FR-FORM-082). */
export function countQuoteErrors(errors: QuoteFormErrors): number {
  return Object.values(errors).filter(Boolean).length;
}
