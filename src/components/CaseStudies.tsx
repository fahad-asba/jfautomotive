"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Arrow, ArrowButton, Eyebrow, Reveal, WordReveal } from "./motion";
import { contact, jf } from "@/lib/site";

const work = [
  {
    img: "/img/janz/bmw-wheel-alignment-ramp.webp",
    title: "Hunter alignment and custom geometry",
    text: "Road and track alignment set up on the Hunter rig, matched to how the car is actually driven.",
    tag: "Alignment",
    href: "/services/wheel-alignment",
  },
  {
    img: "/img/janz/engine-rebuild.webp",
    title: "Engine and component rebuilds",
    text: "Mechanical and component restoration, done carefully and put back together properly.",
    tag: "Restoration",
    href: "/services/restoration",
  },
  {
    img: "/img/janz/underside-exhaust.webp",
    title: "Custom exhausts and fabrication",
    text: "One-off exhausts, specialist welding and parts made in-house, with dedicated capacity each week.",
    tag: "Fabrication",
    href: "/services/fabrication-welding",
  },
];

/* Recent work from the workshop gallery on janzperformance.co.uk. */
export default function CaseStudies() {
  return (
    <section id="work" className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <Eyebrow>From the workshop</Eyebrow>
            <WordReveal
              text="Recent work"
              className="mt-4 text-[clamp(36px,4.6vw,56px)] font-semibold leading-[1.08] tracking-[-0.02em]"
            />
          </div>
          <Reveal className="md:max-w-sm md:justify-self-end">
            <p className="text-[17px] leading-relaxed text-muted">
              Daily drivers, fleet vans, modified cars and track builds. See more on our gallery and Instagram.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {work.map((c, i) => (
            <motion.a
              key={c.title}
              href={jf(c.href)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group block"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-ink">
                <Image
                  src={c.img}
                  alt={c.title}
                  fill
                  sizes="(min-width:768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
                />
                <span className="absolute left-4 top-4 rounded-[3px] bg-white px-2.5 py-1 text-sm font-medium">{c.tag}</span>
                <span className="absolute bottom-4 right-4 grid size-12 translate-y-4 place-items-center rounded-[4px] bg-red text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <Arrow className="size-5" />
                </span>
              </div>
              <h3 className="mt-5 text-[22px] font-semibold leading-snug transition-colors group-hover:text-red">{c.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{c.text}</p>
            </motion.a>
          ))}
        </div>

        <Reveal className="mt-12 flex flex-wrap justify-center gap-3">
          <ArrowButton href={jf("/gallery")} variant="dark">View the gallery</ArrowButton>
          <ArrowButton href={contact.instagram}>Follow on Instagram</ArrowButton>
        </Reveal>
      </div>
    </section>
  );
}
