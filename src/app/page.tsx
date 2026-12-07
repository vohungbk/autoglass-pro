import {
  FaqSection,
  FeaturedServicesSection,
  FinalCtaSection,
  HeroSection,
  InsuranceSection,
  ProcessSection,
  ServiceAreasSection,
  ServicesOverviewSection,
  WhySection,
} from "@/components/home/homepage-sections";

/** Homepage (Roadmap Phase 5). Section order follows the approved Figma Homepage design. */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesOverviewSection />
      <FeaturedServicesSection />
      <WhySection />
      <ProcessSection />
      <ServiceAreasSection />
      <InsuranceSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
