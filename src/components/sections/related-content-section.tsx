import type { ReactNode } from "react";
import Link from "next/link";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { Container } from "@/components/layout/container";
import { Section, type SectionTone } from "@/components/layout/section";
import { ArrowUpRightIcon, MapPinIcon } from "@/components/ui/icons";
import { SectionHeading, type SectionHeadingContent } from "./section-heading";

export type RelatedContentItem = {
  title: string;
  href: string;
  /** Optional short line under the title, for example the region of a location. */
  meta?: string;
  /** Short text under the title that says what the link opens. */
  linkLabel: string;
};

type RelatedContentSectionProps = {
  heading: SectionHeadingContent;
  /** Only links approved in the content data. A link never implies availability. */
  items: ReadonlyArray<RelatedContentItem>;
  /** Optional action below the links, for example a link to the overview page. */
  action?: ReactNode;
  tone?: Exclude<SectionTone, "dark">;
  /** Shows a map pin on each card, for location links. */
  pin?: boolean;
};

/**
 * Grid of link cards to related pages (Figma "Service / Related services", "Location / Card").
 * Not rendered at all when there are no items, so no empty heading appears (FR-GLOBAL-048).
 */
export function RelatedContentSection({
  heading,
  items,
  action,
  tone = "main",
  pin = false,
}: RelatedContentSectionProps) {
  if (items.length === 0) return null;
  return (
    <Section tone={tone}>
      <Container>
        <div className="flex flex-col gap-10">
          <Reveal>
            <SectionHeading {...heading} className="max-w-[680px]" />
          </Reveal>
          <StaggerContainer as="ul" className="grid gap-4 tablet:grid-cols-2 desktop:grid-cols-4">
            {items.map((item, index) => (
              <li key={item.href} className="flex">
                <Link
                  href={item.href}
                  className="group transition-emphasis relative isolate flex min-h-[148px] w-full flex-col justify-between gap-6 overflow-hidden rounded-large border border-border-subtle bg-background-card p-5 text-text-primary hover:border-midnight-navy hover:text-text-inverse hover:shadow-elevated motion-safe:hover:-translate-y-1"
                >
                  {/* Navy fill that rises from the bottom on hover. */}
                  <span
                    aria-hidden="true"
                    className="transition-emphasis absolute inset-0 -z-10 origin-bottom scale-y-0 bg-background-dark group-hover:scale-y-100"
                  />
                  <span className="flex items-start justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className="text-caption transition-emphasis inline-flex items-center gap-1.5 text-text-link group-hover:text-brand-primary"
                    >
                      {pin ? <MapPinIcon className="size-4" /> : null}
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden="true"
                      className="transition-emphasis inline-flex size-8 items-center justify-center rounded-pill border border-border-subtle group-hover:border-brand-primary group-hover:bg-brand-primary group-hover:text-text-primary motion-safe:group-hover:rotate-45"
                    >
                      <ArrowUpRightIcon className="size-4" />
                    </span>
                  </span>
                  <span className="flex flex-col gap-1">
                    <span className="text-h5">{item.title}</span>
                    {item.meta ? (
                      <span className="text-body-small transition-emphasis text-text-secondary group-hover:text-text-inverse/80">
                        {item.meta}
                      </span>
                    ) : null}
                    <span className="text-nav transition-emphasis text-text-link group-hover:text-brand-primary">
                      {item.linkLabel}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </StaggerContainer>
          {action ? <Reveal>{action}</Reveal> : null}
        </div>
      </Container>
    </Section>
  );
}
