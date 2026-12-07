# AutoGlass Pro — Animation Guidelines

Status: Current. Describes the motion implemented in the repository. Built in Phase 3, used from Phase 4, refined in Phase 11, and extended in the later visual rework.

Sources: `02-TECHNICAL_SPEC.md` (section 9), `04-CLAUDE.md` (section 5), `06-BRAND_GUIDELINES.md` (sections 14, 16, 17), the tokens in `src/app/globals.css`, and the animation code listed in Section 3.

## 1. Principles and visual character

- Motion is purposeful and calm, like a professional automotive service brand (Brand Guidelines, principle 8).
- Content must be readable and usable without any animation. Server HTML is complete and visible.
- Every animation, including decorative motion, is off under `prefers-reduced-motion: reduce`.
- No bouncy, elastic or spinning-fast motion. Decorative loops are slow and stay in the background.
- Decorative layers are hidden from assistive technology and never receive pointer events.

## 2. Tokens

All tokens live in `src/app/globals.css`.

| Token | Value | Use |
| ----- | ----- | --- |
| `--motion-feedback` | 120 ms | Hover, press and state changes (color, border, shadow). |
| `--motion-movement` | 180 ms | Elements that appear or move. |
| `--motion-emphasis` | 400 ms | Interactive transitions that should read clearly: image zoom on hover, card accents, accordion and menu panels. |
| `--motion-reveal` | 900 ms | Content that enters on scroll. |
| `--motion-entrance` | 1000 ms | Hero entrance on page load. |
| `--ease-standard` | `cubic-bezier(0, 0, 0.58, 1)` | Feedback and movement. |
| `--ease-entrance` | `cubic-bezier(0.16, 1, 0.3, 1)` | Reveals, entrances and emphasis transitions. |

`--motion-feedback` and `--motion-movement` are the Phase 2 tokens. `--motion-emphasis`, `--motion-reveal`, `--motion-entrance` and `--ease-entrance` were added in the visual rework.

All five durations become `0ms` under `prefers-reduced-motion: reduce`.

Rules:

- Read durations and easings from the tokens. CSS uses them directly (`transition-feedback`, `transition-emphasis`, `duration-(--motion-reveal)`, `ease-entrance`).
- GSAP code gets them from `useMotion` as `tokens.feedback`, `tokens.movement`, `tokens.reveal` (seconds), `tokens.ease` and `tokens.entranceEase`.
- `tokens.ease` and `tokens.entranceEase` are GSAP eases named `ag-standard` and `ag-entrance`. They use the same bezier values as the CSS tokens. If a CSS easing changes, update `EASE_STANDARD_BEZIER` or `EASE_ENTRANCE_BEZIER` in `src/lib/animation/gsap.ts`.

Infrastructure values that are not tokens (in `src/lib/animation/reveal.ts` and `globals.css`):

| Value | Setting |
| ----- | ------- |
| Reveal travel | 40 px upward (`REVEAL_DISTANCE`). `distance={0}` gives a fade only. |
| Reveal start | Element top reaches 88% of the viewport height (`REVEAL_START`). |
| Stagger step | 100 ms. |
| Stagger spread | First to last item never spans more than 600 ms. Long lists get a shorter step. |
| Hero entrance | 28 px travel. Each `--hero-order` step waits 90 ms. |

Known exceptions to the token rule (hard-coded values in the current code):

- `MediaReveal` uses a 1.3 s duration and the GSAP `expo.out` ease.
- `ProcessTimeline` staggers its steps by 120 ms and moves them 32 px.
- The hero photo utilities (`hero-pop`, `hero-media-settle`, `hero-fade`), the service card photo zoom (1200 ms) and the decorative loops use fixed CSS durations.

## 3. Where the code lives

