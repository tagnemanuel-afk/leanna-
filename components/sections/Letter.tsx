"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { birthday } from "@/config/birthday";
import { FloatingHearts } from "@/components/ui/FloatingHearts";
import { Heart } from "@/components/ui/Doodles";
import { InkText } from "@/components/ui/InkText";
import { Page } from "@/components/ui/Page";
import { Reveal } from "@/components/ui/Reveal";

type Phase = "closed" | "opening" | "reading";

export function Letter() {
  const { letter, herName, myName } = birthday;
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("closed");
  const paper = useRef<HTMLElement>(null);

  useEffect(() => {
    if (phase !== "opening") return;
    const timer = window.setTimeout(() => setPhase("reading"), reduced ? 0 : 1900);
    return () => clearTimeout(timer);
  }, [phase, reduced]);

  return (
    <Page id="letter" className="bg-[#f3e3e4]!">
      <FloatingHearts className="-z-10 text-rose/25" />
      <Reveal>
        <h2 className="page-title text-center">{letter.title}</h2>
      </Reveal>

      <AnimatePresence mode="wait" initial={false}>
        {phase !== "reading" ? (
          <motion.div
            key="envelope"
            className="mt-32 flex flex-col items-center gap-12 sm:mt-48"
            exit={{ opacity: 0, y: 60, transition: { duration: 0.35 } }}
          >
            <Reveal className="flex w-full justify-center">
              <div className="envelope">
                <div className="envelope-back" />
                <motion.div
                  className="letter-paper absolute inset-x-[6%] bottom-[5%] top-[6%] z-[2] grid place-items-start justify-center pt-5 shadow-paper"
                  initial={false}
                  animate={{ y: phase === "opening" ? "-62%" : "0%" }}
                  transition={{ duration: 1, delay: phase === "opening" ? 0.65 : 0, ease: [0.3, 0, 0.2, 1] }}
                  aria-hidden
                >
                  <span className="font-hand text-3xl">{letter.greeting}</span>
                </motion.div>
                <div className="envelope-front" />
                <motion.div
                  className="envelope-flap"
                  initial={false}
                  animate={{ rotateX: phase === "opening" ? 180 : 0, zIndex: phase === "opening" ? 1 : 4 }}
                  transition={{ duration: 0.65, ease: "easeInOut", zIndex: { delay: 0.35, duration: 0 } }}
                />
                <motion.span
                  className="absolute left-1/2 top-[56%] z-[5] grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-rose text-blush shadow-paper"
                  initial={false}
                  animate={{ opacity: phase === "opening" ? 0 : 1, scale: phase === "opening" ? 1.5 : 1 }}
                  transition={{ duration: 0.25 }}
                  aria-hidden
                >
                  <Heart className="w-8" />
                </motion.span>
                <span className="absolute bottom-[7%] left-0 right-0 z-[5] text-center font-hand text-3xl leading-none text-[#7a2a40]" aria-hidden>
                  {herName}
                </span>
              </div>
            </Reveal>
            <button className="cta sm:text-lg" onClick={() => setPhase("opening")} disabled={phase === "opening"}>
              {letter.button}
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="letter"
            className="mt-10 flex flex-col items-center"
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40, transition: { duration: 0.25 } }}
            transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
            onAnimationStart={() => paper.current?.focus({ preventScroll: true })}
          >
            <article
              ref={paper}
              tabIndex={-1}
              className="letter-paper w-full max-w-2xl px-6 pb-10 pt-[2.15rem] font-hand text-[1.6rem] leading-[2.15rem] shadow-lift outline-none sm:-rotate-[0.6deg] sm:px-14 sm:text-[1.85rem]"
            >
              {[letter.greeting, ...letter.paragraphs].map((text, i) => (
                <p key={i} className="mb-[2.15rem]">
                  <InkText text={text} delay={i < 3 ? 0.4 + i * 0.8 : 0.1} />
                </p>
              ))}
              <Line>
                {letter.closing}
                <br />
                {letter.signature}
              </Line>
              <Line last>
                <span className="block text-right text-[2.6rem] text-rose">{myName}</span>
              </Line>
            </article>
            <button className="link-button mt-6" onClick={() => setPhase("closed")}>
              {letter.closeButton}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </Page>
  );
}

function Line({ last, children }: { last?: boolean; children: React.ReactNode }) {
  return (
    <motion.p
      className={last ? "" : "mb-[2.15rem]"}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1.1, delay: 0.4 + (last ? 0.6 : 0) }}
    >
      {children}
    </motion.p>
  );
}
