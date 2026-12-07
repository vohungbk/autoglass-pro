import Link from "next/link";
import { Reveal } from "@/components/animations/reveal";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckIcon, PhoneIcon } from "@/components/ui/icons";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import {
  faqContent,
  featuredServicesContent,
  finalCtaContent,
  heroContent,
  insuranceContent,
  processContent,
  serviceAreasContent,
  serviceCategories,
  servicesOverviewContent,
  whyContent,
} from "@/content/home";
import { locationHref, locations } from "@/content/locations";
import { quoteCta } from "@/content/navigation";
import { contact, site } from "@/content/site";

const eyebrowStyles = "text-nav text-text-link";
const introStyles = "text-body-large text-text-secondary";

/**
 * Placeholder for an image that is not approved yet (OQ-20). It is decorative and
 * carries no content. Replace it with the approved image when one exists.
 */
function ImagePending({ className }: { className: string }) {
  return <div aria-hidden="true" className={`rounded-medium bg-background-muted ${className}`} />;
}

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
          <div className="flex max-w-[640px] flex-col gap-3">
            <p className={eyebrowStyles}>{servicesOverviewContent.eyebrow}</p>
            <h2 className="text-h2">{servicesOverviewContent.title}</h2>
            <p className={introStyles}>{servicesOverviewContent.description}</p>
          </div>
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
          <div className="flex max-w-[680px] flex-col gap-3">
            <p className={eyebrowStyles}>{featuredServicesContent.eyebrow}</p>
            <h2 className="text-h2">{featuredServicesContent.title}</h2>
            <p className={introStyles}>{featuredServicesContent.description}</p>
          </div>
          <ul className="grid gap-6 tablet:grid-cols-3">
            {serviceCategories.map((category) => (
              <li key={category.name} className="flex">
                <Card as="article" className="flex w-full flex-col gap-4">
                  <ImagePending className="h-36 w-full" />
                  <h3 className="text-h4">{category.name}</h3>
                  <p className="text-body-small flex-1 text-text-secondary">
                    {category.description}
                  </p>
                  <ButtonLink href="/services" variant="text" size="sm" className="self-start">
                    View Services
                  </ButtonLink>
                </Card>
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
    <Section tone="secondary">
      <Container className="grid items-center gap-12 tablet:grid-cols-2">
        <Reveal>
          <ImagePending className="h-[320px] w-full desktop:h-[420px]" />
        </Reveal>
        <Reveal className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <p className={eyebrowStyles}>{whyContent.eyebrow}</p>
            <h2 className="text-h2">{whyContent.title}</h2>
            <p className={introStyles}>{whyContent.description}</p>
          </div>
          <ul className="flex flex-col gap-3">
            {whyContent.points.map((point) => (
              <li
                key={point.title}
                className="flex gap-3 rounded-medium border border-border-subtle bg-background-card p-4"
              >
                <CheckIcon className="mt-1 shrink-0 text-feedback-success" />
                <div className="flex flex-col gap-1">
                  <h3 className="text-label text-text-primary">{point.title}</h3>
                  <p className="text-body-small text-text-secondary">{point.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </Section>
  );
}

/** Service process: three ordered steps. No time, price or result promises (FR-HOME-003). */
export function ProcessSection() {
  return (
    <Section>
      <Container>
        <Reveal className="grid gap-10 tablet:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] tablet:gap-12">
          <div className="flex flex-col gap-3">
            <p className={eyebrowStyles}>{processContent.eyebrow}</p>
            <h2 className="text-h2">{processContent.title}</h2>
            <p className={introStyles}>{processContent.description}</p>
          </div>
          <ol className="flex flex-col gap-4">
            {processContent.steps.map((step, index) => (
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
          </ol>
        </Reveal>
      </Container>
    </Section>
  );
}

/** Location summary: the eight listed locations only (FR-HOME-004). */
export function ServiceAreasSection() {
  return (
    <Section>
      <Container>
        <Reveal className="flex flex-col gap-10">
          <div className="flex max-w-[680px] flex-col gap-3">
            <p className={eyebrowStyles}>{serviceAreasContent.eyebrow}</p>
            <h2 className="text-h2">{serviceAreasContent.title}</h2>
            <p className={introStyles}>{serviceAreasContent.description}</p>
          </div>
          <ul className="grid gap-4 tablet:grid-cols-2 desktop:grid-cols-4">
            {locations.map((location) => (
              <li key={location.slug}>
                <Link
                  href={locationHref(location.slug)}
                  className="transition-feedback flex min-h-[104px] flex-col justify-between gap-2 rounded-medium border border-border-default bg-background-card p-4 hover:border-border-strong"
                >
                  <span className="text-h5 text-text-primary">{location.name}</span>
                  <span className="text-nav text-text-link">Location details</span>
                </Link>
              </li>
            ))}
          </ul>
          <div>
            <ButtonLink href="/service-areas" variant="outline">
              View Service Areas
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

/** Insurance teaser: general wording only, no partners or coverage claims (FR-HOME-006). */
export function InsuranceSection() {
  return (
    <Section tone="secondary">
      <Container>
        <Reveal className="flex flex-col gap-6 tablet:flex-row tablet:items-center tablet:justify-between tablet:gap-12">
          <div className="flex max-w-[640px] flex-col gap-3">
            <p className={eyebrowStyles}>{insuranceContent.eyebrow}</p>
            <h2 className="text-h2">{insuranceContent.title}</h2>
            <p className={introStyles}>{insuranceContent.description}</p>
          </div>
          <ButtonLink href="/insurance" variant="outline" className="shrink-0 self-start">
            Explore Insurance
          </ButtonLink>
        </Reveal>
      </Container>
    </Section>
  );
}

/** FAQ preview. The accordion follows FR-ACCESSIBILITY-040. */
export function FaqSection() {
  return (
    <Section tone="secondary">
      <Container>
        <Reveal className="grid gap-10 tablet:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] tablet:gap-12">
          <div className="flex flex-col gap-3">
            <p className={eyebrowStyles}>{faqContent.eyebrow}</p>
            <h2 className="text-h2">{faqContent.title}</h2>
            <p className={introStyles}>{faqContent.description}</p>
          </div>
          <Accordion
            items={faqContent.items.map((item) => ({
              id: item.id,
              question: item.question,
              answer: item.answer,
            }))}
            defaultOpenIds={[faqContent.items[0].id]}
            headingLevel={3}
          />
        </Reveal>
      </Container>
    </Section>
  );
}

/** Final CTA: primary quote action and the phone action (FR-HOME-005). */
export function FinalCtaSection() {
  return (
    <Section tone="dark">
      <Container>
        <Reveal className="flex flex-col gap-8 tablet:flex-row tablet:items-center tablet:justify-between tablet:gap-12">
          <div className="flex max-w-[640px] flex-col gap-3">
            <p className="text-nav text-text-link-inverse">{finalCtaContent.eyebrow}</p>
            <h2 className="text-h2">{finalCtaContent.title}</h2>
            <p className="text-body-large text-text-inverse">{finalCtaContent.description}</p>
          </div>
          <div className="flex flex-col gap-4 tablet:items-end">
            <ButtonLink href={quoteCta.href} size="md">
              {quoteCta.label}
            </ButtonLink>
            <a
              href={contact.phoneHref}
              aria-label={`Call ${contact.phoneDisplay}`}
              className="text-nav transition-feedback inline-flex min-h-[44px] items-center gap-2 rounded-small text-text-link-inverse hover:text-brand-primary"
            >
              <PhoneIcon />
              {contact.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
