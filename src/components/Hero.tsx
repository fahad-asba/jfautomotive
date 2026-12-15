"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "./motion";
import OpenStatus from "./OpenStatus";
import { contact, heroSlides } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "./ContactIcons";

// Each tab pre-selects that service in the booking flow
const tabs: [label: string, service: string][] = [
  ["Servicing", "Full service"],
  ["MOT", "MOT"],
  ["Alignment", "Wheel alignment"],
  ["Tyres", "Tyres"],
  ["Repairs", "Mechanical repairs"],
  ["Track prep", "Performance / track prep"],
];
const tabTarget = (tab: number, reg: string) =>
  `/book?service=${encodeURIComponent(tabs[tab][1])}&reg=${encodeURIComponent(reg)}`;

/* Janz workshop photos crossfading with a slow zoom. */
function HeroSlides({ reduce }: { reduce: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((n) => (n + 1) % heroSlides.length), 6000);
    return () => clearInterval(t);
  }, [reduce]);
  return (
    <div className="relative h-full w-full">
      {heroSlides.map((src, n) => (
        <motion.img
          key={src}
          src={src}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
          initial={false}
          animate={{ opacity: n === i ? 1 : 0, scale: n === i && !reduce ? 1.08 : 1 }}
          transition={{ opacity: { duration: 1.4 }, scale: { duration: 7, ease: "linear" } }}
        />
      ))}
    </div>
  );
}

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
          <HeroSlides reduce={!!reduce} />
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
          <span className="text-white/70">Independent · Smallfield, near Horley &amp; Gatwick</span>
          <span className="h-3 w-px bg-white/30" />
          <a href={contact.reviews} className="flex items-center gap-2 text-white/70 hover:text-white">
            <span className="text-red">★★★★★</span> Read our Google reviews
          </a>
          <span className="h-3 w-px bg-white/30" />
          <OpenStatus className="text-white/70" />
        </motion.div>

        <div className="grid items-end gap-10 lg:grid-cols-[1.5fr_1fr]">
          <h1 className="text-[clamp(36px,6vw,92px)] font-semibold leading-[1.02] tracking-[-0.03em]">
            {[
              <>Everyday servicing.</>,
              <>
                Performance <span className="text-red">expertise.</span>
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
              Servicing, repairs, fleet maintenance and track preparation in Smallfield, Surrey. All makes, including Class 7 commercial, electric and hybrid.
            </motion.span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: d + 0.45, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:pb-3"
          >
            <p className="max-w-md text-[17px] leading-relaxed text-white/80">
              Pick what you need, enter your reg and choose a time. You get a price before we start, and we call before any extra work.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {tabs.map(([t], i) => (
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
              <label className="flex flex-1 items-center overflow-hidden rounded-[3px] bg-[#F7F5F5] text-ink ring-1 ring-transparent transition focus-within:ring-red">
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
                <span className="hidden sm:inline">Book now</span>
                <span className="grid size-10 place-items-center rounded-[3px] bg-white text-red transition-transform duration-300 group-hover:translate-x-0.5">
                  <Arrow className="size-5" />
                </span>
              </button>
            </form>
            <div className="mt-3 grid grid-cols-2 gap-1.5">
              <a
                href={contact.tel}
                className="flex items-center justify-center gap-2 rounded-[5px] border border-white/25 bg-white/10 px-3 py-3 text-sm font-medium backdrop-blur transition-colors hover:bg-white hover:text-ink"
              >
                <PhoneIcon className="size-5" />
                <span>Call {contact.phone}</span>
              </a>
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-[5px] bg-[#25D366] px-3 py-3 text-sm font-medium text-ink transition-colors hover:bg-[#1ebe5b]"
              >
                <WhatsAppIcon className="size-5" />
                <span>WhatsApp us</span>
              </a>
            </div>
          </motion.div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5 text-sm text-white/60">
          <span>Hunter Engineering alignment &amp; balancing · Nankang authorised dealer</span>
          <a href="/fleet-maintenance" className="hover:text-white">Fleet maintenance for business →</a>
        </div>
      </motion.div>
    </section>
  );
}
