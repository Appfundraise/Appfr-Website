import { CalendarClock, Coins, Handshake, Layers, ShieldAlert, Target } from "lucide-react";
import type { ReactNode } from "react";
import { Counter } from "@/components/ui/Counter";
import { Glass, MagneticButton } from "@/components/ui/Glass";
import { Reveal } from "@/components/ui/Reveal";

function FloatIcon({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <span
      className="animate-float grid h-11 w-11 place-items-center rounded-2xl border border-white/15 bg-white/[0.05] text-electric shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_0_28px_-8px_rgba(91,157,255,0.6)]"
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </span>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-slate-500">{children}</p>;
}

export function Opportunity() {
  return (
    <section id="opportunity" className="relative py-24 sm:py-32">
      <div aria-hidden className="orb right-[-10%] top-[10%] h-[460px] w-[460px] bg-electric/10" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div>
          {/* Only "Investment Opportunity" text, no line */}
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-electric">
            Investment Opportunity
          </p>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-silver">
            An Opportunity to Be Part of Something <span className="text-silver-blue">Bigger.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400">
            An overview of the proposed fundraising terms. These terms are proposals for discussion and are subject to
            mutually agreed, formally documented terms.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-6">
          {/* Funding target */}
          <Reveal className="md:col-span-4">
            <Glass strong className="relative h-full overflow-hidden rounded-[2rem] p-7 sm:p-10">
              <div aria-hidden className="orb -right-10 -top-10 h-60 w-60 bg-electric/20" />
              <div className="relative flex items-start justify-between">
                <Label>Total Funding Target</Label>
                <FloatIcon>
                  <Target className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                </FloatIcon>
              </div>
              <p className="font-display text-silver relative mt-8 text-[clamp(1.9rem,5vw,3.6rem)] font-semibold leading-none tracking-tight">
                <Counter to={500000} prefix="₹" duration={2.6} />
                <span className="mx-2 text-slate-600 sm:mx-3">-</span>
                <span className="block sm:inline">
                  <Counter to={1000000} prefix="₹" duration={2.6} />
                </span>
              </p>
              <p className="relative mt-5 max-w-md text-sm leading-relaxed text-slate-400">
                Proposed fundraising range to support the development and growth of the AppFR platform.
              </p>
            </Glass>
          </Reveal>

          {/* Starting investment */}
          <Reveal className="md:col-span-2" delay={0.1}>
            <Glass className="h-full rounded-[2rem] p-7 sm:p-8">
              <div className="flex items-start justify-between">
                <Label>Starting Investment</Label>
                <FloatIcon delay={-2}>
                  <Coins className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                </FloatIcon>
              </div>
              <p className="font-display text-silver mt-8 text-[clamp(1.9rem,3.4vw,2.7rem)] font-semibold leading-none tracking-tight">
                <Counter to={50000} prefix="₹" />
              </p>
              <p className="mt-5 text-sm leading-relaxed text-slate-400">Proposed minimum entry point for participation.</p>
            </Glass>
          </Reveal>

          {/* Model */}
          <Reveal className="md:col-span-2" delay={0.05}>
            <Glass className="h-full rounded-[2rem] p-7 sm:p-8">
              <div className="flex items-start justify-between">
                <Label>Investment Model</Label>
                <FloatIcon delay={-1}>
                  <Layers className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                </FloatIcon>
              </div>
              <p className="font-display text-silver mt-8 text-2xl font-semibold leading-tight tracking-tight">
                Proposed Profit-Sharing Structure
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Details to be shared in the formal proposal. No profits or returns are guaranteed.
              </p>
            </Glass>
          </Reveal>

          {/* Horizon */}
          <Reveal className="md:col-span-2" delay={0.1}>
            <Glass className="h-full rounded-[2rem] p-7 sm:p-8">
              <div className="flex items-start justify-between">
                <Label>Proposed Investment Horizon</Label>
                <FloatIcon delay={-3}>
                  <CalendarClock className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                </FloatIcon>
              </div>
              <p className="font-display text-silver mt-8 text-[clamp(1.9rem,3.4vw,2.7rem)] font-semibold leading-none tracking-tight">
                <Counter to={18} /> Months
              </p>
              <p className="mt-5 text-sm leading-relaxed text-slate-400">The proposed duration of the investment period.</p>
            </Glass>
          </Reveal>

          {/* Participation */}
          <Reveal className="md:col-span-2" delay={0.15}>
            <Glass className="h-full rounded-[2rem] p-7 sm:p-8">
              <div className="flex items-start justify-between">
                <Label>Participation</Label>
                <FloatIcon delay={-4}>
                  <Handshake className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                </FloatIcon>
              </div>
              <p className="font-display text-silver mt-8 text-2xl font-semibold leading-tight tracking-tight">
                Flexible Participation
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Flexible investment participation, subject to mutually agreed terms.
              </p>
            </Glass>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-6">
          <Glass className="flex flex-col gap-5 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="flex items-start gap-4">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-300/80" strokeWidth={1.5} aria-hidden />
              <p className="max-w-3xl text-sm leading-relaxed text-slate-400">
                <strong className="font-medium text-slate-200">Proposed terms only.</strong> All figures are proposed
                fundraising terms - not guaranteed returns or profits. Investment involves risk, including the loss of
                capital. All investments are subject to formal documentation, due diligence, applicable laws and
                mutually agreed terms. <strong className="font-medium text-slate-200">No funds are accepted through this website.</strong>
              </p>
            </div>
            <MagneticButton href="/risk-disclosure" size="sm" className="shrink-0">
              Read Risk Disclosure
            </MagneticButton>
          </Glass>
        </Reveal>
      </div>
    </section>
  );
}