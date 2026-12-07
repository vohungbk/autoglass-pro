import type { Metadata } from "next";
import {
  FeaturedServicesSection,
  HeroSection,
  InsuranceSection,
  ServiceAreasSection,
  ServicesOverviewSection,
  WhySection,
} from "@/components/home/homepage-sections";
import { ServiceTicker } from "@/components/home/service-ticker";
import { CtaSection } from "@/components/sections/cta-section";
import { FaqSection } from "@/components/sections/faq-section";
import { ProcessSection } from "@/components/sections/process-section";
import { JsonLd } from "@/components/seo/json-ld";
import { faqContent, finalCtaContent, homeMeta, processContent } from "@/content/home";
import { pageMetadata, pageStructuredData, websiteStructuredData } from "@/lib/seo";

const seo = { path: "/", title: homeMeta.title, description: homeMeta.description } as const;

export const metadata: Metadata = pageMetadata(seo);

/** Homepage (Roadmap Phase 5). Section order follows the approved Figma Homepage design. */
export default function HomePage() {
  return (
    <>
      <JsonLd data={websiteStructuredData()} />
      <JsonLd data={pageStructuredData(seo)} />
      <HeroSection />
      <ServiceTicker />
      <ServicesOverviewSection />
      <FeaturedServicesSection />
      <WhySection />
      <ProcessSection
        heading={{
          eyebrow: processContent.eyebrow,
          title: processContent.title,
          description: processContent.description,
        }}
        steps={processContent.steps}
        tone="secondary"
      />
      <ServiceAreasSection />
      <InsuranceSection />
      <FaqSection
        heading={{
          eyebrow: faqContent.eyebrow,
          title: faqContent.title,
          description: faqContent.description,
        }}
        items={faqContent.items}
        defaultOpenIds={[faqContent.items[0].id]}
        tone="main"
      />
      <CtaSection heading={finalCtaContent} />
    </>
  );
}
