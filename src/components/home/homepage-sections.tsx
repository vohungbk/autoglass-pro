import Link from "next/link";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { FeatureList } from "@/components/sections/feature-section";
import { ImagePending } from "@/components/sections/image-pending";
import { ImageTextSection } from "@/components/sections/image-text-section";
import { PageHero } from "@/components/sections/page-hero";
import { RelatedContentSection } from "@/components/sections/related-content-section";
import { SectionHeading } from "@/components/sections/section-heading";
import { ServiceCard } from "@/components/sections/service-card";
import {
  featuredServicesContent,
  heroContent,
  insuranceContent,
  serviceAreasContent,
  serviceCategories,
  servicesOverviewContent,
  whyContent,
} from "@/content/home";
import { locationHref, locations } from "@/content/locations";

/** Hero. Above the fold, so it has only the CSS entrance of `PageHero`. */
export function HeroSection() {
  return (
    <PageHero
      eyebrow={heroContent.eyebrow}
      title={heroContent.headline.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
      description={heroContent.description}
      secondaryAction={{ label: "Explore Services", href: "/services" }}
      media={<ImagePending className="hidden h-full min-h-[320px] tablet:block" />}
    />
  );
}

/** Complete Auto Glass Services: intro and links to the three categories. */
export function ServicesOverviewSection() {
  return (
    <Section>
      <Container>
        <div className="flex flex-col gap-8">
          <Reveal>
            <SectionHeading {...servicesOverviewContent} className="max-w-[640px]" />
          </Reveal>
          <StaggerContainer as="ul" className="grid gap-4 tablet:grid-cols-3">
            {serviceCategories.map((category) => (
              <li key={category.name}>
                <Link
                  href="/services"
                  className="group text-h4 transition-feedback flex min-h-[44px] items-center justify-between rounded-medium border border-border-subtle bg-background-secondary px-5 py-4 text-text-primary hover:border-border-default motion-safe:hover:-translate-y-0.5"
                >
                  {category.name}
                  <span
                    aria-hidden="true"
                    className="transition-feedback text-text-link motion-safe:group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </StaggerContainer>
        </div>
      </Container>
    </Section>
  );
}

/** The right starting point: three category cards that link to the Services Overview. */
export function FeaturedServicesSection() {
  return (
    <Section tone="secondary">
      <Container>
        <div className="flex flex-col gap-10">
          <Reveal>
            <SectionHeading {...featuredServicesContent} className="max-w-[680px]" />
          </Reveal>
          <StaggerContainer as="ul" className="grid gap-6 tablet:grid-cols-3">
            {serviceCategories.map((category) => (
              <li key={category.name} className="flex">
                <ServiceCard
                  title={category.name}
                  description={category.description}
                  href="/services"
                  linkLabel="View Services"
                  media={<ImagePending className="h-36 w-full" />}
                />
              </li>
            ))}
          </StaggerContainer>
        </div>
      </Container>
    </Section>
  );
}

/** Confidence through clarity: quality and clarity principles in neutral language (FR-HOME-008). */
export function WhySection() {
  return (
    <ImageTextSection
      tone="secondary"
      media={<ImagePending className="h-[320px] w-full desktop:h-[420px]" />}
    >
      <SectionHeading
        eyebrow={whyContent.eyebrow}
        title={whyContent.title}
        description={whyContent.description}
      />
      <FeatureList items={whyContent.points} />
    </ImageTextSection>
  );
}

/** Location summary: the eight listed locations only (FR-HOME-004). */
export function ServiceAreasSection() {
  return (
    <RelatedContentSection
      heading={serviceAreasContent}
      items={locations.map((location) => ({
        title: location.name,
        href: locationHref(location.slug),
        linkLabel: "Location details",
      }))}
      action={
        <ButtonLink href="/service-areas" variant="outline">
          View Service Areas
        </ButtonLink>
      }
    />
  );
}

/** Insurance teaser: general wording only, no partners or coverage claims (FR-HOME-006). */
export function InsuranceSection() {
  return (
    <Section tone="secondary">
      <Container>
        <Reveal className="flex flex-col gap-6 tablet:flex-row tablet:items-center tablet:justify-between tablet:gap-12">
          <SectionHeading {...insuranceContent} className="max-w-[640px]" />
          <ButtonLink href="/insurance" variant="outline" className="shrink-0 self-start">
            Explore Insurance
          </ButtonLink>
        </Reveal>
      </Container>
    </Section>
  );
}
