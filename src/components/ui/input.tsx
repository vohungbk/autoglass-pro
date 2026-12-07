import type { InputHTMLAttributes, ReactNode, Ref } from "react";
import { useId } from "react";
import { cn } from "@/lib/cn";
import {
  controlClasses,
  describedBy,
  FieldLabel,
  FieldMessages,
  type FieldRequirement,
} from "./form-field";

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "id"> & {
  label: ReactNode;
  requirement?: FieldRequirement;
  hint?: ReactNode;
  /** Error text. A non-empty value marks the field invalid. */
  error?: ReactNode;
  /** Marks the field invalid for an error shown elsewhere, for example one shared by two fields. */
  invalid?: boolean;
  /** Id of extra text that describes the field, added to aria-describedby. */
  describedById?: string;
  id?: string;
  className?: string;
  /** Class names for the control itself. */
  controlClassName?: string;
  ref?: Ref<HTMLInputElement>;
};

/** Text-like input with a persistent label, hint and error message. */
export function Input({
  label,
  requirement,
  hint,
  error,
  invalid = false,
  describedById,
  id,
  className,
  controlClassName,
  ref,
  type = "text",
  ...rest
}: InputProps) {
  const generated = useId();
  const fieldId = id ?? generated;
  const hintId = `${fieldId}-hint`;
  const errorId = `${fieldId}-error`;
  const isInvalid = Boolean(error) || invalid;
  const ariaDescribedBy =
    [describedBy(hint, error, hintId, errorId), describedById].filter(Boolean).join(" ") ||
    undefined;
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <FieldLabel htmlFor={fieldId} requirement={requirement}>
        {label}
      </FieldLabel>
      <input
        ref={ref}
        id={fieldId}
        type={type}
        aria-invalid={isInvalid || undefined}
        aria-describedby={ariaDescribedBy}
        className={controlClasses(isInvalid, cn("touch-target", controlClassName))}
        {...rest}
      />
      <FieldMessages hintId={hintId} hint={hint} errorId={errorId} error={error} />
    </div>
  );
}
