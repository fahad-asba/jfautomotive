"use client";

import { motion } from "framer-motion";
import { ArrowButton, Eyebrow, Reveal, WordReveal } from "./motion";
import { Icon } from "./icons";
import { contact, products } from "@/lib/site";

/* Regular always-in-stock products, with "fit it for me" going to booking. */
export default function Products() {
  return (
    <section id="products" className="bg-[#F7F5F5] py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <Eyebrow>Always in stock</Eyebrow>
            <WordReveal
              text="Everyday parts, on the shelf today"
              className="mt-4 max-w-lg text-[clamp(36px,4.6vw,56px)] font-semibold leading-[1.08] tracking-[-0.02em]"
            />
          </div>
          <Reveal className="md:max-w-sm md:justify-self-end">
            <p className="text-[17px] leading-relaxed text-muted">
              Collect from the workshop, have us fit it, or order online from our eBay store.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col rounded-[6px] border border-line bg-white p-6 transition-shadow hover:shadow-[0_18px_50px_rgba(20,17,17,0.08)]"
            >
              {p.tag && (
                <span className="absolute right-4 top-4 rounded-[3px] bg-red px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  {p.tag}
                </span>
              )}
              <span className="grid aspect-[4/3] place-items-center rounded-[4px] bg-blush/60 text-red transition-transform duration-500 group-hover:scale-[1.03]">
                <Icon name={p.icon} className="size-16" />
              </span>
              <h3 className="mt-5 text-lg font-semibold leading-snug">{p.name}</h3>
              <p className="mt-1 text-sm text-muted">{p.note}</p>
              <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                <p>
                  <span className="block text-[11px] uppercase tracking-[0.14em] text-muted">From</span>
                  <span className="text-2xl font-semibold">{p.price}</span>
                </p>
                <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                  <span className="size-2 rounded-full bg-emerald-500" /> In stock
                </span>
              </div>
              <a
                href={`/book?service=${encodeURIComponent("Other")}&notes=${encodeURIComponent("Fit: " + p.name)}`}
                className="mt-4 rounded-[4px] border border-ink/15 py-2.5 text-center text-sm font-medium transition-colors hover:border-red hover:bg-red hover:text-white"
              >
                Reserve or fit it for me
              </a>
            </motion.article>
          ))}
        </div>

        <Reveal className="mt-10 flex flex-wrap justify-center gap-3">
          <ArrowButton href="/book" variant="dark">Book a fitting</ArrowButton>
          <ArrowButton href={contact.ebay}>Shop our eBay store</ArrowButton>
        </Reveal>
      </div>
    </section>
  );
}
