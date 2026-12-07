import { services } from "@/content/services";

/** Service names for the ticker. Names with a trademark note are left out, since the note cannot travel with them. */
const tickerNames = services.filter((service) => !service.trademarkNote).map((service) => service.name);

/**
 * Decorative ribbon of AutoGlass Pro service names between the hero and the first section, tilted
 * slightly, with names that alternate between bold sans and italic serif.
 * It repeats names that are links elsewhere on the page, so it is hidden from assistive technology
 * and is not a navigation path. Loops seamlessly, pauses on hover and stays still with reduced motion.
 */
export function ServiceTicker() {
  const sequence = (copy: number) =>
    tickerNames.map((name, index) => (
      <li key={`${copy}-${name}`} className="flex items-center gap-8 pr-8">
        <span
          className={
            index % 2 === 0
              ? "text-h4 whitespace-nowrap"
              : "font-accent text-[28px] leading-none whitespace-nowrap italic tablet:text-[32px]"
          }
        >
          {name}
        </span>
        <span className="size-2 shrink-0 rounded-pill bg-midnight-navy" />
      </li>
    ));
  return (
    <div aria-hidden="true" className="relative z-10 -mt-6 overflow-x-clip bg-transparent py-6">
      <div className="relative -mx-[5%] -rotate-[1.5deg] border-y-2 border-midnight-navy bg-brand-primary py-3 text-midnight-navy shadow-elevated tablet:py-4">
        <ul className="marquee-track flex">
          {sequence(0)}
          {sequence(1)}
        </ul>
      </div>
    </div>
  );
}
