import type { MotionSetupArgs } from "@/hooks/use-motion";

/** ScrollTrigger start for scroll reveals: the element's top reaches this point of the viewport. */
export const REVEAL_START = "top 85%";

/** Default pause between staggered items, in units of the `--motion-feedback` token. */
const STAGGER_STEP_IN_FEEDBACK = 1;

export type RevealOptions = {
  /** "scroll" waits until the element enters the viewport. "load" starts at once. */
  trigger?: "scroll" | "load";
  /** Upward travel in px. 0 means fade only, the default. */
  distance?: number;
  /** Pause between items when `targets` has more than one element, in seconds. */
  stagger?: number;
};

/**
 * Fades targets in (and moves them up by `distance`) using the approved movement duration and easing.
 * Call it inside a `useMotion` setup. `anchor` is the element that drives the ScrollTrigger.
 */
export function reveal(
  { gsap, tokens }: MotionSetupArgs,
  anchor: Element,
  targets: gsap.TweenTarget,
  { trigger = "scroll", distance = 0, stagger = 0 }: RevealOptions = {},
): void {
  gsap.from(targets, {
    autoAlpha: 0,
    y: distance,
    duration: tokens.movement,
    ease: tokens.ease,
    stagger,
    clearProps: "opacity,visibility,transform",
    ...(trigger === "scroll"
      ? { scrollTrigger: { trigger: anchor, start: REVEAL_START, once: true } }
      : {}),
  });
}

/** Default stagger step in seconds, derived from the approved feedback duration. */
export function defaultStagger(tokens: MotionSetupArgs["tokens"]): number {
  return tokens.feedback * STAGGER_STEP_IN_FEEDBACK;
}
