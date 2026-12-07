import { cn } from "@/lib/cn";

/**
 * Renders a heading text with its last words in the italic serif accent style.
 * Titles of three or more words get two accent words, shorter titles one. The text itself is not
 * changed, so screen readers and search engines read the same heading.
 */
export function AccentTitle({
  text,
  tone = "light",
}: {
  text: string;
  /** "dark" uses the bright cyan for navy surfaces. */
  tone?: "light" | "dark";
}) {
  const words = text.trim().split(/\s+/);
  if (words.length < 2) return <>{text}</>;
  const count = words.length >= 3 ? 2 : 1;
  const lead = words.slice(0, -count).join(" ");
  const accent = words.slice(-count).join(" ");
  return (
    <>
      {lead}{" "}
      <AccentWords tone={tone}>{accent}</AccentWords>
    </>
  );
}

/** Italic serif words in the accent color, slightly larger to match the sans cap height. */
export function AccentWords({
  children,
  tone = "light",
  className,
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "font-accent text-[1.12em] font-normal tracking-normal italic",
        tone === "dark" ? "text-brand-primary" : "text-text-link",
        className,
      )}
    >
      {children}
    </span>
  );
}
