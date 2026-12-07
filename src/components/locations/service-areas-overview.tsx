import Link from "next/link";
import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { InfoNote } from "@/components/sections/info-note";
import { SectionHeading } from "@/components/sections/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { serviceAreasOverviewPage } from "@/content/locations/pages";

/** Region statement, coverage qualification and city-not-listed guidance (FR-LOCATION-002, FR-LOCATION-003). */
export function CoverageIntroSection() {
  const { coverage, notListed } = serviceAreasOverviewPage;
  return (
    <Section>
      <Container>
        <Reveal className="flex flex-col gap-6">
          <SectionHeading {...coverage.heading} className="max-w-[760px]" />
          <InfoNote title={coverage.note.title}>{coverage.note.text}</InfoNote>
          <InfoNote title={notListed.title}>
            <p>{notListed.text}</p>
            <Link
              href={notListed.action.href}
              className="text-nav transition-feedback inline-flex min-h-[44px] items-center rounded-small text-text-link underline underline-offset-4 hover:text-text-primary"
            >
              {notListed.action.label}
            </Link>
          </InfoNote>
        </Reveal>
      </Container>
    </Section>
  );
}

/** Link to the Services Overview (FR-LOCATION-004, OQ-07 Option B). */
export function ServicesGuideSection() {
  const { heading, action } = serviceAreasOverviewPage.services;
  return (
    <Section>
      <Container>
        <Reveal className="flex flex-col gap-6">
          <SectionHeading {...heading} className="max-w-[760px]" />
          <div>
            <ButtonLink href={action.href} variant="secondary">
              {action.label}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
