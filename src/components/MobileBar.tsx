"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { contact } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "./ContactIcons";

/* Quick contact on every page.
   Phones: sticky Call / WhatsApp / Book bar once the visitor scrolls past the hero.
   Larger screens: a floating WhatsApp button in the corner. */
export default function MobileBar() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 500));
  return (
    <>
      <motion.nav
        aria-label="Quick contact"
        initial={false}
        animate={{ y: show ? 0 : 100 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-px border-t border-white/10 bg-white/10 text-sm font-medium text-white md:hidden"
      >
        <a href={contact.tel} className="flex items-center justify-center gap-2 bg-ink py-4">
          <PhoneIcon className="size-4" /> Call us
        </a>
        <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-[#1a8f4a] py-4">
          <WhatsAppIcon className="size-4" /> WhatsApp
        </a>
        <a href="/book" className="bg-red py-4 text-center">Book online</a>
      </motion.nav>

      <a
        href={contact.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message Janz Performance on WhatsApp"
        className="group fixed bottom-6 right-6 z-40 hidden items-center gap-3 rounded-full bg-[#25D366] py-3 pl-3 pr-5 font-medium text-ink shadow-[0_12px_30px_rgba(20,17,17,0.25)] transition-transform hover:-translate-y-0.5 md:flex"
      >
        <WhatsAppIcon className="size-7" />
        WhatsApp us
      </a>
    </>
  );
}
