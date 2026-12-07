import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Breadcrumb } from "@/components/navigation/breadcrumb";
import { CtaSection } from "@/components/sections/cta-section";
import { FaqSection } from "@/components/sections/faq-section";
import { InfoNote } from "@/components/sections/info-note";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { locationHref, locations, type Location } from "@/content/locations";
import { locationPhoto } from "@/content/media";
import {
  draftHeroSummary,
  draftIntroduction,
  generalLocationFaq,
  locationDetailSections,
  locationEyebrow,
  locationHeroTitle,
  storefrontNote,
} from "@/content/locations/pages";
import { serviceQuoteCta, servicesHeroEyebrow } from "@/content/services/pages";
import { availabilityNote } from "@/content/site";

/**
 * Location detail template (FR-LOCATION-010, FR-LOCATION-011). One layout for all 8 locations.
 * Sections: hero, local introduction, services section with the availability qualification,
 * location FAQ and Quote CTA. Local context and the external map link appear only when the
 * content data has them. There is no nearby-locations section (FR-LOCATION-017).
 */
export function LocationDetail({ location }: { location: Location }) {
  return (
    <>
      <Breadcrumb
        trail={[
          { label: "Home", href: "/" },
          { label: "Service Areas", href: "/service-areas" },
        ]}
        current={location.name}
        currentHref={locationHref(location.slug)}
      />
      <PageHero
        eyebrow={servicesHeroEyebrow}
        title={locationHeroTitle(location)}
        description={location.heroSummary ?? draftHeroSummary(location)}
        secondaryAction={locationDetailSections.heroSecondaryAction}
        photo={location.image ?? locationPhoto(locations.indexOf(location))}
      />
      <LocalIntroductionSection location={location} />
      <CoverageSection location={location} />
      <FaqSection
        heading={{
          eyebrow: `${location.name} questions`,
          title: `${location.name} ${locationDetailSections.faqTitleSuffix}`,
        }}
        items={[...location.faq, ...generalLocationFaq(location)]}
        tone="main"
        structuredData={false}
      />
      <CtaSection heading={serviceQuoteCta} />
    </>
  );
}

/**
 * Local introduction (FR-LOCATION-012). Uses the location's verified introduction. Without one,
 * it shows a draft line that says the local information is missing, and no local fact.
 */
function LocalIntroductionSection({ location }: { location: Location }) {
  const paragraphs =
    location.introduction.length > 0 ? location.introduction : [draftIntroduction(location)];
  return (
    <Section>
      <Container>
        <Reveal className="flex max-w-[760px] flex-col gap-6">
          <SectionHeading
            eyebrow={locationEyebrow(location)}
            title={locationDetailSections.introductionTitle}
          />
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-body-large text-text-secondary">
              {paragraph}
            </p>
          ))}
          <LocalContextList location={location} />
          {location.externalMapLink ? (
            <a
              href={location.externalMapLink.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-nav transition-feedback inline-flex min-h-[44px] w-fit items-center rounded-small text-text-link underline underline-offset-4 hover:text-text-primary"
            >
              {location.externalMapLink.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
        </Reveal>
      </Container>
    </Section>
  );
}

/** Verified local context items with their sources (FR-LOCATION-013). Hidden when there are none. */
function LocalContextList({ location }: { location: Location }) {
  const items = location.localContext.filter((item) => item.status === "verified");
  if (items.length === 0) return null;
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-h4">{locationDetailSections.localContextTitle}</h3>
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item.statement} className="text-body text-text-secondary">
            {item.statement}{" "}
            <a
              href={item.source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-link underline underline-offset-4"
            >
              Source: {item.source.publisher}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Services section (FR-LOCATION-014, FR-LOCATION-015). OQ-07 Option B: a link to `/services`
 * only, with the availability qualification. No service list, heading, badge or check mark
 * that could confirm availability.
 */
function CoverageSection({ location }: { location: Location }) {
  const { coverage } = locationDetailSections;
  return (
    <Section tone="secondary">
      <Container>
        <Reveal className="flex flex-col gap-6">
          <SectionHeading {...coverage.heading} className="max-w-[760px]" />
          <InfoNote title={coverage.availabilityTitle}>{availabilityNote}</InfoNote>
          <InfoNote title={coverage.storefrontTitle}>{storefrontNote(location)}</InfoNote>
          <div>
            <ButtonLink href={coverage.action.href} variant="secondary">
              {coverage.action.label}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
