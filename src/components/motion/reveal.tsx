"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

import { easeInOut } from "@/lib/motion";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

/** Uncovers a photograph once, bottom to top, the first time it scrolls into view. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reduceMotion = useReducedMotion();

  const variants: Variants = {
    hidden: { clipPath: "inset(100% 0% 0% 0%)", opacity: 0 },
    shown: {
      clipPath: "inset(0% 0% 0% 0%)",
      opacity: 1,
      transition: reduceMotion
        ? { clipPath: { duration: 0 }, opacity: { duration: 0.3 } }
        : { clipPath: { duration: 0.9, ease: easeInOut, delay }, opacity: { duration: 0.2, delay } },
    },
  };

  /* The observer sits on an unclipped wrapper: a fully clipped element never reports as visible. */
  return (
    <motion.div initial="hidden" whileInView="shown" viewport={{ once: true, margin: "0px 0px -15% 0px" }}>
      <motion.div variants={variants} className={className}>
        {children}
      </motion.div>
    </motion.div>
  );
}
