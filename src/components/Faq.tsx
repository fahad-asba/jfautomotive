"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ArrowButton, Eyebrow, WordReveal } from "./motion";
import { jf } from "@/lib/site";

const faqs = [
  {
    q: "Where can I get remapping near me in Kent?",
    a: "We are in Maidstone, a few minutes from junction 7 of the M20, and we cover the whole of Kent — Medway, Ashford, Sittingbourne, Tonbridge, Canterbury, Sevenoaks and Dartford are all within easy reach. If you would rather not travel, our sister company Remaps UK covers the South East with a mobile service and can come to you instead.",
  },
  {
    q: "How much does a remap cost?",
    a: "It depends on the engine and what you want from it. Put your registration into the box at the top of this page and the tuning builder will show you the Stage 1, 2 and 3 figures for your exact car along with the price — no phone call needed.",
  },
  {
    q: "Is remapping safe for my engine?",
    a: "A properly written map is. We work within the safe limits of the standard hardware, check the car on the ramp first, and run it on the dyno before and after so nothing is guessed. Where a car needs hardware before it can take more power, we say so rather than sell you a Stage 2.",
  },
  {
    q: "Will a remap affect my warranty or insurance?",
    a: "A remap will not usually void an entire manufacturer warranty, but it can affect a claim on related components, so check your own terms. You should always tell your insurer about a remap — most will cover it, and not declaring it can invalidate the policy.",
  },
  {
    q: "Can you tune vans, motorhomes and fleets?",
    a: "Yes. Vans and Sprinters are a big part of what we do, and we handle motorhomes and fleets and taxis as well — usually for drivability and economy rather than outright power.",
  },
  {
    q: "Do you do servicing as well as tuning?",
    a: "We do. Servicing, repairs, diagnostics, alignment and air-con all happen in the same workshop. Plenty of customers only ever come to us for a service.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-white py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow n="09">FAQ</Eyebrow>
          <WordReveal
            text="Common questions"
            className="mt-4 text-[clamp(34px,4.2vw,52px)] font-semibold leading-[1.08] tracking-[-0.02em]"
          />
          <p className="mt-4 text-[17px] text-muted">Not sure which stage? Tell us the car and how you drive it.</p>
          <ArrowButton href={jf("/contact/")} className="mt-8">
            Ask a technician
          </ArrowButton>
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.6 }}
                className={`rounded-[4px] transition-colors duration-500 ${isOpen ? "bg-ink text-white" : "border border-line bg-white text-ink"}`}
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left text-[18px] font-medium"
                  aria-expanded={isOpen}
                >
                  {f.q}
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    className={`grid size-9 shrink-0 place-items-center rounded-[3px] ${isOpen ? "bg-red text-white" : "bg-white text-red"}`}
                  >
                    <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden>
                      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 leading-relaxed text-white/70">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