| Path | Purpose |
| ---- | ------- |
| `src/lib/animation/gsap.ts` | Registers GSAP, ScrollTrigger, CustomEase and the two project eases once. Browser only. |
| `src/lib/animation/tokens.ts` | Reads the motion tokens from CSS. |
| `src/lib/animation/reveal.ts` | `reveal()`, `alreadyRevealed()`, `defaultStagger()`, `REVEAL_START`, `REVEAL_DISTANCE`. |
| `src/hooks/use-motion.ts` | `useMotion`: scoped, reduced-motion-aware GSAP hook. |
| `src/hooks/use-reduced-motion.ts` | `useReducedMotion`: the preference as React state. |
| `src/components/animations/reveal.tsx` | `Reveal`: fades and lifts a block in once. |
| `src/components/animations/stagger-container.tsx` | `StaggerContainer`: reveals direct children one by one. Optional `highlight` marks one active child. |
| `src/components/animations/media-reveal.tsx` | `MediaReveal`: opens a photo from the bottom while the image settles from a zoom. |
| `src/components/animations/parallax.tsx` | `Parallax`: scroll-linked vertical shift for decorative layers and photos. |
| `src/components/decor/orbit-rings.tsx` | `OrbitRings` (turning rings with dots) and `FloatingDots`. |
| `src/components/decor/wire-rings.tsx` | `WireRings`, `TickRing` (turning rings) and `StripedCircle` (static). |
| `src/components/decor/pointer-parallax.tsx` | `PointerParallax`: layers shift with the pointer. |
| `src/components/decor/pointer-glow.tsx` | `PointerGlow`: a soft light that follows the pointer. |
| `src/components/layout/sticky-header.tsx` | Header shadow on scroll and the scroll progress bar. |
| `src/components/home/service-ticker.tsx` | `ServiceTicker`: looping ribbon of service names. |
| `src/components/home/service-area-radar.tsx` | `ServiceAreaRadar`: radar sweep and pulsing location nodes. |
| `src/components/services/sticky-showcase.tsx` | `StickyShowcase`: sticky photo panel that follows the active content block. |
| `src/components/sections/process-timeline.tsx` | `ProcessTimeline`: scroll-drawn process line. |
| `src/components/ui/button.tsx` | Button fill wipe and magnetic hover. |
| `src/components/ui/arrow-nudge.tsx` | `ArrowNudge`: arrow that moves on hover. |
| `src/app/globals.css` | Tokens, keyframes and motion utilities (Section 8). |

Components named in the technical spec but not built: RevealText, RevealImage, ParallaxImage, SplitText, and a standalone ScrollProgress component. The scroll progress bar is part of the sticky header instead.

## 4. GSAP and ScrollTrigger conventions

- Use GSAP for scroll-triggered, scroll-linked, sequenced or staggered motion. Use CSS for hover, focus, press and on-load entrances.
- Import GSAP only from `@/lib/animation/gsap`. Never `import gsap from "gsap"` in a component.
- Create tweens and ScrollTriggers only inside a `useMotion` setup. Never at module level or in render.
- Use selector strings or refs inside the scope. Do not query the whole document.
- Animate `opacity`, `transform`, `clip-path`, and SVG stroke values. Do not animate `width`, `height`, `top` or `left`.
- One-time reveals use `once: true`. Scroll-linked effects use `scrub` (`Parallax`, `ProcessTimeline`).
- Reveal animations animate `opacity` only for fading. Do not use GSAP `autoAlpha` or `visibility: hidden` on content that must stay accessible before it enters the viewport. Content stays available to screen readers and keyboard navigation before, during and after the reveal. Hidden content would drop out of the accessibility tree and the Tab order (Lighthouse `heading-order` audit).
- Do not add Lenis or smooth scrolling. No smooth scrolling is used.
- Do not add a second animation library.

## 5. Reduced motion

Requirements:

- When `prefers-reduced-motion: reduce` is on, there is no movement, no scroll-triggered animation and no decorative loop.
- Content is shown in its final state. Nothing stays hidden or half-hidden.
- The preference can change while the page is open. GSAP animation follows it without a reload.

