"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useRef } from "react";
import { Counter } from "@/components/ui/Counter";
import { Glass, MagneticButton } from "@/components/ui/Glass";
import { Particles } from "@/components/ui/Particles";
import { SplitWords } from "@/components/ui/Reveal";

const cards = [
  {
    label: "Total Funding Target",
    value: (
      <>
        <Counter to={500000} prefix="₹" duration={2.4} />
        <span className="mx-1 text-slate-500">–</span>
        <Counter to={1000000} prefix="₹" duration={2.4} />
      </>
    ),
    offset: "lg:translate-y-0",
    delay: 0,
  },
  {
    label: "Starting Investment",
    value: <Counter to={50000} prefix="₹" />,
    offset: "lg:translate-y-8",
    delay: -2.3,
  },
  {
    label: "Proposed Investment Horizon",
    value: (
      <>
        <Counter to={18} /> Months
      </>
    ),
    offset: "lg:translate-y-2",
    delay: -4.6,
  },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.2]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-16 pt-32"
    >
      {/* cinematic background */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,#101624_0%,#05060a_62%)]" />
        <div className="halftone absolute inset-0" />
        <div className="orb animate-drift -left-[10%] top-[8%] h-[46vw] max-h-[560px] w-[46vw] max-w-[560px] bg-electric/20" />
        <div
          className="orb animate-drift bottom-[-10%] right-[-8%] h-[40vw] max-h-[520px] w-[40vw] max-w-[520px] bg-slate-300/10"
          style={{ animationDelay: "-9s" }}
        />
        <div className="trail left-0 top-[28%]" />
        <div className="trail left-[10%] top-[52%]" style={{ animationDelay: "-3s", width: "28vw" }} />
        <div className="trail left-[30%] top-[72%]" style={{ animationDelay: "-5s", width: "34vw" }} />

        {/* Space PNGs — visible on mobile too, but dimmed and behind content */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden opacity-40 md:opacity-100">
          {/* 1. SATURN */}
          <div className="absolute left-[8%] top-[78%] z-10" style={{ animation: "saturnSpin 32s ease-in-out infinite" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/saturn.png"
              alt=""
              className="w-[90px] will-change-transform md:w-[160px]"
              style={{ filter: "brightness(1.2) contrast(1.15) drop-shadow(0 0 16px rgba(96,165,250,0.65))" }}
            />
          </div>

          {/* 2. BLACKHOLE */}
          <div className="absolute right-[12%] top-[16%] z-10" style={{ animation: "blackholePulse 8s ease-in-out infinite" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/blackhole.png"
              alt=""
              className="w-[100px] will-change-transform md:w-[180px]"
              style={{
                filter:
                  "brightness(1.25) contrast(1.2) drop-shadow(0 0 24px rgba(59,130,246,0.85)) drop-shadow(0 0 48px rgba(37,99,235,0.45))",
              }}
            />
          </div>

          {/* 3. ASTRONAUT */}
          <div className="absolute bottom-[12%] left-[6%] z-10" style={{ animation: "walkFloat 20s ease-in-out infinite" }}>
            <div style={{ animation: "walkStep 0.9s steps(2, end) infinite" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/astronaut.png"
                alt=""
                className="w-[85px] will-change-transform md:w-[150px]"
                style={{ filter: "brightness(1.2) contrast(1.15) drop-shadow(0 0 16px rgba(96,165,250,0.6))" }}
              />
            </div>
          </div>

          {/* 4. ORBIT ROCKET */}
          <div className="absolute -bottom-16 -left-16 z-10" style={{ animation: "rocketDiagonalPath 14s linear infinite" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/orbit.png"
              alt=""
              className="w-[100px] will-change-transform md:w-[180px]"
              style={{
                filter:
                  "brightness(1.25) contrast(1.15) drop-shadow(0 0 20px rgba(96,165,250,0.8)) drop-shadow(0 0 40px rgba(59,130,246,0.5))",
              }}
            />
          </div>

          {/* 5. SATELLITE */}
          <div className="absolute left-[40%] top-[36%] z-10" style={{ animation: "satelliteDrift 24s ease-in-out infinite" }}>
            <div style={{ animation: "spinSlow 6s linear infinite" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/satellite.png"
                alt=""
                className="w-[70px] will-change-transform md:w-[120px]"
                style={{ filter: "brightness(1.2) contrast(1.15) drop-shadow(0 0 16px rgba(96,165,250,0.65))" }}
              />
            </div>
          </div>

          {/* 6. ALIEN */}
          <div className="absolute right-[10%] bottom-[16%] z-10" style={{ animation: "alienFloat 22s ease-in-out infinite" }}>
            <div style={{ animation: "walkStep 1s steps(2, end) infinite" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/alien.png"
                alt=""
                className="w-[75px] will-change-transform md:w-[130px]"
                style={{ filter: "brightness(1.2) contrast(1.15) drop-shadow(0 0 16px rgba(96,165,250,0.6))" }}
              />
            </div>
          </div>

          {/* 7. UFO */}
          <div className="absolute left-[30%] top-[4%] z-10" style={{ animation: "ufoSpread 20s ease-in-out infinite" }}>
            <div style={{ animation: "ufoSpin 8s linear infinite" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/ufo.png"
                alt=""
                className="w-[85px] will-change-transform md:w-[150px]"
                style={{ filter: "brightness(1.2) contrast(1.15) drop-shadow(0 0 20px rgba(59,130,246,0.75))" }}
              />
            </div>
          </div>
        </div>

        <Particles />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
      </div>

      {/* Content — z-10 so it always stays above background elements */}
      <motion.div
        style={{ y: contentY, opacity: fade }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 2.2 }}
          className="glass-nav inline-flex items-center gap-2.5 rounded-full px-4 py-2"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-electric opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-electric" />
          </span>
          <span className="text-[10.5px] font-medium uppercase tracking-[0.28em] text-slate-300 sm:text-[11px]">
            Next-Generation Technology Venture
          </span>
        </motion.div>

        <h1 className="font-display mt-7 max-w-4xl text-[clamp(2.5rem,7.2vw,6.1rem)] font-semibold uppercase leading-[0.98] tracking-[-0.03em] text-silver">
          <SplitWords
            text="Invest in the Future of Technology."
            delay={2.3}
            immediate
            highlight={["Future"]}
            highlightClass="text-silver-blue"
          />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 3.0, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mt-7 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
        >
          Be part of an ambitious next-generation social technology venture. Partner with us to build, innovate and
          grow the future of digital connectivity.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 3.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mt-9 flex flex-wrap items-center gap-4"
        >
          <MagneticButton href="#opportunity" className="btn-glass">
            Explore Investment <ArrowRight className="h-4 w-4" aria-hidden />
          </MagneticButton>
          <MagneticButton href="#enquiry" className="btn-glass">
            Become an Investor
          </MagneticButton>
        </motion.div>

        <div className="relative z-10 mt-14 grid gap-4 md:grid-cols-[1.55fr_1fr_1fr] lg:mt-20 lg:max-w-5xl">
          {cards.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 50, rotateX: -18 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 1.1, delay: 3.3 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformPerspective: 900 }}
              className={`relative z-10 ${c.offset}`}
            >
              <div className="animate-float" style={{ animationDelay: `${c.delay}s` }}>
                <Glass className="rounded-3xl p-5 sm:p-6">
                  <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-slate-500">{i + 1}</p>
                  <p className="font-display text-silver mt-3 whitespace-nowrap text-[clamp(1.15rem,2vw,1.4rem)] font-semibold tracking-tight">
                    {c.value}
                  </p>
                  <p className="mt-1.5 text-sm text-slate-400">{c.label}</p>
                </Glass>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.1, duration: 1 }}
          className="mt-8 max-w-2xl text-xs leading-relaxed text-slate-500"
        >
          All figures are proposed fundraising terms only - not guaranteed returns or guaranteed profits. Investment
          involves risk.
        </motion.p>
      </motion.div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-slate-500 transition-colors hover:text-white lg:block"
      >
        <ChevronDown className="h-6 w-6 animate-bounce" />
      </a>
    </section>
  );
}