# AutoGlass Pro — Animation Guidelines

Status: Roadmap Phase 11 (animation polish). Built in Phase 3, used from Phase 4, refined in Phase 11.

Sources: `02-TECHNICAL_SPEC.md` (section 9), `04-CLAUDE.md` (section 5), `06-BRAND_GUIDELINES.md` (sections 14, 16, 17), and the Phase 2 tokens in `src/app/globals.css`.

## 1. Principles and visual character

- Motion is subtle and purposeful (Brand Guidelines, principle 8).
- Motion helps the user. It never decorates.
- The character is calm and precise, like a professional automotive service brand.
- No heavy, long, bouncy or looping animation.
- Content must be readable and usable without any animation.
- Phase 3 builds the tools. Phase 4 and later decide where to use them. Phase 11 refines them.

## 2. Approved tokens

Only these tokens are approved. They live in `src/app/globals.css`.

| Token | Value | Use |
| ----- | ----- | --- |
| `--motion-feedback` | 120 ms | Hover, press and state changes (color, border, shadow). |
| `--motion-movement` | 180 ms | Elements that appear or move. |
| `--ease-standard` | `cubic-bezier(0, 0, 0.58, 1)` | Every animation. |

Both durations become `0ms` under `prefers-reduced-motion: reduce`.

Rules:

- Do not hard-code durations or easings in components. Read the tokens.
- CSS code uses the tokens directly (for example the `transition-feedback` utility).
- GSAP code gets the tokens from `useMotion` as `tokens.feedback`, `tokens.movement` (seconds) and `tokens.ease`.
- `tokens.ease` is a GSAP ease named `ag-standard`. It is built from the same bezier values as `--ease-standard`. If the CSS token changes, update `EASE_STANDARD_BEZIER` in `src/lib/animation/gsap.ts`.
- New tokens need approval and a Phase 2 token update first.

Phase 11 keeps the two approved durations and the easing unchanged.

Values in the infrastructure that are not approved tokens (provisional until design confirms them):

- Reveal distance defaults to 16 px of upward travel (`REVEAL_DISTANCE`). Pass `distance={0}` for a fade only.
- Stagger step defaults to half of `--motion-feedback` (60 ms).
- The first to the last staggered item never spans more than 3 × `--motion-feedback` (360 ms). Long lists get a shorter step.
- Scroll reveals start when the element top reaches 85% of the viewport height (`REVEAL_START`).
- A scroll reveal whose element is already at or above that point when the page loads does not run. The content stays as the server painted it, with no flicker.
- The hero entrance travels 12 px. Each step waits half of `--motion-feedback` (60 ms).

## 3. Where the code lives

| Path | Purpose |
| ---- | ------- |
| `src/lib/animation/gsap.ts` | Registers GSAP, ScrollTrigger and the project ease once. Browser only. |
| `src/lib/animation/tokens.ts` | Reads the motion tokens from CSS. |
| `src/lib/animation/reveal.ts` | `reveal()` and `defaultStagger()` helpers. |
| `src/hooks/use-motion.ts` | `useMotion`: scoped, reduced-motion-aware GSAP hook. |
| `src/hooks/use-reduced-motion.ts` | `useReducedMotion`: the preference as React state. |
| `src/components/animations/reveal.tsx` | `Reveal`: fade in once. |
| `src/components/animations/stagger-container.tsx` | `StaggerContainer`: reveal direct children one by one. |
| `src/app/globals.css` | `transition-feedback`, and the hero entrance utilities `hero-rise` and `hero-settle`. |

Other components from the technical spec (RevealText, RevealImage, ParallaxImage, SplitText, ScrollProgress) are not built yet. Add them only when a phase needs them.

## 4. GSAP and ScrollTrigger conventions

- Use GSAP only for animation that CSS cannot do well: scroll-triggered, sequenced or staggered motion.
- Use plain CSS transitions for hover, focus and press feedback (`transition-feedback`). It covers color, background, border, shadow, `translate` and `rotate`.
- Add hover movement only with `motion-safe:` classes (for example `motion-safe:hover:-translate-y-0.5`), so reduced motion keeps elements in place.
- Disclosure panels (dropdown, drawer groups, accordion answers) fade in with CSS `starting:` styles when they open. Closing is instant. Their height is not animated.
- Do not mix GSAP and Motion for React on the same interaction (Technical Spec, section 1).
- Import GSAP only from `@/lib/animation/gsap`. Never `import gsap from "gsap"` in a component. This keeps plugin registration in one place.
- Register plugins once. `useMotion` calls `registerGsap()` for you.
- Animate `opacity` and `transform` (`x`, `y`, `scale`). Do not animate `width`, `height`, `top` or `left`.
- Use ScrollTrigger only for reveals tied to scroll position. Prefer `once: true`.
- Always create ScrollTriggers inside `useMotion`. Never create them at module level or in render.
- Use selector strings or refs inside the scope. Do not query the whole document.
- Do not set styles on React-owned elements with `element.style`. Let GSAP set and clear them.
- Do not add Lenis or smooth scrolling. It needs a design decision first.

## 5. Reduced motion

Requirements:

- When `prefers-reduced-motion: reduce` is on, there is no non-essential movement and no scroll-triggered animation.
- Content is shown in its final state. Nothing stays hidden or half-hidden.
- The preference can change while the page is open. Animation must follow it without a reload.

How it works:

