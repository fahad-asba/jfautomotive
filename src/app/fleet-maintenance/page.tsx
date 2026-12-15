import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import ServiceSquares from "@/components/ServiceSquares";
import BookingCta from "@/components/BookingCta";
import Partners from "@/components/Partners";
import Faq from "@/components/Faq";
import { ArrowButton, Eyebrow, Reveal, WordReveal } from "@/components/motion";
import { Icon, type IconName } from "@/components/icons";
import { contact } from "@/lib/site";
import JsonLd, { faqSchema } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/fleet-maintenance" },
  title: "Fleet Maintenance in Smallfield, Horley, Gatwick & Crawley",
  description:
    "Fleet servicing and repairs for company cars, vans and Class 7 commercial vehicles, including electric and hybrid. Planned maintenance, MOTs, diagnostics, tyres and alignment from one independent Smallfield workshop.",
};

const fleetServices: { title: string; text: string; icon: IconName }[] = [
  { title: "Fleet servicing", text: "Interim, full and manufacturer-schedule servicing.", icon: "wrench" },
  { title: "MOTs", text: "MOT preparation, repairs and test arrangements.", icon: "mot" },
  { title: "Van & commercial repairs", text: "Class 7 commercial vehicles, brakes, suspension, clutches and engines.", icon: "van" },
  { title: "Diagnostics", text: "Advanced diagnostics, electrical, DPF and AdBlue fault finding.", icon: "diag" },
  { title: "Tyres", text: "Road tyres, puncture repair and TPMS.", icon: "tyre" },
  { title: "Wheel alignment", text: "Hunter alignment to cut tyre wear and keep vans tracking straight.", icon: "align" },
  { title: "Air conditioning", text: "Air conditioning service and repair.", icon: "snow" },
  { title: "Recovery & delivery", text: "Vehicles collected and returned when they can't be driven in.", icon: "tow" },
];

const benefits: { title: string; text: string; icon: IconName }[] = [
  { title: "Less time off the road", text: "Routine work planned around your schedule, and developing faults caught early.", icon: "clock" },
  { title: "One local workshop", text: "Servicing, tyres, diagnostics and repairs all handled in one place in Smallfield.", icon: "pin" },
  { title: "You approve extra work", text: "Nothing beyond the agreed job is done until you've said yes, so you control spend.", icon: "pound" },
  { title: "Clear decisions", text: "We explain what needs attention now, what can be planned and what's in good condition.", icon: "doc" },
  { title: "Useful records", text: "A clear record of the work on every vehicle, for planning and resale.", icon: "chart" },
  { title: "Warranty-safe servicing", text: "Manufacturer-schedule servicing with suitable parts and fluids.", icon: "shield" },
];

const process = [
  { n: "01", title: "Tell us about your fleet", text: "How many vehicles you run, what they are and how they're used." },
  { n: "02", title: "We agree a plan", text: "The servicing, tyre and repair support that fits your business." },
  { n: "03", title: "We keep them working", text: "Routine work planned ahead, and faults caught before they become breakdowns." },
  { n: "04", title: "You stay in control", text: "Clear advice on every vehicle, and approval before any extra work." },
];

const fleetFaqs = [
  { q: "How many vehicles do I need for fleet support?", a: "There's no minimum. We work with businesses running a handful of vehicles as well as those who need a dependable local garage for regular fleet work." },
  { q: "Which areas do you cover?", a: "We work with businesses around Smallfield, Horley, Gatwick and Crawley. Vehicles that can't be driven in can be collected with our recovery and delivery service." },
  { q: "Will servicing with you affect my manufacturer warranty?", a: "No. You can service with an independent garage without affecting your warranty, as long as the work follows the manufacturer's schedule with suitable parts and fluids, which is how we service every vehicle." },
  { q: "Do you need approval before carrying out extra work?", a: "Always. You approve any additional work before it starts, helping you control maintenance spend and plan vehicle availability." },
  { q: "What kinds of vehicles do you look after?", a: "All makes and models: company cars, vans, Class 7 commercial vehicles (goods vehicles from 3,000 to 3,500kg), and electric and hybrid vehicles. Each vehicle gets the same careful inspection and straightforward advice as an individually owned car." },
  { q: "How do we get started?", a: "Call 01342 821026 or WhatsApp 07985 237398 and tell us how many vehicles you operate, what they are and how they're used. You can also book a single vehicle in online." },
];

