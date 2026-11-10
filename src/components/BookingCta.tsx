"use client";

import { ArrowButton, Reveal, WordReveal } from "./motion";
import OpenStatus from "./OpenStatus";
import { contact, hours } from "@/lib/site";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const fmt = (h: number) => `${String(h).padStart(2, "0")}:00`;

/* Booking call-to-action band with the full opening times table. */
export default function BookingCta({
  title = "Book your car in today",
  text = "Choose a service and a time that suits you online in under two minutes, or call and we'll get you in.",
}: {
  title?: string;
  text?: string;
}) {
  // Reorder Sunday-first `hours` into Monday-first for display
  const week = [1, 2, 3, 4, 5, 6, 0].map((d) => hours[d]);
  return (
    <section id="book" className="relative overflow-hidden bg-red py-20 text-white sm:py-24">
      <div className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-white/10 blur-3xl" />
      <div className="container-x relative grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div>
          <OpenStatus className="rounded-[4px] bg-ink/25 px-3 py-1.5 text-sm" />
          <WordReveal
            text={title}
            className="mt-5 text-[clamp(36px,5vw,64px)] font-semibold leading-[1.04] tracking-[-0.02em]"
          />
          <Reveal>
            <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-white/85">{text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ArrowButton href="/book" variant="white">Book online</ArrowButton>
              <a
                href={contact.tel}
                className="inline-flex items-center rounded-[4px] border border-white/40 px-5 font-medium transition-colors hover:bg-white hover:text-red"
              >
                Call {contact.phone}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal className="rounded-[6px] bg-ink p-6 sm:p-8">
          <p className="text-sm uppercase tracking-[0.14em] text-white/50">Opening times</p>
          <dl className="mt-4 divide-y divide-white/10">
            {week.map((h, i) => (
              <div key={days[i]} className="flex justify-between py-3 text-[15px]">
                <dt className="text-white/75">{days[i]}</dt>
                <dd className={h ? "font-medium tabular-nums" : "text-white/40"}>{h ? `${fmt(h[0])} – ${fmt(h[1])}` : "Closed"}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
