import { Compass, Network, Rocket, Telescope } from "lucide-react";
import { TiltCard } from "@/components/ui/Glass";
import { Reveal } from "@/components/ui/Reveal";

const reasons = [
  {
    n: "1",
    icon: Rocket,
    title: "Early-Stage Opportunity",
    text: "Become part of a technology venture during its early development stage.",
  },
  {
    n: "2",
    icon: Compass,
    title: "Growth Vision",
    text: "Participate in the development of a next-generation social technology platform.",
  },
  {
    n: "3",
    icon: Network,
    title: "Structured Participation",
    text: "Explore a proposed profit-sharing arrangement based on mutually agreed investment terms.",
  },
  {
    n: "4",
    icon: Telescope,
    title: "Long-Term Vision",
    text: "Be part of an ambitious technology development journey.",
  },
];

export function WhyAppFR() {
  return (
    <section id="why" className="relative py-24 sm:py-32">
      <div aria-hidden className="orb left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 bg-electric/[0.07]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Only "Why AppFR" text, no line */}
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-electric">
            Why AppFR
          </p>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-silver">
            Why Invest in <span className="text-silver-blue">AppFR?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400">
            Four reasons the opportunity may be worth exploring always alongside the risks described in our disclosure.
          </p>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <Reveal key={r.n} delay={0.1 * i}>
              <TiltCard className="h-full rounded-[1.75rem] p-7">
                <div className="flex items-center justify-between" style={{ transform: "translateZ(30px)" }}>
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/15 bg-white/[0.05] text-electric shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_0_30px_-8px_rgba(91,157,255,0.7)]">
                    <r.icon className="h-5 w-5" strokeWidth={1.4} aria-hidden />
                  </span>
                  <span className="font-display text-silver text-3xl font-semibold opacity-40">{r.n}</span>
                </div>
                <h3 className="font-display mt-8 text-xl font-semibold leading-snug text-white">{r.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{r.text}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}