import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Breadcrumb } from "@/components/navigation/breadcrumb";
import { CtaSection } from "@/components/sections/cta-section";
import { FaqSection } from "@/components/sections/faq-section";
import { FeatureSection } from "@/components/sections/feature-section";
import { PageHero } from "@/components/sections/page-hero";
import { ProcessSection } from "@/components/sections/process-section";
import { RelatedContentSection } from "@/components/sections/related-content-section";
import { SectionHeading } from "@/components/sections/section-heading";
import { ServiceCard } from "@/components/sections/service-card";
import {
  relatedServices,
  routingTargets,
  serviceHref,
  type OverviewService,
  type Service,
} from "@/content/services";
import {
  inquiryJourney,
  serviceDetailSections,
  serviceQuoteCta,
  servicesHeroEyebrow,
} from "@/content/services/pages";
import { photos, servicePhoto } from "@/content/media";
import { ServiceAreasIntro } from "./service-areas-intro";

const serviceDetailLinkLabel = "Service details";

/**
 * Service detail template (FR-SERVICE-010, FR-SERVICE-011). One layout for all 11 services.
 * Required: hero, introduction, key points, process, FAQ and Quote CTA. Conditional: related
 * services, shown only when the page has an approved relationship (FR-GLOBAL-048).
 */
export function ServiceDetail({ service }: { service: Service }) {
  const related = relatedServices(service.slug);
  const hasRelated = related.length > 0;

  return (
    <>
      <Breadcrumb
        trail={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
        ]}
        current={service.name}
        currentHref={serviceHref(service.slug)}
      />
      <PageHero
        eyebrow={servicesHeroEyebrow}
        title={service.name}
        description={service.summary}
        secondaryAction={{ label: "Explore Services", href: "/services" }}
        photo={service.image ?? servicePhoto(service.slug)}
      />
      <IntroductionSection service={service} />
      {service.role === "overview" ? (
        <>
          <RoutingSection service={service} />
          <ProcessSection heading={serviceDetailSections.decisionPath} steps={service.decisionPath} />
        </>
      ) : (
        <>
          <FeatureSection
            heading={serviceDetailSections.keyPoints}
            items={service.keyPoints}
            tone="secondary"
            photo={servicePhoto(service.slug) === photos.workshop ? photos.darkWindshield : photos.workshop}
          />
          <ProcessSection heading={inquiryJourney.heading} steps={inquiryJourney.steps} />
        </>
      )}
      <RelatedContentSection
        heading={serviceDetailSections.related}
        items={related.map((item) => ({
          title: item.name,
          href: serviceHref(item.slug),
          linkLabel: serviceDetailLinkLabel,
        }))}
        tone="secondary"
      />
      {/* Tones alternate whether or not the related section is shown. */}
      <ServiceAreasIntro tone={hasRelated ? "main" : "secondary"} />
      <FaqSection
        heading={{ eyebrow: serviceDetailSections.faqEyebrow, title: `${service.name} questions` }}
        items={service.faq}
        tone={hasRelated ? "secondary" : "main"}
      />
      <CtaSection heading={serviceQuoteCta} />
    </>
  );
}

/** Page-specific introduction, with the trademark note where a brand name appears. */
function IntroductionSection({ service }: { service: Service }) {
  return (
    <Section>
      <Container>
        <Reveal className="flex max-w-[760px] flex-col gap-6">
          <SectionHeading {...serviceDetailSections.introduction} />
          {service.introduction.map((paragraph) => (
            <p key={paragraph} className="text-body-large text-text-secondary">
              {paragraph}
            </p>
          ))}
          {service.trademarkNote ? (
            <p className="text-body-small rounded-medium border border-border-subtle bg-background-secondary p-4 text-text-secondary">
              {service.trademarkNote}
            </p>
          ) : null}
        </Reveal>
      </Container>
    </Section>
  );
}

/** Key points of an overview page: the specific pages it routes to (docs/09 Sections 5.4 and 7.1). */
function RoutingSection({ service }: { service: OverviewService }) {
  const targets = routingTargets(service);
  return (
    <Section tone="secondary">
      <Container>
        <div className="flex flex-col gap-10">
          <Reveal>
            <SectionHeading {...serviceDetailSections.routing} className="max-w-[680px]" />
          </Reveal>
          <StaggerContainer as="ul" className="grid gap-6 tablet:grid-cols-2 desktop:grid-cols-3">
            {targets.map(({ service: target, reason }) => (
              <li key={target.slug} className="flex">
                <ServiceCard
                  title={target.name}
                  description={reason}
                  href={serviceHref(target.slug)}
                  linkLabel={serviceDetailLinkLabel}
                  linkContext={target.name}
                  photo={servicePhoto(target.slug)}
                />
              </li>
            ))}
          </StaggerContainer>
        </div>
      </Container>
    </Section>
  );
}
