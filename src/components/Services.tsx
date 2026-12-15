"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ArrowButton, Eyebrow, Reveal, WordReveal } from "./motion";
import { jf, serviceGroups as services } from "@/lib/site";
import { Icon } from "./icons";

export default function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section id="services" className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <Eyebrow n="02">Services</Eyebrow>
            <WordReveal
              text="One workshop, three specialisms"
              className="mt-4 max-w-md text-[clamp(36px,4.6vw,56px)] font-semibold leading-[1.08] tracking-[-0.02em]"
            />
          </div>
          <Reveal className="md:max-w-sm md:justify-self-end">
            <p className="text-[17px] leading-relaxed text-muted">
              Everyday servicing and repairs, fleet maintenance, and performance, track and fabrication work. All makes and models, including Class 7 commercial vehicles, electric and hybrid.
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
                        <div className={`grid gap-x-8 gap-y-8 pt-2 ${s.categories.length > 1 ? "sm:grid-cols-2" : ""}`}>
                          {(s.categories.length ? s.categories : [{ title: "What we look after", icon: "van" as const, href: s.href, items: s.items ?? [] }]).map((c, j) => (
                            <motion.div
                              key={c.title}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.15 + j * 0.08, duration: 0.5 }}
                              className="border-t border-blush pt-5"
                            >
                              <a href={jf(c.href)} className="group/cat flex items-center gap-3">
                                <Icon name={c.icon} className="size-8 text-red" />
                                <h3 className="text-lg font-semibold group-hover/cat:text-red">{c.title}</h3>
                              </a>
                              <ul className={`mt-4 grid gap-x-6 gap-y-2 text-[15px] text-ink-3 ${s.categories.length > 1 ? "" : "sm:grid-cols-2"}`}>
                                {c.items.map((it) => (
                                  <li key={it} className="flex gap-2.5">
                                    <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-red" />
                                    {it}
                                  </li>
                                ))}
                              </ul>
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
