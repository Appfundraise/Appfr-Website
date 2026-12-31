import type { ReactNode } from "react";
import { SiteShell } from "./SiteShell";

export type LegalSection = { heading: string; body: ReactNode[] };

export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <SiteShell>
      <article className="relative mx-auto max-w-3xl px-5 pb-24 pt-36 sm:px-8 sm:pt-44">
        <div aria-hidden className="orb left-1/2 top-24 h-[360px] w-[560px] -translate-x-1/2 bg-electric/10" />
        <p className="relative text-[11px] font-medium uppercase tracking-[0.32em] text-electric">AppFR · Legal</p>
        <h1 className="font-display text-silver relative mt-4 text-[clamp(2rem,5vw,3.4rem)] font-semibold leading-tight tracking-tight">
          {title}
        </h1>
        <p className="relative mt-5 text-base leading-relaxed text-slate-400">{intro}</p>
        <div className="relative mt-12 space-y-10">
          {sections.map((s, i) => (
            <section key={s.heading}>
              <h2 className="font-display text-xl font-semibold text-white">
                <span className="mr-3 text-slate-600">{i + 1}</span>
                {s.heading}
              </h2>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-slate-400">
                {s.body.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>
    </SiteShell>
  );
}