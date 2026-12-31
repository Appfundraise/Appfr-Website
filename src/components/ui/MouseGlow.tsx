"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/** Soft ambient light that follows the cursor (fine pointers only). */
export function MouseGlow() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const x = useSpring(useMotionValue(-500), { stiffness: 60, damping: 18 });
  const y = useSpring(useMotionValue(-500), { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    const move = (e: PointerEvent) => {
      x.set(e.clientX - 260);
      y.set(e.clientY - 260);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, x, y]);

  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[1] h-[520px] w-[520px] rounded-full mix-blend-screen"
      style={{
        x,
        y,
        background: "radial-gradient(circle, rgba(91,157,255,0.10) 0%, rgba(91,157,255,0.04) 40%, transparent 70%)",
      }}
    />
  );
}
