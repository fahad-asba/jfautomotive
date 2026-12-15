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
import { SITE_URL } from "@/lib/site";
import JsonLd, { breadcrumbSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: "Car, Van & Commercial Vehicle Services in Smallfield",
  description: servicesIndex.intro,
};

const fleet = {
  slug: "fleet",
  href: "/fleet-maintenance",
  title: "Fleet maintenance",
  summary:
    "Servicing, diagnostics, tyres and repairs for company cars, vans and Class 7 commercial vehicles, including electric and hybrid, around Smallfield, Horley, Gatwick and Crawley.",
  img: "/img/janz/fleet-servicing.webp",
  alt: "Fleet servicing at Janz Performance",
};

type Card = { slug: string; href: string; title: string; summary: string; img: string | null; alt: string };
const page = (slug: string): Card => {
  const p = servicePages.find((s) => s.slug === slug)!;
  return { ...p, href: `/services/${p.slug}` };
};

/* The three sections Janz splits the work into. */
const sections: { id: string; title: string; text: string; cards: Card[] }[] = [
  {
    id: "servicing-repairs",
    title: "Everyday servicing & repairs",
    text: "Servicing, MOTs, repairs, diagnostics, tyres and alignment for cars and vans of every make.",
    cards: ["car-servicing", "mot", "mechanical-repairs", "vehicle-diagnostics", "air-conditioning", "wheel-alignment", "tyres"].map(page),
  },
  {
    id: "fleet",
    title: "Fleet maintenance",
    text: "Keeping business vehicles safe, legal and earning, from company cars to Class 7 commercial vehicles.",
    cards: [fleet, page("vehicle-recovery")],
  },
  {
    id: "performance-fabrication",
    title: "Performance, track & fabrication",
    text: "Track and race car preparation, motorsport setup, specialist welding, fabrication and restoration.",
    cards: ["performance-track-preparation", "fabrication-welding", "restoration"].map(page),
  },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(SITE_URL, [{ name: "Services", path: "/services" }])} />
      <Navbar />
      <main>
        <PageHero crumbs={[{ label: "Services" }]} title={servicesIndex.title} intro={[servicesIndex.intro]} />
        {sections.map((sec, n) => (
          <section key={sec.id} id={sec.id} className={`py-20 sm:py-24 ${n % 2 ? "bg-[#F7F5F5]" : "bg-white"}`}>
            <div className="container-x">
              <div className="mb-10 max-w-2xl">
                <p className="text-sm text-muted">0{n + 1}</p>
                <h2 className="mt-1 text-[clamp(30px,3.6vw,44px)] font-semibold leading-tight tracking-[-0.02em]">{sec.title}</h2>
                <p className="mt-3 text-[17px] text-muted">{sec.text}</p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {sec.cards.map((c) => (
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
            </div>
          </section>
        ))}
        <Partners />
        <BookingCta />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
