import type { ReactNode, Ref, TextareaHTMLAttributes } from "react";
import { useId } from "react";
import { cn } from "@/lib/cn";
import {
  controlClasses,
  describedBy,
  FieldLabel,
  FieldMessages,
  type FieldRequirement,
} from "./form-field";

export type TextareaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "className" | "id"> & {
  label: ReactNode;
  requirement?: FieldRequirement;
  hint?: ReactNode;
  error?: ReactNode;
  id?: string;
  className?: string;
  controlClassName?: string;
  ref?: Ref<HTMLTextAreaElement>;
};

/** Multi-line input with a persistent label, hint and error message. */
export function Textarea({
  label,
  requirement,
  hint,
  error,
  id,
  className,
  controlClassName,
  ref,
  rows = 4,
  ...rest
}: TextareaProps) {
  const generated = useId();
  const fieldId = id ?? generated;
  const hintId = `${fieldId}-hint`;
  const errorId = `${fieldId}-error`;
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <FieldLabel htmlFor={fieldId} requirement={requirement}>
        {label}
      </FieldLabel>
      <textarea
        ref={ref}
        id={fieldId}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(hint, error, hintId, errorId)}
        className={controlClasses(Boolean(error), cn("min-h-[96px] resize-y", controlClassName))}
        {...rest}
      />
      <FieldMessages hintId={hintId} hint={hint} errorId={errorId} error={error} />
    </div>
  );
}
