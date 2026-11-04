"use client";

import { useState } from "react";
import { Arrow, Eyebrow, Reveal, WordReveal } from "./motion";
import OpenStatus from "./OpenStatus";
import { contact, jf } from "@/lib/site";

const towns = ["Maidstone", "Medway", "Ashford", "Sittingbourne", "Tonbridge", "Canterbury", "Sevenoaks", "Dartford"];

const options = [
  { label: "Call", value: contact.phone, href: contact.tel },
  { label: "WhatsApp", value: "Message us", href: contact.whatsapp },
  { label: "Email", value: "Email us", href: `mailto:${contact.email}` },
  { label: "Servicing", value: "Book a service", href: jf("/services/car-servicing-maidstone/") },
];

export default function Contact() {
  const [reg, setReg] = useState("");
  return (
    <section id="contact" className="bg-ink py-24 text-white sm:py-32">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <Eyebrow n="12" tone="light">Find us</Eyebrow>
            <WordReveal
              text="Independent, in Maidstone."
              className="mt-4 text-[clamp(36px,4.6vw,58px)] font-semibold leading-[1.08] tracking-[-0.02em]"
            />
          </div>
          <Reveal className="md:max-w-md md:justify-self-end">
            <p className="text-[17px] leading-relaxed text-white/65">
              A Kent workshop, not a franchise. Customers travel from right across the UK for our dyno and tuning — and if you&apos;re
              anywhere in Kent, we&apos;re within about half an hour.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          {/* Map */}
          <Reveal className="relative min-h-[380px] overflow-hidden rounded-[6px] bg-ink-2">
            <iframe
              title="JF Automotive on Google Maps"
              src={contact.mapEmbed}
              className="absolute inset-0 h-full w-full grayscale invert-[0.92] hue-rotate-180"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 rounded-[5px] bg-white p-4 text-ink shadow-xl">
              <div>
                <p className="font-semibold">Unit 31, Bircholt Road, Parkwood Ind. Est.</p>
                <p className="text-sm text-muted">Maidstone ME15 9GQ · minutes from M20 junction 7</p>
              </div>
              <a href={contact.directions} className="rounded-[4px] bg-red px-4 py-2.5 text-sm font-medium text-white">
                Get directions →
              </a>
            </div>
          </Reveal>

          <div className="grid gap-5">
            <Reveal delay={0.1} className="rounded-[6px] bg-ink-2 p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm uppercase tracking-[0.14em] text-white/50">Opening hours</p>
                <OpenStatus className="text-sm" />
              </div>
              <dl className="mt-4 grid grid-cols-3 gap-3 text-sm">
                {[
                  ["Mon–Fri", "8am – 5pm"],
                  ["Saturday", "8am – 1pm"],
                  ["Sunday", "Closed"],
                ].map(([d, h]) => (
                  <div key={d} className="border-l border-white/15 pl-3">
                    <dt className="text-white/50">{d}</dt>
                    <dd className="mt-1 font-medium">{h}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.15} className="grid grid-cols-2 gap-px overflow-hidden rounded-[6px] bg-white/10">
              {options.map((o) => (
                <a key={o.label} href={o.href} className="group flex flex-col bg-ink-2 p-5 transition-colors hover:bg-red">
                  <span className="text-sm text-white/50 group-hover:text-white/80">{o.label}</span>
                  <span className="mt-1 flex items-center justify-between gap-2 font-medium">
                    {o.value}
                    <Arrow className="size-4 shrink-0" />
                  </span>
                </a>
              ))}
            </Reveal>

            <Reveal delay={0.2} className="rounded-[6px] bg-white p-6 text-ink">
              <p className="text-[20px] font-semibold">Send the reg for a price</p>
              <p className="mt-1 text-sm text-muted">We&apos;ll come back with the figures and the price for your exact car.</p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (reg.trim()) window.location.href = jf(`/contact/?vehicle_reg=${encodeURIComponent(reg.trim())}`);
                }}
                className="mt-4 flex gap-2"
              >
                <label className="flex flex-1 items-center overflow-hidden rounded-[4px] bg-[#F4F2F2] ring-1 ring-transparent focus-within:ring-red">
                  <span className="flex h-full items-center bg-ink px-3 text-[11px] font-bold tracking-wider text-white">UK</span>
                  <input
                    value={reg}
                    onChange={(e) => setReg(e.target.value.toUpperCase())}
                    placeholder="YOUR REG"
                    maxLength={8}
                    required
                    aria-label="Vehicle registration"
                    className="w-full bg-transparent px-3 py-3 font-bold tracking-[0.15em] placeholder:text-ink/40 focus:outline-none"
                  />
                </label>
                <button className="rounded-[4px] bg-red px-5 font-medium text-white">Get my price</button>
              </form>
            </Reveal>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <div className="flex flex-wrap gap-2">
            {towns.map((t) => (
              <span key={t} className="rounded-[3px] border border-white/15 px-3 py-1.5 text-sm text-white/70">
                {t}
              </span>
            ))}
          </div>
          <a href={jf("/jfa-dealer-locator/")} className="text-sm text-white/70 hover:text-white">
            Not near Maidstone? Find your nearest JFA dealer →
          </a>
        </div>
      </div>
    </section>
  );
}
