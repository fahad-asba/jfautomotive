import Image from "next/image";
import { Eyebrow, Reveal } from "./motion";
import { makes, partners } from "@/lib/site";

/* Partners (Hunter Engineering and Nankang only, as Janz asked) and the makes we work on.
   Logos sit on tiles so both the dark Hunter artwork and the white Nankang artwork read clearly. */
export default function Partners() {
  return (
    <section id="partners" className="border-y border-line bg-white py-16 sm:py-20">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
        <div>
          <Eyebrow>Our partners</Eyebrow>
          <p className="mt-3 max-w-md text-2xl font-semibold tracking-[-0.01em]">Equipment and tyres from names we trust</p>
          <Reveal>
            <p className="mt-3 max-w-md text-[15px] text-muted">
              Hunter Engineering alignment and Road Force wheel balancing, and an authorised Nankang tyre dealer.
            </p>
          </Reveal>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {partners.map((p) => (
            <li
              key={p.name}
              className="flex h-32 flex-col items-center justify-center gap-3 rounded-[6px] border border-line px-6 transition-colors hover:border-red"
            >
              {p.logo ? (
                <span className={`relative h-12 w-52 ${p.invert ? "rounded-[3px] bg-ink px-3" : ""}`}>
                  <Image src={p.logo} alt={p.name} fill sizes="208px" className="object-contain p-1" />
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
        <p className="text-xs uppercase tracking-[0.14em] text-muted">
          All makes and models, including Class 7 commercial vehicles, electric and hybrid
        </p>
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
