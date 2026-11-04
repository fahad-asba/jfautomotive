"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Logo from "./Logo";
import { ArrowButton, WordReveal } from "./motion";
import { contact, jf, socials } from "@/lib/site";

type L = [label: string, href: string];
const cols: { h: string; l: L[] }[] = [
  {
    h: "Tuning",
    l: [
      ["Stage 1, 2 and 3", "/stage-1-2-3-tuning/"],
      ["Figures for your car", "/tuning-parts/"],
      ["Gearbox tuning", "/product/gearbox-tuning/"],
      ["Rolling road sessions", "/rolling-road/"],
      ["Mobile tuning", "/mobile-tuning-service/"],
      ["Home tuning tools", "/services/switchable-home-tuning/"],
      ["Exhaust systems", "/exhaust-system/"],
      ["Case studies", "/case-studies/"],
      ["Money-back guarantee", "/knowledge/money-back-guarantee/"],
    ],
  },
  {
    h: "Servicing and repairs",
    l: [
      ["Car servicing", "/services/car-servicing-maidstone/"],
      ["Repairs and diagnostics", "/services/car-servicing-maidstone/repairs/"],
      ["AdBlue and DPF", "/adblue-delete-and-removal/"],
      ["Gearbox oil change", "/services/car-servicing-maidstone/gearbox-oil-change/"],
      ["Air-con regas", "/car-air-con-regas-maidstone/"],
      ["Wheel alignment", "/services/car-servicing-maidstone/wheel-alignment/"],
      ["Ghost immobiliser", "/services/autowatch-ghost-immobiliser/"],
      ["Motorhome tuning", "/services/motorhome-tuning/"],
      ["Fleet and taxi tuning", "/services/fleet-tuning/"],
      ["Warranty plans", "/services/warranty/"],
    ],
  },
  {
    h: "Help",
    l: [
      ["Knowledge centre", "/knowledge/"],
      ["Fault code lookup", "/knowledge/fault-code-lookup/"],
      ["Finance", "/bumper-finance/"],
      ["Refer a friend", "/my-referral-code/"],
      ["Delivery", "/delivery/"],
      ["Returns", "/returns/"],
      ["Complaints", "/complaints/"],
      ["News", "/news/"],
      ["About us", "/about/"],
      ["Contact", "/contact/"],
    ],
  },
  {
    h: "Trade",
    l: [
      ["Tuning file service", "/dealers/tuning-file-service/"],
      ["File prices", "/dealers/chip-tuning-file-prices/"],
      ["Tools we supply", "/dealers/chip-tuning-tools/"],
      ["Dealer portal", "https://portal.jfautomotive.co.uk"],
      ["Find a dealer", "/jfa-dealer-locator/"],
      ["Become a dealer", "/dealers/tuning-files-contact/"],
      ["All trade services", "/dealers/"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-white">
      {/* CTA band */}
      <div className="container-x py-24">
        <div className="relative overflow-hidden rounded-[8px] bg-red px-6 py-16 text-white sm:px-14">
          <Image src="/img/hero-poster.jpg" alt="" fill sizes="100vw" className="object-cover opacity-20 mix-blend-multiply" />
          <div className="relative grid gap-8 md:grid-cols-[1.5fr_1fr] md:items-end">
            <WordReveal
              text="Stage 1, 2 and 3 figures and the price for your exact engine."
              className="text-[clamp(32px,4.4vw,56px)] font-semibold leading-[1.08] tracking-[-0.02em]"
            />
            <div className="md:justify-self-end">
              <p className="mb-5 text-white/80">30-day money back guarantee on Stage 1.</p>
              <ArrowButton href={jf("/tuning-parts/")} variant="white">
                Get my price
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
              Independent tuning, servicing and repairs in Maidstone since 2011. Our own 2,000bhp 4WD rolling road and over 50,000 cars through the
              workshop, with £2 million public liability cover that includes tuning and modification work.
            </p>
            <div className="mt-6 space-y-1">
              <a href={contact.tel} className="block text-xl font-medium hover:text-red">{contact.phone}</a>
              <a href={`mailto:${contact.email}`} className="block text-white/70 hover:text-red">{contact.email}</a>
              <a href={contact.directions} className="block pt-2 text-sm text-white/50 hover:text-white">{contact.address} · Get directions →</a>
            </div>
            <dl className="mt-6 grid max-w-sm grid-cols-3 gap-3 text-sm">
              {[
                ["Mon–Fri", "8:00am – 5:00pm"],
                ["Saturday", "8:00am – 1:00pm"],
                ["Sunday", "Closed"],
              ].map(([d, h]) => (
                <div key={d}>
                  <dt className="text-white/40">{d}</dt>
                  <dd className="text-white/80">{h}</dd>
                </div>
              ))}
            </dl>
            <a href={contact.reviews} className="mt-6 block text-sm hover:text-white">
              <span className="text-red">★★★★★</span> 4.8 on Google · 2,200+ reviews online
            </a>
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map((so) => (
                <a key={so.label} href={so.href} className="rounded-[3px] border border-white/15 px-3 py-1.5 text-xs text-white/70 hover:border-white hover:text-white">
                  {so.label}
                </a>
              ))}
            </div>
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
          <span className="relative h-12 w-11 rounded-[3px] bg-white">
            <Image src="/img/sema.png" alt="SEMA member" fill sizes="44px" className="object-contain p-1" />
          </span>
          <a href={jf("/finance-options/")} className="relative h-8 w-16 rounded-[3px] bg-white">
            <Image src="/img/klarna.png" alt="Pay with Klarna" fill sizes="64px" className="object-contain p-1" />
          </a>
          <a href={jf("/finance-options/")} className="relative h-8 w-16 rounded-[3px] bg-white">
            <Image src="/img/paypal.png" alt="PayPal Pay Later" fill sizes="64px" className="object-contain p-1" />
          </a>
          <p className="text-sm text-white/50">£2 million public liability cover, including tuning and modification work.</p>
        </div>

        <div className="overflow-hidden">
          <motion.p
            initial={{ y: "60%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="select-none whitespace-nowrap text-center text-[13.5vw] font-bold uppercase leading-[0.8] tracking-[-0.04em] text-white/[0.06]"
          >
            JF Automotive
          </motion.p>
        </div>

        <div className="container-x flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 pb-20 text-sm text-white/50 sm:flex-row md:pb-6">
          <p>© 2026 JF Automotive Ltd</p>
          <div className="flex gap-5">
            <a href={jf("/terms-and-conditions-of-sale/")} className="hover:text-white">Terms</a>
            <a href={jf("/privacy-and-cookies-policy/")} className="hover:text-white">Privacy and cookies</a>
            <a href={jf("/sitemap/")} className="hover:text-white">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
