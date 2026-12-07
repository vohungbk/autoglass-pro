import Link from "next/link";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/** Text wordmark linking to Home. Used until a logo is approved (OQ-10). Pass the type size in `className`. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex min-h-[44px] min-w-0 items-center rounded-small font-heading font-extrabold text-text-inverse",
        className,
      )}
    >
      {site.name}
    </Link>
  );
}
