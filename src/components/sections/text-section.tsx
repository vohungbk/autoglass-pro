import type { ReactNode } from "react";
import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/layout/container";
import { Section, type SectionTone } from "@/components/layout/section";
import { SectionHeading, type SectionHeadingContent } from "./section-heading";

type TextSectionProps = {
  heading: SectionHeadingContent;
  paragraphs: ReadonlyArray<string>;
  /** Optional content below the text, for example actions or a note. */
  children?: ReactNode;
  tone?: Exclude<SectionTone, "dark">;
};

/** Heading and a few paragraphs of body text, with optional content below. */
export function TextSection({ heading, paragraphs, children, tone = "main" }: TextSectionProps) {
  return (
    <Section tone={tone}>
      <Container>
        <Reveal className="flex max-w-[760px] flex-col gap-6">
          <SectionHeading {...heading} />
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-body-large text-text-secondary">
              {paragraph}
            </p>
          ))}
          {children}
        </Reveal>
      </Container>
    </Section>
  );
}