How it works:

- `useMotion` runs its setup only inside `gsap.matchMedia` with `(prefers-reduced-motion: no-preference)`. When the preference turns on, GSAP reverts every tween and ScrollTrigger and clears inline styles.
- Every CSS keyframe utility applies its animation only inside `@media (prefers-reduced-motion: no-preference)`. CSS transitions use the duration tokens, which are 0 under `reduce`. The radar pulses are hidden under `reduce`, and the radar sweep uses `motion-reduce:hidden`.
- Pointer effects (`PointerParallax`, `PointerGlow`, magnetic hover) run only for `(pointer: fine) and (prefers-reduced-motion: no-preference)`.
- `ProcessTimeline` shows the full line and every step as reached.
- `StickyShowcase` keeps tracking the active block, because it carries content. Only its transitions are removed (the duration tokens are 0).
- The scroll progress bar in the header follows the scroll position directly, with no easing. It is a position indicator, so it stays on.
- `useReducedMotion()` returns the preference for React rendering decisions. Do not use it to drive GSAP.
- The server renders as if motion is allowed. The first client render matches, so there is no hydration error.

## 6. React lifecycle and cleanup

- Animation code runs in effects, never during render.
- Components that animate are Client Components (`"use client"`). Keep them small. Pages stay Server Components.
- `useMotion(scopeRef, setup, deps)` scopes selectors, handles reduced motion and reverts on unmount.
- Anything GSAP does not own needs a cleanup function returned from the setup or the effect: event listeners, `IntersectionObserver`, `requestAnimationFrame`, timers, and `data-*` attributes set on children.
- Do not store GSAP instances in module variables.
- React Strict Mode runs effects twice in development. Every setup must be safe to run, revert and run again.

## 7. Using the infrastructure

Fade a block in once when it scrolls into view:

```tsx
<Reveal>
  <ServiceIntro />
</Reveal>
```

Reveal a list one item after another:

```tsx
<StaggerContainer as="ul">
  <li>Windshield replacement</li>
  <li>Chip repair</li>
  <li>Side window repair</li>
</StaggerContainer>
```

Custom animation inside a Client Component:

```tsx
"use client";

import { useRef } from "react";
import { useMotion } from "@/hooks/use-motion";

export function Example() {
  const ref = useRef<HTMLDivElement>(null);

  useMotion(ref, ({ gsap, tokens }) => {
    gsap.from(".badge", { opacity: 0, duration: tokens.movement, ease: tokens.ease });
  });

  return (
    <div ref={ref}>
      <span className="badge">New</span>
    </div>
  );
}
```

## 8. Patterns in use

### Page load

- **Hero entrance** (`PageHero`, Contact hero). Pure CSS that starts with the first paint. `hero-settle` moves the H1 and main actions up by 28 px while they stay visible. `hero-rise` fades and moves the supporting text. The order is set with `[--hero-order:N]`.
- **Hero photo** (`PageHero`). The circular photo grows in (`hero-pop`), the image settles from a zoom (`hero-media-settle`), and the ring layers and grid fade in (`hero-fade`).

### Scroll

- **Section reveals.** Headings, text, FAQ, CTA and image-and-text sections use `Reveal`. Lists and card grids use `StaggerContainer`. A heading `Reveal` and its list `StaggerContainer` are siblings, never nested. Content already in view on load is not animated.
- **Active card highlight.** `StaggerContainer` with `highlight` marks the child nearest the middle of the viewport with `data-active="true"` (homepage quality cards and feature sections).
- **Photo reveal.** `MediaReveal` opens photos in feature, image-and-text and homepage sections.
- **Parallax.** `Parallax` shifts the hero photo by 24 px in total, tied to scroll. It is used only on that decorative photo, never on text.
- **Process line.** `ProcessTimeline` draws a curved line across the steps on desktop and fills a vertical rail below desktop, tied to scroll. Steps light up as the line reaches them.
- **Sticky showcase.** `StickyShowcase` (homepage and Services overview, desktop only) keeps a circular photo in view beside scrolling content. The block in the middle of the viewport becomes active and its photo fades in. Nothing is pinned. Below desktop it is a normal stacked list.
- **Header.** The sticky header gets a stronger shadow and a blurred surface after the page scrolls. A thin progress bar along its top shows how far the page has been scrolled. The header never hides.

