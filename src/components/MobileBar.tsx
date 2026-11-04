"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { contact, jf } from "@/lib/site";

/* Sticky Call / WhatsApp / Get my price bar on phones, as on the live site.
   Appears once the visitor scrolls past the hero. */
export default function MobileBar() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 500));
  return (
    <motion.nav
      aria-label="Quick contact"
      initial={false}
      animate={{ y: show ? 0 : 100 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-px border-t border-white/10 bg-white/10 text-sm font-medium text-white md:hidden"
    >
      <a href={contact.tel} className="bg-ink py-4 text-center">Call us</a>
      <a href={contact.whatsapp} className="bg-ink py-4 text-center">WhatsApp</a>
      <a href={jf("/contact/")} className="bg-red py-4 text-center">Get my price</a>
    </motion.nav>
  );
}
