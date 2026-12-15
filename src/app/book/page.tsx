import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Booking from "@/components/Booking";
import OpenStatus from "@/components/OpenStatus";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/book" },
  title: "Book a Service, MOT or Repair Online",
  description: "Book your car or van in online: choose a service, a drop-off day and a time in under two minutes.",
};

export default function BookPage() {
  return (
    <>
      <Navbar />
      <main id="top" className="bg-[#F7F5F5] pb-24 pt-32 sm:pt-40">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_2fr]">
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-[13px] font-medium uppercase tracking-[0.14em]">
              <span className="text-red">●</span> Online booking
            </p>
            <h1 className="mt-4 text-[clamp(36px,4.6vw,56px)] font-semibold leading-[1.05] tracking-[-0.02em]">
              Book your vehicle in
            </h1>
            <p className="mt-4 text-[17px] leading-relaxed text-muted">
              Pick the work, a day and a drop-off time. We&apos;ll confirm by phone or email, and we never start extra work without your OK.
            </p>
            <OpenStatus className="mt-6 text-sm" />
            <div className="mt-8 space-y-3 border-t border-line-2 pt-6 text-[15px]">
              <p>Prefer to talk? <a href={contact.tel} className="font-medium text-red">{contact.phone}</a></p>
              <p>WhatsApp: <a href={contact.whatsapp} className="font-medium text-red">{contact.mobile}</a></p>
              <p>Open {"Monday–Friday, 9am–5pm"}.</p>
            </div>
          </aside>
          <Booking />
        </div>
      </main>
      <Footer />
    </>
  );
}
