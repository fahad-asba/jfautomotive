"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";

type Img = { src: string; alt: string };

/* Masonry gallery with a keyboard-friendly lightbox (arrows to move, Escape to close). */
export default function GalleryGrid({ images }: { images: Img[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const move = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + images.length) % images.length)), [images.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, move]);

  return (
    <>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {images.map((img, i) => (
          <motion.button
            key={img.src}
            type="button"
            onClick={() => setOpen(i)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-5% 0px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.06 }}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-[6px] bg-ink"
            aria-label={`Open photo: ${img.alt}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              width={800}
              height={i % 3 === 1 ? 1000 : 600}
              sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
              className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-ink/90 to-transparent p-4 pt-10 text-left text-sm text-white transition-transform duration-500 group-hover:translate-y-0">
              {img.alt}
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={images[open].alt}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/95 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            data-lenis-prevent
          >
            <motion.figure
              key={open}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="relative h-[78vh] w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={images[open].src} alt={images[open].alt} fill sizes="100vw" className="object-contain" />
              <figcaption className="absolute -bottom-10 left-0 right-0 text-center text-sm text-white/70">
                {images[open].alt} · {open + 1} / {images.length}
              </figcaption>
            </motion.figure>
            {[
              ["Previous photo", -1, "left-3 sm:left-6", "M15 5l-7 7 7 7"],
              ["Next photo", 1, "right-3 sm:right-6", "M9 5l7 7-7 7"],
            ].map(([label, d, pos, path]) => (
              <button
                key={label as string}
                type="button"
                aria-label={label as string}
                onClick={(e) => {
                  e.stopPropagation();
                  move(d as number);
                }}
                className={`absolute top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-red ${pos}`}
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d={path as string} />
                </svg>
              </button>
            ))}
            <button
              type="button"
              aria-label="Close"
              onClick={() => setOpen(null)}
              className="absolute right-4 top-4 grid size-12 place-items-center rounded-full bg-white/10 text-2xl text-white hover:bg-red"
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
