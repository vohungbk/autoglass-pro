import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { PhoneIcon } from "@/components/ui/icons";
import { quoteCta, type NavLink } from "@/content/navigation";
import { contact } from "@/content/site";
import { SectionHeading, type SectionHeadingContent } from "./section-heading";

type CtaSectionProps = {
  heading: SectionHeadingContent;
  /** Primary action. Defaults to the global Quote CTA, which leads to /contact (FR-GLOBAL-050). */
  action?: NavLink;
  /** Shows the demo phone action next to the primary action. Defaults to true. */
  showPhone?: boolean;
};

/** Dark call-to-action band: heading, primary action and the demo phone action. */
export function CtaSection({ heading, action = quoteCta, showPhone = true }: CtaSectionProps) {
  return (
    <Section tone="dark">
      <Container>
        <Reveal className="flex flex-col gap-8 tablet:flex-row tablet:items-center tablet:justify-between tablet:gap-12">
          <SectionHeading {...heading} tone="dark" className="max-w-[640px]" />
          <div className="flex flex-col gap-4 tablet:items-end">
            <ButtonLink href={action.href} size="md">
              {action.label}
            </ButtonLink>
            {showPhone ? (
              <a
                href={contact.phoneHref}
                aria-label={`Call ${contact.phoneDisplay}`}
                className="text-nav transition-feedback inline-flex min-h-[44px] items-center gap-2 rounded-small text-text-link-inverse hover:text-brand-primary"
              >
                <PhoneIcon />
                {contact.phoneDisplay}
              </a>
            ) : null}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
