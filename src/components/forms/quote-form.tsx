"use client";

import Link from "next/link";
import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { InfoNote } from "@/components/sections/info-note";
import { Button } from "@/components/ui/button";
import { ChoiceControl } from "@/components/ui/choice-control";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { quoteFormCopy as copy, quoteFormLimits as limits } from "@/content/quote-form";
import {
  countQuoteErrors,
  emptyQuoteFormValues,
  quoteFieldOrder,
  type QuoteFieldName,
  type QuoteFormErrors,
  type QuoteFormOptions,
  type QuoteFormValues,
  showsCityOrZip,
  showsPreferredContact,
  validateQuoteForm,
} from "@/lib/quote-form";

type SelectOption = { value: string; label: string };

type QuoteFormProps = {
  serviceOptions: ReadonlyArray<SelectOption>;
  locationOptions: ReadonlyArray<SelectOption>;
  /** Allowed values, the same lists the server checks against. */
  options: QuoteFormOptions;
};

type Status = "idle" | "submitting" | "success" | "error";

const endpoint = "/api/quote";
const contactErrorId = "quote-contact-error";
const fieldId = (name: QuoteFieldName) => `quote-${name}`;

/** Element that receives focus for a field. The radio group focuses its first option. */
function focusTargetId(name: QuoteFieldName | "contact") {
  if (name === "contact") return fieldId("email");
  if (name === "preferredContact") return `${fieldId("preferredContact")}-email`;
  return fieldId(name);
}

/** Error keys in field order, with the shared contact error at the email position. */
function orderedErrorKeys(errors: QuoteFormErrors): Array<QuoteFieldName | "contact"> {
  const keys: Array<QuoteFieldName | "contact"> = [];
  for (const name of quoteFieldOrder) {
    if (name === "email" && errors.contact) keys.push("contact");
    if (errors[name]) keys.push(name);
  }
  return keys;
}

/** Keeps only known keys with text values from a server response. */
function sanitizeErrors(raw: unknown): QuoteFormErrors {
  const errors: QuoteFormErrors = {};
  if (typeof raw !== "object" || raw === null) return errors;
  for (const key of [...quoteFieldOrder, "contact" as const]) {
    const value = (raw as Record<string, unknown>)[key];
    if (typeof value === "string" && value.length > 0) errors[key] = value;
  }
  return errors;
}

function summaryLabel(key: QuoteFieldName | "contact"): string {
  if (key === "contact") return copy.summaryLabels.contact;
  if (key === "privacy") return copy.summaryLabels.privacy;
  return copy.labels[key];
}

/**
 * Demo quote form (Roadmap Phase 10, FR-FORM). Five states: default, validation error, loading,
 * success, and submission error. Values live only in component state: nothing is written to
 * browser storage, and the values are cleared after success. The server route only validates.
 */
