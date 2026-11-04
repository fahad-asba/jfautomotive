"use client";

import { useState } from "react";
import { Eyebrow, Reveal, WordReveal } from "./motion";
import { jf } from "@/lib/site";

const field =
  "w-full rounded-[4px] border border-line bg-white px-4 py-3.5 text-ink placeholder:text-ink/40 focus:border-red focus:outline-none";

/* Newsletter sign-up (same fields as the live site).
   NOTE: not connected yet — hook `onSubmit` up to JF's mailing list before launch. */
export default function Newsletter() {
  const [sent, setSent] = useState(false);
  return (
    <section className="bg-white pb-8">
      <div className="container-x">
        <div className="grid gap-10 rounded-[8px] bg-blush/60 p-7 sm:p-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <Eyebrow n="14">Newsletter</Eyebrow>
            <WordReveal
              text="Offers on parts and tuning, first"
              className="mt-4 text-[clamp(30px,3.6vw,44px)] font-semibold leading-[1.1] tracking-[-0.02em]"
            />
            <p className="mt-3 text-muted">A short email now and then: new vehicle support, parts deals, open days. Nothing daily.</p>
          </div>

          <Reveal delay={0.1}>
            {sent ? (
              <div className="rounded-[6px] bg-white p-8 text-center">
                <p className="text-[22px] font-semibold">You&apos;re on the list.</p>
                <p className="mt-1 text-muted">Watch your inbox for the next one.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="grid gap-3 sm:grid-cols-2"
              >
                <input required className={field} placeholder="First name *" aria-label="First name" autoComplete="given-name" />
                <input required className={`${field} uppercase tracking-wider`} placeholder="Registration No. *" aria-label="Registration number" maxLength={8} />
                <input required type="email" className={`${field} sm:col-span-2`} placeholder="Email *" aria-label="Email" autoComplete="email" />
                <label className="flex items-start gap-3 text-sm text-ink-3 sm:col-span-2">
                  <input required type="checkbox" className="mt-0.5 size-4 accent-[#c90606]" />
                  <span>
                    I am happy to receive emails from JF Automotive. Unsubscribe any time. See our{" "}
                    <a href={jf("/privacy-and-cookies-policy/")} className="underline underline-offset-2">privacy policy</a>.
                  </span>
                </label>
                <button className="rounded-[4px] bg-red px-6 py-3.5 font-medium text-white transition hover:bg-red-dark sm:col-span-2 sm:justify-self-start">
                  Send me the offers →
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
