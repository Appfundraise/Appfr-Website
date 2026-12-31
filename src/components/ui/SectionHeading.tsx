import { Reveal, SplitWords } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  highlight = [],
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  highlight?: string[];
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <Reveal>
        <p
          className={`inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-electric ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-electric/80" />
          {eyebrow}
        </p>
      </Reveal>
      <h2 className="font-display text-silver mt-5 text-[clamp(2rem,4.6vw,3.7rem)] font-semibold leading-[1.05] tracking-[-0.025em]">
        <SplitWords text={title} highlight={highlight} highlightClass="text-silver-blue" />
      </h2>
      {description && (
        <Reveal delay={0.15}>
          <p className="mt-6 text-base leading-relaxed text-slate-400 sm:text-lg">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
