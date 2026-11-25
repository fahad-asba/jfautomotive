import Image from "next/image";
import { Eyebrow, Reveal } from "./motion";
import { makes, partners } from "@/lib/site";

/* Manufacturers we deal with. Logos sit on white tiles so both the dark Hunter
   artwork and the white Nankang artwork read clearly. Add more in `partners` (site.ts). */
export default function Partners() {
  const row = Array.from({ length: Math.max(2, Math.ceil(8 / partners.length)) }, () => partners).flat();
  return (
    <section id="partners" className="border-y border-line bg-white py-16 sm:py-20">
      <div className="container-x flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Our partners</Eyebrow>
          <p className="mt-3 max-w-md text-2xl font-semibold tracking-[-0.01em]">
            Equipment and parts from manufacturers we trust
          </p>
        </div>
        <Reveal>
          <p className="max-w-xs text-sm text-muted">Hunter wheel alignment, Autel diagnostics and authorised Nankang tyre dealer.</p>
        </Reveal>
      </div>
      <div className="group relative mt-10 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-white to-transparent sm:w-40" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-white to-transparent sm:w-40" />
        <ul className="flex w-max animate-marquee gap-4 pr-4 group-hover:[animation-play-state:paused]">
          {[...row, ...row].map((p, i) => (
            <li
              key={i}
              aria-hidden={i >= partners.length}
              className="flex h-28 w-64 shrink-0 flex-col items-center justify-center gap-2 rounded-[6px] border border-line px-6 transition-colors hover:border-red"
            >
              {p.logo ? (
                <span className={`relative h-10 w-44 ${p.invert ? "rounded-[3px] bg-ink px-3" : ""}`}>
                  <Image src={p.logo} alt={p.name} fill sizes="176px" className="object-contain p-1" />
                </span>
              ) : (
                <span className="text-[26px] font-bold uppercase tracking-[0.06em] text-ink">{p.name}</span>
              )}
              <span className="text-xs uppercase tracking-[0.14em] text-muted">{p.role}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="container-x mt-14">
        <p className="text-xs uppercase tracking-[0.14em] text-muted">Makes we work on</p>
        <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
          {makes.map((m) => (
            <li key={m} className="text-lg font-semibold uppercase tracking-[0.04em] text-ink/40 transition-colors hover:text-red">
              {m}
            </li>
          ))}
          <li className="text-lg font-semibold uppercase tracking-[0.04em] text-red">+ every other make</li>
        </ul>
      </div>
    </section>
  );
}
