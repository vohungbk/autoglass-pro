"use client";

import { useRef, type ReactNode } from "react";
import { useMotion } from "@/hooks/use-motion";
import { alreadyRevealed, REVEAL_START } from "@/lib/animation/reveal";

type MediaRevealProps = {
  className?: string;
  children: ReactNode;
};

/**
 * Opens a photo from bottom to top when it scrolls into view, while the image settles from a
 * slight zoom. Runs once. Photos already in view on load are left as they are.
 * With reduced motion the photo is shown as is.
 */
export function MediaReveal({ className, children }: MediaRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  useMotion(ref, ({ gsap }) => {
    const element = ref.current;
    if (!element || alreadyRevealed(element)) return;
    const image = element.querySelector("img");
    const timeline = gsap.timeline({
      scrollTrigger: { trigger: element, start: REVEAL_START, once: true },
      defaults: { duration: 1.3, ease: "expo.out" },
    });
    timeline.from(element, { clipPath: "inset(100% 0% 0% 0%)", clearProps: "clipPath" });
    if (image) timeline.from(image, { scale: 1.25, clearProps: "scale,transform" }, 0);
  });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
