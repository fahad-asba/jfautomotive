"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ArrowButton, Eyebrow, Reveal, WordReveal } from "./motion";
import { jf } from "@/lib/site";

type Service = {
  title: string;
  tag: string;
  text: string;
  img: string;
  cta: string;
  href: string;
  items: { label: string; icon: React.ReactNode }[];
};

const I = {
  gauge: <path d="M4 16a8 8 0 1 1 16 0M12 16l4-5M6.5 16h.01M17.5 16h.01" />,
  dyno: <path d="M3 18h18M5 18V9l4-3h6l4 3v9M9 18v-5h6v5" />,
  gear: <path d="M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />,
  van: <path d="M2 16V7h11v9M13 10h4l4 3v3h-8M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />,
  wrench: <path d="M14.5 5.5a4 4 0 0 0-5 5L3 17l4 4 6.5-6.5a4 4 0 0 0 5-5l-2.5 2.5-3-1-1-3z" />,
  snow: <path d="M12 2v20M4 6l16 12M20 6 4 18" />,
  align: <path d="M12 3v18M5 8h14M7 16h10M3 12h18" />,
  shield: <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z M9 12l2 2 4-4" />,
  exhaust: <path d="M3 10h10l3-3h5v10h-5l-3-3H3z" />,
  filter: <path d="M4 5h16l-6 8v6l-4-2v-4z" />,
  wheel: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM12 3v6M12 15v6M3 12h6M15 12h6" />,
  brake: <path d="M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM19 5c1.5 2 2 4 2 7" />,
  sound: <path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12" />,
  cat: <path d="M4 8h16v8H4zM8 8v8M12 8v8M16 8v8" />,
  phone: <path d="M8 2h8a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1ZM11 18h2" />,
  switch: <path d="M4 7h12l-3-3M20 17H8l3 3" />,
  home: <path d="M3 11 12 4l9 7v9H3zM9 20v-6h6v6" />,
  post: <path d="M3 7h18v12H3zM3 7l9 6 9-6" />,
};

const services: Service[] = [
  {
    title: "Tuning & remapping",
    tag: "01 — Performance",
    text: "Stage 1-3, gearbox tuning and switchable maps, proven on our own 4WD dyno.",
    img: "/img/gt3-dyno-black.jpg",
    cta: "Build your tune",
    href: "/tuning-parts/",
    items: [
      { label: "Stage 1, 2 and 3", icon: I.gauge },
      { label: "Rolling road sessions", icon: I.dyno },
      { label: "Gearbox tuning", icon: I.gear },
      { label: "Fleet & motorhome", icon: I.van },
    ],
  },
  {
    title: "Servicing & repairs",
    tag: "02 — Everyday",
    text: "Main-dealer standard without the main-dealer bill. Alignment, air-con, diagnostics.",
    img: "/img/workshop-8.jpg",
    cta: "Book it in",
    href: "/services/car-servicing-maidstone/",
    items: [
      { label: "Car servicing", icon: I.wrench },
      { label: "Air-con regas", icon: I.snow },
      { label: "Wheel alignment", icon: I.align },
      { label: "Ghost immobiliser", icon: I.shield },
    ],
  },
  {
    title: "Performance parts",
    tag: "03 — Shop",
    text: "Exhausts, intakes, filters and hardware — filtered to what actually fits your car.",
    img: "/img/parts.jpg",
    cta: "Shop parts",
    href: "/tuning-parts/",
    items: [
      { label: "Exhaust systems", icon: I.exhaust },
      { label: "Induction kits", icon: I.filter },
      { label: "Alloy wheels", icon: I.wheel },
      { label: "Brakes", icon: I.brake },
    ],
  },
  {
    title: "Exhaust specialist",
    tag: "04 — Sound",
    text: "Valved systems, sports cats and full builds — supplied, fitted and tuned to suit.",
    img: "/img/ferrari-exhaust.jpg",
    cta: "Hear the options",
    href: "/exhaust-system/",
    items: [
      { label: "Valved systems", icon: I.sound },
      { label: "Sports cats", icon: I.cat },
      { label: "Full builds", icon: I.exhaust },
      { label: "Exhaust valve modules", icon: I.switch },
    ],
  },
  {
    title: "Home tuning tools",
    tag: "05 — At home",
    text: "Powergate and switchable maps — we post the tool, you flash it at home.",
    img: "/img/powergate.png",
    cta: "Tune from home",
    href: "/services/powergate-home-tuning/",
    items: [
      { label: "Powergate app", icon: I.phone },
      { label: "Switchable maps", icon: I.switch },
      { label: "Flash at home", icon: I.home },
      { label: "Posted to you", icon: I.post },
    ],
  },
];

export default function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section id="services" className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <Eyebrow n="02">Services</Eyebrow>
            <WordReveal
              text="One workshop, every job"
              className="mt-4 max-w-md text-[clamp(36px,4.6vw,56px)] font-semibold leading-[1.08] tracking-[-0.02em]"
            />
          </div>
          <Reveal className="md:max-w-sm md:justify-self-end">
            <p className="text-[17px] leading-relaxed text-muted">
              Same workshop, same ramps, same people — whether it&apos;s a service or 550bhp.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 border-t border-red/40">
          {services.map((s, i) => {
            const isOpen = open === i;
            return (
              <div key={s.title} className="border-b border-red/20">
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="group flex w-full items-center justify-between gap-6 py-7 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="flex flex-col">
                    <span className="mb-1 text-sm text-muted">{s.tag}</span>
                    <span
                      className={`text-[clamp(28px,4vw,52px)] font-semibold leading-tight tracking-[-0.02em] transition-colors duration-500 ${
                        isOpen ? "text-red" : "text-ink group-hover:text-red"
                      }`}
                    >
                      {s.title}
                    </span>
                  </span>
                  <span className="relative grid size-14 shrink-0 place-items-center rounded-[4px] border border-red text-red sm:size-16">
                    <span className="absolute h-[1.5px] w-6 bg-current" />
                    <motion.span
                      className="absolute h-6 w-[1.5px] bg-current"
                      animate={{ rotate: isOpen ? 90 : 0, opacity: isOpen ? 0 : 1 }}
                      transition={{ duration: 0.4 }}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-8 pb-10 lg:grid-cols-[1.6fr_1fr]">
                        <div className="grid grid-cols-2">
                          {s.items.map((it, j) => (
                            <motion.div
                              key={it.label}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.15 + j * 0.08, duration: 0.5 }}
                              className={`flex flex-col gap-5 py-8 ${j % 2 === 0 ? "border-r border-blush pr-6" : "pl-6 sm:pl-10"} ${
                                j < 2 ? "border-b border-blush" : ""
                              }`}
                            >
                              <svg viewBox="0 0 24 24" className="size-10 text-ink" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                                {it.icon}
                              </svg>
                              <span className="text-lg">{it.label}</span>
                            </motion.div>
                          ))}
                        </div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.94 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.2, duration: 0.7 }}
                          className="flex flex-col"
                        >
                          <div className="relative aspect-[16/9] overflow-hidden rounded-[4px] bg-ink">
                            <Image src={s.img} alt={s.title} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
                          </div>
                          <p className="mt-5 text-[16px] leading-relaxed text-muted">{s.text}</p>
                          <ArrowButton href={jf(s.href)} className="mt-5 self-start">
                            {s.cta}
                          </ArrowButton>
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
