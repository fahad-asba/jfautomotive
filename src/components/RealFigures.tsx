"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Eyebrow, WordReveal } from "./motion";

const points = [
  "50,000+ cars through the workshop since 2011",
  "Health diagnostics check before every remap",
  "Before-and-after dyno runs available as an optional extra",
  "2,200+ reviews online, 4.8 average",
];

/* "Real figures. Not guesswork." Side photos slide in toward the centre card on scroll. */
export default function RealFigures() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const leftX = useTransform(scrollYProgress, [0, 1], ["20%", "0%"]);
  const rightX = useTransform(scrollYProgress, [0, 1], ["-20%", "0%"]);
  const sideOpacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);

  return (
    <section className="overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div className="container-x">
        <Eyebrow n="03" tone="light">Why it matters</Eyebrow>
        <WordReveal
          text="Real figures. Not guesswork."
          className="mt-6 max-w-3xl text-[clamp(36px,5vw,64px)] font-semibold leading-[1.08] tracking-[-0.02em]"
        />

        <div ref={ref} className="mt-16 grid gap-6 md:grid-cols-3">
          <motion.div
            style={{ x: leftX, opacity: sideOpacity }}
            className="relative aspect-square overflow-hidden rounded-[6px] md:aspect-auto"
          >
            <Image src="/img/workshop-1161.jpg" alt="Audi RS4 on the JF Automotive rolling road" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
          </motion.div>

          <div className="relative z-10 flex min-h-[380px] flex-col rounded-[6px] bg-ink-2 p-7">
            <p className="text-[22px] leading-snug">
              Plenty of places will sell you a map off a laptop. Every car here gets checked first — and proven after.
            </p>
            <ul className="mt-auto space-y-3 pt-10">
              {points.map((p, i) => (
                <motion.li
                  key={p}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.12, duration: 0.6 }}
                  className="flex items-start gap-3 text-[16px] text-white/90"
                >
                  <CheckBadge />
                  {p}
                </motion.li>
              ))}
            </ul>
          </div>

          <motion.div
            style={{ x: rightX, opacity: sideOpacity }}
            className="relative aspect-square overflow-hidden rounded-[6px] md:aspect-auto"
          >
            <Image src="/img/gt3-dyno-black.jpg" alt="Porsche 911 GT3 on the dyno" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function CheckBadge() {
  return (
    <svg viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 text-red" fill="none" aria-hidden>
      <path d="m3 8.5 3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
    </svg>
  );
}
