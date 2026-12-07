import type { ReactNode, Ref, SelectHTMLAttributes } from "react";
import { useId } from "react";
import { cn } from "@/lib/cn";
import {
  controlClasses,
  describedBy,
  FieldLabel,
  FieldMessages,
  type FieldRequirement,
} from "./form-field";
import { ChevronDownIcon } from "./icons";

export type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "className" | "id"> & {
  label: ReactNode;
  requirement?: FieldRequirement;
  hint?: ReactNode;
  error?: ReactNode;
  id?: string;
  className?: string;
  controlClassName?: string;
  ref?: Ref<HTMLSelectElement>;
  /** Pass <option> elements. The first option should be a prompt that is not a valid value. */
  children: ReactNode;
};

/** Native select with the approved control surface and a chevron. */
export function Select({
  label,
  requirement,
  hint,
  error,
  id,
  className,
  controlClassName,
  ref,
  children,
  ...rest
}: SelectProps) {
  const generated = useId();
  const fieldId = id ?? generated;
  const hintId = `${fieldId}-hint`;
  const errorId = `${fieldId}-error`;
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <FieldLabel htmlFor={fieldId} requirement={requirement}>
        {label}
      </FieldLabel>
      <div className="relative">
        <select
          ref={ref}
          id={fieldId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(hint, error, hintId, errorId)}
          className={controlClasses(
            Boolean(error),
            cn("touch-target appearance-none pr-10", controlClassName),
          )}
          {...rest}
        >
          {children}
        </select>
        <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-text-primary" />
      </div>
      <FieldMessages hintId={hintId} hint={hint} errorId={errorId} error={error} />
    </div>
  );
}
