import { EASE_ENTRANCE, EASE_STANDARD } from "./gsap";

/** Motion values in seconds, as GSAP expects. */
export type MotionTokens = {
  /** `--motion-feedback`: hover, press and state changes. */
  feedback: number;
  /** `--motion-movement`: elements that move or appear. */
  movement: number;
  /** `--motion-reveal`: content that enters on scroll. */
  reveal: number;
  /** GSAP ease name that mirrors `--ease-standard`. */
  ease: string;
  /** GSAP ease name that mirrors `--ease-entrance`. */
  entranceEase: string;
};

/** Converts a CSS time value such as "180ms" or "0.2s" to seconds. */
function parseTime(value: string, fallback: number): number {
  const text = value.trim();
  const amount = Number.parseFloat(text);
  if (Number.isNaN(amount)) return fallback;
  return text.endsWith("ms") ? amount / 1000 : amount;
}

/**
 * Reads duration tokens from CSS so globals.css stays the single source of truth.
 * Under `prefers-reduced-motion: reduce` the CSS sets both durations to 0.
 * Browser only: call it inside an effect or event handler.
 */
export function readMotionTokens(): MotionTokens {
  const styles = getComputedStyle(document.documentElement);
  return {
    feedback: parseTime(styles.getPropertyValue("--motion-feedback"), 0.12),
    movement: parseTime(styles.getPropertyValue("--motion-movement"), 0.18),
    reveal: parseTime(styles.getPropertyValue("--motion-reveal"), 0.9),
    ease: EASE_STANDARD,
    entranceEase: EASE_ENTRANCE,
  };
}
