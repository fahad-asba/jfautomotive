import { Eyebrow, Reveal, WordReveal } from "./motion";
import { jf } from "@/lib/site";

const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={jf(href)} className="text-ink underline decoration-red decoration-2 underline-offset-4 hover:text-red">
    {children}
  </a>
);

/* Local long-form copy for search, based on janzperformance.co.uk. */
export default function SeoText() {
  return (
    <section className="border-t border-line bg-white py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>Garage in Smallfield</Eyebrow>
          <WordReveal
            text="Independent garage near Horley, Gatwick and Crawley"
            className="mt-4 text-[clamp(32px,4vw,50px)] font-semibold leading-[1.08] tracking-[-0.02em]"
          />
        </div>

        <div className="space-y-10 text-[17px] leading-[1.75] text-ink-3">
          <Reveal className="space-y-5">
            <p className="text-[21px] leading-relaxed text-ink">
              Janz Performance is an independent workshop at Burstow Lodge Business Centre in Smallfield, a short drive from Horley,
              Gatwick and Crawley. We service, repair and diagnose all makes and models: everyday cars and vans, Class 7 commercial
              vehicles, electric and hybrid vehicles, business fleets, modified cars and track builds.
            </p>
            <p>
              Bring us a daily driver for its <A href="/services/car-servicing">annual service</A> or{" "}
              <A href="/services/mot">MOT</A>, a working van that needs dependable{" "}
              <A href="/fleet-maintenance">fleet support</A>, or something more involved that needs{" "}
              <A href="/services/tyres">tyres</A>, <A href="/services/wheel-alignment">wheel alignment</A>,{" "}
              <A href="/services/fabrication-welding">fabrication</A> or{" "}
              <A href="/services/performance-track-preparation">performance work</A>.
            </p>
          </Reveal>

          <Reveal className="border-t border-line pt-8">
            <h3 className="mb-3 text-[22px] font-semibold text-ink">All makes, including electric, hybrid and commercial</h3>
            <p>
              From a city car to a Class 7 commercial van, a hybrid or a fully electric vehicle, we have the diagnostic equipment
              and experience to look after it. That includes <A href="/services/car-servicing">car and van servicing</A>,{" "}
              <A href="/services/mechanical-repairs">timing belts, wet belts and chains, clutches and engine work</A>,{" "}
              <A href="/services/vehicle-diagnostics">DPF, AdBlue and emissions repairs</A>, and battery and charging system faults.
            </p>
          </Reveal>

          <Reveal className="border-t border-line pt-8">
            <h3 className="mb-3 text-[22px] font-semibold text-ink">How we work</h3>
            <p>
              We start by listening to what the car is doing and how you use it. Once we&apos;ve checked it over, we explain what we
              found, what needs attention now and what can wait. You get a price before we begin, and if anything changes while the
              car is with us, we call before carrying out extra work.
            </p>
          </Reveal>

          <Reveal className="border-t border-line pt-8">
            <h3 className="mb-3 text-[22px] font-semibold text-ink">Everyday and specialist work together</h3>
            <p>
              The workshop is set up for routine maintenance, local fleet work and specialist jobs. We can keep company cars and light
              commercial vehicles working, <A href="/services/vehicle-diagnostics">diagnose a difficult fault</A> with our Autel
              system, make a one-off part or prepare a modified car for road or track. Keeping that work together matters: an upgrade
              still needs to be reliable, and a working vehicle still benefits from accurate diagnosis and careful setup.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
