import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { pageMetadata, pageStructuredData } from "@/lib/seo";
import { pagePhotos } from "@/content/media";
import { CtaSection } from "@/components/sections/cta-section";
import { FaqSection } from "@/components/sections/faq-section";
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

const seo = {
  path: "/services",
  title: servicesOverviewPage.metaTitle,
  description: servicesOverviewPage.metaDescription,
  pageType: "CollectionPage",
} as const;

export const metadata: Metadata = pageMetadata(seo);

/** Services Overview (Roadmap Phase 7). Section order follows the approved Figma Services Overview. */
export default function ServicesPage() {
  return (
    <>
      <JsonLd data={pageStructuredData(seo)} />
      <PageHero
        eyebrow={servicesHeroEyebrow}
        title={servicesOverviewPage.hero.title}
        description={servicesOverviewPage.hero.description}
        secondaryAction={{ label: "Explore Services", href: serviceDirectoryHref }}
        photo={pagePhotos.services}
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
