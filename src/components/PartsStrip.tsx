import { Icon } from "./icons";
import { partsStrip } from "@/lib/site";

/* Parts sliding under the hero banner: an endless two-row marquee
   (top row left, bottom row right). Pauses on hover. */
export default function PartsStrip() {
  const half = Math.ceil(partsStrip.length / 2);
  const rows = [partsStrip, [...partsStrip.slice(half), ...partsStrip.slice(0, half)]];
  return (
    <section aria-label="Parts we stock and fit" className="relative overflow-hidden border-b border-white/10 bg-ink py-5 text-white">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
      {rows.map((row, r) => (
        <div key={r} className={`group flex w-max ${r ? "mt-3" : ""}`}>
          <ul
            className={`flex shrink-0 gap-3 pr-3 group-hover:[animation-play-state:paused] ${r ? "animate-marquee [animation-direction:reverse]" : "animate-marquee-fast"}`}
          >
            {[...row, ...row].map((p, i) => (
              <li
                key={i}
                aria-hidden={i >= row.length}
                className="flex items-center gap-3 rounded-[4px] border border-white/10 bg-white/[0.04] py-2.5 pl-3 pr-5 text-[15px] whitespace-nowrap transition-colors hover:border-red hover:bg-red/15"
              >
                <span className="grid size-9 place-items-center rounded-[3px] bg-red/90 text-white">
                  <Icon name={p.icon} className="size-5" />
                </span>
                {p.label}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
