import Image from "next/image";
import { Eyebrow, Reveal, WordReveal } from "./motion";
import { Icon } from "./icons";
import { equipment } from "@/lib/site";

/* The workshop's higher-end equipment. Cards with an `img` show the photo; the rest show an icon
   until Janz's equipment photos arrive (add them as `img` in `equipment`, site.ts). */
export default function Equipment() {
  return (
    <section id="equipment" className="bg-[#F7F5F5] py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <Eyebrow>In the workshop</Eyebrow>
            <WordReveal
              text="Equipment most garages don't have"
              className="mt-4 max-w-lg text-[clamp(36px,4.6vw,56px)] font-semibold leading-[1.08] tracking-[-0.02em]"
            />
          </div>
          <Reveal className="md:max-w-sm md:justify-self-end">
            <p className="text-[17px] leading-relaxed text-muted">
              The right equipment means problems are measured, not guessed at, whether it&apos;s a daily driver&apos;s vibration or
              a race car&apos;s corner weights.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {equipment.map((e, i) => (
            <Reveal key={e.title} delay={(i % 3) * 0.08} className="flex flex-col overflow-hidden rounded-[6px] border border-line bg-white">
              {e.img ? (
                <div className="relative aspect-[16/10] bg-ink">
                  <Image src={e.img} alt={e.title} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                </div>
              ) : (
                <div className="grid aspect-[16/10] place-items-center bg-ink text-red">
                  <Icon name={e.icon} className="size-16" />
                </div>
              )}
              <div className="p-6">
                <h3 className="text-xl font-semibold">{e.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{e.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
