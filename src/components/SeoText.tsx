import { Eyebrow, Reveal, WordReveal } from "./motion";
import { jf } from "@/lib/site";

const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={jf(href)} className="text-ink underline decoration-red decoration-2 underline-offset-4 hover:text-red">
    {children}
  </a>
);

/* JF's long-form "Car tuning and ECU remapping in Kent" copy, laid out editorially. */
export default function SeoText() {
  return (
    <section className="border-t border-line bg-white py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow n="08">Remapping in Kent</Eyebrow>
          <WordReveal
            text="Car tuning and ECU remapping in Kent"
            className="mt-4 text-[clamp(32px,4vw,50px)] font-semibold leading-[1.08] tracking-[-0.02em]"
          />
        </div>

        <div className="space-y-10 text-[17px] leading-[1.75] text-ink-3">
          <Reveal className="space-y-5">
            <p className="text-[21px] leading-relaxed text-ink">
              JF Automotive is an independent car tuning and ECU remapping specialist based in Maidstone, Kent. We have remapped more than
              50,000 cars since 2011, everything from a Fiesta to a Lamborghini, and every performance job is proven on our own 4WD rolling
              road rather than signed off on a laptop.
            </p>
            <p>
              If you are searching for remaps, chip tuning or car tuners near you, this is what we do all day, every day. Whether you want a{" "}
              <A href="/stage-1-2-3-tuning/">Stage 1 remap</A> for better economy and drivability, a{" "}
              <A href="/stage-3-remapping/">Stage 2 or Stage 3 build</A> around uprated hardware, gearbox tuning, or home tuning tools that let
              you load a different map yourself, we will show you the real power and torque figures for your exact car before you commit to
              anything.
            </p>
          </Reveal>

          <Reveal className="border-t border-line pt-8">
            <h3 className="mb-3 text-[22px] font-semibold text-ink">More than engine tuning</h3>
            <p>
              Plenty of customers come to us for a remap and stay for everything else. We are a full workshop:{" "}
              <A href="/services/car-servicing-maidstone/">car servicing</A> to manufacturer schedules, mechanical{" "}
              <A href="/services/car-servicing-maidstone/repairs/">repairs and diagnostics</A>,{" "}
              <A href="/services/car-servicing-maidstone/wheel-alignment/">wheel alignment</A>,{" "}
              <A href="/car-air-con-regas-maidstone/">air-con regas</A>, gearbox oil changes and{" "}
              <A href="/case-studies/autowatch-ghost-immobiliser/">Autowatch Ghost immobiliser</A> fitting. Same ramps, same technicians —
              which is why we can spot a problem during a service and tell you about it before it turns into a bill.
            </p>
          </Reveal>

          <Reveal className="border-t border-line pt-8">
            <h3 className="mb-3 text-[22px] font-semibold text-ink">Why use an independent tuning specialist</h3>
            <p>
              A main dealer fits whatever the manufacturer signs off. As an independent tuning shop we can look at your car on its own merits:
              what it makes now, what it should make, and what it needs first — whether that is a straightforward remap or wider car
              modification around uprated hardware. Every remap is written for the individual vehicle, backed by before and after dyno runs,
              with a <A href="/knowledge/money-back-guarantee/">30-day money back guarantee</A> on Stage 1.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
