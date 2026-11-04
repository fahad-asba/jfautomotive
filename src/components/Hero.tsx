"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Arrow } from "./motion";
import OpenStatus from "./OpenStatus";
import { jf, makes } from "@/lib/site";

const tabs = ["Tuning", "Servicing", "Repairs", "Parts", "Home tuning"];

// Where each tab sends the registration on the live JF site
const tabTarget = (tab: number, reg: string) =>
  tab === 1 || tab === 2
    ? jf(`/contact/?vehicle_reg=${encodeURIComponent(reg)}`)
    : jf(`/tuning-parts/?reg=${encodeURIComponent(reg)}`);

// Seconds the red intro panel takes before the hero content starts animating in.
export const INTRO = 1.2;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const [tab, setTab] = useState(0);
  const [reg, setReg] = useState("");
  const [pick, setPick] = useState(false);
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const chosenMake = makes.find((m) => m.name === make);
  const pickHref = chosenMake?.models.find((m) => m.label === model)?.href ?? chosenMake?.href;
  const reduce = useReducedMotion();
  const d = reduce ? 0 : INTRO;

  return (
    <section id="top" ref={ref} className="relative h-[100svh] min-h-[680px] overflow-hidden bg-ink text-white">
      <motion.div style={{ scale, y }} className="absolute inset-0">
        <motion.div
          className="h-full w-full"
          initial={{ scale: reduce ? 1 : 1.18 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, delay: d * 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
        <video
          className="h-full w-full object-cover"
          src="/video/hero.mp4"
          poster="/img/hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
        />
        </motion.div>
      </motion.div>
      {/* Tint layers: warm black + a red glow from the bottom, as in the reference */}
      <div className="absolute inset-0 bg-ink/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_at_bottom,rgba(201,6,6,0.35),transparent_65%)]" />

      {/* Load intro: full red screen shrinks into an inset rounded panel, then lifts away */}
      {!reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20 bg-red"
          initial={{ clipPath: "inset(0px 0px 0px 0px round 0px)" }}
          animate={{
            clipPath: [
              "inset(0px 0px 0px 0px round 0px)",
              "inset(0px 0px 0px 0px round 0px)",
              "inset(14px 14px 14px 14px round 24px)",
              "inset(14px 14px 100% 14px round 24px)",
            ],
          }}
          transition={{ duration: INTRO + 0.2, times: [0, 0.25, 0.55, 1], ease: [0.76, 0, 0.24, 1] }}
        />
      )}

      <motion.div style={{ opacity: fade }} className="container-x relative flex h-full flex-col justify-end pb-10 sm:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: d + 0.3, duration: 0.8 }}
          className="mb-auto mt-32 flex flex-wrap items-center gap-3 text-sm"
        >
          <span className="text-white/70">Independent · Maidstone, Kent · Est. 2011</span>
          <span className="h-3 w-px bg-white/30" />
          <a href="https://www.google.com/search?q=jf+automotive+reviews" className="flex items-center gap-2 text-white/70 hover:text-white">
            <span className="text-red">★★★★★</span> 4.8 from 2,200+ reviews
          </a>
          <span className="h-3 w-px bg-white/30" />
          <OpenStatus className="text-white/70" />
        </motion.div>

        <div className="grid items-end gap-10 lg:grid-cols-[1.5fr_1fr]">
          <h1 className="text-[clamp(36px,6vw,92px)] font-semibold leading-[1.02] tracking-[-0.03em]">
            {[
              <>What can we do</>,
              <>
                for <span className="text-red">your car?</span>
              </>,
            ].map((line, i) => (
              <span key={i} className="block overflow-hidden whitespace-nowrap pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.9, delay: d + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
            <motion.span
              className="mt-5 block max-w-xl text-[clamp(17px,1.5vw,21px)] font-medium leading-snug tracking-normal text-white/90"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: d + 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              Car tuning, ECU remapping, servicing &amp; performance parts in Kent
            </motion.span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: d + 0.45, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:pb-3"
          >
            <p className="max-w-md text-[17px] leading-relaxed text-white/80">
              One registration. Pick what you need and we&apos;ll take you straight to it - tuning is only part of what we do.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {tabs.map((t, i) => (
                <button
                  key={t}
                  onClick={() => setTab(i)}
                  className={`relative rounded-[3px] px-3.5 py-2 text-sm transition-colors ${
                    tab === i ? "text-white" : "text-white/70 hover:text-white"
                  }`}
                >
                  {tab === i && (
                    <motion.span layoutId="hero-tab" className="absolute inset-0 rounded-[3px] bg-red" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />
                  )}
                  <span className="relative">{t}</span>
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (reg.trim()) window.location.href = tabTarget(tab, reg.trim());
              }}
              className="mt-4 flex items-stretch gap-1.5 rounded-[5px] bg-white p-1.5"
            >
              <label className="flex flex-1 items-center overflow-hidden rounded-[3px] bg-[#F4F2F2] text-ink ring-1 ring-transparent transition focus-within:ring-red">
                <span className="flex h-full items-center bg-ink px-3 text-[11px] font-bold tracking-wider text-white">UK</span>
                <input
                  value={reg}
                  onChange={(e) => setReg(e.target.value.toUpperCase())}
                  maxLength={8}
                  required
                  autoComplete="off"
                  placeholder="ENTER REG"
                  aria-label="Vehicle registration"
                  className="w-full bg-transparent px-4 py-3 text-lg font-bold tracking-[0.15em] placeholder:text-ink/40 focus:outline-none"
                />
              </label>
              <button className="group flex items-center gap-3 rounded-[3px] bg-red py-1.5 pl-5 pr-1.5 font-medium text-white">
                <span className="hidden sm:inline">Show me</span>
                <span className="grid size-10 place-items-center rounded-[3px] bg-white text-red transition-transform duration-300 group-hover:translate-x-0.5">
                  <Arrow className="size-5" />
                </span>
              </button>
            </form>
            <button
              type="button"
              onClick={() => setPick((p) => !p)}
              aria-expanded={pick}
              className="mt-3 text-sm text-white/60 hover:text-white"
            >
              No reg to hand? <span className="underline underline-offset-4">Choose make &amp; model</span>
            </button>
            <motion.div
              initial={false}
              animate={{ height: pick ? "auto" : 0, opacity: pick ? 1 : 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-2 gap-2 pt-3 sm:grid-cols-[1fr_1fr_auto]">
                <label className="grid gap-1">
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/60">1 · Make</span>
                  <select
                    value={make}
                    onChange={(e) => {
                      setMake(e.target.value);
                      setModel("");
                    }}
                    className="h-11 rounded-[4px] bg-white px-3 text-ink"
                  >
                    <option value="">Choose make…</option>
                    {makes.map((m) => (
                      <option key={m.name}>{m.name}</option>
                    ))}
                  </select>
                </label>
                <label className="grid gap-1">
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/60">2 · Model</span>
                  <select
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    disabled={!chosenMake || chosenMake.models.length === 0}
                    className="h-11 rounded-[4px] bg-white px-3 text-ink disabled:bg-white/60 disabled:text-ink/50"
                  >
                    <option value="">{chosenMake && chosenMake.models.length === 0 ? "All models" : "Model…"}</option>
                    {chosenMake?.models.map((m) => (
                      <option key={m.label}>{m.label}</option>
                    ))}
                  </select>
                </label>
                <a
                  href={pickHref ? jf(pickHref) : undefined}
                  aria-disabled={!pickHref}
                  className={`col-span-2 flex h-11 items-center justify-center self-end rounded-[4px] px-5 text-sm font-medium sm:col-span-1 ${
                    pickHref ? "bg-red text-white" : "pointer-events-none bg-white/15 text-white/50"
                  }`}
                >
                  See figures →
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5 text-sm text-white/60">
          <span>50,000+ cars through the workshop since 2011 · our own 4WD rolling road</span>
          <a href={jf("/finance-options/")} className="hover:text-white">Pay with Klarna · 0% finance options →</a>
        </div>
      </motion.div>
    </section>
  );
}
