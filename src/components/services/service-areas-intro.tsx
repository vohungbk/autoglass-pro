import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/layout/container";
import { Section, type SectionTone } from "@/components/layout/section";
import { SectionHeading } from "@/components/sections/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { serviceAreasIntro } from "@/content/services/pages";
import { availabilityNote } from "@/content/site";

/**
 * Service Areas introduction on service pages (FR-SERVICE-016): the listed cities as plain text,
 * the availability qualification and a link to the Service Areas Overview. No individual location
 * link is approved for service pages (docs/09 Section 8.4).
 */
export function ServiceAreasIntro({ tone = "main" }: { tone?: Exclude<SectionTone, "dark"> }) {
  return (
    <Section tone={tone}>
      <Container>
        <Reveal className="flex flex-col gap-6">
          <SectionHeading
            eyebrow={serviceAreasIntro.eyebrow}
            title={serviceAreasIntro.title}
            description={serviceAreasIntro.locations}
            className="max-w-[680px]"
          />
          <p className="text-body-small max-w-[680px] text-text-secondary">{availabilityNote}</p>
          <div>
            <ButtonLink href={serviceAreasIntro.actionHref} variant="outline">
              {serviceAreasIntro.actionLabel}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
