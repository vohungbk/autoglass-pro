import { cn } from "@/lib/cn";

/** Fixed node positions (angle in degrees, distance from center as a share of the radius). */
const placements = [
  { angle: -60, distance: 0.42 },
  { angle: 15, distance: 0.7 },
  { angle: 75, distance: 0.45 },
  { angle: 140, distance: 0.72 },
  { angle: 200, distance: 0.48 },
  { angle: 250, distance: 0.76 },
  { angle: -20, distance: 0.78 },
  { angle: 110, distance: 0.8 },
];

/**
 * Radar-style diagram of the listed locations: concentric rings, a turning sweep and one pulsing
 * node per location with its name. It is a picture of the coverage concept, not a map, and it
 * repeats the location links next to it, so it is hidden from assistive technology.
 * With reduced motion the sweep and the pulses are not shown.
 */
export function ServiceAreaRadar({ names, className }: { names: ReadonlyArray<string>; className?: string }) {
  return (
    <div aria-hidden="true" className={cn("relative aspect-square w-full select-none", className)}>
      <div className="absolute inset-0 rounded-pill bg-[radial-gradient(circle,rgb(255_255_255),rgb(243_246_249)_70%)]" />
      {[1, 0.78, 0.56, 0.34].map((scale) => (
        <div
          key={scale}
          className="absolute top-1/2 left-1/2 rounded-pill border border-midnight-navy/12"
          style={{ width: `${scale * 100}%`, height: `${scale * 100}%`, translate: "-50% -50%" }}
        />
      ))}
      <div className="absolute inset-x-0 top-1/2 h-px bg-midnight-navy/8" />
      <div className="absolute inset-y-0 left-1/2 w-px bg-midnight-navy/8" />
      <div className="radar-sweep absolute inset-0 overflow-hidden rounded-pill motion-reduce:hidden">
        <div className="absolute inset-0 bg-[conic-gradient(from_0deg,rgb(25_185_230/0.32),rgb(25_185_230/0)_70deg,transparent_360deg)]" />
      </div>
      <div className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-pill bg-midnight-navy text-caption font-semibold text-text-inverse shadow-elevated ring-8 ring-brand-primary/20">
        AZ
      </div>
      {names.map((name, index) => {
        const placement = placements[index % placements.length];
        const angle = (placement.angle * Math.PI) / 180;
        const left = 50 + Math.cos(angle) * placement.distance * 50;
        const top = 50 + Math.sin(angle) * placement.distance * 50;
        return (
          <div
            key={name}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
            style={{ left: `${left}%`, top: `${top}%` }}
          >
            <span className="relative flex size-3.5">
              <span
                className="radar-ping absolute inset-0 rounded-pill bg-brand-primary"
                style={{ ["--ping-delay" as string]: `${index * 300}ms` }}
              />
              <span className="relative size-3.5 rounded-pill border-2 border-background-main bg-brand-primary shadow-card" />
            </span>
            <span className="text-caption rounded-pill bg-background-main/90 px-2 py-0.5 whitespace-nowrap text-text-primary shadow-subtle">
              {name}
            </span>
          </div>
        );
      })}
    </div>
  );
}
