"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Counter, Eyebrow, Reveal, WordReveal } from "./motion";
import { CheckBadge } from "./RealFigures";

const roof = [
  "Tuning & remapping",
  "Car servicing",
  "Repairs & diagnostics",
  "Performance parts",
  "Wheel alignment",
  "Ghost immobiliser",
  "Gearbox oil change",
  "Mobile tuning",
  "Motorhome tuning",
  "Fleet & taxi tuning",
  "AdBlue delete",
  "AdBlue repair",
];

const thumbs = ["/img/case-1.jpg", "/img/case-2.jpg", "/img/case-3.png", "/img/workshop-1161.jpg"];

export default function WhyUs() {
  return (
    <section id="why" className="overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div className="container-x">
        <Eyebrow n="05" tone="light">Why choose us</Eyebrow>
        <WordReveal
          text="Everything under one roof"
          className="mt-6 max-w-3xl text-[clamp(36px,5vw,64px)] font-semibold leading-[1.08] tracking-[-0.02em]"
        />
        <Reveal className="mt-4 max-w-xl text-white/60">
          <p>Tuning, servicing, repairs and security — all from the same workshop in Maidstone.</p>
        </Reveal>

        <div className="mt-16 grid gap-5 lg:grid-cols-[1.6fr_0.6fr_1fr]">
          {/* Big card */}
          <Reveal className="relative flex flex-col overflow-hidden rounded-[6px] bg-ink-2 p-7">
            <ul className="space-y-3">
              {["Independent, not a franchise", "No call centre, no subcontracting", "£2m public liability incl. tuning work"].map((t) => (
                <li key={t} className="flex items-center gap-3 text-[17px]">
                  <CheckBadge />
                  {t}
                </li>
              ))}
            </ul>
            <div className="relative mt-auto flex gap-3 pt-14">
              {thumbs.map((t, i) => (
                <motion.div
                  key={t}
                  initial={{ y: 60, rotate: 0, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  whileHover={{ y: -6 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
                  className="relative z-10 aspect-square w-[22%] overflow-hidden rounded-[4px]"
                >
                  <Image src={t} alt="" fill sizes="120px" className="object-cover" />
                </motion.div>
              ))}
            </div>
          </Reveal>

          {/* Stat stack */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            <Reveal delay={0.1} className="flex flex-col justify-between rounded-[6px] bg-ink-2 p-6">
              <span className="h-px w-10 bg-red" />
              <div className="mt-8">
                <p className="text-[34px] font-semibold leading-none">
                  <Counter to={4.8} decimals={1} />
                </p>
                <p className="mt-2 text-white/60">Google rating</p>
              </div>
            </Reveal>
            <Reveal delay={0.2} className="flex flex-col justify-between rounded-[6px] bg-ink-2 p-6">
              <span className="h-px w-10 bg-red" />
              <div className="mt-8">
                <p className="text-[34px] font-semibold leading-none">
                  <Counter to={50} suffix="k+" />
                </p>
                <p className="mt-2 text-white/60">Cars through the workshop</p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.25} scale={0.92} className="relative min-h-[360px] overflow-hidden rounded-[6px]">
            <Image src="/img/mclaren-ramp.png" alt="McLaren 720S on the ramp at JF Automotive" fill sizes="(min-width:1024px) 30vw, 100vw" className="object-cover" />
          </Reveal>
        </div>
      </div>

      {/* Service marquee */}
      <div className="mt-20 flex overflow-hidden border-y border-white/10 py-6">
        <div className="animate-marquee flex shrink-0 gap-10 whitespace-nowrap pr-10">
          {[...roof, ...roof].map((r, i) => (
            <span key={i} className="flex items-center gap-10 text-[clamp(22px,3vw,36px)] font-semibold">
              {r}
              <span className="text-white/25">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

