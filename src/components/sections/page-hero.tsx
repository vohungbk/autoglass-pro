import type { ReactNode } from "react";
import { Parallax } from "@/components/animations/parallax";
import { Container } from "@/components/layout/container";
import { PointerGlow } from "@/components/decor/pointer-glow";
import { PointerParallax } from "@/components/decor/pointer-parallax";
import { StripedCircle, TickRing, WireRings } from "@/components/decor/wire-rings";
import { ArrowNudge } from "@/components/ui/arrow-nudge";
import { ButtonLink } from "@/components/ui/button";
import { PhoneIcon } from "@/components/ui/icons";
import { Photo } from "@/components/ui/photo";
import type { Photo as PhotoData } from "@/content/media";
import { quoteCta, type NavLink } from "@/content/navigation";
import { contact, site } from "@/content/site";
import { AccentTitle } from "./accent-title";

type PageHeroProps = {
  eyebrow: string;
  /** Content of the page's only H1. */
  title: ReactNode;
  description: string;
  /** Second action next to the Quote CTA. */
  secondaryAction: NavLink;
  /** Photo on the right from tablet up, below the text on mobile. */
  photo: PhotoData;
};

/**
 * Light split hero (Figma "Page hero"): text on the left, a circular photo on the right.
 * The photo sits inside a turning wireframe ring field with a tick ring and a striped cyan circle.
 * Above the fold, so the entrance is pure CSS (`hero-rise`, `hero-settle`, `hero-pop`) and starts
 * with the first paint. The H1 and the actions stay fully visible while they settle.
 */
export function PageHero({ eyebrow, title, description, secondaryAction, photo }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-background-secondary text-text-primary">
      <HeroBackdrop />
      <Container className="grid items-center gap-12 pt-10 pb-16 tablet:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] tablet:py-20 desktop:gap-16 desktop:py-24">
        <div className="flex flex-col gap-6">
          <p className="text-nav hero-rise flex items-center gap-3 text-text-link">
            <span aria-hidden="true" className="size-2 rounded-pill bg-brand-primary" />
            {eyebrow}
          </p>
          <h1 className="text-display hero-settle [--hero-order:1]">
            {typeof title === "string" ? <AccentTitle text={title} /> : title}
          </h1>
          <p className="text-body-large hero-rise max-w-[500px] text-text-secondary [--hero-order:2]">
            {description}
          </p>
          <p className="text-body-large hero-rise font-semibold text-text-primary [--hero-order:3]">
            {site.tagline}
          </p>
          <div className="hero-settle flex flex-col gap-3 pt-2 [--hero-order:4] tablet:flex-row tablet:flex-wrap">
            <ButtonLink
              href={contact.phoneHref}
              variant="secondary"
              size="md"
              aria-label={`Call ${contact.phoneDisplay}`}
              className="rounded-pill! px-6!"
            >
              <PhoneIcon className="size-4 text-brand-primary" />
              {contact.phoneDisplay}
            </ButtonLink>
            <ButtonLink href={quoteCta.href} size="md" className="group rounded-pill! px-6!">
              {quoteCta.label}
              <ArrowNudge />
            </ButtonLink>
            <ButtonLink
              href={secondaryAction.href}
              variant="outline"
              size="md"
              className="rounded-pill! bg-transparent! px-6!"
            >
              {secondaryAction.label}
            </ButtonLink>
          </div>
        </div>
        <HeroPhoto photo={photo} />
      </Container>
    </section>
  );
}

/** Soft white light, a hairline grid and a cyan glow that follows the pointer behind the hero content. */
function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="line-grid hero-fade absolute inset-0 opacity-70" />
      <div className="absolute -top-60 -left-40 size-[760px] rounded-pill bg-[radial-gradient(circle,rgb(255_255_255/0.95),transparent_65%)]" />
      <div className="absolute top-1/3 right-[-12%] size-[640px] rounded-pill bg-[radial-gradient(circle,rgb(25_185_230/0.14),transparent_62%)]" />
      <PointerGlow />
    </div>
  );
}

/**
 * Circular photo framed by a white border and a turning tick ring, with a wireframe ring field
 * behind it and a striped cyan circle at the upper left. The layers follow the pointer at
 * different depths (mouse parallax) and the photo shifts the other way inside its circle.
 */
function HeroPhoto({ photo }: { photo: PhotoData }) {
  return (
    <PointerParallax className="relative mx-auto aspect-square w-full max-w-[460px] tablet:max-w-[560px] desktop:mr-0">
      <div className="pointer-shift absolute inset-0 [--depth:-6]">
        <WireRings className="hero-fade absolute top-1/2 left-1/2 w-[128%] max-w-none -translate-x-1/2 -translate-y-1/2" />
      </div>
      <div className="pointer-shift absolute top-[2%] left-[4%] size-[40%] [--depth:22]">
        <StripedCircle className="hero-pop size-full" />
      </div>
      <div className="pointer-shift absolute inset-[3%] [--depth:6]">
        <TickRing className="hero-fade size-full" />
      </div>
      <div className="pointer-shift absolute inset-[11%] [--depth:12]">
        <div className="hero-pop size-full overflow-hidden rounded-pill border-[6px] border-background-main bg-background-dark shadow-[0_30px_70px_-20px_rgb(16_28_44/0.45)] tablet:border-8">
          <div className="pointer-shift size-full [--depth:-10]">
            <Parallax distance={-24}>
              <Photo
                photo={photo}
                priority
                sizes="(width >= 1200px) 440px, (width >= 768px) 40vw, 80vw"
                className="hero-media-settle aspect-square scale-110"
                imageClassName="object-[50%_40%]"
              />
            </Parallax>
          </div>
        </div>
      </div>
      <div className="pointer-shift absolute right-[6%] bottom-[10%] [--depth:30]">
        <span
          aria-hidden="true"
          className="hero-pop block size-5 rounded-pill border-4 border-background-main bg-brand-primary shadow-card"
        />
      </div>
    </PointerParallax>
  );
}
