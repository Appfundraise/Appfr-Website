"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import Link from "next/link";
import { useRef, type CSSProperties, type MouseEvent, type ReactNode } from "react";

const MotionLink = motion.create(Link);

function setSpot(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

/** Frosted glass surface with a mouse-following light and animated border highlight. */
export function Glass({
  children,
  className = "",
  strong = false,
  style,
}: {
  children: ReactNode;
  className?: string;
  strong?: boolean;
  style?: CSSProperties;
}) {
  return (
    <div onMouseMove={setSpot} style={style} className={`glass ${strong ? "glass-strong" : ""} ${className}`}>
      {children}
    </div>
  );
}

/** Glass card with smooth 3D tilt and an animated light reflection. */
export function TiltCard({
  children,
  className = "",
  max = 9,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const glare = useMotionTemplate`radial-gradient(380px circle at ${gx}% ${gy}%, rgba(255,255,255,0.16), transparent 55%)`;
  const glareOpacity = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });

  function onMove(e: MouseEvent<HTMLDivElement>) {
    setSpot(e);
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 2 * max);
    rx.set(-(py - 0.5) * 2 * max);
    gx.set(px * 100);
    gy.set(py * 100);
    glareOpacity.set(1);
  }
  function onLeave() {
    rx.set(0);
    ry.set(0);
    glareOpacity.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000, transformStyle: "preserve-3d" }}
      whileHover={reduce ? undefined : { y: -8, scale: 1.015 }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
      className={`glass group ${className}`}
    >
      {children}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{ background: glare, opacity: glareOpacity }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
      >
        <span className="absolute -left-1/2 top-0 h-full w-1/3 -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-all duration-1000 ease-out group-hover:left-[150%] group-hover:opacity-100" />
      </span>
    </motion.div>
  );
}

/** Polished glass button with magnetic pull. Renders a link or a button. */
export function MagneticButton({
  children,
  href,
  onClick,
  type,
  disabled,
  variant = "glass",
  size = "md",
  className = "",
  ariaLabel,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  variant?: "glass" | "glow";
  size?: "sm" | "md";
  className?: string;
  ariaLabel?: string;
}) {
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });

  const cls = `btn-glass ${variant === "glow" ? "btn-glow" : ""} ${size === "sm" ? "btn-sm" : ""} ${
    disabled ? "pointer-events-none opacity-60" : ""
  } ${className}`;

  function move(e: MouseEvent<HTMLElement>) {
    setSpot(e);
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.28);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.4);
  }
  function leave() {
    x.set(0);
    y.set(0);
  }

  const common = { onMouseMove: move, onMouseLeave: leave, className: cls, style: { x, y } };

  if (href && href.startsWith("#")) {
    return (
      <motion.a
        href={href}
        aria-label={ariaLabel}
        whileTap={{ scale: 0.97 }}
        onClick={(e) => {
          const el = document.getElementById(href.slice(1));
          if (el) {
            e.preventDefault();
            el.scrollIntoView({ behavior: "smooth", block: "start" });
            history.replaceState(null, "", href);
          }
        }}
        {...common}
      >
        {children}
      </motion.a>
    );
  }
  if (href) {
    return (
      <MotionLink href={href} aria-label={ariaLabel} whileTap={{ scale: 0.97 }} {...common}>
        {children}
      </MotionLink>
    );
  }
  return (
    <motion.button
      type={type ?? "button"}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      whileTap={{ scale: 0.97 }}
      {...common}
    >
      {children}
    </motion.button>
  );
}
