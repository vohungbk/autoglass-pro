import { DesktopNavigation } from "@/components/navigation/desktop-navigation";
import { MobileNavigation } from "@/components/navigation/mobile-navigation";
import { ButtonLink } from "@/components/ui/button";
import { PhoneIcon } from "@/components/ui/icons";
import { quoteCta } from "@/content/navigation";
import { contact } from "@/content/site";
import { Container } from "./container";
import { Wordmark } from "./wordmark";

/**
 * Global sticky header (FR-GLOBAL-001 to 015). It never hides on scroll.
 * Desktop (1200px and up): wordmark, primary navigation, phone, quote CTA.
 * Below 1200px: wordmark, phone, quote CTA, menu button that opens the drawer.
 */
export function Header() {
  return (
    <header
      data-surface="dark"
      className="sticky top-0 z-40 border-b border-brand-secondary bg-background-dark text-text-inverse"
    >
      {/* Below 768px the gaps are 0 and the wordmark is 16px, so all controls fit at 320px. */}
      <Container className="flex min-h-16 items-center tablet:min-h-18 tablet:gap-3 desktop:gap-6">
        <Wordmark className="mr-auto text-[16px] leading-5 tablet:text-h5 desktop:mr-0" />
        <DesktopNavigation className="mr-auto hidden desktop:block" />
        <a
          href={contact.phoneHref}
          aria-label={`Call ${contact.phoneDisplay}`}
          className="text-nav transition-feedback inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-2 rounded-small text-text-inverse hover:text-brand-primary"
        >
          <PhoneIcon />
          <span className="hidden tablet:inline">{contact.phoneDisplay}</span>
        </a>
        <ButtonLink href={quoteCta.href} size="sm" className="shrink-0">
          {quoteCta.label}
        </ButtonLink>
        <MobileNavigation className="shrink-0 desktop:hidden" />
      </Container>
    </header>
  );
}
