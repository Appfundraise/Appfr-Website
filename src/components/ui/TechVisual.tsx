/** Decorative 3D-inspired abstract technology composition: glass orb, orbiting rings and shards. Pure CSS. */
export function TechVisual({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none relative aspect-square ${className}`} style={{ perspective: 1400 }}>
      {/* ambient glow */}
      <div className="orb inset-[15%] bg-electric/25" />
      {/* orbiting rings */}
      <div
        className="ring3d inset-0"
        style={{ ["--tilt" as string]: "72deg", animation: "orbit-tilt 26s linear infinite", transformStyle: "preserve-3d" }}
      />
      <div
        className="ring3d inset-[9%]"
        style={{
          ["--tilt" as string]: "62deg",
          ["--tilty" as string]: "18deg",
          animation: "orbit-tilt-rev 20s linear infinite",
          borderColor: "rgba(130,180,255,0.35)",
        }}
      />
      <div
        className="ring3d inset-[20%]"
        style={{
          ["--tilt" as string]: "78deg",
          ["--tilty" as string]: "-24deg",
          animation: "orbit-tilt 16s linear infinite",
        }}
      />
      {/* glass sphere */}
      <div
        className="absolute inset-[30%] rounded-full animate-float"
        style={{
          background:
            "radial-gradient(circle at 30% 28%, rgba(255,255,255,0.5) 0%, rgba(160,200,255,0.18) 22%, rgba(40,70,140,0.22) 50%, rgba(5,6,10,0.92) 78%)",
          boxShadow:
            "inset 0 0 60px rgba(140,185,255,0.25), inset 0 2px 0 rgba(255,255,255,0.35), 0 0 90px -10px rgba(91,157,255,0.5)",
          border: "1px solid rgba(220,232,255,0.25)",
        }}
      />
      {/* floating glass shards */}
      <div
        className="glass animate-float absolute left-[6%] top-[22%] h-16 w-16 rounded-2xl"
        style={{ animationDelay: "-2s", rotate: "-14deg" }}
      />
      <div
        className="glass animate-float absolute bottom-[18%] right-[8%] h-20 w-20 rounded-3xl"
        style={{ animationDelay: "-4s", rotate: "18deg" }}
      />
      <div
        className="glass animate-float absolute right-[22%] top-[8%] h-10 w-10 rounded-xl"
        style={{ animationDelay: "-1s", rotate: "30deg" }}
      />
    </div>
  );
}
