import type { MotionSetupArgs } from "@/hooks/use-motion";

/** ScrollTrigger start for scroll reveals: the element's top reaches this point of the viewport. */
export const REVEAL_START = "top 88%";

/** Same point as `REVEAL_START`, as a share of the viewport height. */
const REVEAL_START_RATIO = 0.88;

/** Default upward travel of a reveal, in px. Large enough to read as movement, not a flicker. */
export const REVEAL_DISTANCE = 40;

/** Default pause between staggered items, in seconds. */
const STAGGER_STEP = 0.1;

/** Longest time from the first to the last staggered item, in seconds. */
const STAGGER_MAX_SPREAD = 0.6;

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
export function alreadyRevealed(anchor: Element): boolean {
  return anchor.getBoundingClientRect().top <= window.innerHeight * REVEAL_START_RATIO;
}

/**
 * Fades targets in and moves them up by `distance`, with the reveal duration and entrance easing.
 * Call it inside a `useMotion` setup. `anchor` is the element that drives the ScrollTrigger.
 * A scroll reveal does nothing when the anchor is already in view.
 * Only opacity is animated, never `visibility`: content waiting for its reveal stays in the
 * accessibility tree and in the Tab order, so headings and links below the fold are not hidden
 * from assistive technology or keyboard users.
 */
export function reveal(
  { gsap, tokens }: MotionSetupArgs,
  anchor: Element,
  targets: gsap.TweenTarget,
  { trigger = "scroll", distance = REVEAL_DISTANCE, stagger = 0 }: RevealOptions = {},
): void {
  if (trigger === "scroll" && alreadyRevealed(anchor)) return;
  gsap.from(targets, {
    opacity: 0,
    y: distance,
    duration: tokens.reveal,
    ease: tokens.entranceEase,
    stagger,
    clearProps: "opacity,transform",
    ...(trigger === "scroll"
      ? { scrollTrigger: { trigger: anchor, start: REVEAL_START, once: true } }
      : {}),
  });
}

/**
 * Default stagger step in seconds for `count` items.
 * Long lists get a shorter step, so the whole group never takes longer than the maximum spread.
 */
export function defaultStagger(_tokens: MotionSetupArgs["tokens"], count = 2): number {
  if (count < 2) return STAGGER_STEP;
  return Math.min(STAGGER_STEP, STAGGER_MAX_SPREAD / (count - 1));
}
