import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import VehicleStrip from "@/components/VehicleStrip";
import About from "@/components/About";
import Services from "@/components/Services";
import Reviews from "@/components/Reviews";
import Equipment from "@/components/Equipment";
import Partners from "@/components/Partners";
import WhyUs from "@/components/WhyUs";
import CaseStudies from "@/components/CaseStudies";
import SeoText from "@/components/SeoText";
import Faq from "@/components/Faq";
import BookingCta from "@/components/BookingCta";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import JsonLd, { faqSchema } from "@/components/JsonLd";
import { faqs } from "@/lib/faqs";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/* Janz Performance home page: focused on bringing new customers to the workshop. */
export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <Navbar />
      <main>
        <Hero />
        <VehicleStrip />
        <About />
        <Services />
        <Reviews />
        <Equipment />
        <Partners />
        <WhyUs />
        <CaseStudies />
        <SeoText />
        <Faq />
        <BookingCta />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
