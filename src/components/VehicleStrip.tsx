import { Icon } from "./icons";
import { vehicleStrip } from "@/lib/site";

/* "All makes" band under the hero: a short statement plus an endless marquee of
   the vehicles Janz works on. Pauses on hover. */
export default function VehicleStrip() {
  return (
    <section aria-label="Vehicles we work on" className="relative overflow-hidden border-b border-white/10 bg-ink py-6 text-white">
      <div className="container-x mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold sm:text-xl">
          We work on <span className="text-red">all makes and models</span>
        </h2>
        <p className="text-sm text-white/60">Including Class 7 commercial vehicles, electric and hybrid</p>
      </div>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
        <div className="group flex w-max">
          <ul className="flex shrink-0 animate-marquee gap-3 pr-3 group-hover:[animation-play-state:paused]">
            {[...vehicleStrip, ...vehicleStrip].map((p, i) => (
              <li
                key={i}
                aria-hidden={i >= vehicleStrip.length}
                className="flex items-center gap-3 whitespace-nowrap rounded-[4px] border border-white/10 bg-white/[0.04] py-2.5 pl-3 pr-5 text-[15px] transition-colors hover:border-red hover:bg-red/15"
              >
                <span className="grid size-9 place-items-center rounded-[3px] bg-red/90 text-white">
                  <Icon name={p.icon} className="size-5" />
                </span>
                {p.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
