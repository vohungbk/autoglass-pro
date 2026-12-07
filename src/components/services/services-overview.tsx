import Link from "next/link";
import { Reveal } from "@/components/animations/reveal";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ImageTextSection } from "@/components/sections/image-text-section";
import { SectionHeading } from "@/components/sections/section-heading";
import { ServiceCard } from "@/components/sections/service-card";
import { Photo } from "@/components/ui/photo";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { photos, serviceGroupPhotos } from "@/content/media";
import { serviceGroups, serviceHref, servicesInGroup } from "@/content/services";
import { StickyShowcase } from "./sticky-showcase";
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
            {serviceGroups.map((group, index) => (
              <li key={group.id} className="flex">
                <Link
                  href={`#${groupAnchor(group.id)}`}
                  className="group transition-emphasis relative isolate flex min-h-[44px] w-full flex-col gap-8 overflow-hidden rounded-large border border-border-subtle bg-background-secondary p-6 text-text-primary hover:border-midnight-navy hover:text-text-inverse motion-safe:hover:-translate-y-1"
                >
                  <span
                    aria-hidden="true"
                    className="transition-emphasis absolute inset-0 -z-10 origin-bottom scale-y-0 bg-background-dark group-hover:scale-y-100"
                  />
                  <span className="flex items-center justify-between">
                    <span
                      aria-hidden="true"
                      className="text-nav transition-emphasis text-text-link group-hover:text-brand-primary"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden="true"
                      className="transition-emphasis inline-flex size-10 items-center justify-center rounded-pill border border-border-default group-hover:border-brand-primary group-hover:bg-brand-primary group-hover:text-text-primary motion-safe:group-hover:rotate-135"
                    >
                      <ArrowUpRightIcon className="size-4" />
                    </span>
                  </span>
                  <span className="flex flex-col gap-2">
                    <span className="text-h3">{group.label}</span>
                    <span className="text-body-small transition-emphasis text-text-secondary group-hover:text-text-inverse/80">
                      {group.description}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </StaggerContainer>
        </div>
      </Container>
    </Section>
  );
}

/**
 * All 11 service cards in the Repair, Replacement and Specialty groups (FR-SERVICE-001, FR-SERVICE-003).
 * From desktop up a sticky photo beside the groups follows the group in view.
 */
export function ServiceDirectorySection() {
  return (
    <Section tone="secondary" id={directoryId}>
      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeading {...servicesOverviewPage.directory} className="max-w-[680px]" />
        </Reveal>
        <StickyShowcase
          panels={serviceGroups.map((group) => ({
            id: group.id,
            label: group.label,
            photo: serviceGroupPhotos[group.id],
          }))}
        >
          {serviceGroups.map((group, index) => (
            <div
              key={group.id}
              data-showcase={group.id}
              className="group/block flex scroll-mt-28 flex-col gap-6"
            >
              <h3
                id={groupAnchor(group.id)}
                className="text-h3 flex scroll-mt-28 items-center gap-4"
              >
                <span
                  aria-hidden="true"
                  className="text-nav transition-emphasis inline-flex size-11 items-center justify-center rounded-pill border-2 border-border-subtle text-text-secondary group-data-[active=true]/block:border-brand-primary group-data-[active=true]/block:bg-background-dark group-data-[active=true]/block:text-brand-primary"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                {group.label}
              </h3>
              <StaggerContainer as="ul" className="grid gap-6 tablet:grid-cols-2">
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
        </StickyShowcase>
      </Container>
    </Section>
  );
}

/** Guidance to the right service, with the Insurance link (FR-SERVICE-002, FR-SERVICE-004). */
export function ServiceGuidanceSection() {
  const { items, ...heading } = servicesOverviewPage.guidance;
  return (
    <ImageTextSection
      media={
        <Photo
          photo={photos.crackedSideWindow}
          sizes="(width >= 768px) 50vw, 100vw"
          className="aspect-[4/3] desktop:aspect-[5/4]"
        />
      }
    >
      <SectionHeading {...heading} />
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li
            key={item.title}
            className="transition-emphasis flex flex-col gap-1 rounded-medium border border-border-subtle bg-background-card p-5 hover:border-border-default hover:shadow-card"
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
