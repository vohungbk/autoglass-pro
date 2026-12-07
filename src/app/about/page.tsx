import type { Metadata } from "next";
import { CtaSection } from "@/components/sections/cta-section";
import { FeatureSection } from "@/components/sections/feature-section";
import { ImagePending } from "@/components/sections/image-pending";
import { InfoNote } from "@/components/sections/info-note";
import { PageHero } from "@/components/sections/page-hero";
import { TextSection } from "@/components/sections/text-section";
import { ButtonLink } from "@/components/ui/button";
import { aboutPage } from "@/content/about";
import { serviceQuoteCta } from "@/content/services/pages";
import { demoNotice } from "@/content/site";

export const metadata: Metadata = {
  title: aboutPage.metaTitle,
  description: aboutPage.metaDescription,
};

/** About Us (Roadmap Phase 9, FR-ABOUT-001 to FR-ABOUT-006). */
export default function AboutPage() {
  const { hero, introduction, values, serviceModel } = aboutPage;
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.description}
        secondaryAction={hero.secondaryAction}
        media={<ImagePending className="hidden h-full min-h-[320px] tablet:block" />}
      />
      <TextSection heading={introduction.heading} paragraphs={introduction.paragraphs} />
      <FeatureSection heading={values.heading} items={values.items} tone="secondary" />
      <TextSection heading={serviceModel.heading} paragraphs={serviceModel.paragraphs}>
        <InfoNote title={aboutPage.demoNoticeTitle}>{demoNotice}</InfoNote>
        <div className="flex flex-col gap-3 tablet:flex-row">
          {serviceModel.actions.map((action, index) => (
            <ButtonLink key={action.href} href={action.href} variant={index === 0 ? "secondary" : "outline"}>
              {action.label}
            </ButtonLink>
          ))}
        </div>
      </TextSection>
      <CtaSection heading={serviceQuoteCta} />
    </>
  );
}
