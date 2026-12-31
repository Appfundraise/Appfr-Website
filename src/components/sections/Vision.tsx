import Image from "next/image";
import { Particles } from "@/components/ui/Particles";
import { Reveal, SplitWords } from "@/components/ui/Reveal";

export function Vision() {
  return (
    <section id="vision" className="relative isolate overflow-hidden py-32 sm:py-44">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image
          src="/images/vision-world.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,6,10,0.35)_0%,rgba(5,6,10,0.88)_75%)]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
        <div className="orb animate-drift left-[8%] top-[15%] h-[360px] w-[360px] bg-electric/20" />
        <div
          className="orb animate-drift bottom-[5%] right-[6%] h-[320px] w-[320px] bg-slate-200/10"
          style={{ animationDelay: "-11s" }}
        />
        <div className="trail left-0 top-[35%]" style={{ animationDelay: "-1s" }} />
        <div className="trail left-[20%] top-[65%]" style={{ animationDelay: "-4s" }} />
        <Particles density={0.00005} />
      </div>

      <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.34em] text-electric">Our Vision</p>
        </Reveal>
        <h2 className="font-display text-silver mt-6 text-[clamp(2.2rem,6vw,5rem)] font-semibold leading-[1.04] tracking-[-0.03em]">
          <SplitWords text="Innovate Today" />
          <br />
          <SplitWords text="Build Tomorrow" delay={0.2} />
          <br />
          <SplitWords text="Grow Together" delay={0.4} highlight={["Grow", "Together"]} highlightClass="text-silver-blue" />
        </h2>
        <Reveal delay={0.4}>
          <p className="mx-auto mt-9 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            We believe the future belongs to those who build it. Our ambition is to create innovative technology
            experiences and establish a strong foundation for sustainable digital growth.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
