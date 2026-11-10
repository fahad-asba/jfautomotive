"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ArrowButton, Eyebrow, Reveal, WordReveal } from "./motion";
import { jf } from "@/lib/site";
import { Icon, type IconName } from "./icons";

type Service = {
  title: string;
  tag: string;
  text: string;
  img: string;
  cta: string;
  href: string;
  items: { label: string; icon: IconName }[];
};

const services: Service[] = [
  {
    title: "Servicing & MOTs",
    tag: "01 — Everyday",
    text: "Interim, full and major servicing to manufacturer specification, MOT preparation and air-con, with a price before we start.",
    img: "/img/janz/ferrari-service-car-lift.webp",
    cta: "Book a service",
    href: "/book?service=Full%20service",
    items: [
      { label: "Car servicing", icon: "wrench" },
      { label: "MOTs", icon: "mot" },
      { label: "Air conditioning", icon: "snow" },
      { label: "Diagnostics", icon: "diag" },
    ],
  },
  {
    title: "Wheels, tyres & alignment",
    tag: "02 — Setup",
    text: "Hunter wheel alignment, custom geometry and road, performance and track tyres. We're an authorised Nankang dealer.",
    img: "/img/janz/bmw-wheel-alignment-ramp.webp",
    cta: "Book alignment",
    href: "/book?service=Wheel%20alignment",
    items: [
      { label: "Hunter alignment", icon: "align" },
      { label: "Custom geometry", icon: "suspension" },
      { label: "Road & track tyres", icon: "tyre" },
      { label: "TPMS & punctures", icon: "gauge" },
    ],
  },
  {
    title: "Repairs & fabrication",
    tag: "03 — Workshop",
    text: "Mechanical repairs, specialist welding, custom exhausts and restoration, with dedicated fabrication time every week.",
    img: "/img/janz/underside-exhaust.webp",
    cta: "Get a price",
    href: "/book?service=Mechanical%20repairs",
    items: [
      { label: "Mechanical repairs", icon: "clutch" },
      { label: "Fabrication & welding", icon: "weld" },
      { label: "Restoration", icon: "restore" },
      { label: "Recovery & delivery", icon: "tow" },
    ],
  },
  {
    title: "Performance & track",
    tag: "04 — Performance",
    text: "Upgrades that stay reliable: suspension, brakes, tyres and setup, prepared for road or track by people who drive on track.",
    img: "/img/janz/bmw-nurburgring.webp",
    cta: "Talk track prep",
    href: "/book?service=Performance%20%2F%20track%20prep",
    items: [
      { label: "Performance upgrades", icon: "gauge" },
      { label: "Track preparation", icon: "bolt" },
      { label: "Suspension setup", icon: "suspension" },
      { label: "Brakes", icon: "brake" },
    ],
  },
  {
    title: "Fleet maintenance",
    tag: "05 — Business",
    text: "Company cars and light commercial vehicles kept safe, reliable and earning, with clear decisions on cost and downtime.",
    img: "/img/janz/bmw-m2-workshop.webp",
    cta: "Fleet maintenance",
    href: "/fleet-maintenance",
    items: [
      { label: "Fleet servicing", icon: "van" },
      { label: "MOT management", icon: "mot" },
      { label: "Fleet repairs", icon: "wrench" },
      { label: "Tyres & alignment", icon: "tyre" },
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
              Same workshop, same people, whether it&apos;s an annual service, a fleet van or a track build.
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
                              <Icon name={it.icon} className="size-10 text-ink" />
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
