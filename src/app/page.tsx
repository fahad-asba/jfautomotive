import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import RealFigures from "@/components/RealFigures";
import Makes from "@/components/Makes";
import WhyUs from "@/components/WhyUs";
import CaseStudies from "@/components/CaseStudies";
import Reviews from "@/components/Reviews";
import SeoText from "@/components/SeoText";
import Faq from "@/components/Faq";
import HelpCentre from "@/components/HelpCentre";
import Trade from "@/components/Trade";
import Contact from "@/components/Contact";
import Team from "@/components/Team";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";

/* Section order follows jfautomotive.co.uk; Specialist vehicles, Help centre and
   Trade come from the live site's main menu. */
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <RealFigures />
        <Makes />
        <WhyUs />
        <CaseStudies />
        <Reviews />
        <SeoText />
        <Faq />
        <Trade />
        <HelpCentre />
        <Contact />
        <Team />
        <Newsletter />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
