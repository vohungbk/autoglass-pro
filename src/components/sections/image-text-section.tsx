import type { ReactNode } from "react";
import { MediaReveal } from "@/components/animations/media-reveal";
import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/layout/container";
import { Section, type SectionTone } from "@/components/layout/section";

type ImageTextSectionProps = {
  /** Image area, usually a `Photo`. It is clipped to a large rounded frame with a white border. */
  media: ReactNode;
  /** Side of the image from tablet up. On mobile the image always comes first. */
  mediaPosition?: "start" | "end";
  tone?: Exclude<SectionTone, "dark">;
  children: ReactNode;
};

/**
 * Two-column section: image on one side, text content on the other. Stacks on mobile.
 * The image sits in a large rounded frame with a white border, opens on scroll and, from tablet
 * up, stays in view beside longer text.
 */
export function ImageTextSection({
  media,
  mediaPosition = "start",
  tone = "main",
  children,
}: ImageTextSectionProps) {
  return (
    <Section tone={tone} className="overflow-x-clip">
      <Container className="grid items-start gap-12 tablet:grid-cols-2 desktop:gap-20">
        <div
          className={
            mediaPosition === "end"
              ? "relative tablet:sticky tablet:top-28 tablet:order-last"
              : "relative tablet:sticky tablet:top-28"
          }
        >
          <MediaReveal className="relative overflow-hidden rounded-[32px] border-8 border-background-main shadow-elevated">
            {media}
          </MediaReveal>
        </div>
        <Reveal className="flex flex-col gap-8">{children}</Reveal>
      </Container>
    </Section>
  );
}
