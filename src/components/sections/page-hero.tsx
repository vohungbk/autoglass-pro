import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { PhoneIcon } from "@/components/ui/icons";
import { quoteCta, type NavLink } from "@/content/navigation";
import { contact, site } from "@/content/site";

type PageHeroProps = {
  eyebrow: string;
  /** Content of the page's only H1. */
  title: ReactNode;
  description: string;
  /** Second action next to the Quote CTA. */
  secondaryAction: NavLink;
  /** Image area, shown from tablet up. An approved image, or `ImagePending` while OQ-20 is open. */
  media: ReactNode;
};

/**
 * Dark page hero: eyebrow, H1, description, tagline, Quote CTA, a second action and the demo phone.
 * Above the fold, so it is not animated.
 */
export function PageHero({ eyebrow, title, description, secondaryAction, media }: PageHeroProps) {
  return (
    <section data-surface="dark" className="bg-background-dark text-text-inverse">
      <Container className="grid items-center gap-10 py-16 tablet:py-24 tablet:grid-cols-2 desktop:gap-16">
        <div className="flex flex-col gap-6">
          <p className="text-nav text-text-link-inverse">{eyebrow}</p>
          <h1 className="text-display">{title}</h1>
          <p className="text-body-large max-w-[455px] text-text-inverse">{description}</p>
          <p className="text-body-large font-semibold text-text-inverse">{site.tagline}</p>
          <div className="flex flex-col gap-3 tablet:flex-row tablet:flex-wrap">
            <ButtonLink href={quoteCta.href} size="md">
              {quoteCta.label}
            </ButtonLink>
            <ButtonLink href={secondaryAction.href} variant="secondary" size="md">
              {secondaryAction.label}
            </ButtonLink>
          </div>
          <a
            href={contact.phoneHref}
            aria-label={`Call ${contact.phoneDisplay}`}
            className="text-nav transition-feedback inline-flex min-h-[44px] w-fit items-center gap-2 rounded-small text-text-link-inverse hover:text-brand-primary"
          >
            <PhoneIcon />
            {contact.phoneDisplay}
          </a>
        </div>
        {media}
      </Container>
    </section>
  );
}
