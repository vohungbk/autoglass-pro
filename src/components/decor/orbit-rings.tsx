import { cn } from "@/lib/cn";

type OrbitRingsProps = {
  /** "dark" draws cyan and white lines for navy surfaces, "light" draws navy lines for light ones. */
  tone?: "dark" | "light";
  /** Turns the ring group slowly. Stops with reduced motion. */
  spin?: boolean;
  className?: string;
};

/**
 * Decorative concentric circles with small orbiting dots and one dashed ring.
 * Purely visual: hidden from assistive technology and ignores the pointer.
 */
export function OrbitRings({ tone = "dark", spin = true, className }: OrbitRingsProps) {
  const dark = tone === "dark";
  const line = dark ? "rgb(255 255 255 / 0.12)" : "rgb(16 28 44 / 0.1)";
  const accent = dark ? "#19B9E6" : "#067596";
  return (
    <svg
      viewBox="0 0 600 600"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none select-none", className)}
    >
      <g fill="none" strokeWidth="1">
        <circle cx="300" cy="300" r="298" stroke={line} />
        <circle cx="300" cy="300" r="232" stroke={line} />
        <circle cx="300" cy="300" r="166" stroke={line} />
        <circle cx="300" cy="300" r="100" stroke={line} />
      </g>
      <g className={cn("origin-center", spin && "ring-spin")} style={{ transformBox: "view-box" }}>
        <circle
          cx="300"
          cy="300"
          r="265"
          fill="none"
          stroke={accent}
          strokeOpacity="0.55"
          strokeWidth="1.5"
          strokeDasharray="2 10"
        />
        <path
          d="M300 34a266 266 0 0 1 266 266"
          fill="none"
          stroke={accent}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="566" cy="300" r="7" fill={accent} />
        <circle cx="300" cy="566" r="4" fill={dark ? "#ffffff" : "#101C2C"} fillOpacity="0.6" />
        <circle cx="113" cy="113" r="5" fill={accent} fillOpacity="0.7" />
      </g>
    </svg>
  );
}

/** A small cluster of dots that drifts up and down. Decorative only. */
export function FloatingDots({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 90 90"
      aria-hidden="true"
      focusable="false"
      className={cn("dot-float pointer-events-none", className)}
    >
      {[0, 1, 2, 3, 4].flatMap((row) =>
        [0, 1, 2, 3, 4].map((col) => (
          <circle key={`${row}-${col}`} cx={9 + col * 18} cy={9 + row * 18} r="2.5" fill="currentColor" />
        )),
      )}
    </svg>
  );
}
