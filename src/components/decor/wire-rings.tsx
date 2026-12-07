import { cn } from "@/lib/cn";

type DecorProps = {
  /** "light" draws navy lines for light surfaces, "dark" draws white lines for navy ones. */
  tone?: "light" | "dark";
  className?: string;
};

const CENTER = 300;

function point(radius: number, degrees: number) {
  const angle = (degrees * Math.PI) / 180;
  return {
    x: +(CENTER + radius * Math.cos(angle)).toFixed(2),
    y: +(CENTER + radius * Math.sin(angle)).toFixed(2),
  };
}

/**
 * Wireframe ring field: concentric circles, radial spokes and a tick scale, turning slowly.
 * Sits behind a circular photo. Decorative only: hidden from assistive technology.
 */
export function WireRings({ tone = "light", className }: DecorProps) {
  const dark = tone === "dark";
  const line = dark ? "rgb(255 255 255 / 0.14)" : "rgb(16 28 44 / 0.12)";
  const accent = dark ? "#19B9E6" : "#067596";
  const ticks = Array.from({ length: 120 }, (_, index) => index * 3);
  const spokes = Array.from({ length: 24 }, (_, index) => index * 15);
  return (
    <svg
      viewBox="0 0 600 600"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none select-none", className)}
    >
      <g className="ring-spin origin-center" style={{ transformBox: "view-box" }} fill="none">
        {[298, 252, 206].map((radius) => (
          <circle key={radius} cx={CENTER} cy={CENTER} r={radius} stroke={line} />
        ))}
        {spokes.map((degrees) => {
          const from = point(206, degrees);
          const to = point(298, degrees);
          return <line key={degrees} x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={line} />;
        })}
        {ticks.map((degrees) => {
          const from = point(degrees % 15 === 0 ? 282 : 290, degrees);
          const to = point(298, degrees);
          return <line key={degrees} x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={line} />;
        })}
      </g>
      <g className="ring-spin-reverse origin-center" style={{ transformBox: "view-box" }}>
        <circle
          cx={CENTER}
          cy={CENTER}
          r="229"
          fill="none"
          stroke={accent}
          strokeOpacity="0.5"
          strokeWidth="1.5"
          strokeDasharray="3 9"
        />
        {[20, 140, 250].map((degrees) => {
          const node = point(229, degrees);
          return <circle key={degrees} cx={node.x} cy={node.y} r="5" fill={accent} />;
        })}
      </g>
    </svg>
  );
}

/**
 * Thin ring with a tick scale and a few nodes that frames a circular photo and turns slowly.
 * Decorative only.
 */
export function TickRing({ tone = "light", className }: DecorProps) {
  const dark = tone === "dark";
  const line = dark ? "rgb(255 255 255 / 0.35)" : "rgb(16 28 44 / 0.28)";
  const accent = dark ? "#19B9E6" : "#067596";
  const ticks = Array.from({ length: 72 }, (_, index) => index * 5);
  return (
    <svg
      viewBox="0 0 600 600"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none select-none", className)}
    >
      <g className="ring-spin origin-center" style={{ transformBox: "view-box" }}>
        <circle cx={CENTER} cy={CENTER} r="290" fill="none" stroke={line} />
        {ticks.map((degrees) => {
          const from = point(degrees % 30 === 0 ? 270 : 280, degrees);
          const to = point(290, degrees);
          return (
            <line key={degrees} x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke={line} />
          );
        })}
        {[0, 90, 180, 270].map((degrees) => {
          const node = point(290, degrees);
          return (
            <rect
              key={degrees}
              x={node.x - 6}
              y={node.y - 6}
              width="12"
              height="12"
              rx="2"
              fill={dark ? "#101C2C" : "#ffffff"}
              stroke={accent}
              strokeWidth="2"
              transform={`rotate(45 ${node.x} ${node.y})`}
            />
          );
        })}
        {[45, 135, 225, 315].map((degrees) => {
          const node = point(290, degrees);
          return <circle key={degrees} cx={node.x} cy={node.y} r="4" fill={accent} />;
        })}
      </g>
    </svg>
  );
}

/** Solid cyan circle with fine diagonal stripes, used as the warm accent shape beside a photo. */
export function StripedCircle({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("pointer-events-none block rounded-pill bg-brand-primary stripes", className)}
    />
  );
}
