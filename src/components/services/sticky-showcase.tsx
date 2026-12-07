"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { TickRing } from "@/components/decor/wire-rings";
import { Photo } from "@/components/ui/photo";
import type { Photo as PhotoData } from "@/content/media";
import { cn } from "@/lib/cn";

export type ShowcasePanel = {
  /** Matches the `data-showcase` value of a content block inside `children`. */
  id: string;
  label: string;
  photo: PhotoData;
};

type StickyShowcaseProps = {
  panels: ReadonlyArray<ShowcasePanel>;
  children: ReactNode;
  /** Classes for the content column, for example its gap. Defaults to a large gap. */
  contentClassName?: string;
};

/**
 * Sticky circular photo in a turning tick ring beside scrolling content (desktop only). The content blocks carry
 * `data-showcase="<panel id>"`. The block that crosses the middle of the viewport becomes active:
 * its photo fades in and its label and counter update. The page scrolls freely, nothing is pinned.
 * Below desktop the photo panel is hidden and the content is a normal stacked list.
 * Active tracking also works with reduced motion. Only the transitions are removed then.
 */
export function StickyShowcase({ panels, children, contentClassName = "gap-16" }: StickyShowcaseProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string | undefined>(panels[0]?.id);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    const blocks = Array.from(content.querySelectorAll<HTMLElement>("[data-showcase]"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.getAttribute("data-showcase") ?? undefined);
        }
      },
      // A thin band around the middle of the viewport.
      { rootMargin: "-45% 0px -45% 0px" },
    );
    blocks.forEach((block) => observer.observe(block));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    content.querySelectorAll<HTMLElement>("[data-showcase]").forEach((block) => {
      block.dataset.active = String(block.dataset.showcase === activeId);
    });
  }, [activeId]);

  const activeIndex = Math.max(
    0,
    panels.findIndex((panel) => panel.id === activeId),
  );

  return (
    <div className="grid gap-12 desktop:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] desktop:gap-16">
      <div aria-hidden="true" className="hidden desktop:block">
        <div className="sticky top-28 flex flex-col items-center gap-6">
          <div className="relative aspect-square w-full max-w-[460px]">
            <TickRing className="absolute inset-0" />
            <div className="absolute inset-[9%] overflow-hidden rounded-pill border-8 border-background-main bg-background-dark shadow-elevated">
              {panels.map((panel, index) => (
                <div
                  key={panel.id}
                  className={cn(
                    "absolute inset-0 transition-[opacity,scale] duration-(--motion-reveal) ease-entrance",
                    index === activeIndex ? "scale-100 opacity-100" : "scale-125 opacity-0",
                  )}
                >
                  <Photo photo={panel.photo} sizes="420px" className="size-full" />
                </div>
              ))}
            </div>
          </div>
          <div className="flex w-full max-w-[460px] items-center justify-between gap-4">
            <span className="text-h4 flex items-center gap-3">
              <span className="text-nav text-text-link">
                {String(activeIndex + 1).padStart(2, "0")} / {String(panels.length).padStart(2, "0")}
              </span>
              {panels[activeIndex]?.label}
            </span>
            <span className="flex gap-2">
              {panels.map((panel, index) => (
                <span
                  key={panel.id}
                  className={cn(
                    "transition-emphasis h-1 rounded-pill",
                    index === activeIndex ? "w-8 bg-brand-primary" : "w-3 bg-border-default",
                  )}
                />
              ))}
            </span>
          </div>
        </div>
      </div>
      <div ref={contentRef} className={cn("flex flex-col", contentClassName)}>
        {children}
      </div>
    </div>
  );
}
