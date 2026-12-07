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
 * Above the fold, so it has only the CSS entrance (`hero-rise`, `hero-settle`). It starts with the
 * first paint, and the H1 and actions stay fully visible while they settle.
 */
export function PageHero({ eyebrow, title, description, secondaryAction, media }: PageHeroProps) {
  return (
    <section data-surface="dark" className="bg-background-dark text-text-inverse">
      <Container className="grid items-center gap-10 py-16 tablet:py-24 tablet:grid-cols-2 desktop:gap-16">
        <div className="flex flex-col gap-6">
          <p className="text-nav hero-rise text-text-link-inverse">{eyebrow}</p>
          <h1 className="text-display hero-settle [--hero-order:1]">{title}</h1>
          <p className="text-body-large hero-rise max-w-[455px] text-text-inverse [--hero-order:2]">
            {description}
          </p>
          <p className="text-body-large hero-rise font-semibold text-text-inverse [--hero-order:3]">
            {site.tagline}
          </p>
          <div className="hero-settle flex flex-col gap-3 [--hero-order:4] tablet:flex-row tablet:flex-wrap">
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
            className="text-nav transition-feedback hero-rise inline-flex min-h-[44px] w-fit items-center gap-2 rounded-small text-text-link-inverse [--hero-order:5] hover:text-brand-primary"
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
