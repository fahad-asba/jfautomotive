"use client";

/* Shared animation primitives:
   - WordReveal: heading words rise out of a mask
   - LetterReveal: hero letters rise in one by one
   - ScrollFill: text darkens word by word as you scroll
   - Reveal: fade and rise on enter
   - Counter: numbers count up when visible
   - ArrowButton: red button whose arrow slides out and back in on hover */

import {
  motion,
  useInView,
  useScroll,
  useTransform,
  animate,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export function WordReveal({
  text,
  className = "",
  delay = 0,
  as: Tag = "h2",
}: {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p";
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const words = text.split(" ");
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden whitespace-pre pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "105%" }}
            animate={inView ? { y: "0%" } : {}}
            transition={{ duration: 0.8, ease, delay: delay + i * 0.025 }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}

export function LetterReveal({
  text,
  className = "",
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  // Letters are grouped per word so a word never breaks across lines.
  let n = 0;
  return (
    <span className={`block overflow-hidden ${className}`} aria-label={text}>
      {text.split(" ").map((word, wi, arr) => (
        <span key={wi} className="inline-block whitespace-nowrap">
          {word.split("").map((c) => {
            const i = n++;
            return (
              <motion.span
                key={i}
                aria-hidden
                className="inline-block"
                initial={{ y: "110%", rotate: 8 }}
                animate={{ y: "0%", rotate: 0 }}
                transition={{ duration: 0.9, ease, delay: delay + i * 0.045 }}
              >
                {c}
              </motion.span>
            );
          })}
          {wi < arr.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

function FillWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <span className="relative inline-block whitespace-pre">
      <motion.span style={{ opacity }}>{word} </motion.span>
    </span>
  );
}

export function ScrollFill({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 45%"],
  });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <FillWord
          key={i}
          word={w}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
        />
      ))}
    </p>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 24,
  scale,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  scale?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, scale: scale ?? 1 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

export function Counter({
  to,
  decimals = 0,
  suffix = "",
  className = "",
}: {
  to: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2, ease, onUpdate: setV });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref} className={className}>
      {v.toLocaleString("en-GB", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowButton({
  href,
  children,
  variant = "red",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "red" | "white" | "dark";
  className?: string;
}) {
  const styles = {
    red: "bg-red text-white",
    white: "bg-white text-ink",
    dark: "bg-ink text-white",
  }[variant];
  const circle = {
    red: "bg-white text-red",
    white: "bg-red text-white",
    dark: "bg-red text-white",
  }[variant];
  return (
    <a
      href={href}
      className={`group relative inline-flex items-center gap-4 rounded-[4px] py-1.5 pl-5 pr-1.5 font-medium overflow-hidden ${styles} ${className}`}
    >
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-full">
          {children}
        </span>
        <span className="absolute inset-0 translate-y-full transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0">
          {children}
        </span>
      </span>
      <span
        className={`relative grid size-10 place-items-center overflow-hidden rounded-[3px] ${circle}`}
      >
        <Arrow className="size-5 transition-transform duration-500 group-hover:translate-x-6 group-hover:-translate-y-6" />
        <Arrow className="absolute size-5 -translate-x-6 translate-y-6 transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" />
      </span>
    </a>
  );
}

/* Section label: "02 — Services" with a short rule. */
export function Eyebrow({
  children,
  n,
  tone = "red",
}: {
  children: React.ReactNode;
  n?: string;
  tone?: "red" | "light";
  center?: boolean;
}) {
  return (
    <Reveal
      y={10}
      className={`flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.14em] ${
        tone === "red" ? "text-ink" : "text-white"
      }`}
    >
      {n && <span className="text-red">{n}</span>}
      <span className="h-px w-8 bg-red" />
      <span>{children}</span>
    </Reveal>
  );
}
