"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { birthday } from "@/config/birthday";
import { Flower, Star } from "@/components/ui/Doodles";
import { Marked } from "@/components/ui/Highlighter";
import { Page } from "@/components/ui/Page";
import { Reveal } from "@/components/ui/Reveal";

const STEP = 0.85; // seconds between wishes
const X = [8, 26, 12, 34, 18, 40]; // where each star sits, in % of the width
const SPECKS = Array.from({ length: 46 }, (_, i) => ({
  left: (i * 61.8) % 100,
  top: (i * 37.3 + (i % 5) * 4) % 96,
  size: 1.5 + (i % 3),
  delay: -(i % 7) * 0.6,
}));
const FLOWERS = [
  { petal: "#e58a9b", centre: "#a8425c", petals: 7 },
  { petal: "#efc062", centre: "#6b4636", petals: 14, slim: true },
  { petal: "#c9b9ea", centre: "#fff0bf", petals: 5 },
];

export function Wishes() {
  const { title, items, flowers, flowersIntro, flowersTitle } = birthday.wishes;
  const [picked, setPicked] = useState<number | null>(null);
  const [seen, setSeen] = useState<number[]>([]);
  const points = items.map((_, i) => `${X[i % X.length]},${i * 100 + 50}`).join(" L");

  return (
    <Page id="wishes" className="night">
      <div className="absolute inset-0 -z-10" aria-hidden>
        {SPECKS.map((s, i) => (
          <span
            key={i}
            className="speck"
            style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, animationDelay: `${s.delay}s` }}
          />
        ))}
        <span className="shooting" />
      </div>

      <Reveal>
        <h2 className="page-title mx-auto max-w-3xl text-center">
          <Marked text={title} pen="underline" color="#e8b867" />
        </h2>
      </Reveal>

      <motion.ol
        className="relative mx-auto mt-14 max-w-2xl"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.3 }}
      >
        <svg
          className="absolute inset-0 -z-10 h-full w-full"
          viewBox={`0 0 100 ${items.length * 100}`}
          preserveAspectRatio="none"
          fill="none"
          aria-hidden
        >
          <motion.path
            d={`M${points}`}
            stroke="#e8b867"
            strokeOpacity="0.6"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            variants={{
              hidden: { pathLength: 0 },
              shown: { pathLength: 1, transition: { duration: STEP * (items.length - 1), delay: 0.3, ease: "linear" } },
            }}
          />
        </svg>
        {items.map((wish, i) => (
          <motion.li
            key={wish}
            className="relative flex h-[5.25rem] items-center"
            style={{ paddingLeft: `${X[i % X.length]}%` }}
            variants={{
              hidden: { opacity: 0, scale: 0.7 },
              shown: { opacity: 1, scale: 1, transition: { delay: 0.3 + i * STEP, type: "spring", stiffness: 130, damping: 10 } },
            }}
          >
            <Star className="-ml-5 w-10 shrink-0 text-honey drop-shadow-[0_0_10px_#e8b867]" />
            <span className="ml-3 font-hand text-[1.7rem] leading-none sm:text-4xl">{wish}</span>
          </motion.li>
        ))}
      </motion.ol>

      {flowers.length > 0 && (
        <div className="mx-auto mt-24 max-w-2xl text-center">
          <Reveal>
            <h3 className="text-3xl sm:text-4xl">{flowersTitle}</h3>
            <p className="mt-3 text-ivory/85">{flowersIntro}</p>
          </Reveal>
          <div className="mt-8 flex justify-center gap-2 sm:gap-8">
            {flowers.map((flower, i) => (
              <button
                key={flower.name}
                className="group flex w-1/3 max-w-36 flex-col items-center"
                aria-pressed={picked === i}
                onClick={() => {
                  setPicked(i);
                  setSeen((s) => (s.includes(i) ? s : [...s, i]));
                }}
              >
                <motion.span
                  className="block w-full transition-[filter] duration-500"
                  style={{ filter: seen.includes(i) ? "drop-shadow(0 0 16px rgb(255 243 214 / .55))" : "none" }}
                  animate={{ rotate: picked === i ? 60 : 0, scale: seen.includes(i) ? 1 : 0.78 }}
                  transition={{ type: "spring", stiffness: 90, damping: 11 }}
                >
                  <Flower className="w-full" {...FLOWERS[i % FLOWERS.length]} />
                </motion.span>
                <span className="-mt-2 h-12 w-1 rounded bg-[#9fb59a]" aria-hidden />
                <span className={`mt-2 font-hand text-2xl ${picked === i ? "text-honey" : ""}`}>{flower.name}</span>
              </button>
            ))}
          </div>
          <div className="mt-6 min-h-44" aria-live="polite">
            <AnimatePresence mode="wait">
              {picked !== null && (
                <motion.p
                  key={picked}
                  className="paper mx-auto max-w-lg px-7 py-6 font-serif text-xl leading-snug text-cocoa shadow-lift sm:text-2xl"
                  initial={{ opacity: 0, y: -24, rotate: -4 }}
                  animate={{ opacity: 1, y: 0, rotate: -1 }}
                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                >
                  {flowers[picked].wish}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </Page>
  );
}
