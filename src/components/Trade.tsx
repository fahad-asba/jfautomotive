"use client";

import { motion } from "framer-motion";
import { ArrowButton, Counter, Eyebrow, Reveal, WordReveal } from "./motion";
import { contact, jf } from "@/lib/site";

const stats = [
  { to: 703, suffix: "", label: "Files last month" },
  { to: 16, suffix: " min", label: "Average turnaround" },
  { to: 833, suffix: "+", label: "Dealers" },
  { to: 24, suffix: "", label: "Countries" },
];

const steps = ["Read", "Upload", "Portal", "Download", "Write"];

const tools = [
  { name: "MagicMotorsport Flex", price: "from £1,600" },
  { name: "Alientech KESS3", price: "£2,590" },
  { name: "Autotuner", price: "from £2,100" },
  { name: "Flashtec CMD", price: "from £3,105" },
];

export default function Trade() {
  return (
    <section id="trade" className="overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <Eyebrow n="10" tone="light">Trade and dealers</Eyebrow>
            <WordReveal
              text="Tuning files written on our own dyno"
              className="mt-4 max-w-xl text-[clamp(36px,4.6vw,56px)] font-semibold leading-[1.08] tracking-[-0.02em]"
            />
          </div>
          <Reveal className="md:max-w-sm md:justify-self-end">
            <p className="text-[17px] leading-relaxed text-white/60">
              Files written by the people who tune the cars, and matched files back 24/7. No monthly fee, pay per file.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 border-l border-t border-white/10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="border-b border-r border-white/10 p-6">
              <p className="text-[clamp(34px,4vw,52px)] font-semibold leading-none tracking-tight">
                <Counter to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-white/55">{s.label}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="flex flex-col rounded-[6px] bg-ink-2 p-7">
            <div className="flex flex-wrap items-center gap-3 text-sm text-white/60">
              <span className="inline-flex items-center gap-2">
                <span className="size-2 animate-pulse rounded-full bg-emerald-400" /> Bot online · 24/7 files
              </span>
              <span className="h-3 w-px bg-white/20" />
              <span>File desk: Mon–Fri 8am–5pm, Sat 8am–1pm</span>
            </div>
            <p className="mt-5 max-w-xl text-[19px] leading-relaxed">
              Already developed that ECU and software? Our system matches it and sends it straight back to your account, day or night,
              weekends included. New files are written by hand on our own dyno data while the desk is open.
            </p>

            {/* 5-step flow */}
            <ol className="mt-8 grid grid-cols-5 gap-2">
              {steps.map((s, i) => (
                <motion.li
                  key={s}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                  className="relative"
                >
                  <span className="block h-[3px] w-full overflow-hidden rounded bg-white/10">
                    <motion.span
                      className="block h-full bg-red"
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + i * 0.25, duration: 0.5 }}
                    />
                  </span>
                  <span className="mt-3 block text-sm text-white/40">{i + 1}</span>
                  <span className="block font-medium">{s}</span>
                </motion.li>
              ))}
            </ol>
            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <ArrowButton href={jf("/dealers/tuning-file-service/")}>How the file service works</ArrowButton>
              <ArrowButton href={jf("/dealers/chip-tuning-file-prices/")} variant="white">File prices</ArrowButton>
            </div>
          </Reveal>

          <div className="grid gap-5">
            <Reveal delay={0.1} className="rounded-[6px] bg-ink-2 p-7">
              <p className="text-sm uppercase tracking-[0.14em] text-white/50">Tools we sell, from £1,600 ex VAT</p>
              <ul className="mt-4 divide-y divide-white/10">
                {tools.map((t) => (
                  <li key={t.name} className="flex justify-between py-2.5 text-[15px]">
                    <span>{t.name}</span>
                    <span className="text-white/60">{t.price}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-white/50">Slave versions, training and support included.</p>
              <a href={jf("/dealers/chip-tuning-tools/")} className="mt-4 inline-block text-sm font-medium text-red hover:text-white">Compare the tools →</a>
            </Reveal>
            <Reveal delay={0.2} className="flex flex-col justify-between gap-4 rounded-[6px] bg-red p-7 sm:flex-row sm:items-center lg:flex-col lg:items-start">
              <div>
                <p className="text-[22px] font-semibold">Become a JFA dealer</p>
                <p className="mt-1 text-white/80">Already a dealer? Upload a file, check your balance and get support.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a href={jf("/dealers/tuning-files-contact/")} className="rounded-[4px] bg-white px-4 py-2.5 text-sm font-medium text-ink">Become a dealer</a>
                <a href={contact.portal} className="rounded-[4px] border border-white/50 px-4 py-2.5 text-sm font-medium hover:bg-white hover:text-ink">Dealer portal</a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
