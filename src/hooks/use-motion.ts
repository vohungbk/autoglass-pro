"use client";

import { useEffect, useRef, type RefObject } from "react";
import { gsap, ScrollTrigger, registerGsap } from "@/lib/animation/gsap";
import { readMotionTokens, type MotionTokens } from "@/lib/animation/tokens";

export type MotionSetupArgs = {
  gsap: typeof gsap;
  ScrollTrigger: typeof ScrollTrigger;
  tokens: MotionTokens;
};

/**
 * Builds animations inside the scope. Selector strings resolve inside the scope only.
 * May return a cleanup function. GSAP reverts tweens and ScrollTriggers created here by itself.
 */
export type MotionSetup = (args: MotionSetupArgs) => void | (() => void);

/**
 * Runs GSAP animation inside `scopeRef` only while the user allows motion.
 *
 * - Nothing runs on the server. The setup runs in an effect.
 * - With `prefers-reduced-motion: reduce` the setup does not run, so content stays in its final state.
 * - When the preference changes, GSAP reverts everything and runs the setup again if motion is allowed.
 * - On unmount, every tween and ScrollTrigger created in the setup is reverted.
 *
 * @param deps Values the animation depends on. The setup re-runs when they change.
 */
export function useMotion(
  scopeRef: RefObject<HTMLElement | null>,
  setup: MotionSetup,
  deps: ReadonlyArray<unknown> = [],
): void {
  // Keep the latest setup without re-running the effect on every render.
  const setupRef = useRef(setup);
  useEffect(() => {
    setupRef.current = setup;
  });

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    registerGsap();
    const media = gsap.matchMedia(scope);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      return setupRef.current({ gsap, ScrollTrigger, tokens: readMotionTokens() });
    });

    return () => media.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deps are supplied by the caller
  }, [scopeRef, ...deps]);
}