### Pointer

- **Mouse parallax.** `PointerParallax` shifts the hero ring layers and photo by different depths as the pointer moves over the hero, then eases back.
- **Pointer glow.** `PointerGlow` follows the pointer in the hero, CTA and Contact sections.
- **Magnetic buttons.** Buttons and button links lean a few pixels toward the pointer. Disabled and loading buttons do not.

### Interaction feedback (CSS)

- Buttons: a darker fill wipes in from the left on hover and keyboard focus.
- Arrows in buttons and links nudge in the link direction (`ArrowNudge`).
- Service cards lift, show a cyan bar along the top and slowly zoom their photo when their link is hovered or focused. Related-content link cards fill with navy from the bottom on hover. Hover movement and zoom use `motion-safe:` classes.
- Chevrons turn. Dropdowns, mobile drawer groups and accordion answers open with `panel-open`. Closing is instant.

### Decorative loops

- **Rings.** `WireRings`, `TickRing` and `OrbitRings` turn slowly (80 s and 120 s per turn) behind the hero photo, the showcase photo, and the homepage, CTA and Contact sections.
- **Service ticker.** `ServiceTicker` on the homepage loops service names in a tilted ribbon. It pauses on hover and is hidden from assistive technology.
- **Radar.** `ServiceAreaRadar` on the homepage turns a sweep and pulses one node per location.

### Defined but not used

- `FloatingDots` in `orbit-rings.tsx` (uses `dot-float`).
- The `hero-media-open` CSS utility.

## 9. Guidelines for future work

- Decide first if the animation helps the user understand or notice something, or supports the approved visual design. If not, do not add it.
- Reuse the components in Section 3 before writing new animation code.
- Animate a section once, on first view. Scroll-linked effects are for decorative layers and progress indicators only.
- Do not hide content that is above the fold and needed at once (page title, main CTA). The hero entrance only moves them.
- Never block interaction while something animates.
- Do not cause layout shift. Animate transforms, opacity and clip paths so the space is already reserved.
- New looping motion must be decorative, slow, hidden from assistive technology, and off under reduced motion. Existing ring and radar loops have no pause control. Only the ticker pauses, on hover.
- Check mobile behavior. Pointer effects are off for touch input. The sticky showcase is desktop only.

## 10. Appropriate and inappropriate use

Appropriate:

- A section fades in once as it enters the viewport, using the reveal token and entrance easing.
- Cards in a grid appear one after another with a short stagger.
- A button changes color with `transition-feedback`.
- With reduced motion on, all of the above show instantly in the final state.

Inappropriate:

- Bounce, elastic or fast spin, large scale changes or long travel distances.
- Parallax or scroll-linked movement on text content.
- Hiding the hero title or main CTA on load so the user waits to read it.
- Nesting a `Reveal` or `StaggerContainer` inside another one.
- Creating a ScrollTrigger in render, or without cleanup.
- Reading `window` or `matchMedia` during server render.
- Using `useReducedMotion` to decide GSAP behavior instead of `useMotion`.
- Importing GSAP directly in a component, or adding a second animation library.

## 11. Checklist before adding an animation

1. Does it help the user or support the approved design? If not, remove it.
2. Does it use the motion tokens?
3. Does it use `useMotion` or an existing animation component?
4. Does reduced motion show the final state with no animation?
5. Does it clean up on unmount and on preference change?
6. Does it avoid layout shift and keep the server HTML complete?
7. Does it work on mobile and with touch input?
