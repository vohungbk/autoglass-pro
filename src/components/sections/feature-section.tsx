import { MediaReveal } from "@/components/animations/media-reveal";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { Container } from "@/components/layout/container";
import { Section, type SectionTone } from "@/components/layout/section";
import { Photo } from "@/components/ui/photo";
import type { Photo as PhotoData } from "@/content/media";
import { cn } from "@/lib/cn";
import { SectionHeading, type SectionHeadingContent } from "./section-heading";

/** One factual benefit or information point. No ratings, reviews or credentials. */
export type FeatureItem = {
  title: string;
  description: string;
};

/**
 * List of feature points (Figma "Trust / Benefit or information item").
 * `staggered` reveals the points one by one and, while scrolling, emphasizes the point nearest the
 * middle of the viewport with a cyan edge. Leave it off when a parent already animates the list.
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
  const points = items.map((item, index) => (
    <li
      key={item.title}
      className="group/point transition-emphasis relative isolate flex flex-col gap-3 overflow-hidden rounded-[20px] border border-border-subtle bg-background-card p-6 data-[active=true]:border-brand-primary/40 data-[active=true]:shadow-card"
    >
      <span
        aria-hidden="true"
        className="transition-emphasis absolute inset-x-0 top-0 -z-10 h-28 bg-linear-to-b from-brand-primary/20 to-transparent opacity-0 group-data-[active=true]/point:opacity-100"
      />
      <span
        aria-hidden="true"
        className="transition-emphasis font-heading text-[44px] leading-none font-extrabold tracking-tight text-transparent [-webkit-text-stroke:1.5px_rgb(6_117_150/0.45)] group-data-[active=true]/point:[-webkit-text-stroke:1.5px_rgb(6_117_150)]"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3 className="text-h5 text-text-primary">{item.title}</h3>
      <p className="text-body-small text-text-secondary">{item.description}</p>
    </li>
  ));
  return staggered ? (
    <StaggerContainer as="ul" className={classes} highlight>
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
  /**
   * Optional photo. From desktop up it stays in view (sticky) beside the scrolling list.
   * On smaller screens it sits above the list.
   */
  photo?: PhotoData;
};

/** Section heading followed by feature points: a two-column grid, or a list beside a sticky photo. */
export function FeatureSection({ heading, items, tone = "main", photo }: FeatureSectionProps) {
  if (items.length === 0) return null;
  if (photo) {
    return (
      <Section tone={tone}>
        <Container className="grid gap-10 tablet:gap-12 desktop:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] desktop:gap-16">
          <div className="relative desktop:sticky desktop:top-28 desktop:self-start">
            <MediaReveal className="relative overflow-hidden rounded-[32px] border-8 border-background-main shadow-elevated">
              <Photo
                photo={photo}
                sizes="(width >= 1200px) 500px, 100vw"
                className="aspect-[16/10] desktop:aspect-[4/5]"
              />
            </MediaReveal>
          </div>
          <div className="flex flex-col gap-10">
            <Reveal>
              <SectionHeading {...heading} />
            </Reveal>
            <FeatureList items={items} staggered />
          </div>
        </Container>
      </Section>
    );
  }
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
