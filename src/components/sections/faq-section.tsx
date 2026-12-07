import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/layout/container";
import { Section, type SectionTone } from "@/components/layout/section";
import { JsonLd } from "@/components/seo/json-ld";
import { Accordion } from "@/components/ui/accordion";
import { faqStructuredData } from "@/lib/seo";
import { SectionHeading, type SectionHeadingContent } from "./section-heading";

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

type FaqSectionProps = {
  heading: SectionHeadingContent;
  items: ReadonlyArray<FaqItem>;
  /** Ids of questions that start expanded. Defaults to none. */
  defaultOpenIds?: string[];
  tone?: Exclude<SectionTone, "dark">;
  /**
   * Renders `FAQPage` structured data from the same items. Defaults to true. Turn it off where the
   * questions are not the page's own (docs/10 Section 6.1), such as shared template questions.
   */
  structuredData?: boolean;
};

/** FAQ section: heading and an accordion of questions (FR-ACCESSIBILITY-040). Hidden when there are no items. */
export function FaqSection({
  heading,
  items,
  defaultOpenIds,
  tone = "secondary",
  structuredData = true,
}: FaqSectionProps) {
  if (items.length === 0) return null;
  return (
    <Section tone={tone}>
      <Container>
        <Reveal className="grid gap-10 tablet:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] tablet:gap-12">
          <SectionHeading {...heading} />
          <Accordion items={[...items]} defaultOpenIds={defaultOpenIds} headingLevel={3} />
        </Reveal>
      </Container>
      {structuredData && <JsonLd data={faqStructuredData(items)} />}
    </Section>
  );
}
