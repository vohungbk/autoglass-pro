"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Sticky header frame. Once the page scrolls, the header gets a stronger shadow and a slightly
 * translucent, blurred surface, so it reads as floating above the content. It never hides.
 * A thin cyan bar along its top edge shows how far the page has been scrolled. It follows the
 * scroll position directly, with no easing, so it also works with reduced motion.
 */
export function StickyHeader({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      setScrolled(window.scrollY > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progressRef.current) progressRef.current.style.scale = `${progress} 1`;
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className={cn(
        "transition-emphasis sticky top-0 z-40 border-b text-text-primary",
        scrolled
          ? "border-transparent bg-background-main/90 shadow-elevated backdrop-blur-md"
          : "border-border-subtle bg-background-main shadow-subtle",
      )}
    >
      <span
        ref={progressRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-linear-to-r from-text-link via-brand-primary to-brand-primary"
      />
      {children}
    </header>
  );
}