export function QuoteForm({ serviceOptions, locationOptions, options }: QuoteFormProps) {
  const [values, setValues] = useState<QuoteFormValues>(emptyQuoteFormValues);
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [showSummary, setShowSummary] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [focusRequest, setFocusRequest] = useState<{ id: string; nonce: number } | null>(null);
  const changed = useRef(new Set<QuoteFieldName>());
  const inFlight = useRef(false);

  // Moves focus after the state that renders the target has been committed.
  useEffect(() => {
    if (!focusRequest) return;
    document.getElementById(focusRequest.id)?.focus();
  }, [focusRequest]);

  const requestFocus = (id: string) => setFocusRequest({ id, nonce: Date.now() });

  const showCity = showsCityOrZip(values);
  const showPreferred = showsPreferredContact(values);
  const submitting = status === "submitting";

  /** Re-checks one field against the whole form, so cross-field rules stay correct. */
  function revalidate(next: QuoteFormValues, names: ReadonlyArray<QuoteFieldName | "contact">) {
    const full = validateQuoteForm(next, options);
    setErrors((current) => {
      const updated = { ...current };
      for (const name of names) {
        if (full[name]) updated[name] = full[name];
        else delete updated[name];
      }
      return updated;
    });
  }

  function update<K extends QuoteFieldName>(name: K, value: QuoteFormValues[K]) {
    const next = { ...values, [name]: value };
    setValues(next);
    changed.current.add(name);
    // After an error shows, the field is re-checked while the visitor types (FR-FORM-030).
    const names: Array<QuoteFieldName | "contact"> = [];
    if (errors[name]) names.push(name);
    // A hidden City or ZIP field keeps no error (FR-FORM-016).
    if (name === "location" && errors.cityOrZip) names.push("cityOrZip");
    if ((name === "email" || name === "phone") && (errors.contact || errors.email || errors.phone)) {
      names.push("email", "phone", "contact");
    }
    if (names.length > 0) revalidate(next, names);
  }

  /** Validates a field when the visitor leaves it after typing (FR-FORM-030). */
  function handleBlur(name: QuoteFieldName) {
    if (!changed.current.has(name)) return;
    revalidate(values, [name]);
  }

  /** Values sent to the server. Hidden fields are not submitted (FR-FORM-016, FR-FORM-021). */
  function payload(): QuoteFormValues {
    return {
      ...values,
      cityOrZip: showCity ? values.cityOrZip : "",
      preferredContact: showPreferred ? values.preferredContact : "",
    };
  }

  function showErrors(next: QuoteFormErrors) {
    setErrors(next);
    setShowSummary(true);
    const first = orderedErrorKeys(next)[0];
    if (first) requestFocus(focusTargetId(first));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Blocks a second submission while one is processing (FR-FORM-051).
    if (inFlight.current) return;

    const data = payload();
    const clientErrors = validateQuoteForm(data, options);
    if (countQuoteErrors(clientErrors) > 0) {
      setStatus("idle");
      showErrors(clientErrors);
      return;
    }

    inFlight.current = true;
    setStatus("submitting");
    setErrors({});
    setShowSummary(false);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        cache: "no-store",
      });
      const body: unknown = await response.json().catch(() => null);
      const result = (body ?? {}) as { ok?: unknown; errors?: unknown };
      if (response.ok && result.ok === true) {
        setValues(emptyQuoteFormValues);
        changed.current.clear();
        setStatus("success");
        requestFocus("quote-success");
        return;
      }
      const serverErrors = response.status === 422 ? sanitizeErrors(result.errors) : {};
      if (countQuoteErrors(serverErrors) > 0) {
        setStatus("idle");
        showErrors(serverErrors);
        return;
      }
      setStatus("error");
      requestFocus("quote-submission-error");
    } catch {
      setStatus("error");
      requestFocus("quote-submission-error");
    } finally {
      inFlight.current = false;
    }
  }

  function startNewRequest() {
    setValues(emptyQuoteFormValues);
    setErrors({});
    setShowSummary(false);
    changed.current.clear();
    setStatus("idle");
    requestFocus(fieldId("fullName"));
  }

  if (status === "success") {
    return (
      <div
        id="quote-success"
        tabIndex={-1}
        role="status"
        aria-labelledby="quote-success-title"
        className="flex flex-col gap-4 rounded-medium border border-feedback-success bg-feedback-success-background p-6 outline-none focus-visible:outline-solid focus-visible:outline-[length:var(--focus-ring-width)] focus-visible:outline-offset-[var(--focus-ring-offset)] focus-visible:outline-border-focus"
      >
        <h3 id="quote-success-title" className="text-h4 text-text-primary">
          {copy.success.title}
        </h3>
        <p className="text-body text-text-primary">{copy.success.message}</p>
        <div>
          <Button variant="outline" onClick={startNewRequest}>
            {copy.success.reset}
          </Button>
        </div>
      </div>
    );
  }

  const errorKeys = orderedErrorKeys(errors);
  const summaryVisible = showSummary && errorKeys.length > 0;
  const contactInvalid = Boolean(errors.contact);

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-busy={submitting || undefined}
      aria-describedby="quote-required-explanation"
      className="flex flex-col gap-6"
    >
      <InfoNote title={copy.notice.title}>{copy.notice.text}</InfoNote>
      <p id="quote-required-explanation" className="text-body-small text-text-secondary">
        {copy.requiredExplanation}
      </p>

      {status === "error" ? (
        <div
          id="quote-submission-error"
          tabIndex={-1}
          role="alert"
          className="text-body rounded-medium border-2 border-feedback-error bg-feedback-error-background p-4 text-feedback-error outline-none focus-visible:outline-solid focus-visible:outline-[length:var(--focus-ring-width)] focus-visible:outline-offset-[var(--focus-ring-offset)] focus-visible:outline-border-focus"
        >
          {copy.submissionError}
        </div>
      ) : null}

      {summaryVisible ? (
        <div
          role="alert"
          className="flex flex-col gap-2 rounded-medium border-2 border-feedback-error bg-feedback-error-background p-4"
        >
          <p className="text-label text-feedback-error">{copy.errorSummary.title(errorKeys.length)}</p>
          <p className="text-body-small text-text-primary">{copy.errorSummary.intro}</p>
          <ul className="flex flex-col">
            {errorKeys.map((key) => (
              <li key={key}>
                <a
                  href={`#${focusTargetId(key)}`}
                  onClick={(event) => {
                    event.preventDefault();
                    document.getElementById(focusTargetId(key))?.focus();
                  }}
                  className="text-body-small inline-flex min-h-[44px] items-center rounded-small text-feedback-error underline underline-offset-4"
                >
                  {summaryLabel(key)}: {errors[key]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {submitting ? (
        <p className="text-body-small rounded-medium border border-feedback-information bg-feedback-information-background p-4 text-feedback-information">
          {copy.loadingStatus}
        </p>
      ) : null}

      {/* Disabled while processing, so values cannot change (FR-FORM-050). */}
      <fieldset disabled={submitting} className="m-0 grid min-w-0 gap-6 border-0 p-0 tablet:grid-cols-2">
        <Input
          id={fieldId("fullName")}
          name="fullName"
          required
          label={copy.labels.fullName}
          requirement="required"
          autoComplete="name"
          value={values.fullName}
          error={errors.fullName}
          onChange={(event) => update("fullName", event.target.value)}
          onBlur={() => handleBlur("fullName")}
          className="tablet:col-span-2"
        />

        <Input
          id={fieldId("email")}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          label={copy.labels.email}
          requirement={copy.contactRequirement}
          value={values.email}
          error={errors.email}
          invalid={contactInvalid}
          describedById={contactInvalid ? contactErrorId : undefined}
          onChange={(event) => update("email", event.target.value)}
          onBlur={() => handleBlur("email")}
        />
        <Input
          id={fieldId("phone")}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          label={copy.labels.phone}
          requirement={copy.contactRequirement}
          hint={copy.hints.phone}
          value={values.phone}
          error={errors.phone}
          invalid={contactInvalid}
          describedById={contactInvalid ? contactErrorId : undefined}
          onChange={(event) => update("phone", event.target.value)}
          onBlur={() => handleBlur("phone")}
        />
        {contactInvalid ? (
          <p id={contactErrorId} className="text-error text-feedback-error tablet:col-span-2">
            {errors.contact}
          </p>
        ) : null}

        <Select
          id={fieldId("service")}
          name="service"
          required
          label={copy.labels.service}
          requirement="required"
          value={values.service}
          error={errors.service}
          onChange={(event) => update("service", event.target.value)}
          onBlur={() => handleBlur("service")}
        >
          <option value="">{copy.placeholders.service}</option>
          {serviceOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
        <Select
          id={fieldId("location")}
          name="location"
          required
          label={copy.labels.location}
          requirement="required"
          value={values.location}
          error={errors.location}
          onChange={(event) => update("location", event.target.value)}
          onBlur={() => handleBlur("location")}
        >
          <option value="">{copy.placeholders.location}</option>
          {locationOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>

        {/* Rendered only with "Other / Not Listed", so it is never a hidden focusable control. */}
        {showCity ? (
          <Input
            id={fieldId("cityOrZip")}
            name="cityOrZip"
          required
            label={copy.labels.cityOrZip}
            requirement="required"
            autoComplete="off"
            value={values.cityOrZip}
            error={errors.cityOrZip}
            onChange={(event) => update("cityOrZip", event.target.value)}
            onBlur={() => handleBlur("cityOrZip")}
            className="tablet:col-span-2"
          />
        ) : null}

        <Input
          id={fieldId("vehicleMake")}
          name="vehicleMake"
          required
          label={copy.labels.vehicleMake}
          requirement="required"
          autoComplete="off"
          value={values.vehicleMake}
          error={errors.vehicleMake}
          onChange={(event) => update("vehicleMake", event.target.value)}
          onBlur={() => handleBlur("vehicleMake")}
        />
        <Input
          id={fieldId("vehicleModel")}
          name="vehicleModel"
          required
          label={copy.labels.vehicleModel}
          requirement="required"
          autoComplete="off"
          value={values.vehicleModel}
          error={errors.vehicleModel}
          onChange={(event) => update("vehicleModel", event.target.value)}
          onBlur={() => handleBlur("vehicleModel")}
        />
        <Input
          id={fieldId("vehicleYear")}
          name="vehicleYear"
          inputMode="numeric"
          autoComplete="off"
          label={copy.labels.vehicleYear}
          requirement="optional"
          hint={copy.hints.vehicleYear}
          value={values.vehicleYear}
          error={errors.vehicleYear}
          onChange={(event) => update("vehicleYear", event.target.value)}
          onBlur={() => handleBlur("vehicleYear")}
        />

        <Textarea
          id={fieldId("description")}
          name="description"
          label={copy.labels.description}
          requirement="optional"
          autoComplete="off"
          maxLength={limits.descriptionMax}
          hint={
            <>
              {values.description.length.toLocaleString("en-US")} /{" "}
              {limits.descriptionMax.toLocaleString("en-US")}
              <span className="sr-only"> {copy.counterSuffix}</span>
            </>
          }
          value={values.description}
          error={errors.description}
          onChange={(event) => update("description", event.target.value)}
          onBlur={() => handleBlur("description")}
          className="tablet:col-span-2"
        />

        {/* Shown only when both contact details are valid. No option is preselected. */}
        {showPreferred ? (
          <fieldset
            aria-describedby="quote-preferredContact-hint"
            className="m-0 flex min-w-0 flex-col gap-2 border-0 p-0 tablet:col-span-2"
          >
            <legend className="text-label mb-2 flex items-baseline gap-2 p-0 text-text-primary">
              <span>{copy.labels.preferredContact}</span>
              <span className="text-body-small text-text-secondary">(optional)</span>
            </legend>
            <p id="quote-preferredContact-hint" className="text-helper text-text-secondary">
              {copy.hints.preferredContact}
            </p>
            <div className="flex flex-wrap gap-x-6">
              {copy.preferredContactOptions.map((option) => (
                <ChoiceControl
                  key={option.value}
                  type="radio"
                  id={`${fieldId("preferredContact")}-${option.value}`}
                  name="preferredContact"
                  value={option.value}
                  label={option.label}
                  checked={values.preferredContact === option.value}
                  onChange={() => update("preferredContact", option.value)}
                />
              ))}
            </div>
          </fieldset>
        ) : null}

        <ChoiceControl
          id={fieldId("privacy")}
          name="privacy"
          required
          checked={values.privacy}
          error={errors.privacy}
          onChange={(event) => update("privacy", event.target.checked)}
          className="tablet:col-span-2"
          label={
            <>
              {copy.privacy.before}
              <Link
                href={copy.privacy.linkHref}
                // The inline link keeps the text layout; the pseudo-element gives a 44 px tall target.
                className="relative text-text-link underline underline-offset-4 before:absolute before:inset-x-0 before:top-1/2 before:h-[44px] before:-translate-y-1/2 before:content-['']"
              >
                {copy.privacy.linkLabel}
              </Link>
              {copy.privacy.after}{" "}
              <span className="text-body-small text-text-secondary">{copy.privacy.requirement}</span>
            </>
          }
        />
      </fieldset>

      <div>
        <Button
          type="submit"
          loading={submitting}
          loadingLabel={copy.submitting}
          className="w-full tablet:w-auto"
        >
          {copy.submit}
        </Button>
      </div>
    </form>
  );
}
