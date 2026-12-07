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
import { faqContent, finalCtaContent, processContent } from "@/content/home";

/** Homepage (Roadmap Phase 5). Section order follows the approved Figma Homepage design. */
export default function HomePage() {
  return (
    <>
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
