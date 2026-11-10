"use client";

import { motion } from "framer-motion";
import { Arrow, Eyebrow, Reveal, WordReveal } from "./motion";
import { Icon, type IconName } from "./icons";
import { jf, services } from "@/lib/site";

type Item = { title: string; text: string; icon: IconName; href?: string };

/* Square service tiles: red fill wipes up on hover. Used on the home page
   (additional services) and the fleet page. */
export default function ServiceSquares({
  id = "more-services",
  eyebrow = "Our services",
  title = "Everything your car needs, under one roof",
  intro = "From an annual service to a one-off fabricated part, every job is handled in the same Smallfield workshop.",
  items = services,
  dark = false,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  items?: Item[];
  dark?: boolean;
}) {
  return (
    <section id={id} className={`py-24 sm:py-32 ${dark ? "bg-ink text-white" : "bg-white"}`}>
      <div className="container-x">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <Eyebrow tone={dark ? "light" : "red"}>{eyebrow}</Eyebrow>
            <WordReveal
              text={title}
              className="mt-4 max-w-lg text-[clamp(36px,4.6vw,56px)] font-semibold leading-[1.08] tracking-[-0.02em]"
            />
          </div>
          <Reveal className="md:max-w-sm md:justify-self-end">
            <p className={`text-[17px] leading-relaxed ${dark ? "text-white/60" : "text-muted"}`}>{intro}</p>
          </Reveal>
        </div>

        <div className={`mt-14 grid grid-cols-2 gap-px sm:grid-cols-3 lg:grid-cols-4 ${dark ? "bg-white/10" : "bg-line"} border ${dark ? "border-white/10" : "border-line"}`}>
          {items.map((s, i) => (
            <motion.a
              key={s.title}
              href={s.href ? jf(s.href) : `/book?service=${encodeURIComponent(s.title)}`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-5% 0px" }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.06 }}
              className={`group relative flex aspect-square flex-col overflow-hidden p-5 sm:p-7 ${dark ? "bg-ink" : "bg-white"}`}
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-red transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-y-100" />
              <span className="relative flex items-start justify-between">
                <span className="text-red transition-colors duration-500 group-hover:text-white">
                  <Icon name={s.icon} className="size-10 sm:size-12" />
                </span>
                <span className={`text-xs tabular-nums transition-colors group-hover:text-white/70 ${dark ? "text-white/40" : "text-muted"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
              </span>
              <span className="relative mt-auto">
                <span className="block text-lg font-semibold leading-tight transition-colors duration-500 group-hover:text-white sm:text-xl">
                  {s.title}
                </span>
                <span className={`mt-2 hidden text-sm leading-snug transition-colors duration-500 group-hover:text-white/85 sm:block ${dark ? "text-white/55" : "text-muted"}`}>
                  {s.text}
                </span>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-red transition-colors duration-500 group-hover:text-white">
                  {s.href ? "Find out more" : "Book"} <Arrow className="size-4" />
                </span>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
