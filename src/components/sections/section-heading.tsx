import { cn } from "@/lib/cn";
import { AccentTitle } from "./accent-title";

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

/** Section number at the start of an eyebrow such as "03 / Why AutoGlass Pro". */
function sectionNumber(eyebrow?: string): string | undefined {
  return eyebrow?.match(/^(\d{2})\s*\//)?.[1];
}

/**
 * Eyebrow, H2 title and intro text used at the top of marketing sections (Figma "Content / Section heading").
 * When the eyebrow starts with a section number, the number is repeated as an oversized, low-contrast
 * outline behind the heading. That copy is decorative and hidden from assistive technology.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";
  const number = sectionNumber(eyebrow);
  return (
    <div className={cn("relative isolate flex flex-col gap-3", number && "pt-6 tablet:pt-10", className)}>
      {number ? (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -top-10 right-0 -z-10 font-heading text-[88px] leading-none font-extrabold tracking-tighter text-transparent select-none tablet:-top-12 tablet:text-[110px] desktop:text-[120px]",
            dark
              ? "[-webkit-text-stroke:1.5px_rgb(25_185_230/0.25)]"
              : "[-webkit-text-stroke:1.5px_rgb(6_117_150/0.14)]",
          )}
        >
          {number}
        </span>
      ) : null}
      {eyebrow ? (
        <p
          className={cn(
            "text-nav flex items-center gap-3",
            dark ? "text-text-link-inverse" : "text-text-link",
          )}
        >
          <span aria-hidden="true" className="h-0.5 w-8 bg-current" />
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-h2">
        <AccentTitle text={title} tone={tone} />
      </h2>
      {description ? (
        <p
          className={cn(
            "text-body-large",
            dark ? "text-text-inverse/85" : "text-text-secondary",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