- `useMotion` runs your setup only inside `gsap.matchMedia` with `(prefers-reduced-motion: no-preference)`.
- If the user turns reduced motion on, GSAP reverts every tween and ScrollTrigger from that setup and clears inline styles. Content returns to its final state.
- If the user turns it off, the setup runs again.
- `useReducedMotion()` returns the preference as a boolean for React rendering decisions. Use it only when you must render something different. Do not use it to drive GSAP.
- The server renders as if motion is allowed. The first client render matches, so there is no hydration error.

Rules:

- Do not replace a removed movement with a different effect. Skip the animation.
- Opacity-only fades are also skipped. Keep it simple: no preference means no animation.
- Do not start any looping or autoplay motion. If a future phase needs one, it needs a pause control and a reduced-motion rule first.

## 6. React lifecycle and cleanup

- Animation code runs in effects, never during render. Nothing in the setup may run on the server.
- Components that animate are Client Components (`"use client"`). Keep them small. Pages stay Server Components.
- Use `useMotion(scopeRef, setup, deps)`. It scopes selectors, handles reduced motion and reverts on unmount.
- Everything created inside the setup is cleaned up by GSAP: tweens, timelines and ScrollTriggers.
- Anything GSAP does not own needs a cleanup function. Return it from the setup. Examples: `addEventListener`, `ResizeObserver`, timers.
- Do not store GSAP instances in module variables.
- Pass real dependencies in `deps`. The setup re-runs and the old one is reverted first.
- Do not create a ScrollTrigger in an event handler without killing it in the cleanup.
- React Strict Mode runs effects twice in development. The setup must be safe to run, revert and run again.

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
    gsap.from(".badge", { autoAlpha: 0, duration: tokens.movement, ease: tokens.ease });
  });

  return (
    <div ref={ref}>
      <span className="badge">New</span>
    </div>
  );
}
```

## 8. Patterns in use (Phase 11)

Hero entrance (`PageHero` and the Contact hero):

- Pure CSS keyframes. They start with the first paint, so nothing waits for hydration and nothing depends on JavaScript.
- `hero-settle` moves the H1 and the main actions up by 12 px. They are fully visible the whole time.
- `hero-rise` fades in and moves the supporting text (eyebrow, description, tagline, phone).
- The order is set with `[--hero-order:N]`. The last item starts 300 ms after the first.
- Both utilities apply only under `prefers-reduced-motion: no-preference`.

Section reveals:

- A section with a heading and a list: the heading is wrapped in `Reveal`, and the list is a `StaggerContainer` (`as="ul"` or `as="ol"`). They are siblings, never nested.
- Text-only sections, FAQ sections and image-and-text sections reveal as one block with `Reveal`.
- `FeatureList` staggers its points only with `staggered`. It is off when a parent `Reveal` already animates it.

Interaction feedback:

- Link cards lift by 2 px and darken their border on hover. Their arrow nudges in the link direction.
- Service cards darken their border and add the card shadow while their link is hovered. The card itself is not a link, so it does not lift.
- Chevrons turn with `transition-feedback`.

Not used, by decision:

- No decorative motion. The only visual elements are image placeholders (OQ-20), and they are not animated.
- No marquee, no sticky visual with an active list, no parallax and no smooth scrolling.

## 9. Guidelines for future pages and components

- Decide first if the animation helps the user understand or notice something. If not, do not add it.
- Animate a section once, on first view. Do not replay on every scroll.
- Do not hide content that is above the fold and needed at once (page title, main CTA). Show it immediately. The hero entrance only moves them.
- Do not hide content that is critical for SEO or for users without JavaScript. Server HTML stays complete and visible. Animation is an enhancement.
- Use `defaultStagger` for lists. It shortens the step for long lists, so a group never takes more than 360 ms to start all its items.
- Never block interaction while something animates.
- Do not cause layout shift. Animate transforms and opacity so the space is already reserved.
- Header, footer and navigation motion, page transitions and page-specific effects belong to their own phases and follow this document.
- Check mobile behavior. Heavy scroll effects are not allowed on small devices.

## 10. Appropriate and inappropriate use

Appropriate:

- A section fades in once as it enters the viewport, using `--motion-movement` and `--ease-standard`.
- Cards in a grid appear one after another with a short stagger.
- A button changes color in `--motion-feedback` (CSS transition).
- With reduced motion on, all of the above show instantly in the final state.

Inappropriate:

- Hard-coded values such as `duration: 0.6` or `ease: "elastic.out"`.
- Bounce, spin, large scale or long travel distances.
- Parallax or scroll-linked movement on text content.
- Hiding the hero title or main CTA on load so the user waits to read it.
- Nesting a `Reveal` or `StaggerContainer` inside another one.
- Looping or autoplay animation without a pause control.
- Creating a ScrollTrigger in render, or without cleanup.
- Reading `window` or `matchMedia` during server render.
- Using `useReducedMotion` to decide GSAP behavior instead of `useMotion`.
- Importing GSAP directly in a component, or adding a second animation library.

## 11. Checklist before adding an animation

1. Does it help the user? If not, remove it.
2. Does it use only approved tokens?
3. Does it use `useMotion`, `Reveal` or `StaggerContainer`?
4. Does reduced motion show the final state with no animation?
5. Does it clean up on unmount and on preference change?
6. Does it avoid layout shift and keep the server HTML complete?
7. Does it work on mobile?
