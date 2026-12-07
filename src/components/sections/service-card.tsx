import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import type { Photo as PhotoData } from "@/content/media";
import { ArrowUpRightIcon } from "@/components/ui/icons";

type ServiceCardProps = {
  title: string;
  description: string;
  href: string;
  /** Visible link text. It should describe the target page. */
  linkLabel: string;
  /** Extra words for screen readers only, added after the link text, for example the service name. */
  linkContext?: string;
  /** Optional photo above the title. */
  photo?: PhotoData;
  /** Optional short label above the title, for example "01". Decorative. */
  index?: string;
  /** Heading level of the title, so the page outline stays correct. Defaults to 3. */
  headingLevel?: 2 | 3 | 4;
};

/**
 * Service card (Figma "Service / Card"): optional photo, title, short description and one link.
 * On link hover or focus the card lifts, a cyan bar grows along the top, the photo zooms in slowly
 * and the arrow turns. Movement is skipped with reduced motion.
 */
export function ServiceCard({
  title,
  description,
  href,
  linkLabel,
  linkContext,
  photo,
  index,
  headingLevel = 3,
}: ServiceCardProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <article className="group transition-emphasis relative flex w-full flex-col overflow-hidden rounded-large border border-border-subtle bg-background-card text-text-primary has-[a:focus-visible]:shadow-elevated has-[a:hover]:border-border-subtle has-[a:hover]:shadow-elevated motion-safe:has-[a:hover]:-translate-y-1.5">
      <span
        aria-hidden="true"
        className="transition-emphasis absolute inset-x-0 top-0 z-10 h-1 origin-left scale-x-0 bg-brand-primary group-has-[a:focus-visible]:scale-x-100 group-has-[a:hover]:scale-x-100"
      />
      {photo ? (
        <div className="relative">
          <Photo
            photo={photo}
            sizes="(width >= 1200px) 400px, (width >= 768px) 33vw, 100vw"
            className="aspect-[4/3]"
            imageClassName="transition-[scale] duration-[1200ms] ease-entrance motion-safe:group-has-[a:hover]:scale-110"
          />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-midnight-navy/55 to-transparent to-60%" />
          {index ? (
            <span
              aria-hidden="true"
              className="text-nav absolute bottom-4 left-5 text-text-inverse"
            >
              {index}
            </span>
          ) : null}
        </div>
      ) : null}
      <div className="flex flex-1 flex-col gap-3 p-6">
        {!photo && index ? (
          <span aria-hidden="true" className="text-nav text-text-link">
            {index}
          </span>
        ) : null}
        <Heading className="text-h4">{title}</Heading>
        <p className="text-body-small flex-1 text-text-secondary">{description}</p>
        <Link
          href={href}
          className="text-button transition-feedback -ml-2 inline-flex min-h-[44px] items-center gap-2 self-start rounded-small px-2 text-text-link hover:bg-background-secondary"
        >
          {linkLabel}
          {linkContext ? <span className="sr-only"> for {linkContext}</span> : null}
          <span className="transition-emphasis inline-flex size-7 items-center justify-center rounded-pill border border-current group-has-[a:hover]:border-brand-primary group-has-[a:hover]:bg-brand-primary group-has-[a:hover]:text-text-primary motion-safe:group-has-[a:hover]:rotate-45">
            <ArrowUpRightIcon className="size-3.5" />
          </span>
        </Link>
      </div>
    </article>
  );
}
