import type { MotionSetupArgs } from "@/hooks/use-motion";

/** ScrollTrigger start for scroll reveals: the element's top reaches this point of the viewport. */
export const REVEAL_START = "top 85%";

/** Same point as `REVEAL_START`, as a share of the viewport height. */
const REVEAL_START_RATIO = 0.85;

/** Default upward travel of a reveal, in px. Provisional (Phase 11): small enough to stay calm. */
export const REVEAL_DISTANCE = 16;

/** Default pause between staggered items, in units of the `--motion-feedback` token. */
const STAGGER_STEP_IN_FEEDBACK = 0.5;

/** Longest time from the first to the last staggered item, in units of `--motion-feedback`. */
const STAGGER_MAX_SPREAD_IN_FEEDBACK = 3;

export type RevealOptions = {
  /** "scroll" waits until the element enters the viewport. "load" starts at once. */
  trigger?: "scroll" | "load";
  /** Upward travel in px. Defaults to `REVEAL_DISTANCE`. 0 means fade only. */
  distance?: number;
  /** Pause between items when `targets` has more than one element, in seconds. */
  stagger?: number;
};

/**
 * True when the anchor is already at or past the scroll reveal point, for example content that is
 * visible on load or a page restored at a scroll position. That content was painted by the server,
 * so it is not hidden again and animated: it would flicker.
 */
function alreadyRevealed(anchor: Element): boolean {
  return anchor.getBoundingClientRect().top <= window.innerHeight * REVEAL_START_RATIO;
}

/**
 * Fades targets in and moves them up by `distance`, using the approved movement duration and easing.
 * Call it inside a `useMotion` setup. `anchor` is the element that drives the ScrollTrigger.
 * A scroll reveal does nothing when the anchor is already in view.
 */
export function reveal(
  { gsap, tokens }: MotionSetupArgs,
  anchor: Element,
  targets: gsap.TweenTarget,
  { trigger = "scroll", distance = REVEAL_DISTANCE, stagger = 0 }: RevealOptions = {},
): void {
  if (trigger === "scroll" && alreadyRevealed(anchor)) return;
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

/**
 * Default stagger step in seconds for `count` items, derived from the approved feedback duration.
 * Long lists get a shorter step, so the whole group never takes longer than the maximum spread.
 */
export function defaultStagger(tokens: MotionSetupArgs["tokens"], count = 2): number {
  const step = tokens.feedback * STAGGER_STEP_IN_FEEDBACK;
  if (count < 2) return step;
  const maxSpread = tokens.feedback * STAGGER_MAX_SPREAD_IN_FEEDBACK;
  return Math.min(step, maxSpread / (count - 1));
}
