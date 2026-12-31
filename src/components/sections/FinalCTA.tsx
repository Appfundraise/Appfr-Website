import { Glass, MagneticButton } from "@/components/ui/Glass";
import { Particles } from "@/components/ui/Particles";
import { Reveal, SplitWords } from "@/components/ui/Reveal";

export function FinalCTA() {
  return (
    <section id="cta" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal y={50}>
          <Glass strong className="relative isolate overflow-hidden rounded-[2.5rem] px-6 py-20 text-center sm:px-16 sm:py-28">
            <div aria-hidden className="absolute inset-0 -z-10">
              <div className="halftone absolute inset-0 !opacity-[0.1]" />
              <div className="orb animate-drift -left-10 top-0 h-72 w-72 bg-electric/25" />
              <div className="orb animate-drift -right-10 bottom-0 h-72 w-72 bg-slate-200/10" style={{ animationDelay: "-8s" }} />
              <Particles density={0.00006} />
            </div>
            <h2 className="font-display text-silver mx-auto max-w-4xl text-[clamp(2rem,5.6vw,4.6rem)] font-semibold uppercase leading-[1.02] tracking-[-0.03em]">
              <SplitWords text="Let's Build Something Extraordinary." highlight={["Extraordinary"]} highlightClass="text-silver-blue" />
            </h2>
            <Reveal delay={0.3}>
              <p className="mx-auto mt-7 max-w-xl text-base text-slate-400 sm:text-lg">
                Be part of our vision. Explore the opportunity to grow with AppFR.
              </p>
            </Reveal>
            <Reveal delay={0.45}>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <MagneticButton href="#enquiry" variant="glow">
                  Become an Investor
                </MagneticButton>
                <MagneticButton href="#contact">Contact Our Team</MagneticButton>
              </div>
            </Reveal>
          </Glass>
        </Reveal>
      </div>
    </section>
  );
}
