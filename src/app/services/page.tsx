import type { Metadata } from "next";
import { CtaSection } from "@/components/sections/cta-section";
import { FaqSection } from "@/components/sections/faq-section";
import { ImagePending } from "@/components/sections/image-pending";
import { PageHero } from "@/components/sections/page-hero";
import { ProcessSection } from "@/components/sections/process-section";
import { ServiceAreasIntro } from "@/components/services/service-areas-intro";
import {
  ServiceCategoriesSection,
  ServiceDirectorySection,
  ServiceGuidanceSection,
  serviceDirectoryHref,
} from "@/components/services/services-overview";
import {
  inquiryJourney,
  serviceQuoteCta,
  servicesHeroEyebrow,
  servicesOverviewPage,
} from "@/content/services/pages";

export const metadata: Metadata = {
  title: servicesOverviewPage.metaTitle,
  description: servicesOverviewPage.metaDescription,
};

/** Services Overview (Roadmap Phase 7). Section order follows the approved Figma Services Overview. */
export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow={servicesHeroEyebrow}
        title={servicesOverviewPage.hero.title}
        description={servicesOverviewPage.hero.description}
        secondaryAction={{ label: "Explore Services", href: serviceDirectoryHref }}
        media={<ImagePending className="hidden h-full min-h-[320px] tablet:block" />}
      />
      <ServiceCategoriesSection />
      <ServiceDirectorySection />
      <ServiceGuidanceSection />
      <ProcessSection heading={inquiryJourney.heading} steps={inquiryJourney.steps} tone="secondary" />
      <ServiceAreasIntro />
      <FaqSection heading={servicesOverviewPage.faq.heading} items={servicesOverviewPage.faq.items} />
      <CtaSection heading={serviceQuoteCta} />
    </>
  );
}
