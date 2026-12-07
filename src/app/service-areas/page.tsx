import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { pageMetadata, pageStructuredData } from "@/lib/seo";
import { pagePhotos } from "@/content/media";
import { CoverageIntroSection, ServicesGuideSection } from "@/components/locations/service-areas-overview";
import { CtaSection } from "@/components/sections/cta-section";
import { FaqSection } from "@/components/sections/faq-section";
import { PageHero } from "@/components/sections/page-hero";
import { RelatedContentSection } from "@/components/sections/related-content-section";
import { locationHref, locations } from "@/content/locations";
import { serviceAreasOverviewPage } from "@/content/locations/pages";
import { serviceQuoteCta, servicesHeroEyebrow } from "@/content/services/pages";

const seo = {
  path: "/service-areas",
  title: serviceAreasOverviewPage.metaTitle,
  description: serviceAreasOverviewPage.metaDescription,
  pageType: "CollectionPage",
} as const;

export const metadata: Metadata = pageMetadata(seo);

/** Service Areas Overview (Roadmap Phase 8). Section order follows the approved Figma Service Areas Overview. */
export default function ServiceAreasPage() {
  const { hero, directory, faq } = serviceAreasOverviewPage;
  return (
    <>
      <JsonLd data={pageStructuredData(seo)} />
      <PageHero
        eyebrow={servicesHeroEyebrow}
        title={hero.title}
        description={hero.description}
        secondaryAction={hero.secondaryAction}
        photo={pagePhotos.serviceAreas}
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
        pin
      />
      <ServicesGuideSection />
      <FaqSection heading={faq.heading} items={faq.items} />
      <CtaSection heading={serviceQuoteCta} />
    </>
  );
}
