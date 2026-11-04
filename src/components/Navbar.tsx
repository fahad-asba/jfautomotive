"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import OpenStatus from "./OpenStatus";
import { Arrow } from "./motion";
import { contact, jf, menu } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const [active, setActive] = useState(0);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 600 && y > prev && !open);
  });

  // Close overlays with Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setSearch(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const pill = "rounded-[5px] bg-white text-ink";

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease, delay: hidden || scrolled ? 0 : 0.5 }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5"
      >
        <div className="flex items-center justify-between gap-2">
          <a
            href="#top"
            className={`flex items-center gap-3 py-2.5 pl-4 pr-5 transition-shadow ${pill} ${
              scrolled ? "shadow-[0_8px_30px_rgba(20,17,17,0.12)]" : ""
            }`}
          >
            <Logo className="h-7 w-auto" />
          </a>

          <div className="flex items-center gap-2">
            <a href={contact.tel} className={`hidden items-center gap-2 px-4 py-3 text-sm font-medium lg:flex ${pill}`}>
              <PhoneIcon />
              {contact.phone}
            </a>
            <a href={jf("/finance-options/")} className={`hidden px-4 py-3 text-sm font-medium xl:block ${pill}`}>
              Pay with Klarna
            </a>
            <button onClick={() => setSearch(true)} aria-label="Search" className={`grid size-12 place-items-center ${pill}`}>
              <SearchIcon />
            </button>
            <a href={contact.tel} aria-label="Call us" className={`grid size-12 place-items-center lg:hidden ${pill}`}>
              <PhoneIcon />
            </a>
            <button
              onClick={() => setOpen(true)}
              className={`flex items-center gap-2 px-5 py-3 text-[15px] font-medium ${pill}`}
              aria-expanded={open}
            >
              <span className="flex flex-col gap-[5px]">
                <span className="block h-[1.5px] w-4 bg-ink" />
                <span className="block h-[1.5px] w-3 bg-ink" />
                <span className="block h-[1.5px] w-4 bg-ink" />
              </span>
              Menu
            </button>
          </div>
        </div>
      </motion.header>

      {/* Full-screen menu with JF's real site sections */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] overflow-y-auto bg-ink text-white"
            data-lenis-prevent
            initial={{ clipPath: "circle(0% at 95% 4%)" }}
            animate={{ clipPath: "circle(150% at 95% 4%)" }}
            exit={{ clipPath: "circle(0% at 95% 4%)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex min-h-full flex-col px-5 pb-8 pt-5 sm:px-10">
              <div className="flex items-center justify-between gap-3">
                <Logo className="h-8 w-auto text-white" />
                <div className="flex items-center gap-2">
                  <a href={jf("/account/")} className="hidden px-3 py-2 text-sm text-white/70 hover:text-white sm:block">Account</a>
                  <a href={jf("/basket/")} className="hidden px-3 py-2 text-sm text-white/70 hover:text-white sm:block">Basket</a>
                  <a href={contact.portal} className="hidden px-3 py-2 text-sm text-white/70 hover:text-white sm:block">Dealer portal</a>
                  <button
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 rounded-[5px] bg-white px-5 py-3 text-[15px] font-medium text-ink"
                  >
                    <span className="relative block size-4">
                      <span className="absolute top-1/2 block h-[1.5px] w-4 rotate-45 bg-ink" />
                      <span className="absolute top-1/2 block h-[1.5px] w-4 -rotate-45 bg-ink" />
                    </span>
                    Close
                  </button>
                </div>
              </div>

              <div className="mt-12 grid gap-10 py-8 lg:my-auto lg:grid-cols-[1.1fr_1fr_0.8fr] lg:items-center">
                <nav className="flex flex-col">
                  {menu.map((m, i) => (
                    <div key={m.title} className="overflow-hidden">
                      <motion.button
                        type="button"
                        onMouseEnter={() => setActive(i)}
                        onFocus={() => setActive(i)}
                        onClick={() => setActive(i)}
                        className={`group flex w-full items-center gap-4 py-1 text-left text-[clamp(30px,4vw,54px)] font-semibold leading-[1.1] tracking-tight transition-colors ${
                          active === i ? "text-red" : "text-white hover:text-red"
                        }`}
                        initial={{ y: "110%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "110%" }}
                        transition={{ duration: 0.7, delay: 0.25 + i * 0.05, ease }}
                      >
                        <span className="text-sm font-medium text-white/40">0{i + 1}</span>
                        {m.title}
                      </motion.button>
                      {/* Mobile: links open under the active title */}
                      {active === i && (
                        <ul className="mb-4 mt-2 grid grid-cols-2 gap-x-4 gap-y-2 pl-9 text-[15px] text-white/70 lg:hidden">
                          {m.links.map((l) => (
                            <li key={l.label}>
                              <a href={jf(l.href)} className="hover:text-white">{l.label}</a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </nav>

                {/* Desktop: links for the hovered section */}
                <div className="hidden lg:block">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.35, ease }}
                    >
                      <a href={jf(menu[active].href)} className="group mb-5 inline-flex items-center gap-2 text-sm uppercase tracking-[0.14em] text-white/50 hover:text-white">
                        {menu[active].title} overview
                        <Arrow className="size-4" />
                      </a>
                      <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[16px]">
                        {menu[active].links.map((l) => (
                          <li key={l.label}>
                            <a href={jf(l.href)} className="inline-block text-white/80 transition hover:translate-x-1 hover:text-white">
                              {l.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.7 }}
                  className="space-y-5 border-t border-white/10 pt-6 text-white/70 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
                >
                  <OpenStatus className="text-sm" />
                  <div>
                    <p className="mb-1 text-sm text-white/40">Call us</p>
                    <a href={contact.tel} className="text-2xl font-medium text-white">{contact.phone}</a>
                  </div>
                  <div className="flex flex-wrap gap-2 text-sm">
                    <a href={contact.whatsapp} className="rounded-[4px] border border-white/15 px-3 py-2 hover:border-white">WhatsApp us</a>
                    <a href={jf("/contact/")} className="rounded-[4px] border border-white/15 px-3 py-2 hover:border-white">Send the reg for a price</a>
                    <a href={jf("/services/car-servicing-maidstone/")} className="rounded-[4px] border border-white/15 px-3 py-2 hover:border-white">Book a service</a>
                  </div>
                  <div>
                    <p className="mb-1 text-sm text-white/40">Find us</p>
                    <a href={contact.directions} className="hover:text-white">{contact.address}</a>
                  </div>
                  <p className="text-sm">Mon–Fri 8am–5pm · Sat 8am–1pm · Sun closed</p>
                  <a href={jf("/jfa-dealer-locator/")} className="block text-sm text-white hover:text-red">Not near Maidstone? Find your nearest JFA dealer →</a>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchOverlay open={search} onClose={() => setSearch(false)} />
    </>
  );
}

const tries = ["RS21JFA", "P0420", "Golf R", "Milltek", "AdBlue"];

/* Searches the live JF site (cars, parts, case studies, help centre, news). */
function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (open) setTimeout(() => input.current?.focus(), 350);
  }, [open]);
  const go = (term: string) => {
    if (term.trim()) window.location.href = `${jf("/")}?s=${encodeURIComponent(term.trim())}`;
  };
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-start justify-center bg-ink/70 px-4 pt-[14vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.45, ease }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-[6px] bg-white p-6 text-ink shadow-2xl"
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                go(q);
              }}
              className="flex items-center gap-3 border-b-2 border-ink pb-3"
            >
              <SearchIcon />
              <input
                ref={input}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search a car, part, fault code…"
                aria-label="Search the site"
                className="w-full bg-transparent text-xl focus:outline-none"
              />
              <button className="rounded-[4px] bg-red px-4 py-2 font-medium text-white">Go</button>
            </form>
            <p className="mt-4 text-sm text-muted">
              Searches the whole site: cars we tune, parts, case studies, the Help Centre, services and news.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-muted">Try</span>
              {tries.map((t) => (
                <button key={t} onClick={() => go(t)} className="rounded-[3px] border border-line px-3 py-1.5 hover:border-red hover:text-red">
                  {t}
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
      <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
      <path
        d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2M15 3a6 6 0 0 1 6 6M15 7a2 2 0 0 1 2 2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
