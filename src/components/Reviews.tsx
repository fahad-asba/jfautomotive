"use client";

import { ArrowButton, Eyebrow, Reveal, WordReveal } from "./motion";
import { areas, contact } from "@/lib/site";

/* Reviews band. No review text is reproduced here: visitors are sent to the live
   Google reviews. Swap in a reviews widget or approved quotes when the client supplies them. */
export default function Reviews() {
  return (
    <section id="reviews" className="bg-ink py-24 text-white sm:py-32">
      <div className="container-x grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <Eyebrow tone="light">Reviews</Eyebrow>
          <WordReveal
            text="Trusted by drivers across Smallfield, Horley and Crawley"
            className="mt-6 max-w-3xl text-[clamp(36px,5vw,64px)] font-semibold leading-[1.08] tracking-[-0.02em]"
          />
          <Reveal>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/65">
              Daily drivers, local business fleets and track cars. Read what our customers say on Google, or leave a review after
              your visit.
            </p>
          </Reveal>
        </div>
        <Reveal className="rounded-[6px] bg-ink-2 p-7">
          <p className="text-3xl text-red">★★★★★</p>
          <p className="mt-3 text-lg font-medium">Google reviews</p>
          <p className="mt-1 text-sm text-white/55">Customers from {areas.join(", ")}</p>
          <ArrowButton href={contact.reviews} variant="white" className="mt-6">
            Read our reviews
          </ArrowButton>
        </Reveal>
      </div>
    </section>
  );
}
