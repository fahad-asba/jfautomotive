"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Arrow, ArrowButton, Eyebrow, Reveal, WordReveal } from "./motion";
import { jf } from "@/lib/site";

const cases = [
  {
    img: "/img/case-3.png",
    title: "Bugatti Veyron: 987 to 1,200bhp",
    text: "Oakley Design's carbon-bodied Veyron, five days on our dyno, 1,200bhp and 1,584Nm at the end of it.",
    tag: "Bugatti",
    href: "/case-studies/bugatti-veyron-tuning/",
  },
  {
    img: "/img/case-2.jpg",
    title: "BMW plug-in hybrid tuning",
    text: "330e, 530e, 545e, X5 45e and i8 — tuning the petrol engine and the hybrid strategy together.",
    tag: "BMW",
    href: "/case-studies/bmw-plug-in-hybrid-tuning/",
  },
  {
    img: "/img/case-1.jpg",
    title: "Porsche 991 GT3 tuning and exhaust",
    text: "A valved exhaust and an ECU tune on the 4.0 flat-six — more mid-range, and the noise it always deserved.",
    tag: "Porsche",
    href: "/case-studies/porsche-gt3-991-tuning-and-exhaust/",
  },
];

export default function CaseStudies() {
  return (
    <section id="work" className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <Eyebrow n="06">Recent work</Eyebrow>
            <WordReveal
              text="Real cars, real figures"
              className="mt-4 text-[clamp(36px,4.6vw,56px)] font-semibold leading-[1.08] tracking-[-0.02em]"
            />
          </div>
          <Reveal className="md:max-w-sm md:justify-self-end">
            <p className="text-[17px] leading-relaxed text-muted">
              Every case study is a real car on our dyno: before, after, what we did and what it made.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {cases.map((c, i) => (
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

        <Reveal className="mt-12 flex justify-center">
          <ArrowButton href={jf("/case-studies/")} variant="dark">
            View all case studies
          </ArrowButton>
        </Reveal>
      </div>
    </section>
  );
}
