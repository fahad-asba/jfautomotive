"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ArrowButton, Eyebrow, WordReveal } from "./motion";

const faqs = [
  {
    q: "Where are you, and which areas do you cover?",
    a: "We're at Unit 3, Burstow Lodge Business Centre, Rookery Lane, Smallfield RH6 9BD, a short drive from Horley, Gatwick and Crawley. We look after customers across Surrey and West Sussex, and we offer vehicle recovery and delivery if you can't bring the car to us.",
  },
  {
    q: "Will I know the price before you start?",
    a: "Yes. Once we've checked the car over we explain what we found and give you a price before we begin. If anything changes while the car is with us, we call you before carrying out any extra work.",
  },
  {
    q: "Will servicing with you affect my manufacturer warranty?",
    a: "No. We service to manufacturer specification with suitable parts and fluids, and you can use an independent garage without affecting your warranty as long as the schedule is followed.",
  },
  {
    q: "Do you look after business fleets?",
    a: "Yes. We support company cars and light commercial vehicles for local businesses, whether you run a handful of vehicles or need a dependable local garage for regular fleet work. See our fleet maintenance page for details.",
  },
  {
    q: "Can you set up my car for track days?",
    a: "Yes. Performance and track preparation is something we're passionate about: Hunter alignment and custom geometry, tyres, brakes, suspension and setup, all done by people who drive on track themselves.",
  },
  {
    q: "How do I book my car in?",
    a: "Use our online booking to choose a service, drop-off day and time, or call 01342 821026 or WhatsApp 07985 237398. We're open Monday to Friday, 9am to 5pm.",
  },
];

export default function Faq({
  items = faqs,
  eyebrow = "FAQ",
  n = "",
  intro = "Not sure what your car needs? Tell us what it\u2019s doing and how you use it.",
  cta = { label: "Book online", href: "/book" },
}: {
  items?: { q: string; a: string }[];
  eyebrow?: string;
  n?: string;
  intro?: string;
  cta?: { label: string; href: string };
} = {}) {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-white py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow n={n || undefined}>{eyebrow}</Eyebrow>
          <WordReveal
            text="Common questions"
            className="mt-4 text-[clamp(34px,4.2vw,52px)] font-semibold leading-[1.08] tracking-[-0.02em]"
          />
          <p className="mt-4 text-[17px] text-muted">{intro}</p>
          <ArrowButton href={cta.href} className="mt-8">
            {cta.label}
          </ArrowButton>
        </div>

        <div className="space-y-3">
          {items.map((f, i) => {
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
