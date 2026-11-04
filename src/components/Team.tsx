"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowButton, Eyebrow, Reveal, WordReveal } from "./motion";
import { jf } from "@/lib/site";

const makes = [
  "audi-logo.png",
  "bmw-logo-e1713257110767.png",
  "mercedes-benz-logo-e1713257437848.png",
  "porsche-logo.png",
  "volkswagen-logo-e1713193518572.png",
  "ferrari-logo.png",
  "lamborghini-logo.png",
  "mclaren-logo.png",
  "bentley-logo.png",
  "bugatti-logo.png",
  "land-rover-logo-1-e1713257782827.png",
  "toyota-logo-e1713257400861.png",
  "ford-logo.png",
  "tesla-logo-2.png",
];

export default function Team() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  return (
    <section className="overflow-hidden bg-white py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <Eyebrow n="13">Meet the team</Eyebrow>
            <WordReveal
              text="The people who do the work"
              className="mt-4 text-[clamp(36px,4.6vw,56px)] font-semibold leading-[1.08] tracking-[-0.02em]"
            />
          </div>
          <Reveal className="md:max-w-sm md:justify-self-end">
            <p className="text-[17px] leading-relaxed text-muted">
              Technicians, calibrators and the front desk, all in Maidstone. The person who books you in is the person you can ask about the job.
            </p>
          </Reveal>
        </div>
      </div>

      <div ref={ref} className="relative mt-14">
        <div className="container-x">
          <Reveal className="relative overflow-hidden rounded-[6px] bg-blush pt-10">
            <motion.div style={{ x }} className="relative mx-auto aspect-[2048/299] w-[115%] -translate-x-[6.5%]">
              <Image src="/img/staff.png" alt="The JF Automotive team" fill sizes="100vw" className="object-contain object-bottom" />
            </motion.div>
          </Reveal>
        </div>
      </div>

      <div className="container-x mt-6 grid gap-6 md:grid-cols-[2fr_1fr]">
        <Reveal className="flex flex-col justify-between rounded-[6px] border border-line p-7">
          <p className="text-[22px] font-medium leading-snug">
            No call centre and no subcontracting — the person who books you in is the person you can ask about the job.
          </p>
          <ArrowButton href={jf("/meet-the-team/")} variant="dark" className="mt-8 self-start">
            Meet the team
          </ArrowButton>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col rounded-[6px] bg-blush p-7">
          <h3 className="text-[24px] font-semibold leading-tight text-ink-3">We&apos;re hiring</h3>
          <p className="mt-auto pt-10 text-muted">Jobs at JFA — technicians, calibrators and front desk.</p>
          <ArrowButton href={jf("/jobs-at-jfautomotive/")} className="mt-5 self-start">
            Jobs at JFA
          </ArrowButton>
        </Reveal>
      </div>

      {/* Makes we tune */}
      <div className="mt-20">
        <p className="mb-8 text-center text-sm font-medium uppercase tracking-[0.2em] text-muted">Every make, 7,300 engines</p>
        <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
          <div className="animate-marquee-fast flex shrink-0 items-center gap-16 pr-16">
            {[...makes, ...makes].map((m, i) => (
              <div key={i} className="relative h-14 w-20 shrink-0 opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0">
                <Image src={`/img/makes/${m}`} alt="" fill sizes="80px" className="object-contain" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
