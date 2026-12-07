import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { Container } from "@/components/layout/container";
import { Section, type SectionTone } from "@/components/layout/section";
import { CheckIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";
import { SectionHeading, type SectionHeadingContent } from "./section-heading";

/** One factual benefit or information point. No ratings, reviews or credentials. */
export type FeatureItem = {
  title: string;
  description: string;
};

/**
 * List of feature points (Figma "Trust / Benefit or information item").
 * `staggered` reveals the points one by one. Leave it off when a parent already animates the list.
 */
export function FeatureList({
  items,
  className,
  staggered = false,
}: {
  items: ReadonlyArray<FeatureItem>;
  className?: string;
  staggered?: boolean;
}) {
  const classes = cn("flex flex-col gap-3", className);
  const points = items.map((item) => (
    <li
      key={item.title}
      className="flex gap-3 rounded-medium border border-border-subtle bg-background-card p-4"
    >
      <CheckIcon className="mt-1 shrink-0 text-feedback-success" />
      <div className="flex flex-col gap-1">
        <h3 className="text-label text-text-primary">{item.title}</h3>
        <p className="text-body-small text-text-secondary">{item.description}</p>
      </div>
    </li>
  ));
  return staggered ? (
    <StaggerContainer as="ul" className={classes}>
      {points}
    </StaggerContainer>
  ) : (
    <ul className={classes}>{points}</ul>
  );
}

type FeatureSectionProps = {
  heading: SectionHeadingContent;
  items: ReadonlyArray<FeatureItem>;
  tone?: Exclude<SectionTone, "dark">;
};

/** Section heading followed by feature points in a two-column grid from tablet up. */
export function FeatureSection({ heading, items, tone = "main" }: FeatureSectionProps) {
  if (items.length === 0) return null;
  return (
    <Section tone={tone}>
      <Container>
        <div className="flex flex-col gap-10">
          <Reveal>
            <SectionHeading {...heading} className="max-w-[680px]" />
          </Reveal>
          <FeatureList items={items} className="tablet:grid tablet:grid-cols-2" staggered />
        </div>
      </Container>
    </Section>
  );
}
