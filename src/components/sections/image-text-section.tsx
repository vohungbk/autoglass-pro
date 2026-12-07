import type { ReactNode } from "react";
import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/layout/container";
import { Section, type SectionTone } from "@/components/layout/section";

type ImageTextSectionProps = {
  /** Image area. Use an approved image with alt text, or `ImagePending` while OQ-20 is open. */
  media: ReactNode;
  /** Side of the image from tablet up. On mobile the image always comes first. */
  mediaPosition?: "start" | "end";
  tone?: Exclude<SectionTone, "dark">;
  children: ReactNode;
};

/** Two-column section: image on one side, text content on the other. Stacks on mobile. */
export function ImageTextSection({
  media,
  mediaPosition = "start",
  tone = "main",
  children,
}: ImageTextSectionProps) {
  return (
    <Section tone={tone}>
      <Container className="grid items-center gap-12 tablet:grid-cols-2">
        <Reveal className={mediaPosition === "end" ? "tablet:order-last" : undefined}>
          {media}
        </Reveal>
        <Reveal className="flex flex-col gap-8">{children}</Reveal>
      </Container>
    </Section>
  );
}
