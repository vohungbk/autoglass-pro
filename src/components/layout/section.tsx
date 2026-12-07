import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type SectionTone = "main" | "secondary" | "dark";

const tones: Record<SectionTone, string> = {
  main: "bg-background-main text-text-primary",
  secondary: "bg-background-secondary text-text-primary",
  dark: "bg-background-dark text-text-inverse",
};

type SectionProps = HTMLAttributes<HTMLElement> & {
  /** Surface of the section. Dark sections also switch the focus ring color. */
  tone?: SectionTone;
};

/** Full-width band with the approved vertical section spacing. */
export function Section({ tone = "main", className, ...rest }: SectionProps) {
  return (
    <section
      data-surface={tone === "dark" ? "dark" : undefined}
      className={cn("section-spacing", tones[tone], className)}
      {...rest}
    />
  );
}
