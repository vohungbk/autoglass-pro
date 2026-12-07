"use client";

import { useEffect, useRef } from "react";

/**
 * A soft cyan light that follows the pointer inside its parent, listening on the closest section.
 * Only for a fine pointer and without a reduced motion preference. Decorative only.
 * The parent must be positioned and clip its overflow.
 */
export function PointerGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = ref.current;
    const area = glow?.parentElement;
    // Listen on the section: the decor layer that holds the glow usually ignores the pointer.
    const target = glow?.closest("section") ?? area;
    if (!glow || !area || !target) return;
    const allowed = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!allowed.matches) return;

    let frame = 0;
    function onMove(event: PointerEvent) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = area!.getBoundingClientRect();
        glow!.style.setProperty("--glow-x", `${event.clientX - box.left}px`);
        glow!.style.setProperty("--glow-y", `${event.clientY - box.top}px`);
        glow!.style.opacity = "1";
      });
    }
    function onLeave() {
      glow!.style.opacity = "0";
    }
    target.addEventListener("pointermove", onMove);
    target.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      target.removeEventListener("pointermove", onMove);
      target.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-700"
      style={{
        background:
          "radial-gradient(420px circle at var(--glow-x, 50%) var(--glow-y, 50%), rgb(25 185 230 / 0.16), transparent 65%)",
      }}
    />
  );
}
