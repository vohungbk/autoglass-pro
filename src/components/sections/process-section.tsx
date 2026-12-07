import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/layout/container";
import { Section, type SectionTone } from "@/components/layout/section";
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
 * Process / trust section (Figma "Trust / Process step"): heading and numbered, ordered steps.
 * Builds trust through clear process information, never through reviews or ratings.
 */
export function ProcessSection({ heading, steps, tone = "main" }: ProcessSectionProps) {
  if (steps.length === 0) return null;
  return (
    <Section tone={tone}>
      <Container>
        <div className="grid gap-10 tablet:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] tablet:gap-12">
          <Reveal>
            <SectionHeading {...heading} />
          </Reveal>
          <StaggerContainer as="ol" className="flex flex-col gap-4">
            {steps.map((step, index) => (
              <li key={step.title}>
                <Card className="flex gap-4">
                  <span className="text-label shrink-0 text-feedback-information">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-label text-text-primary">{step.title}</h3>
                    <p className="text-body-small text-text-secondary">{step.description}</p>
                  </div>
                </Card>
              </li>
            ))}
          </StaggerContainer>
        </div>
      </Container>
    </Section>
  );
}
