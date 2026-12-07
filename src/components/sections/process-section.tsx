import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/layout/container";
import { Section, type SectionTone } from "@/components/layout/section";
import { ProcessTimeline } from "./process-timeline";
import { SectionHeading, type SectionHeadingContent } from "./section-heading";

/** One step of a process. Factual only: no time, price or result promises. */
export type ProcessStep = {
  title: string;
  description: string;
};

type ProcessSectionProps = {
  heading: SectionHeadingContent;
  steps: ReadonlyArray<ProcessStep>;
  tone?: Exclude<SectionTone, "dark">;
};

/**
 * Process / trust section (Figma "Trust / Process step") on a dark navy band: heading, then
 * numbered steps joined by a curved line that draws itself while scrolling. Builds trust through
 * clear process information, never through reviews or ratings. `tone` is kept for callers but the
 * band is always dark.
 */
export function ProcessSection({ heading, steps }: ProcessSectionProps) {
  if (steps.length === 0) return null;
  return (
    <Section tone="dark" className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0">
        <div className="dot-grid absolute inset-y-0 right-0 w-1/2 opacity-25 [mask-image:linear-gradient(to_left,black,transparent)]" />
        <div className="absolute -top-40 left-1/3 size-[640px] rounded-pill bg-[radial-gradient(circle,rgb(25_185_230/0.16),transparent_62%)]" />
      </div>
      <Container className="relative flex flex-col gap-14 desktop:gap-16">
        <Reveal>
          <SectionHeading {...heading} tone="dark" className="max-w-[720px]" />
        </Reveal>
        <ProcessTimeline steps={steps} />
      </Container>
    </Section>
  );
}
