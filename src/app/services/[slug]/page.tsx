import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import PageHero from "@/components/PageHero";
import ContentBlocks from "@/components/ContentBlocks";
import BookingCta from "@/components/BookingCta";
import ServiceSquares from "@/components/ServiceSquares";
import { ArrowButton } from "@/components/motion";
import { Icon } from "@/components/icons";
import { servicePages } from "@/lib/pages";
import { SITE_URL, contact, hoursText, serviceCategories, services } from "@/lib/site";
import JsonLd, { breadcrumbSchema } from "@/components/JsonLd";

/* Which option each service pre-selects in the booking flow. */
const bookAs: Record<string, string> = {
  "wheel-alignment": "Wheel alignment",
  tyres: "Tyres",
  "car-servicing": "Full service",
  "mechanical-repairs": "Mechanical repairs",
  "vehicle-diagnostics": "Diagnostics",
  mot: "MOT",
  "air-conditioning": "Air conditioning",
  "performance-track-preparation": "Performance / track prep",
  "fabrication-welding": "Fabrication / welding",
  restoration: "Restoration",
  "vehicle-recovery": "Other",
};

export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = servicePages.find((s) => s.slug === slug);
  if (!p) return {};
  return {
    title: `${p.title} in Smallfield, near Horley & Gatwick`,
    description: p.summary,
    alternates: { canonical: `/services/${p.slug}` },
    openGraph: p.img ? { images: [p.img] } : undefined,
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = servicePages.find((s) => s.slug === slug);
  if (!p) notFound();
  const href = `/book?service=${encodeURIComponent(bookAs[p.slug] ?? "Other")}`;
  const others = services.filter((s) => s.href !== `/services/${p.slug}`);
  const category = Object.values(serviceCategories).find((c) => c.pages.includes(p.slug));
  const path = `/services/${p.slug}`;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: p.title,
    description: p.summary,
    url: `${SITE_URL}${path}`,
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: ["Smallfield", "Horley", "Gatwick", "Crawley", "Surrey"],
    ...(category && { hasOfferCatalog: { "@type": "OfferCatalog", name: category.title, itemListElement: category.items.map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })) } }),
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema(SITE_URL, [{ name: "Services", path: "/services" }, { name: p.title, path }])} />
      <Navbar />
      <main>
        <PageHero
          crumbs={[{ label: "Services", href: "/services" }, { label: p.title }]}
          title={p.title}
          intro={p.intro}
          img={p.img}
          alt={p.alt}
          cta={{ label: p.cta?.title ?? "Book online", href }}
        />

        <section className="bg-[#F7F5F5] py-20 sm:py-28">
          <div className="container-x grid gap-12 lg:grid-cols-[1.7fr_1fr]">
            <article>
              {p.hunter && (
                <div className="mb-10 flex flex-wrap items-center gap-5 rounded-[6px] border border-line bg-white p-5">
                  <span className="relative h-14 w-36">
                    <Image src="/img/janz/Hunter-Engineering-Logo.png" alt="Hunter Engineering Company" fill sizes="144px" className="object-contain" />
                  </span>
                  <p className="font-medium">Official Hunter alignment equipment</p>
                </div>
              )}
              {category && (
                <div className="mb-10 rounded-[6px] border border-line bg-white p-6 sm:p-8">
                  <h2 className="flex items-center gap-3 text-[22px] font-semibold">
                    <span className="text-red"><Icon name={category.icon} className="size-7" /></span>
                    {category.title}: what we cover
                  </h2>
                  <ul className="mt-5 grid gap-x-8 gap-y-2.5 text-[16px] sm:grid-cols-2">
                    {category.items.map((it) => (
                      <li key={it} className="flex gap-2.5">
                        <span className="mt-[10px] size-1.5 shrink-0 rounded-full bg-red" />
                        {it}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 border-t border-line pt-4 text-sm text-muted">
                    All makes and models, including Class 7 commercial vehicles, electric and hybrid.
                  </p>
                </div>
              )}
              <ContentBlocks blocks={p.blocks} />
            </article>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-[8px] bg-ink p-7 text-white">
                <p className="text-2xl font-semibold leading-tight">{p.cta?.title ?? "Book your vehicle in"}</p>
                {p.cta?.text && <p className="mt-3 text-white/70">{p.cta.text}</p>}
                <ArrowButton href={href} className="mt-6">Book online</ArrowButton>
                <div className="mt-7 space-y-2 border-t border-white/10 pt-6 text-[15px]">
                  <a href={contact.tel} className="block font-medium hover:text-red">{contact.phone}</a>
                  <a href={contact.whatsapp} className="block text-white/70 hover:text-white">WhatsApp {contact.mobile}</a>
                  <a href={`mailto:${contact.email}`} className="block text-white/70 hover:text-white">{contact.email}</a>
                  <p className="pt-2 text-sm text-white/50">{hoursText}</p>
                </div>
              </div>
              <nav aria-label="Other services" className="mt-5 rounded-[8px] border border-line bg-white p-5">
                <p className="mb-3 text-sm font-medium uppercase tracking-[0.14em] text-muted">Other services</p>
                <ul className="divide-y divide-line">
                  {others.map((s) => (
                    <li key={s.title}>
                      <Link href={s.href} className="group flex items-center gap-3 py-2.5 text-[15px] hover:text-red">
                        <span className="text-red"><Icon name={s.icon} className="size-5" /></span>
                        {s.title}
                        <span className="ml-auto transition-transform group-hover:translate-x-1">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          </div>
        </section>

        <ServiceSquares
          id="related"
          eyebrow="More from the workshop"
          title="Everything else we can help with"
          items={others.slice(0, 8)}
        />
        <BookingCta title={p.cta?.title ?? undefined} text={p.cta?.text || undefined} />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
