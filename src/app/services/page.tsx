import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import PageHero from "@/components/PageHero";
import BookingCta from "@/components/BookingCta";
import Partners from "@/components/Partners";
import { Arrow } from "@/components/motion";
import { servicePages, servicesIndex } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Our Services",
  description: servicesIndex.intro,
};

const fleet = {
  slug: "fleet",
  href: "/fleet-maintenance",
  title: "Fleet servicing & repairs",
  summary:
    "Reliable servicing, diagnostics, tyres and repairs for company cars and light commercial fleets around Smallfield, Horley, Gatwick and Crawley.",
  img: "/img/janz/fleet-servicing.webp",
  alt: "Fleet servicing & repairs at Janz Performance",
};

export default function ServicesPage() {
  const cards = [
    ...servicePages.slice(0, 3).map((p) => ({ ...p, href: `/services/${p.slug}` })),
    fleet,
    ...servicePages.slice(3).map((p) => ({ ...p, href: `/services/${p.slug}` })),
  ];
  return (
    <>
      <Navbar />
      <main>
        <PageHero crumbs={[{ label: "Services" }]} title={servicesIndex.title} intro={[servicesIndex.intro]} />
        <section className="bg-white py-20 sm:py-28">
          <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((c) => (
              <Link key={c.slug} href={c.href} className="group flex flex-col overflow-hidden rounded-[8px] border border-line bg-white transition-shadow hover:shadow-[0_20px_50px_rgba(20,17,17,0.1)]">
                <span className="relative aspect-[16/10] overflow-hidden bg-ink">
                  {c.img && (
                    <Image src={c.img} alt={c.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                  )}
                </span>
                <span className="flex flex-1 flex-col p-6">
                  <span className="text-[22px] font-semibold leading-snug transition-colors group-hover:text-red">{c.title}</span>
                  <span className="mt-2 text-[15px] leading-relaxed text-muted">{c.summary}</span>
                  <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-medium text-red">
                    Find out more <Arrow className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            ))}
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
