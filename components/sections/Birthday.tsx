"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { birthday } from "@/config/birthday";
import { Page } from "@/components/ui/Page";
import { Reveal } from "@/components/ui/Reveal";
import { Underline } from "@/components/ui/Doodles";
import { throwConfetti } from "@/components/ui/confetti";
import { Marked } from "@/components/ui/Highlighter";
import { Cake } from "@/components/ui/Cake";

/** Each letter looks clipped from a different magazine. */
const CLIPPINGS = [
  "bg-blush -rotate-3 font-serif",
  "bg-ivory rotate-2 font-sans font-extrabold",
  "bg-lavender -rotate-1 font-serif italic",
  "bg-cocoa text-ivory rotate-3 font-serif",
  "bg-honey/70 -rotate-2 font-sans font-extrabold",
  "bg-beige rotate-1 font-serif",
  "bg-rose text-ivory -rotate-2 font-sans font-bold",
];

const BALLOONS = [
  { color: "#e79aa8", place: "left-[4%] top-20 w-14 lg:left-[7%] lg:top-28 lg:w-24", delay: "0s" },
  { color: "#c4b6df", place: "right-[3%] top-16 w-16 lg:right-[5%] lg:top-24 lg:w-28", delay: "-2s" },
  { color: "#ecc27a", place: "hidden lg:block right-[4%] top-[23rem] w-16", delay: "-3.5s" },
];

export function Birthday() {
  const { celebration, herName } = birthday;
  let n = 0;

  return (
    <Page id="birthday">
      {BALLOONS.map((b) => (
        <Balloon key={b.color} {...b} />
      ))}

      <motion.div
        className="relative mx-auto mt-24 max-w-4xl text-center lg:mt-4"
        onViewportEnter={() => throwConfetti(150, 0.5, 0.35)}
        viewport={{ once: true, amount: 0.5 }}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 mx-auto aspect-square w-[min(90%,34rem)] -translate-y-1/2 bg-[radial-gradient(circle,rgb(242_196_203/0.75),transparent_66%)]"
          aria-hidden
        />
        <h2>
          <span className="sr-only">
            {celebration.greeting} {herName.toUpperCase()}!
          </span>
          <span className="flex flex-wrap justify-center gap-x-6 gap-y-2" aria-hidden>
            {celebration.greeting.split(" ").map((word) => (
              <span key={word} className="flex">
                {[...word].map((letter, i) => (
                  <motion.span
                    key={i}
                    className="inline-block"
                    initial={{ opacity: 0, y: -50, rotate: 24 }}
                    whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 160, damping: 12, delay: 0.1 + n * 0.05 }}
                  >
                    <span className={`cutout ${CLIPPINGS[n++ % CLIPPINGS.length]}`}>{letter}</span>
                  </motion.span>
                ))}
              </span>
            ))}
          </span>
          <motion.span
            className="mt-4 block text-[clamp(4rem,19vw,10.5rem)] leading-[0.95] text-rose"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 90, damping: 11, delay: 0.75 }}
            aria-hidden
          >
            {herName}!
          </motion.span>
        </h2>
        <Underline className="mx-auto h-4 w-3/5 text-honey" />
      </motion.div>

      <div className="mx-auto mt-14 grid max-w-5xl items-center gap-14 lg:mt-20 lg:grid-cols-2">
        <div className="space-y-5 text-lg lg:text-xl">
          {celebration.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.12}>
              <p className={i === 0 ? "font-serif text-2xl leading-snug lg:text-[1.75rem]" : "text-umber"}>
                <Marked text={p} color={i === 0 ? "#f2c4cb" : "#f4dfb4"} />
              </p>
            </Reveal>
          ))}
        </div>
        <Cake />
      </div>
    </Page>
  );
}

function Balloon({ color, place, delay }: { color: string; place: string; delay: string }) {
  const [popped, setPopped] = useState(false);

  const pop = (e: React.MouseEvent<HTMLButtonElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    throwConfetti(26, (box.left + box.width / 2) / innerWidth, (box.top + box.height / 3) / innerHeight);
    setPopped(true);
    window.setTimeout(() => setPopped(false), 3500); // a new one floats up
  };

  return (
    <div className={`absolute z-10 ${place}`}>
      <AnimatePresence>
        {!popped && (
          <motion.div
            initial={{ opacity: 0, y: 260 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 2.2, ease: "easeOut" } }}
            exit={{ opacity: 0, scale: 1.3, transition: { duration: 0.12 } }}
          >
            <button className="balloon block w-full" style={{ animationDelay: delay }} aria-label="Pop the balloon" onClick={pop}>
              <svg viewBox="0 0 80 170" className="w-full" aria-hidden>
                <path d="M40 98c-6 20 8 28 0 70" fill="none" stroke="#72564a" strokeWidth="1.5" />
                <path d="M40 4c22 0 35 17 35 40 0 25-20 46-35 50C25 90 5 69 5 44 5 21 18 4 40 4z" fill={color} />
                <path d="M34 101l6-8 6 8z" fill={color} />
                <path d="M20 40c0-12 6-20 14-23" fill="none" stroke="#fffbf4" strokeWidth="5" strokeLinecap="round" opacity=".7" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
