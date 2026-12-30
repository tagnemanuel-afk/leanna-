"use client";

import { motion } from "motion/react";

/** Words soak into the paper one after another. Adapted from Aceternity UI's Text Generate Effect,
 *  without its blur: on a long letter that made phones stutter. */
export function InkText({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <motion.span
      initial="dry"
      whileInView="wet"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ delayChildren: delay, staggerChildren: 0.045 }}
    >
      {text.split(" ").map((word, i) => (
        <motion.span
          key={i}
          variants={{ dry: { opacity: 0 }, wet: { opacity: 1 } }}
          transition={{ duration: 0.55 }}
        >
          {word}{" "}
        </motion.span>
      ))}
    </motion.span>
  );
}
