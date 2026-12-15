import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import PageHero from "@/components/PageHero";
import ContentBlocks from "@/components/ContentBlocks";
import Partners from "@/components/Partners";
import BookingCta from "@/components/BookingCta";
import { aboutPage } from "@/lib/pages";

export const metadata: Metadata = {
  alternates: { canonical: "/about-us" },
  title: "About Us: Independent Garage in Smallfield",
  description: aboutPage.intro[0],
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero crumbs={[{ label: "About us" }]} title={aboutPage.title} intro={aboutPage.intro} img={aboutPage.img} alt={aboutPage.alt} />
        <section className="bg-[#F7F5F5] py-20 sm:py-28">
          <div className="container-x grid gap-12 lg:grid-cols-[1.7fr_1fr]">
            <article>
              <ContentBlocks blocks={aboutPage.blocks} />
            </article>
            <aside className="grid content-start gap-5 lg:sticky lg:top-28 lg:self-start">
              {[
                ["/img/janz/bmw-nurburgring.webp", "White BMW M3 on track at the Nürburgring"],
                ["/img/janz/mazda-rx7-pair.webp", "Grey and blue Mazda RX-7s outside the workshop"],
                ["/img/janz/cars-outside-workshop.webp", "Sports cars outside the Janz Performance workshop in Smallfield"],
              ].map(([src, alt]) => (
                <figure key={src} className="relative aspect-[4/3] overflow-hidden rounded-[8px] bg-ink">
                  <Image src={src} alt={alt} fill sizes="(min-width:1024px) 30vw, 100vw" className="object-cover" />
                </figure>
              ))}
            </aside>
          </div>
        </section>
        <Partners />
        <BookingCta />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
