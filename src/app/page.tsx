import {
  FeaturedServicesSection,
  HeroSection,
  InsuranceSection,
  ServiceAreasSection,
  ServicesOverviewSection,
  WhySection,
} from "@/components/home/homepage-sections";
import { CtaSection } from "@/components/sections/cta-section";
import { FaqSection } from "@/components/sections/faq-section";
import { ProcessSection } from "@/components/sections/process-section";
import { faqContent, finalCtaContent, processContent } from "@/content/home";

/** Homepage (Roadmap Phase 5). Section order follows the approved Figma Homepage design. */
export default function HomePage() {
  return (
    <>
      <HeroSection />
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
      />
      <CtaSection heading={finalCtaContent} />
    </>
  );
}
