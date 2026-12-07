import { DesktopNavigation } from "@/components/navigation/desktop-navigation";
import { MobileNavigation } from "@/components/navigation/mobile-navigation";
import { ArrowNudge } from "@/components/ui/arrow-nudge";
import { ButtonLink } from "@/components/ui/button";
import { PhoneIcon } from "@/components/ui/icons";
import { quoteCta } from "@/content/navigation";
import { contact } from "@/content/site";
import { Container } from "./container";
import { Logo } from "./logo";
import { StickyHeader } from "./sticky-header";

/**
 * Global sticky header (FR-GLOBAL-001 to 015), light surface as in Figma ("Global / Desktop header",
 * "Global / Compact header"). It never hides on scroll; once scrolled it gets a stronger shadow.
 * Desktop (1200px and up): logo, primary navigation, phone, quote CTA.
 * Below 1200px: logo and the Menu button. The quote CTA and phone are in the menu drawer.
 */
export function Header() {
  return (
    <StickyHeader>
      {/* Figma: 62px compact bar, 70px desktop bar. Logo 165x31.5 mobile, 190x36 tablet, 205x39 desktop. */}
      <Container className="flex min-h-[61px] items-center justify-between gap-4 py-2 desktop:min-h-[69px] desktop:gap-8">
        <div className="flex min-w-0">
          <Logo surface="light" eager className="h-[31.5px] tablet:h-9 desktop:h-[39px]" />
        </div>
        <DesktopNavigation className="hidden desktop:block" />
        <div className="hidden items-center gap-3 desktop:flex">
          <a
            href={contact.phoneHref}
            aria-label={`Call ${contact.phoneDisplay}`}
            className="text-nav transition-feedback inline-flex min-h-[44px] items-center gap-2 rounded-pill px-3 text-text-link hover:bg-background-secondary"
          >
            <PhoneIcon className="size-4" />
            {contact.phoneDisplay}
          </a>
          <ButtonLink href={quoteCta.href} className="group w-[180px] rounded-pill!">
            {quoteCta.label}
            <ArrowNudge />
          </ButtonLink>
        </div>
        <MobileNavigation className="shrink-0 desktop:hidden" />
      </Container>
    </StickyHeader>
  );
}
