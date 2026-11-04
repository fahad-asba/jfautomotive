"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { Arrow, Eyebrow, Reveal, WordReveal } from "./motion";
import { jf } from "@/lib/site";

const topics = [
  { label: "Common questions", href: "/knowledge/topic/common-questions/" },
  { label: "How your car will drive", href: "/knowledge/topic/driveability/" },
  { label: "Sound and character", href: "/knowledge/topic/sound/" },
  { label: "30-day money-back guarantee", href: "/knowledge/money-back-guarantee/" },
];

const guides = [
  { label: "Powergate 4", text: "Home tuning guide", href: "/knowledge/powergate-home-tuning-guide/" },
  { label: "JFA Elite Flash", text: "Gearbox install guide", href: "/knowledge/elite-flash-gearbox-install-guide/" },
  { label: "JFA Touch Tune", text: "Home tuning guide", href: "/knowledge/touch-tune-home-tuning-guide/" },
];

export default function HelpCentre() {
  const [code, setCode] = useState("");
  return (
    <section id="help" className="bg-blush/50 py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <Eyebrow n="11">Help centre</Eyebrow>
            <WordReveal
              text="Answers before you book"
              className="mt-4 text-[clamp(36px,4.6vw,56px)] font-semibold leading-[1.08] tracking-[-0.02em]"
            />
          </div>
          <Reveal className="md:justify-self-end">
            <a href={jf("/knowledge/")} className="text-[17px] font-medium text-red hover:text-ink">All 60 articles →</a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {/* Fault code lookup */}
          <Reveal className="flex flex-col rounded-[6px] bg-ink p-7 text-white lg:col-span-2">
            <p className="text-sm uppercase tracking-[0.14em] text-white/50">Fault code lookup</p>
            <h3 className="mt-3 max-w-lg text-[26px] font-semibold leading-snug">
              Type the code your scanner gave you.
            </h3>
            <p className="mt-2 max-w-lg text-white/65">
              We tell you what it means on your make, whether it is an MOT problem, and what usually causes it. Hand-written descriptions,
              not a copied list.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = jf(`/knowledge/fault-code-lookup/?code=${encodeURIComponent(code.trim())}`);
              }}
              className="mt-8 flex max-w-lg gap-2 rounded-[5px] bg-white p-1.5"
            >
              <input
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="e.g. P0420"
                aria-label="Fault code"
                className="w-full bg-transparent px-3 text-lg font-semibold tracking-wider text-ink placeholder:font-normal placeholder:text-ink/40 focus:outline-none"
              />
              <button className="shrink-0 rounded-[3px] bg-red px-5 py-3 font-medium">Look up a code</button>
            </form>
            <p className="mt-4 text-sm text-white/50">
              Can&apos;t find it? <a href={jf("/contact/")} className="text-white underline underline-offset-4">Ask a technician</a>
            </p>
          </Reveal>

          {/* Topics */}
          <Reveal delay={0.1} className="rounded-[6px] bg-white p-7">
            <p className="text-sm uppercase tracking-[0.14em] text-muted">Popular topics</p>
            <ul className="mt-4 divide-y divide-line">
              {topics.map((t) => (
                <li key={t.label}>
                  <a href={jf(t.href)} className="group flex items-center justify-between py-3.5 text-[16px] hover:text-red">
                    {t.label}
                    <Arrow className="size-4 text-red transition group-hover:translate-x-1" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-[1fr_1fr_1fr_1.3fr]">
          {guides.map((g, i) => (
            <motion.a
              key={g.label}
              href={jf(g.href)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="group flex flex-col justify-between rounded-[6px] bg-white p-6 transition-colors hover:bg-ink hover:text-white"
            >
              <p className="text-sm text-muted group-hover:text-white/60">{g.text}</p>
              <p className="mt-10 flex items-center justify-between text-[20px] font-semibold">
                {g.label}
                <Arrow className="size-5 text-red" />
              </p>
            </motion.a>
          ))}
          <Reveal delay={0.25} className="relative overflow-hidden rounded-[6px] bg-white">
            <a href={jf("/news/cmdflash-3-2-0-292-emp-glitch-bmw-mercedes-bosch/")} className="group flex h-full items-center gap-4 p-4">
              <span className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-[4px] bg-ink">
                <Image src="/img/powergate.png" alt="" fill sizes="96px" className="object-cover transition group-hover:scale-105" />
              </span>
              <span>
                <span className="block text-sm text-muted">Latest from the workshop</span>
                <span className="mt-1 block font-semibold leading-snug group-hover:text-red">
                  CMDFlash 3.2.0.292: EMP Glitch Bench Unlock for BMW and Mercedes
                </span>
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
