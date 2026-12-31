import { Hammer, Lightbulb, TrendingUp } from "lucide-react";
import Image from "next/image";
import { TiltCard } from "@/components/ui/Glass";
import { Reveal } from "@/components/ui/Reveal";

const pillars = [
  { icon: Lightbulb, title: "Innovate", text: "Exploring fresh ideas in social technology and digital connectivity." },
  { icon: Hammer, title: "Build", text: "Developing digital platforms with focus, craft and long-term thinking." },
  { icon: TrendingUp, title: "Grow", text: "Creating meaningful opportunities for users, businesses and partners." },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div aria-hidden className="orb left-[-12%] top-1/3 h-[420px] w-[420px] bg-electric/10" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-silver">
            Building <span className="text-silver-blue">Tomorrow&apos;s</span> Digital Experiences.
          </h2>

          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              AppFR is an ambitious technology venture focused on building next-generation social technology
              experiences. Our vision is to innovate, develop, and grow digital platforms that create meaningful
              opportunities for users and businesses.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={0.1 * i}>
                <TiltCard className="h-full rounded-3xl p-5" max={7}>
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-white/[0.05] text-electric shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
                    <p.icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                  </span>
                  <h3 className="font-display mt-4 text-lg font-semibold text-white">{p.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-slate-400">{p.text}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal y={50} className="relative">
          <div className="relative mx-auto aspect-square w-full max-w-[560px]">
            <div aria-hidden className="orb inset-10 bg-electric/20" />
            <TiltCard className="absolute inset-0 overflow-hidden rounded-[2rem] p-2" max={5}>
              <div className="relative h-full w-full overflow-hidden rounded-[1.5rem]">
                <Image
                  src="/images/about-visual.jpg"
                  alt="Abstract futuristic glass and light composition representing AppFR's technology vision"
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/10" />
              </div>
            </TiltCard>
            <div
              className="glass glass-strong animate-float absolute -bottom-5 -left-2 hidden rounded-2xl px-5 py-3 sm:block"
              style={{ animationDelay: "-3s" }}
            >
              <p className="text-[10px] uppercase tracking-[0.28em] text-slate-500">Focus</p>
              <p className="font-display text-silver text-sm font-semibold">Social Technology</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}