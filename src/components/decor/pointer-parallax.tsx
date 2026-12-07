"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Mouse parallax for a group of decorative layers. While the pointer moves over the closest
 * section, it sets `--px` and `--py` (each -1 to 1, the pointer position from the section center)
 * on this element. Layers inside use the `pointer-shift` utility with their own `--depth` in
 * pixels, so deeper layers travel further. Leaving the section eases every layer back.
 * Only for a fine pointer and without a reduced motion preference.
 */
export function PointerParallax({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    const area = root?.closest("section");
    if (!root || !area) return;
    const allowed = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!allowed.matches) return;

    let frame = 0;
    function onMove(event: PointerEvent) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = area!.getBoundingClientRect();
        const x = ((event.clientX - box.left) / box.width - 0.5) * 2;
        const y = ((event.clientY - box.top) / box.height - 0.5) * 2;
        root!.style.setProperty("--px", x.toFixed(3));
        root!.style.setProperty("--py", y.toFixed(3));
      });
    }
    function onLeave() {
      cancelAnimationFrame(frame);
      root!.style.setProperty("--px", "0");
      root!.style.setProperty("--py", "0");
    }
    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
      root.style.removeProperty("--px");
      root.style.removeProperty("--py");
    };
  }, []);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
