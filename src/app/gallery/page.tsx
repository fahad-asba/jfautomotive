import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import PageHero from "@/components/PageHero";
import GalleryGrid from "@/components/GalleryGrid";
import BookingCta from "@/components/BookingCta";
import { ArrowButton } from "@/components/motion";
import { gallery } from "@/lib/pages";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/gallery" },
  title: "Gallery",
  description: gallery.intro,
};

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero crumbs={[{ label: "Gallery" }]} title="Gallery" intro={[gallery.intro]} />
        <section className="bg-white py-20 sm:py-28">
          <div className="container-x">
            <GalleryGrid images={gallery.images} />
            <div className="mt-12 flex justify-center">
              <ArrowButton href={contact.instagram} variant="dark">More on Instagram</ArrowButton>
            </div>
          </div>
        </section>
        <BookingCta />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
