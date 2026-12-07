"use client";

import { useRef, type ElementType, type ReactNode, type RefObject } from "react";
import { useMotion } from "@/hooks/use-motion";
import { reveal, type RevealOptions } from "@/lib/animation/reveal";

type RevealProps = RevealOptions & {
  as?: "div" | "section" | "article" | "li";
  className?: string;
  children: ReactNode;
};

/**
 * Fades its content in once, on load or when it scrolls into view.
 * With reduced motion the content is shown as is, with no animation.
 */
export function Reveal({
  as = "div",
  className,
  children,
  trigger,
  distance,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useMotion(
    ref,
    (args) => {
      if (ref.current) reveal(args, ref.current, ref.current, { trigger, distance });
    },
    [trigger, distance],
  );

  const Tag = as as ElementType<{ ref: RefObject<HTMLElement | null>; className?: string }>;
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
