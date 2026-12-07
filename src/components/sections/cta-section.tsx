import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { OrbitRings } from "@/components/decor/orbit-rings";
import { PointerGlow } from "@/components/decor/pointer-glow";
import { ButtonLink } from "@/components/ui/button";
import { PhoneIcon } from "@/components/ui/icons";
import { quoteCta, type NavLink } from "@/content/navigation";
import { contact } from "@/content/site";
import { ArrowNudge } from "@/components/ui/arrow-nudge";
import { SectionHeading, type SectionHeadingContent } from "./section-heading";

type CtaSectionProps = {
  heading: SectionHeadingContent;
  /** Primary action. Defaults to the global Quote CTA, which leads to /contact (FR-GLOBAL-050). */
  action?: NavLink;
  /** Shows the demo phone action next to the primary action. Defaults to true. */
  showPhone?: boolean;
};

/**
 * Dark call-to-action band: heading, primary action and the demo phone action.
 * Large turning rings, a dot texture and a pointer glow sit behind the content.
 */
export function CtaSection({ heading, action = quoteCta, showPhone = true }: CtaSectionProps) {
  return (
    <Section tone="dark" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="dot-grid absolute inset-y-0 right-0 w-1/2 opacity-30 [mask-image:linear-gradient(to_left,black,transparent)]" />
        <OrbitRings className="absolute top-1/2 right-[-12%] w-[560px] -translate-y-1/2 tablet:w-[680px] desktop:right-[-6%]" />
        <div className="absolute top-0 left-0 h-px w-full bg-linear-to-r from-transparent via-brand-primary/50 to-transparent" />
        <PointerGlow />
      </div>
      <Container>
        <Reveal className="flex flex-col gap-10 py-4 tablet:flex-row tablet:items-end tablet:justify-between tablet:gap-12 desktop:py-8">
          <SectionHeading {...heading} tone="dark" className="max-w-[680px] [&_h2]:text-h1" />
          <div className="flex flex-col gap-4 tablet:items-end">
            <ButtonLink href={action.href} size="md" className="group px-6">
              {action.label}
              <ArrowNudge />
            </ButtonLink>
            {showPhone ? (
              <a
                href={contact.phoneHref}
                aria-label={`Call ${contact.phoneDisplay}`}
                className="text-nav transition-feedback inline-flex min-h-[44px] items-center gap-3 rounded-small text-text-inverse hover:text-brand-primary"
              >
                <span className="inline-flex size-9 items-center justify-center rounded-pill border border-white/20 text-brand-primary">
                  <PhoneIcon className="size-4" />
                </span>
                {contact.phoneDisplay}
              </a>
            ) : null}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
