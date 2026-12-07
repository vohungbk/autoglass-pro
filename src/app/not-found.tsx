import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { notFoundPage } from "@/content/not-found";

export const metadata: Metadata = {
  title: notFoundPage.metaTitle,
};

/** Custom 404, shown inside the normal header and footer with HTTP status 404 (FR-GLOBAL-040, FR-GLOBAL-041). */
export default function NotFound() {
  return (
    <Section>
      <Container className="flex max-w-[760px] flex-col gap-6">
        <h1 className="text-h1">{notFoundPage.title}</h1>
        <p className="text-body-large text-text-secondary">{notFoundPage.description}</p>
        <div className="flex flex-col gap-3 tablet:flex-row">
          {notFoundPage.links.map((link, index) => (
            <ButtonLink key={link.href} href={link.href} variant={index === 0 ? "primary" : "outline"}>
              {link.label}
            </ButtonLink>
          ))}
        </div>
      </Container>
    </Section>
  );
}
