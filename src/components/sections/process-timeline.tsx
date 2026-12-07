"use client";

import { useRef } from "react";
import { useMotion } from "@/hooks/use-motion";
import { alreadyRevealed, REVEAL_START } from "@/lib/animation/reveal";
import type { ProcessStep } from "./process-section";

/** Wave through the center of each column, in a 1000 x 80 box. */
function wavePath(count: number): string {
  const xs = Array.from({ length: count }, (_, index) => ((index + 0.5) * 1000) / count);
  let path = `M0 40`;
  let previous = 0;
  [...xs, 1000].forEach((x, index) => {
    const mid = (previous + x) / 2;
    const bend = index % 2 === 0 ? 4 : 76;
    path += ` C${mid} ${bend} ${mid} ${bend} ${x} 40`;
    previous = x;
  });
  return path;
}

/**
 * Numbered steps on a dark band. From desktop up the steps sit in a row, joined by a curved cyan
 * line that draws itself while scrolling. Below desktop they sit on a vertical rail that fills.
 * Each step lights up when the line reaches it, in both scroll directions. With reduced motion
 * the line is shown full and every step is shown as reached.
 */
export function ProcessTimeline({ steps }: { steps: ReadonlyArray<ProcessStep> }) {
  const ref = useRef<HTMLDivElement>(null);

  useMotion(ref, ({ gsap, tokens }) => {
    const root = ref.current;
    if (!root) return;
    const wave = root.querySelector<SVGPathElement>("[data-wave]");
    const rail = root.querySelector<HTMLElement>("[data-rail-fill]");
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-step]"));
    const count = items.length;

    const mark = (progress: number) => {
      items.forEach((item, index) => {
        item.dataset.reached = String(progress >= index / count + 0.02);
      });
    };
    mark(0);

    const progress = { value: 0 };
    gsap.to(progress, {
      value: 1,
      ease: "none",
      scrollTrigger: { trigger: root, start: "top 75%", end: "bottom 55%", scrub: 0.5 },
      onUpdate: () => {
        mark(progress.value);
        if (wave) wave.style.strokeDashoffset = String(1 - progress.value);
        if (rail) rail.style.transform = `scaleY(${progress.value})`;
      },
    });

    if (!alreadyRevealed(root)) {
      // Opacity only, so the steps stay in the accessibility tree before they appear.
      gsap.from(items, {
        opacity: 0,
        y: 32,
        duration: tokens.reveal,
        ease: tokens.entranceEase,
        stagger: 0.12,
        clearProps: "opacity,transform",
        scrollTrigger: { trigger: root, start: REVEAL_START, once: true },
      });
    }
    return () => {
      items.forEach((item) => delete item.dataset.reached);
      if (wave) wave.style.strokeDashoffset = "";
      if (rail) rail.style.transform = "";
    };
  });

  return (
    <div ref={ref} className="relative">
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1000 80"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-0 hidden h-20 w-full desktop:block"
      >
        <path
          d={wavePath(steps.length)}
          fill="none"
          stroke="rgb(255 255 255 / 0.15)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
        <path
          data-wave=""
          d={wavePath(steps.length)}
          fill="none"
          stroke="#19B9E6"
          strokeWidth="3"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          vectorEffect="non-scaling-stroke"
          className="drop-shadow-[0_0_8px_rgb(25_185_230/0.8)]"
        />
      </svg>
      <span
        aria-hidden="true"
        className="absolute top-7 bottom-7 left-7 w-px bg-white/15 desktop:hidden"
      />
      <span
        aria-hidden="true"
        data-rail-fill=""
        className="absolute top-7 bottom-7 left-7 w-0.5 origin-top -translate-x-[0.5px] bg-brand-primary desktop:hidden"
      />
      <ol
        className="relative flex flex-col gap-8 desktop:grid desktop:gap-10"
        style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}
      >
        {steps.map((step, index) => (
          <li
            key={step.title}
            data-step=""
            className="group/step relative flex gap-5 desktop:flex-col desktop:items-center desktop:gap-6 desktop:text-center"
          >
            <span
              aria-hidden="true"
              className="text-h5 transition-emphasis relative z-10 inline-flex size-14 shrink-0 items-center justify-center rounded-pill border-2 border-brand-primary bg-brand-primary text-text-primary shadow-[0_0_0_8px_rgb(25_185_230/0.15)] group-data-[reached=false]/step:border-white/25 group-data-[reached=false]/step:bg-background-dark group-data-[reached=false]/step:text-text-inverse/70 group-data-[reached=false]/step:shadow-none desktop:mt-3"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="flex flex-1 flex-col gap-2 pt-2 desktop:pt-0">
              <h3 className="text-h4 text-text-inverse">
                <span aria-hidden="true" className="text-nav mb-1 block text-brand-primary">Step {index + 1}.</span>
                {step.title}
              </h3>
              <p className="text-body-small text-text-inverse/75">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
