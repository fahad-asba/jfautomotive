"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { Counter, Eyebrow, ScrollFill } from "./motion";

const stats = [
  { img: "/img/workshop-8.jpg", to: 50000, suffix: "+", label: "Cars tuned", text: "Through the workshop since 2011, from a Fiesta to a Lamborghini." },
  { img: "/img/case-1.jpg", to: 2200, suffix: "+", label: "Reviews online", text: "Real customers on Google. The full set is there to read." },
  { img: "/img/workshop-59.jpg", to: 4.8, decimals: 1, suffix: "★", label: "Average rating", text: "Consistent work and honest advice that keeps people coming back." },
  { img: "/img/gt3-dyno-blue.jpg", to: 2000, suffix: "bhp", label: "In-house 4WD dyno", text: "Our own rolling road proves the numbers before and after." },
];

type Stat = (typeof stats)[number];

/* Photo on the front; on hover the card lifts and flips to a red back with the stat.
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
        aria-label={`${s.label}: ${s.to}${s.suffix}`}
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
            {flipped ? <Counter key="on" to={s.to} decimals={s.decimals} suffix={s.suffix} /> : <span>0</span>}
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
          text="An independent workshop in Maidstone since 2011. Every performance job is proven on our own 4WD rolling road, not signed off on a laptop."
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
