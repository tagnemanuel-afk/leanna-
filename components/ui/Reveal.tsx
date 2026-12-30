"use client";

import { motion } from "motion/react";

/** Lands softly on the page the first time it scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  rotate = 0,
  y = 34,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  rotate?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      style={{ willChange: "transform" }}
      initial={{ opacity: 0, y, rotate: rotate * 2.6 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ type: "spring", stiffness: 90, damping: 15, delay }}
    >
      {children}
    </motion.div>
  );
}
