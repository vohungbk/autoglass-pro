import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/** Approved Modern Sunrise artwork (Figma "Final Logo & Favicon Assets"). The artboard keeps its clear space. */
const LOGO_WIDTH = 535;
const LOGO_HEIGHT = 102;

const sources = {
  /** "03 / On dark backgrounds": white mark and wordmark, cyan sunrise and "Pro". */
  dark: "/images/brand/autoglass-pro-logo-dark.svg",
  /** "02 / On light backgrounds": navy mark and wordmark. */
  light: "/images/brand/autoglass-pro-logo-light.svg",
} as const;

type LogoProps = {
  /** Background the logo sits on. */
  surface?: keyof typeof sources;
  /** Set the size with a height class, for example `h-9`. The width follows the artwork ratio. */
  className?: string;
  /**
   * Loads the image at once instead of lazily. Use it where the logo is in the first screen
   * (the header), so it does not wait for the lazy loading check. The footer logo stays lazy.
   */
  eager?: boolean;
};

/** Logo linking to Home (FR-GLOBAL-002). The image alt is the accessible name "AutoGlass Pro". */
export function Logo({ surface = "dark", className, eager = false }: LogoProps) {
  return (
    <Link href="/" className="inline-flex min-h-[44px] shrink-0 items-center rounded-small">
      <Image
        src={sources[surface]}
        alt={site.name}
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        loading={eager ? "eager" : "lazy"}
        className={cn("w-auto", className)}
      />
    </Link>
  );
}
