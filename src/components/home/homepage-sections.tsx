import Link from "next/link";
import { Reveal } from "@/components/animations/reveal";
import { ButtonLink } from "@/components/ui/button";
import { PhoneIcon } from "@/components/ui/icons";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { FeatureList } from "@/components/sections/feature-section";
import { ImagePending } from "@/components/sections/image-pending";
import { ImageTextSection } from "@/components/sections/image-text-section";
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
import { quoteCta } from "@/content/navigation";
import { contact, site } from "@/content/site";

/** Hero. Above the fold, so it is not animated. */
export function HeroSection() {
  return (
    <section data-surface="dark" className="bg-background-dark text-text-inverse">
      <Container className="grid items-center gap-10 py-16 tablet:py-24 tablet:grid-cols-2 desktop:gap-16">
        <div className="flex flex-col gap-6">
          <p className="text-nav text-text-link-inverse">{heroContent.eyebrow}</p>
          <h1 className="text-display">
            {heroContent.headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="text-body-large max-w-[455px] text-text-inverse">
            {heroContent.description}
          </p>
          <p className="text-body-large font-semibold text-text-inverse">{site.tagline}</p>
          <div className="flex flex-col gap-3 tablet:flex-row tablet:flex-wrap">
            <ButtonLink href={quoteCta.href} size="md">
              {quoteCta.label}
            </ButtonLink>
            <ButtonLink href="/services" variant="secondary" size="md">
              Explore Services
            </ButtonLink>
          </div>
          <a
            href={contact.phoneHref}
            aria-label={`Call ${contact.phoneDisplay}`}
            className="text-nav transition-feedback inline-flex min-h-[44px] w-fit items-center gap-2 rounded-small text-text-link-inverse hover:text-brand-primary"
          >
            <PhoneIcon />
            {contact.phoneDisplay}
          </a>
        </div>
        <ImagePending className="hidden h-full min-h-[320px] tablet:block" />
      </Container>
    </section>
  );
}

/** Complete Auto Glass Services: intro and links to the three categories. */
export function ServicesOverviewSection() {
  return (
    <Section>
      <Container>
        <Reveal className="flex flex-col gap-8">
          <SectionHeading {...servicesOverviewContent} className="max-w-[640px]" />
          <ul className="grid gap-4 tablet:grid-cols-3">
            {serviceCategories.map((category) => (
              <li key={category.name}>
                <Link
                  href="/services"
                  className="text-h4 transition-feedback flex min-h-[44px] items-center justify-between rounded-medium border border-border-subtle bg-background-secondary px-5 py-4 text-text-primary hover:border-border-default"
                >
                  {category.name}
                  <span aria-hidden="true" className="text-text-link">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </Section>
  );
}

/** The right starting point: three category cards that link to the Services Overview. */
export function FeaturedServicesSection() {
  return (
    <Section tone="secondary">
      <Container>
        <Reveal className="flex flex-col gap-10">
          <SectionHeading {...featuredServicesContent} className="max-w-[680px]" />
          <ul className="grid gap-6 tablet:grid-cols-3">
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
          </ul>
        </Reveal>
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
