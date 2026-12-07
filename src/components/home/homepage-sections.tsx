import Link from "next/link";
import { MediaReveal } from "@/components/animations/media-reveal";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { OrbitRings } from "@/components/decor/orbit-rings";
import { FeatureList } from "@/components/sections/feature-section";
import { AccentWords } from "@/components/sections/accent-title";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { ArrowUpRightIcon, MapPinIcon } from "@/components/ui/icons";
import { Photo } from "@/components/ui/photo";
import { StickyShowcase } from "@/components/services/sticky-showcase";
import { ServiceAreaRadar } from "./service-area-radar";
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
import { categoryPhotos, pagePhotos, photos } from "@/content/media";

/** Hero. Above the fold, so it has only the CSS entrance of `PageHero`. The second line is the italic accent. */
export function HeroSection() {
  const [first, ...rest] = heroContent.headline;
  return (
    <PageHero
      eyebrow={heroContent.eyebrow}
      title={
        <>
          <span className="block">{first}</span>
          {rest.map((line) => (
            <AccentWords key={line} className="block">
              {line}
            </AccentWords>
          ))}
        </>
      }
      description={heroContent.description}
      secondaryAction={{ label: "Explore Services", href: "/services" }}
      photo={pagePhotos.home}
    />
  );
}

