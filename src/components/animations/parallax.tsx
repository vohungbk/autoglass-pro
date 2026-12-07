"use client";

import { useRef, type ReactNode } from "react";
import { useMotion } from "@/hooks/use-motion";

type ParallaxProps = {
  /** Total vertical travel in px while the element crosses the viewport. Negative moves up. */
  distance?: number;
  className?: string;
  children: ReactNode;
};

/**
 * Moves its content slightly against the scroll, in both directions, tied to the scroll position.
 * Use only for decorative layers and photos. With reduced motion it stays in place.
 */
export function Parallax({ distance = -60, className, children }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  useMotion(
    ref,
    ({ gsap }) => {
      const element = ref.current;
      if (!element) return;
      gsap.fromTo(
        element,
        { y: -distance / 2 },
        {
          y: distance / 2,
          ease: "none",
          scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: 0.6 },
        },
      );
    },
    [distance],
  );
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
