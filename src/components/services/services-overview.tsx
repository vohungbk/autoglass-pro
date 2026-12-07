import Link from "next/link";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ImagePending } from "@/components/sections/image-pending";
import { ImageTextSection } from "@/components/sections/image-text-section";
import { SectionHeading } from "@/components/sections/section-heading";
import { ServiceCard } from "@/components/sections/service-card";
import { serviceGroups, serviceHref, servicesInGroup } from "@/content/services";
import { servicesOverviewPage } from "@/content/services/pages";

const directoryId = "service-directory";

function groupAnchor(id: string): string {
  return `group-${id}`;
}

/** Links to the three groups of the directory below (Figma "Service categories"). */
export function ServiceCategoriesSection() {
  return (
    <Section>
      <Container>
        <div className="flex flex-col gap-8">
          <Reveal>
            <SectionHeading {...servicesOverviewPage.categories} className="max-w-[640px]" />
          </Reveal>
          <StaggerContainer as="ul" className="grid gap-4 tablet:grid-cols-3">
            {serviceGroups.map((group) => (
              <li key={group.id} className="flex">
                <Link
                  href={`#${groupAnchor(group.id)}`}
                  className="group transition-feedback flex min-h-[44px] w-full flex-col gap-1 rounded-medium border border-border-subtle bg-background-secondary px-5 py-4 text-text-primary hover:border-border-default motion-safe:hover:-translate-y-0.5"
                >
                  <span className="text-h4 flex items-center justify-between gap-2">
                    {group.label}
                    <span
                      aria-hidden="true"
                      className="transition-feedback text-text-link motion-safe:group-hover:translate-y-0.5"
                    >
                      ↓
                    </span>
                  </span>
                  <span className="text-body-small text-text-secondary">{group.description}</span>
                </Link>
              </li>
            ))}
          </StaggerContainer>
        </div>
      </Container>
    </Section>
  );
}

/** All 11 service cards in the Repair, Replacement and Specialty groups (FR-SERVICE-001, FR-SERVICE-003). */
export function ServiceDirectorySection() {
  return (
    <Section tone="secondary" id={directoryId}>
      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeading {...servicesOverviewPage.directory} className="max-w-[680px]" />
        </Reveal>
        {serviceGroups.map((group) => (
          <div key={group.id} className="flex flex-col gap-6">
            <h3 id={groupAnchor(group.id)} className="text-h3">
              {group.label}
            </h3>
            <StaggerContainer as="ul" className="grid gap-6 tablet:grid-cols-2 desktop:grid-cols-3">
              {servicesInGroup(group.id).map((service) => (
                <li key={service.slug} className="flex">
                  <ServiceCard
                    title={service.name}
                    description={service.cardDescription}
                    href={serviceHref(service.slug)}
                    linkLabel="Service details"
                    linkContext={service.name}
                    headingLevel={4}
                  />
                </li>
              ))}
            </StaggerContainer>
          </div>
        ))}
      </Container>
    </Section>
  );
}

/** Guidance to the right service, with the Insurance link (FR-SERVICE-002, FR-SERVICE-004). */
export function ServiceGuidanceSection() {
  const { items, ...heading } = servicesOverviewPage.guidance;
  return (
    <ImageTextSection media={<ImagePending className="h-[320px] w-full desktop:h-[420px]" />}>
      <SectionHeading {...heading} />
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li
            key={item.title}
            className="flex flex-col gap-1 rounded-medium border border-border-subtle bg-background-card p-4"
          >
            <h3 className="text-label text-text-primary">{item.title}</h3>
            <p className="text-body-small text-text-secondary">{item.description}</p>
            <ul className="flex flex-wrap gap-x-4">
              {item.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-nav transition-feedback inline-flex min-h-[44px] items-center rounded-small text-text-link underline underline-offset-4 hover:text-text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </ImageTextSection>
  );
}

export const serviceDirectoryHref = `#${directoryId}`;
