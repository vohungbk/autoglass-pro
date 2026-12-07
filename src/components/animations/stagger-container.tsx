"use client";

import { useRef, type ElementType, type ReactNode, type RefObject } from "react";
import { useMotion } from "@/hooks/use-motion";
import { defaultStagger, reveal, type RevealOptions } from "@/lib/animation/reveal";

type StaggerContainerProps = RevealOptions & {
  as?: "div" | "section" | "ul" | "ol";
  className?: string;
  children: ReactNode;
};

/**
 * Reveals its direct children one after another, once, on load or when the container scrolls into view.
 * With reduced motion the children are shown as is, with no animation.
 */
export function StaggerContainer({
  as = "div",
  className,
  children,
  trigger,
  distance,
  stagger,
}: StaggerContainerProps) {
  const ref = useRef<HTMLElement>(null);

  useMotion(
    ref,
    (args) => {
      const container = ref.current;
      if (!container || container.children.length === 0) return;
      const items = Array.from(container.children);
      reveal(args, container, items, {
        trigger,
        distance,
        stagger: stagger ?? defaultStagger(args.tokens, items.length),
      });
    },
    [trigger, distance, stagger],
  );

  const Tag = as as ElementType<{ ref: RefObject<HTMLElement | null>; className?: string }>;
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
