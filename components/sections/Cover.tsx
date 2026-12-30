"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { birthday } from "@/config/birthday";
import { useBook } from "@/components/book/BookProvider";
import { FloatingHearts } from "@/components/ui/FloatingHearts";
import { Flower, Heart, Star, Tape } from "@/components/ui/Doodles";
import { Polaroid } from "@/components/ui/Polaroid";

const EASE = [0.6, 0.05, 0.2, 1] as const;

export function Cover() {
  const { opened, open, turnTo } = useBook();
  const reduced = useReducedMotion();
  const { cover, herName, myName, dateLabel } = birthday;

  // After the book opens, leave a moment to read the first page, then turn it.
  // Any scroll or tap means she is already on her way.
  useEffect(() => {
    if (!opened || reduced) return;
    const timer = window.setTimeout(() => turnTo("birthday"), 4600);
    const cancel = () => clearTimeout(timer);
    const events = ["wheel", "touchmove", "keydown", "pointerdown"] as const;
    events.forEach((e) => window.addEventListener(e, cancel, { passive: true }));
    return () => {
      cancel();
      events.forEach((e) => window.removeEventListener(e, cancel));
    };
  }, [opened, reduced, turnTo]);

  return (
    <section
      id="cover"
      tabIndex={-1}
      aria-label="Cover"
      className="desk relative isolate flex min-h-svh flex-col items-center justify-center gap-[clamp(1.5rem,4svh,2.75rem)] overflow-hidden px-4 pb-24 pt-6"
    >
      <FloatingHearts stars className="-z-10 text-rose/45" />

      <motion.div
        className="[--shift:0%] lg:[--shift:50%]"
        initial={{ opacity: 0, y: 40, rotate: -3 }}
        animate={{ opacity: 1, y: 0, rotate: opened ? 0 : -1.5 }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <div
          className="book transition-transform duration-[1500ms] ease-[cubic-bezier(.6,.05,.2,1)]"
          style={{ transform: opened ? "translateX(var(--shift))" : "none" }}
        >
          {/* First page, waiting under the cover */}
          <div className="book-block paper" inert={!opened}>
            <div className="flex h-full flex-col items-center justify-center gap-[5cqw] px-[11cqw] text-center">
              <Flower className="hidden w-[19cqw] lg:block" />
              {/* Small screens never see the inside of the cover, so her name goes here. */}
              <p className="text-[4.8cqw] text-umber lg:hidden">
                {cover.belongsTo}
                <span className="block font-hand text-[22cqw] leading-none text-rose">{herName}</span>
              </p>
              <p className="font-serif text-[7cqw] leading-tight">{cover.inscription}</p>
              <p className="font-hand text-[8cqw] leading-none text-rose">{myName}</p>
              <button className="link-button inline-flex items-center gap-2" onClick={() => turnTo("birthday")}>
                {cover.continueButton} <ArrowRight size={18} aria-hidden />
              </button>
            </div>
          </div>

          {/* The cover swings on its spine */}
          <motion.div
            className="absolute inset-0 [transform-style:preserve-3d]"
            style={{ transformOrigin: "left center" }}
            initial={false}
            animate={{ rotateY: opened ? -180 : 0 }}
            transition={{ duration: reduced ? 0 : 1.5, ease: EASE }}
          >
            <div className="book-face cloth" inert={opened}>
              <span className="spine" />
              <span className="stitch" />
              <Star className="absolute left-[14cqw] top-[9cqw] w-[7cqw] text-honey" />
              <Star className="absolute left-[20cqw] top-[19cqw] w-[4cqw] text-ivory/80" />
              <Heart className="absolute right-[8cqw] top-[52cqw] w-[6cqw] rotate-12 text-blush" />
              <Flower className="absolute left-[11cqw] top-[41cqw] w-[17cqw] -rotate-12" petal="#d5cbe8" />

              <div className="absolute left-[34cqw] top-[7.5cqw] w-[45cqw] rotate-[4deg]">
                <Polaroid photo={cover.photo} sizes="220px" eager tape="lavender" captionClass="text-[6cqw] min-h-[2em]!" />
              </div>

              <div className="paper absolute right-[7cqw] bottom-[7cqw] left-[13cqw] -rotate-[1.5deg] px-[2cqw] py-[4cqw] text-center shadow-paper">
                <Tape tone="beige" className="-top-3 left-[4cqw] -rotate-6" />
                <h1 className="text-[7.9cqw]">{cover.title}</h1>
                <p className="mx-auto mt-[2cqw] max-w-[62cqw] text-[4.3cqw] leading-snug text-umber">{cover.subtitle}</p>
                <p className="mt-[1.5cqw] font-hand text-[7cqw] leading-none text-rose">{dateLabel}</p>
              </div>
            </div>

            {/* Inside of the cover */}
            <div className="book-face book-face-back grid-paper" aria-hidden={!opened}>
              <div className="hidden h-full flex-col items-center justify-center gap-[2cqw] text-center lg:flex">
                <p className="text-[5cqw] text-umber">{cover.belongsTo}</p>
                <p className="font-hand text-[24cqw] leading-none text-rose">{herName}</p>
                <Heart className="w-[8cqw] text-blush" />
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <div className="grid min-h-14 place-items-center">
        <AnimatePresence>
          {!opened && (
            <motion.button
              className="cta sm:text-lg"
              onClick={open}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.6 } }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            >
              {cover.button}
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
