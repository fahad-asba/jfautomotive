"use client";

import { motion } from "framer-motion";
import { ArrowButton, Eyebrow, WordReveal } from "./motion";
import { jf } from "@/lib/site";

const reviews = [
  {
    quote:
      "Booked in for a Stage 1 and came away with printouts of the before and after runs. No guesswork, no salesman — just the numbers.",
    service: "Stage 1 remap",
  },
  {
    quote:
      "Went in for a service, they spotted a worn bush on the ramp and showed me before doing anything. That is why I keep going back.",
    service: "Car servicing",
  },
  {
    quote:
      "Drove down from London for the dyno. Worth the trip — the car pulls properly now and it still drives like a normal car around town.",
    service: "Dyno & tuning",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="bg-ink py-24 text-white sm:py-32">
      <div className="container-x">
        <Eyebrow n="07" tone="light">Reviews</Eyebrow>
        <WordReveal
          text="4.8 from 2,200+ reviews"
          className="mt-6 text-[clamp(36px,5vw,64px)] font-semibold leading-[1.08] tracking-[-0.02em]"
        />
        <p className="mt-3 text-white/60">The full set is on Google — here are three that sum it up.</p>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 1, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex min-h-[320px] flex-col rounded-[6px] bg-ink-2 p-7">
                <p className="text-red">★★★★★</p>
                <blockquote className="mt-auto pt-10 text-[19px] leading-relaxed">{r.quote}</blockquote>
              </div>
              <figcaption className="mt-4 flex items-center gap-3 border-t border-white/10 px-2 pt-4">
                <span className="grid size-11 place-items-center rounded-[4px] bg-red text-sm font-bold">G</span>
                <span>
                  <span className="block font-medium">Google review</span>
                  <span className="block text-sm text-white/50">{r.service}</span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <div className="mt-14">
          <div className="flex flex-wrap gap-3">
            <ArrowButton href="https://www.google.com/search?q=jf+automotive+reviews" variant="white">
              Read all reviews on Google
            </ArrowButton>
            <ArrowButton href={jf("/reviews/")}>Our reviews page</ArrowButton>
          </div>
        </div>
      </div>
    </section>
  );
}
