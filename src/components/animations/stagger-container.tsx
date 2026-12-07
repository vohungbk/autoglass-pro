"use client";

import { useRef, type ElementType, type ReactNode, type RefObject } from "react";
import { useMotion } from "@/hooks/use-motion";
import { defaultStagger, reveal, type RevealOptions } from "@/lib/animation/reveal";

type StaggerContainerProps = RevealOptions & {
  as?: "div" | "section" | "ul" | "ol";
  /**
   * Marks the one child nearest the middle of the viewport with `data-active="true"` while scrolling,
   * so it can be emphasized with `data-[active=true]:` classes. Off with reduced motion.
   */
  highlight?: boolean;
  className?: string;
  children: ReactNode;
};

/**
 * Reveals its direct children one after another, once, on load or when the container scrolls into view.
 * With reduced motion the children are shown as is, with no animation and no highlight.
 */
export function StaggerContainer({
  as = "div",
  className,
  children,
  trigger,
  distance,
  stagger,
  highlight = false,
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
      if (!highlight) return;
      // Exactly one child is active: the one whose center is nearest the middle of the viewport,
      // while the container crosses the middle band. Outside that band no child is active.
      const setActive = (active: Element | undefined) => {
        for (const item of items) (item as HTMLElement).dataset.active = String(item === active);
      };
      const nearest = () => {
        const middle = window.innerHeight / 2;
        let best: Element | undefined;
        let bestDistance = Infinity;
        for (const item of items) {
          const box = item.getBoundingClientRect();
          const distance = Math.abs(box.top + box.height / 2 - middle);
          if (distance < bestDistance) {
            bestDistance = distance;
            best = item;
          }
        }
        return best;
      };
      args.ScrollTrigger.create({
        trigger: container,
        start: "top 60%",
        end: "bottom 40%",
        onUpdate: (self) => setActive(self.isActive ? nearest() : undefined),
        onToggle: (self) => setActive(self.isActive ? nearest() : undefined),
      });
      return () => items.forEach((item) => delete (item as HTMLElement).dataset.active);
    },
    [trigger, distance, stagger, highlight],
  );

  const Tag = as as ElementType<{ ref: RefObject<HTMLElement | null>; className?: string }>;
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
