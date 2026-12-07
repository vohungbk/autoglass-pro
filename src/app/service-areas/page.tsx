import type { Metadata } from "next";
import { CoverageIntroSection, ServicesGuideSection } from "@/components/locations/service-areas-overview";
import { CtaSection } from "@/components/sections/cta-section";
import { FaqSection } from "@/components/sections/faq-section";
import { ImagePending } from "@/components/sections/image-pending";
import { PageHero } from "@/components/sections/page-hero";
import { RelatedContentSection } from "@/components/sections/related-content-section";
import { locationHref, locations } from "@/content/locations";
import { serviceAreasOverviewPage } from "@/content/locations/pages";
import { serviceQuoteCta, servicesHeroEyebrow } from "@/content/services/pages";

export const metadata: Metadata = {
  title: serviceAreasOverviewPage.metaTitle,
  description: serviceAreasOverviewPage.metaDescription,
};

/** Service Areas Overview (Roadmap Phase 8). Section order follows the approved Figma Service Areas Overview. */
export default function ServiceAreasPage() {
  const { hero, directory, faq } = serviceAreasOverviewPage;
  return (
    <>
      <PageHero
        eyebrow={servicesHeroEyebrow}
        title={hero.title}
        description={hero.description}
        secondaryAction={hero.secondaryAction}
        media={<ImagePending className="hidden h-full min-h-[320px] tablet:block" />}
      />
      <CoverageIntroSection />
      <RelatedContentSection
        heading={directory.heading}
        items={locations.map((location) => ({
          title: location.name,
          meta: directory.cardMeta,
          href: locationHref(location.slug),
          linkLabel: directory.linkLabel,
        }))}
        tone="secondary"
      />
      <ServicesGuideSection />
      <FaqSection heading={faq.heading} items={faq.items} />
      <CtaSection heading={serviceQuoteCta} />
    </>
  );
}
