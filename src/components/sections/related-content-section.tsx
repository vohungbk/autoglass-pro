import type { ReactNode } from "react";
import Link from "next/link";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { Container } from "@/components/layout/container";
import { Section, type SectionTone } from "@/components/layout/section";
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
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-feedback flex min-h-[104px] flex-col justify-between gap-2 rounded-medium border border-border-default bg-background-card p-4 hover:border-border-strong hover:shadow-card motion-safe:hover:-translate-y-0.5"
                >
                  {item.meta ? (
                    <span className="flex flex-col gap-1">
                      <span className="text-h5 text-text-primary">{item.title}</span>
                      <span className="text-body-small text-text-secondary">{item.meta}</span>
                    </span>
                  ) : (
                    <span className="text-h5 text-text-primary">{item.title}</span>
                  )}
                  <span className="text-nav text-text-link">{item.linkLabel}</span>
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