const vehicles: { title: string; icon: IconName; text: string }[] = [
  { title: "Company cars", icon: "car", text: "Pool cars to executive cars" },
  { title: "Vans & LCVs", icon: "van", text: "Light commercial vehicles" },
  { title: "Class 7 commercial", icon: "van", text: "Goods vehicles 3,000–3,500kg" },
  { title: "Electric & hybrid", icon: "plug", text: "EV and hybrid fleet vehicles" },
];

export default function FleetPage() {
  return (
    <>
      <JsonLd data={faqSchema(fleetFaqs)} />
      <Navbar />
      <main>
        {/* Hero */}
        <section id="top" className="relative overflow-hidden bg-ink pb-20 pt-36 text-white sm:pb-28 sm:pt-44">
          <Image src="/img/janz/fleet-servicing.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_at_bottom_left,rgba(201,6,6,0.35),transparent_65%)]" />
          <div className="container-x relative">
            <nav aria-label="Breadcrumb" className="text-sm text-white/60">
              <Link href="/" className="hover:text-white">Home</Link> <span className="mx-2">/</span> <span className="text-white">Fleet maintenance</span>
            </nav>
            <h1 className="mt-6 max-w-3xl text-[clamp(40px,6vw,84px)] font-semibold leading-[1.02] tracking-[-0.03em]">
              Fleet maintenance that keeps your business <span className="text-red">moving</span>
            </h1>
            <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-white/80">
              We help local businesses keep company cars, vans and Class 7 commercial vehicles (including electric and hybrid) safe, reliable and earning, with clear communication on cost and downtime.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ArrowButton href="/book?service=Fleet%20vehicle">Book a fleet vehicle</ArrowButton>
              <a href={contact.tel} className="inline-flex items-center rounded-[4px] border border-white/30 px-5 font-medium hover:bg-white hover:text-ink">
                Talk to us about your fleet · {contact.phone}
              </a>
            </div>
            <dl className="mt-14 grid max-w-3xl grid-cols-2 gap-6 border-t border-white/15 pt-8 sm:grid-cols-4">
              {[
                ["All makes", "Incl. electric & hybrid"],
                ["Class 7", "Commercial vehicles"],
                ["Hunter", "Wheel alignment"],
                ["You approve", "All extra work"],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="text-2xl font-semibold text-white sm:text-3xl">{v}</dt>
                  <dd className="mt-1 text-sm text-white/60">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Intro + vehicles */}
        <section className="bg-white py-24 sm:py-32">
          <div className="container-x grid gap-14 lg:grid-cols-2">
            <div>
              <Eyebrow>Fleet maintenance</Eyebrow>
              <WordReveal
                text="A workshop that works around your fleet"
                className="mt-4 text-[clamp(32px,4vw,52px)] font-semibold leading-[1.08] tracking-[-0.02em]"
              />
              <Reveal>
                <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-muted">
                  <p>
                    A vehicle off the road costs more than the repair bill. We work with businesses around Smallfield, Horley, Gatwick and Crawley to plan routine maintenance, catch developing faults and get vehicles back to work promptly.
                  </p>
                  <p>
                    Whether you run a handful of vehicles or need a dependable local garage for regular fleet work, each vehicle gets the same careful inspection and straightforward advice as an individually owned car.
                  </p>
                </div>
              </Reveal>
            </div>
            <Reveal className="grid grid-cols-2 gap-px self-start border border-line bg-line">
              {vehicles.map((v) => (
                <div key={v.title} className="flex flex-col gap-4 bg-white p-6 sm:p-8">
                  <span className="text-red"><Icon name={v.icon} className="size-12" /></span>
                  <span>
                    <span className="block text-lg font-semibold">{v.title}</span>
                    <span className="text-sm text-muted">{v.text}</span>
                  </span>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Service squares */}
        <ServiceSquares
          id="fleet-services"
          eyebrow="Fleet services"
          title="Everything your fleet needs, under one roof"
          intro="Planned servicing, tyres, diagnostics and repairs, all handled through one independent workshop."
          items={fleetServices}
          dark
        />

        {/* Benefits */}
        <section className="bg-[#F7F5F5] py-24 sm:py-32">
          <div className="container-x">
            <Eyebrow>Why fleet managers choose us</Eyebrow>
            <WordReveal
              text="Less downtime. Clear decisions. No surprises."
              className="mt-4 max-w-2xl text-[clamp(32px,4vw,52px)] font-semibold leading-[1.08] tracking-[-0.02em]"
            />
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {benefits.map((b, i) => (
                <Reveal key={b.title} delay={(i % 3) * 0.08} className="rounded-[6px] border border-line bg-white p-7">
                  <span className="grid size-12 place-items-center rounded-[4px] bg-blush text-red">
                    <Icon name={b.icon} className="size-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">{b.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{b.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="bg-white py-24 sm:py-32">
          <div className="container-x">
            <Eyebrow>How it works</Eyebrow>
            <WordReveal
              text="How fleet support works"
              className="mt-4 text-[clamp(32px,4vw,52px)] font-semibold leading-[1.08] tracking-[-0.02em]"
            />
            <ol className="mt-14 grid gap-px border border-line bg-line md:grid-cols-4">
              {process.map((p, i) => (
                <Reveal key={p.n} delay={i * 0.08} className="h-full bg-white">
                  <li className="flex h-full flex-col p-7">
                    <span className="text-5xl font-semibold text-red/25">{p.n}</span>
                    <h3 className="mt-8 text-lg font-semibold">{p.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* Long-form written content (SEO) */}
        <section className="border-t border-line bg-white py-24 sm:py-32">
          <div className="container-x grid gap-12 lg:grid-cols-[1fr_2fr]">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <Eyebrow>Vans & LCV fleet maintenance</Eyebrow>
              <p className="mt-4 text-2xl font-semibold leading-snug tracking-[-0.01em]">
                Maintenance planned around the way your business runs
              </p>
              <ArrowButton href="/book?service=Fleet%20vehicle" className="mt-8">Book a vehicle in</ArrowButton>
            </div>
            <article className="space-y-10 text-[17px] leading-relaxed text-muted [&_h3]:mb-3 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-ink">
              <div>
                <h3>Why planned maintenance matters</h3>
                <p>
                  Working vehicles cover more miles, carry heavier loads and spend more time in stop-start traffic than private cars, so brakes, clutches, suspension and tyres wear faster. Waiting for something to fail means a breakdown, a missed job and an unhappy customer. Planned maintenance finds worn parts early and replaces them at a time that suits you.
                </p>
              </div>
              <div>
                <h3>Servicing to manufacturer schedules</h3>
                <p>
                  We carry out interim, full and manufacturer-schedule servicing with suitable parts and fluids, which keeps warranties valid and protects resale values. Every job is recorded, so you have a clear history for each vehicle.
                </p>
              </div>
              <div>
                <h3>MOTs, tyres and alignment</h3>
                <p>
                  We handle MOT preparation, repairs and test arrangements, plus road tyres, puncture repair and TPMS. Hunter wheel alignment keeps vans tracking straight and stops uneven tyre wear eating into your budget.
                </p>
              </div>
              <div>
                <h3>Accurate diagnosis, prompt repairs</h3>
                <p>
                  Autel diagnostic scans and electrical fault finding mean faults are found quickly rather than guessed at. Mechanical repairs, brakes, suspension, clutches and air conditioning are all done in-house, and vehicles that can&apos;t be driven in can be recovered to the workshop.
                </p>
              </div>
              <div>
                <h3>Clear decisions and useful records</h3>
                <p>
                  We explain what needs attention now, what can be planned and what remains in good condition. You approve any additional work before it starts, helping you control maintenance spend and plan vehicle availability.
                </p>
              </div>
            </article>
          </div>
        </section>

        <Faq
          items={fleetFaqs}
          eyebrow="Fleet FAQ"
          n=""
          intro="Anything else? Call or WhatsApp and we\u2019ll talk it through."
          cta={{ label: "Book a fleet vehicle", href: "/book?service=Fleet%20vehicle" }}
        />
        <Partners />
        <BookingCta
          title="Talk to us about your fleet"
          text="Tell us how many vehicles you operate, what they are and how they're used, and we'll discuss the servicing, tyre and repair support that best fits your business."
        />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
