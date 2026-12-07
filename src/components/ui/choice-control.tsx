import type { InputHTMLAttributes, ReactNode, Ref } from "react";
import { useId } from "react";
import { cn } from "@/lib/cn";
import { describedBy, FieldMessages } from "./form-field";
import { CheckIcon } from "./icons";

export type ChoiceControlProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "className" | "id" | "type"
> & {
  type?: "checkbox" | "radio";
  /** Label content. May contain a link, for example to the Privacy Policy. */
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  id?: string;
  className?: string;
  ref?: Ref<HTMLInputElement>;
};

/** Checkbox or radio with a visible label and a 44 px minimum touch target. */
export function ChoiceControl({
  type = "checkbox",
  label,
  hint,
  error,
  id,
  className,
  ref,
  ...rest
}: ChoiceControlProps) {
  const generated = useId();
  const fieldId = id ?? generated;
  const hintId = `${fieldId}-hint`;
  const errorId = `${fieldId}-error`;
  const isRadio = type === "radio";
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <div className="touch-target flex items-center gap-2">
        <span className="relative inline-flex size-5 shrink-0">
          <input
            ref={ref}
            id={fieldId}
            type={type}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy(hint, error, hintId, errorId)}
            className={cn(
              "peer transition-feedback size-5 shrink-0 appearance-none bg-background-card",
              isRadio ? "rounded-pill" : "rounded-small",
              error ? "border-2 border-feedback-error" : "border border-border-default",
              "checked:border-brand-secondary checked:bg-brand-secondary",
              "disabled:cursor-not-allowed disabled:border-border-subtle disabled:bg-background-muted",
            )}
            {...rest}
          />
          {isRadio ? (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[6px] hidden rounded-pill bg-text-inverse peer-checked:block"
            />
          ) : (
            <CheckIcon className="pointer-events-none absolute inset-0 hidden size-5 text-text-inverse peer-checked:block" />
          )}
        </span>
        <label htmlFor={fieldId} className="text-label text-text-primary">
          {label}
        </label>
      </div>
      <FieldMessages hintId={hintId} hint={hint} errorId={errorId} error={error} />
    </div>
  );
}