/** Complete Auto Glass Services: intro and three large category links to the Services Overview. */
export function ServicesOverviewSection() {
  return (
    <Section>
      <Container>
        <div className="flex flex-col gap-10">
          <div className="grid gap-6 tablet:grid-cols-[minmax(0,1fr)_auto] tablet:items-end">
            <Reveal>
              <SectionHeading {...servicesOverviewContent} className="max-w-[640px]" />
            </Reveal>
          </div>
          <StaggerContainer as="ul" className="grid gap-4 tablet:grid-cols-3">
            {serviceCategories.map((category, index) => (
              <li key={category.name} className="flex">
                <Link
                  href="/services"
                  className="group transition-emphasis relative isolate flex min-h-[44px] w-full flex-col gap-6 overflow-hidden rounded-large border border-border-subtle bg-background-secondary p-6 tablet:gap-10 text-text-primary hover:border-midnight-navy hover:text-text-inverse motion-safe:hover:-translate-y-1 desktop:p-8"
                >
                  <span
                    aria-hidden="true"
                    className="transition-emphasis absolute inset-0 -z-10 origin-bottom scale-y-0 bg-background-dark group-hover:scale-y-100"
                  />
                  <span className="flex items-center justify-between">
                    <span
                      aria-hidden="true"
                      className="text-nav transition-emphasis text-text-link group-hover:text-brand-primary"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden="true"
                      className="transition-emphasis inline-flex size-10 items-center justify-center rounded-pill border border-border-default group-hover:border-brand-primary group-hover:bg-brand-primary group-hover:text-text-primary motion-safe:group-hover:rotate-45"
                    >
                      <ArrowUpRightIcon className="size-4" />
                    </span>
                  </span>
                  <span className="flex flex-col gap-2">
                    <span className="text-h3">{category.name}</span>
                    <span className="text-body-small transition-emphasis text-text-secondary group-hover:text-text-inverse/80">
                      {category.description}
                    </span>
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

/**
 * The right starting point: a sticky circular photo beside the three categories (desktop). The
 * category in the middle of the screen is highlighted and its photo shows in the circle.
 * Below desktop each row shows its own small circular photo.
 */
export function FeaturedServicesSection() {
  return (
    <Section tone="secondary" className="relative overflow-x-clip">
      <Container className="relative flex flex-col gap-12">
        <Reveal>
          <SectionHeading {...featuredServicesContent} className="max-w-[680px]" />
        </Reveal>
        <StickyShowcase
          contentClassName="gap-0 border-t border-border-subtle"
          panels={serviceCategories.map((category) => ({
            id: category.name,
            label: category.name,
            photo: categoryPhotos[category.name],
          }))}
        >
          {serviceCategories.map((category, index) => (
            <article
              key={category.name}
              data-showcase={category.name}
              className="group/row transition-emphasis relative flex gap-5 border-b border-border-subtle px-4 py-8 data-[active=true]:bg-feedback-information-background tablet:gap-8 tablet:px-8 tablet:py-12"
            >
              <span
                aria-hidden="true"
                className="transition-emphasis absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-brand-primary group-data-[active=true]/row:scale-y-100"
              />
              <span
                aria-hidden="true"
                className="text-nav transition-emphasis pt-2 text-text-secondary group-data-[active=true]/row:text-text-link"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-1 flex-col gap-3">
                <h3 className="text-h3">{category.name}</h3>
                <p className="text-body text-text-secondary">{category.description}</p>
                <Link
                  href="/services"
                  className="text-button transition-feedback group/link -ml-2 inline-flex min-h-[44px] items-center gap-2 self-start rounded-small px-2 text-text-link hover:text-text-primary"
                >
                  View Services
                  <span className="sr-only"> for {category.name}</span>
                  <ArrowUpRightIcon className="transition-emphasis size-4 motion-safe:group-hover/link:rotate-45" />
                </Link>
              </div>
              <div className="relative hidden size-24 shrink-0 overflow-hidden rounded-pill border-4 border-background-main shadow-card tablet:block desktop:hidden">
                <Photo photo={categoryPhotos[category.name]} sizes="96px" className="size-full" />
              </div>
            </article>
          ))}
        </StickyShowcase>
      </Container>
    </Section>
  );
}

/**
 * Confidence through clarity (FR-HOME-008): heading and a large rounded photo on the left, which
 * stay in view from desktop up, beside a two-column grid of numbered quality cards. While
 * scrolling, the one card nearest the middle of the screen is highlighted.
 */
export function WhySection() {
  return (
    <Section className="relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 -left-60 size-[720px] rounded-pill bg-[radial-gradient(circle,rgb(25_185_230/0.08),transparent_65%)]"
      />
      <Container className="relative grid gap-10 desktop:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] desktop:gap-16">
        <div className="flex flex-col gap-8 desktop:sticky desktop:top-28 desktop:self-start">
          <Reveal>
            <SectionHeading
              eyebrow={whyContent.eyebrow}
              title={whyContent.title}
              description={whyContent.description}
            />
          </Reveal>
          <MediaReveal className="relative overflow-hidden rounded-[32px] border-8 border-background-main shadow-elevated">
            <Photo
              photo={photos.workshop}
              sizes="(width >= 1200px) 480px, 100vw"
              className="aspect-[4/3]"
            />
          </MediaReveal>
        </div>
        <FeatureList items={whyContent.points} className="tablet:grid tablet:grid-cols-2 tablet:gap-5" staggered />
      </Container>
    </Section>
  );
}

/**
 * Location summary: the eight listed locations only (FR-HOME-004). A radar diagram of the
 * locations sits beside the heading and the list of location links.
 */
export function ServiceAreasSection() {
  return (
    <Section className="relative overflow-hidden">
      <Container className="grid items-center gap-12 desktop:grid-cols-2 desktop:gap-20">
        <Reveal className="mx-auto w-full max-w-[520px] desktop:max-w-none">
          <ServiceAreaRadar names={locations.map((location) => location.name)} />
        </Reveal>
        <div className="flex flex-col gap-8">
          <Reveal>
            <SectionHeading {...serviceAreasContent} />
          </Reveal>
          <StaggerContainer as="ul" className="grid gap-x-8 tablet:grid-cols-2">
            {locations.map((location) => (
              <li key={location.slug} className="border-b border-border-subtle">
                <Link
                  href={locationHref(location.slug)}
                  className="group transition-feedback flex min-h-[52px] items-center gap-3 rounded-small py-2 text-text-primary hover:text-text-link"
                >
                  <MapPinIcon className="size-4 shrink-0 text-text-link" />
                  <span className="text-label flex-1">{location.name}</span>
                  <span className="sr-only">location details</span>
                  <ArrowUpRightIcon className="transition-emphasis size-4 text-text-secondary group-hover:text-text-link motion-safe:group-hover:rotate-45" />
                </Link>
              </li>
            ))}
          </StaggerContainer>
          <Reveal>
            <ButtonLink href="/service-areas" variant="outline" className="rounded-pill! px-6!">
              View Service Areas
            </ButtonLink>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

/** Insurance teaser: general wording only, no partners or coverage claims (FR-HOME-006). */
export function InsuranceSection() {
  return (
    <Section tone="secondary">
      <Container>
        <Reveal
          as="div"
          className="relative isolate overflow-hidden rounded-large bg-background-dark px-6 py-12 text-text-inverse tablet:px-12 tablet:py-16"
        >
          <div data-surface="dark" className="contents">
            <OrbitRings className="absolute top-1/2 right-[-140px] -z-10 w-[520px] -translate-y-1/2 tablet:right-[-80px]" />
            <div className="dot-grid absolute inset-y-0 left-0 -z-10 w-1/3 opacity-25 [mask-image:linear-gradient(to_right,black,transparent)]" />
            <div className="flex flex-col gap-8 tablet:flex-row tablet:items-center tablet:justify-between tablet:gap-12">
              <SectionHeading {...insuranceContent} tone="dark" className="max-w-[640px]" />
              <ButtonLink href="/insurance" className="shrink-0 self-start tablet:self-center">
                Explore Insurance
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
