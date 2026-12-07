import { cn } from "@/lib/cn";

/** Text of a section heading. Content files supply it; components only present it. */
export type SectionHeadingContent = {
  eyebrow?: string;
  title: string;
  description?: string;
};

type SectionHeadingProps = SectionHeadingContent & {
  /** Use "dark" inside a dark section so the text keeps its contrast. */
  tone?: "light" | "dark";
  className?: string;
};

/** Eyebrow, H2 title and intro text used at the top of marketing sections (Figma "Content / Section heading"). */
export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {eyebrow ? (
        <p className={cn("text-nav", dark ? "text-text-link-inverse" : "text-text-link")}>
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-h2">{title}</h2>
      {description ? (
        <p
          className={cn(
            "text-body-large",
            dark ? "text-text-inverse" : "text-text-secondary",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
