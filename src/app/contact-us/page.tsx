import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import PageHero from "@/components/PageHero";
import Contact from "@/components/Contact";
import BookingCta from "@/components/BookingCta";
import Faq from "@/components/Faq";
import { contactPage } from "@/lib/pages";

export const metadata: Metadata = {
  alternates: { canonical: "/contact-us" },
  title: "Contact Us: Call, WhatsApp or Visit Our Smallfield Workshop",
  description: "Contact Janz Performance in Smallfield: call 01342 821026, WhatsApp 07985 237398 or email janzperformance@hotmail.com.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero crumbs={[{ label: "Contact us" }]} title={contactPage.title} intro={contactPage.intro} img={contactPage.img} alt={contactPage.alt} />
        <Contact />
        <BookingCta />
        <Faq />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
