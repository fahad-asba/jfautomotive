"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Arrow, ArrowButton, Eyebrow, Reveal, WordReveal } from "./motion";
import { jf, makes, popular, servicingMakes } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Makes() {
  const [active, setActive] = useState(4); // BMW
  const m = makes[active];

  return (
    <section id="makes" className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <Eyebrow n="04">Specialist vehicles</Eyebrow>
            <WordReveal
              text="Tuning by make"
              className="mt-4 text-[clamp(36px,4.6vw,56px)] font-semibold leading-[1.08] tracking-[-0.02em]"
            />
          </div>
          <Reveal className="md:max-w-sm md:justify-self-end">
            <p className="text-[17px] leading-relaxed text-muted">
              Hover a make for its models. Every case study is a real car on our
              dyno: before, after, what we did and what it made.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div className="flex flex-col gap-8">
            <Reveal className="grid grid-cols-3 content-start border-l border-t border-line sm:grid-cols-4 md:grid-cols-6">
              {makes.map((mk, i) => (
                <a
                  key={mk.name}
                  href={jf(mk.href)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`group relative flex aspect-square flex-col items-center justify-center gap-2 border-b border-r border-line p-3 transition-colors ${
                    active === i ? "bg-blush" : "hover:bg-blush/60"
                  }`}
                >
                  <span className="relative h-10 w-14">
                    <Image
                      src={`/img/makes/${mk.logo}`}
                      alt=""
                      fill
                      sizes="56px"
                      className={`object-contain transition duration-300 ${active === i ? "" : "opacity-60 grayscale group-hover:opacity-100 group-hover:grayscale-0"}`}
                    />
                  </span>
                  <span
                    className={`text-[12px] font-medium ${active === i ? "text-red" : "text-muted"}`}
                  >
                    {mk.name}
                  </span>
                  {active === i && (
                    <motion.span
                      layoutId="make-bar"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-red"
                    />
                  )}
                </a>
              ))}
            </Reveal>

            <Reveal>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold">Servicing by make</p>
                <a
                  href={jf("/services/car-servicing-maidstone/")}
                  className="text-sm text-red hover:text-ink"
                >
                  All servicing prices →
                </a>
              </div>
              <p className="mt-1 text-sm text-muted">
                Manufacturer-spec servicing that keeps your warranty, with an
                85-point health check. Courtesy cars Mon–Fri 8–5, Sat 8–1.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {servicingMakes.map((sm) => (
                  <a
                    key={sm.label}
                    href={jf(sm.href)}
                    className="rounded-[3px] border border-line px-3 py-1.5 text-sm transition-colors hover:border-red hover:text-red"
                  >
                    {sm.label}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal
            delay={0.1}
            className="flex flex-col self-start rounded-[6px] bg-ink p-7 text-white"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease }}
                className="flex flex-1 flex-col"
              >
                <div className="flex items-center gap-4">
                  <span className="relative size-12 rounded-[4px] bg-white p-1.5">
                    <Image
                      src={`/img/makes/${m.logo}`}
                      alt=""
                      fill
                      sizes="48px"
                      className="object-contain p-1.5"
                    />
                  </span>
                  <h3 className="text-[28px] font-semibold">{m.name}</h3>
                </div>
                <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
                  {(m.models.length
                    ? m.models
                    : [{ label: "All models", href: m.href }]
                  ).map((md) => (
                    <li key={md.label}>
                      <a
                        href={jf(md.href)}
                        className="group flex items-center justify-between py-2.5 text-[15px] text-white/80 hover:text-white"
                      >
                        {md.label}
                        <Arrow className="size-4 opacity-0 transition group-hover:opacity-100 group-hover:text-red" />
                      </a>
                    </li>
                  ))}
                </ul>
                <a
                  href={jf(m.href)}
                  className="mt-auto pt-6 text-sm font-medium text-red hover:text-white"
                >
                  All {m.name} tuning →
                </a>
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[6px] border border-line p-5">
          <p className="text-[17px]">
            <span className="font-semibold">All 7,300 engines.</span>{" "}
            <span className="text-muted">
              Not in Kent? Find a dealer near you.
            </span>
          </p>
          <div className="flex flex-wrap gap-3">
            <ArrowButton href={jf("/vehicle-hub/")} variant="dark">
              All makes we tune
            </ArrowButton>
            <ArrowButton href={jf("/jfa-dealer-locator/")}>
              Find a dealer
            </ArrowButton>
          </div>
        </div>

        {/* Popular this month */}
        <div className="mt-20 flex items-end justify-between gap-4">
          <h3 className="text-[28px] font-semibold tracking-tight">
            Popular this month
          </h3>
          <a
            href={jf("/case-studies/")}
            className="text-sm font-medium text-red hover:text-ink"
          >
            All case studies →
          </a>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {popular.map((p, i) => (
            <motion.a
              key={p.label}
              href={jf(p.href)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.08, ease }}
              className="group relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-[6px] bg-ink p-5 text-white"
            >
              <span className="relative size-12 rounded-[4px] bg-white">
                <Image
                  src={`/img/makes/${p.logo}`}
                  alt=""
                  fill
                  sizes="48px"
                  className="object-contain p-2"
                />
              </span>
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-red transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-y-100" />
              <div className="relative flex items-end justify-between gap-2">
                <div>
                  <p className="text-[13px] text-white/60 group-hover:text-white/80">
                    {p.note}
                  </p>
                  <p className="text-lg font-semibold leading-tight">
                    {p.label}
                  </p>
                </div>
                <Arrow className="size-5 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
