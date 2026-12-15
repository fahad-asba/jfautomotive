"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Logo from "./Logo";
import { ArrowButton, WordReveal } from "./motion";
import SocialIcons from "./SocialIcons";
import { contact, hoursText, jf } from "@/lib/site";

type L = [label: string, href: string];
const cols: { h: string; l: L[] }[] = [
  {
    h: "Servicing & repairs",
    l: [
      ["Book online", "/book"],
      ["Car & van servicing", "/services/car-servicing"],
      ["MOTs", "/services/mot"],
      ["Mechanical repairs", "/services/mechanical-repairs"],
      ["Diagnostics & electrical", "/services/vehicle-diagnostics"],
      ["Air conditioning", "/services/air-conditioning"],
      ["Wheel alignment", "/services/wheel-alignment"],
      ["Tyres", "/services/tyres"],
    ],
  },
  {
    h: "Fleet",
    l: [
      ["Fleet maintenance", "/fleet-maintenance"],
      ["Book a fleet vehicle", "/book?service=Fleet%20vehicle"],
      ["Recovery & delivery", "/services/vehicle-recovery"],
    ],
  },
  {
    h: "Performance & fabrication",
    l: [
      ["Performance & motorsport", "/services/performance-track-preparation"],
      ["Fabrication & welding", "/services/fabrication-welding"],
      ["Restoration", "/services/restoration"],
    ],
  },
  {
    h: "Janz Performance",
    l: [
      ["About us", "/about-us"],
      ["Gallery", "/gallery"],
      ["Contact us", "/contact-us"],
      ["Privacy notice", "/privacy"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-white">
      {/* CTA band */}
      <div className="container-x py-24">
        <div className="relative overflow-hidden rounded-[8px] bg-red px-6 py-16 text-white sm:px-14">
          <Image src="/img/janz/bmw-nurburgring.webp" alt="" fill sizes="100vw" className="object-cover opacity-20 mix-blend-multiply" />
          <div className="relative grid gap-8 md:grid-cols-[1.5fr_1fr] md:items-end">
            <WordReveal
              text="Everyday servicing. Performance expertise."
              className="text-[clamp(32px,4.4vw,56px)] font-semibold leading-[1.08] tracking-[-0.02em]"
            />
            <div className="md:justify-self-end">
              <p className="mb-5 text-white/80">A price before we start. A call before any extra work.</p>
              <ArrowButton href="/book" variant="white">
                Book online
              </ArrowButton>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-ink text-white">
        <div className="container-x grid gap-12 py-20 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Logo className="h-12 w-auto text-white" />
            <p className="mt-6 max-w-sm text-white/60">
              Independent servicing, repairs, fleet maintenance and performance work in Smallfield, near Horley, Gatwick and Crawley. All makes, including Class 7 commercial, electric and hybrid.
            </p>
            <div className="mt-6 space-y-1">
              <a href={contact.tel} className="block text-xl font-medium hover:text-red">{contact.phone}</a>
              <a href={contact.mobileTel} className="block text-white/70 hover:text-red">Mobile / WhatsApp {contact.mobile}</a>
              <a href={`mailto:${contact.email}`} className="block text-white/70 hover:text-red">{contact.email}</a>
              <a href={contact.directions} className="block pt-2 text-sm text-white/50 hover:text-white">{contact.address} · Get directions →</a>
            </div>
            <p className="mt-6 text-sm text-white/80">{hoursText} · Weekends closed</p>
            <a href={contact.reviews} className="mt-6 block text-sm hover:text-white">
              <span className="text-red">★★★★★</span> Read our Google reviews
            </a>
            <SocialIcons className="mt-6" />
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {cols.map((c) => (
              <div key={c.h}>
                <p className="mb-4 font-medium">{c.h}</p>
                <ul className="space-y-2.5 text-[15px] text-white/55">
                  {c.l.map(([label, href]) => (
                    <li key={label}>
                      <a href={jf(href)} className="inline-block transition hover:translate-x-1 hover:text-white">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="container-x flex flex-wrap items-center gap-6 border-t border-white/10 py-6">
          <span className="relative h-10 w-36 rounded-[3px] bg-white">
            <Image src="/img/janz/Hunter-Engineering-Logo.png" alt="Hunter Engineering" fill sizes="144px" className="object-contain" />
          </span>
          <span className="relative h-10 w-36">
            <Image src="/img/janz/nankang-logo-white-v2.png" alt="Nankang Tyres authorised dealer" fill sizes="144px" className="object-contain" />
          </span>
          <p className="text-sm text-white/50">Hunter Engineering alignment &amp; balancing · Nankang authorised dealer</p>
        </div>

        <div className="overflow-hidden">
          <motion.p
            initial={{ y: "60%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="select-none whitespace-nowrap text-center text-[11.5vw] font-bold uppercase leading-[0.8] tracking-[-0.04em] text-white/[0.06]"
          >
            Janz Performance
          </motion.p>
        </div>

        <div className="container-x flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 pb-20 text-sm text-white/50 sm:flex-row md:pb-6">
          <p>© {new Date().getFullYear()} Janz Performance</p>
          <div className="flex gap-5">
            <a href={jf("/privacy")} className="hover:text-white">Privacy notice</a>
            <a href={jf("/contact-us")} className="hover:text-white">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
