"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section";
};

export function Reveal({ children, delay = 0, y = 32, className, as = "div" }: Props) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  );
}

/** Word-by-word staggered heading reveal. */
export function SplitWords({
  text,
  className,
  delay = 0,
  highlight = [],
  highlightClass = "",
  immediate = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  highlight?: string[];
  highlightClass?: string;
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const trigger = immediate
    ? { animate: "visible" }
    : { whileInView: "visible", viewport: { once: true, margin: "-60px" } };
  return (
    <motion.span
      className={className}
      initial={reduce ? "visible" : "hidden"}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08, delayChildren: delay } } }}
      {...trigger}
      aria-label={text}
    >
      {words.map((w, i) => {
        const hl = highlight.includes(w.replace(/[.,]/g, ""));
        return (
          <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.14em] align-bottom">
            <motion.span
              className={`inline-block ${hl ? highlightClass : ""}`}
              variants={{
                hidden: { y: "110%", opacity: 0 },
                visible: { y: "0%", opacity: 1, transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] } },
              }}
            >
              {w}
              {i < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        );
      })}
    </motion.span>
  );
}
