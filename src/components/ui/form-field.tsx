import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type FieldRequirement = "required" | "optional" | string | false;

type FieldMessagesProps = {
  hintId?: string;
  hint?: ReactNode;
  errorId?: string;
  error?: ReactNode;
};

/** Builds the aria-describedby value from the ids that are actually rendered. */
export function describedBy(hint: ReactNode, error: ReactNode, hintId: string, errorId: string) {
  const ids = [hint ? hintId : null, error ? errorId : null].filter(Boolean);
  return ids.length > 0 ? ids.join(" ") : undefined;
}

type FieldLabelProps = {
  htmlFor: string;
  children: ReactNode;
  /** "required" and "optional" render "(required)" and "(optional)". Any other string is shown as given. */
  requirement?: FieldRequirement;
};

/** Persistent visible label with optional requirement text. Requirement is never conveyed by color alone. */
export function FieldLabel({ htmlFor, children, requirement = false }: FieldLabelProps) {
  const text = requirement ? `(${requirement})` : null;
  return (
    <label htmlFor={htmlFor} className="text-label flex items-baseline gap-2 text-text-primary">
      <span>{children}</span>
      {text ? <span className="text-body-small text-text-secondary">{text}</span> : null}
    </label>
  );
}

/** Hint and error text under a control. Errors use the approved error style. */
export function FieldMessages({ hintId, hint, errorId, error }: FieldMessagesProps) {
  return (
    <>
      {hint ? (
        <p id={hintId} className="text-helper text-text-secondary">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="text-error text-feedback-error">
          {error}
        </p>
      ) : null}
    </>
  );
}

/** Classes shared by input, select and textarea surfaces. */
export function controlClasses(invalid: boolean, extra?: string) {
  return cn(
    "text-input transition-feedback w-full rounded-small bg-background-card px-3 py-2 text-text-primary",
    "placeholder:text-text-secondary",
    "disabled:cursor-not-allowed disabled:border-border-subtle disabled:bg-background-muted disabled:text-text-disabled",
    invalid ? "border-2 border-feedback-error" : "border border-border-default",
    extra,
  );
}
