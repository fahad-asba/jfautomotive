"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { Eyebrow, ScrollFill } from "./motion";

const stats = [
  { img: "/img/janz/bmw-wheel-alignment-ramp.webp", big: "Hunter", label: "Alignment & balancing", text: "Hunter Hawkeye alignment and Road Force balancing for road setups and motorsport geometry." },
  { img: "/img/janz/ferrari-service-car-lift.webp", big: "All makes", label: "Cars, vans & commercial", text: "Every make and model, including Class 7 commercial vehicles, electric and hybrid." },
  { img: "/img/janz/underside-exhaust.webp", big: "TIG", label: "Fabrication & welding", text: "Aluminium, stainless and titanium welding, custom exhausts and one-off parts." },
  { img: "/img/janz/bmw-nurburgring.webp", big: "Track", label: "Tested on track", text: "Real-world setup experience, from RX-7s to BMWs at the Nürburgring." },
];
type Stat = (typeof stats)[number];

/* Photo on the front; on hover the card lifts and flips to a red back with the detail.
   Tapping toggles it on touch screens. */
function FlipCard({ s, i }: { s: Stat; i: number }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="[perspective:1200px]"
    >
      <motion.button
        type="button"
        aria-label={`${s.big} ${s.label}`}
        aria-pressed={flipped}
        onHoverStart={() => setFlipped(true)}
        onHoverEnd={() => setFlipped(false)}
        onClick={() => setFlipped((f) => !f)}
        animate={{ rotateY: flipped ? 180 : 0, y: flipped ? -24 : 0 }}
        transition={{ type: "spring", stiffness: 140, damping: 18 }}
        className="relative block aspect-[4/5] w-full text-left [transform-style:preserve-3d]"
      >
        {/* Front */}
        <div className="absolute inset-0 overflow-hidden rounded-[6px] [backface-visibility:hidden]">
          <Image src={s.img} alt="" fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
          <span className="absolute bottom-4 left-4 rounded-[3px] bg-white px-2.5 py-1 text-sm font-medium text-ink">{s.label}</span>
        </div>

        {/* Back */}
        <div className="absolute inset-0 flex flex-col rounded-[6px] bg-red p-6 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <p className="text-[44px] font-semibold leading-none tracking-tight">
            {s.big}
          </p>
          <p className="mt-2 text-lg font-medium">{s.label}</p>
          <div className="mt-auto border-t border-white/40 pt-4">
            <p className="text-[15px] leading-relaxed text-white/90">{s.text}</p>
          </div>
        </div>
      </motion.button>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <Eyebrow n="01">About us</Eyebrow>
        <ScrollFill
          className="mt-8 max-w-5xl text-[clamp(26px,3.4vw,44px)] font-semibold leading-[1.18] tracking-[-0.01em] text-ink"
          text="An independent workshop in Smallfield, near Horley and Gatwick. Everyday cars and vans, business fleets, electric and hybrid vehicles, and track builds, all looked after by people who genuinely love cars."
        />

        <div className="mt-20 grid grid-cols-1 gap-6 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <FlipCard key={s.label} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
