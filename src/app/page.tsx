import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import CaseStudies from "@/components/CaseStudies";
import Reviews from "@/components/Reviews";
import SeoText from "@/components/SeoText";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import PartsStrip from "@/components/PartsStrip";
import Products from "@/components/Products";
import Partners from "@/components/Partners";
import ServiceSquares from "@/components/ServiceSquares";
import BookingCta from "@/components/BookingCta";

/* Janz Performance home page. Layout ideas from the competitor research email:
   video banner, parts strip, service squares, partners, stock products, booking CTA with opening times. */
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PartsStrip />
        <About />
        <Services />
        <ServiceSquares />
        <Partners />
        <Products />
        <WhyUs />
        <CaseStudies />
        <Reviews />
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
