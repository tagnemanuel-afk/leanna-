"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { RotateCcw } from "lucide-react";
import { birthday } from "@/config/birthday";
import { useBook } from "@/components/book/BookProvider";
import { throwConfetti } from "@/components/ui/confetti";
import { FloatingHearts } from "@/components/ui/FloatingHearts";
import { Gift } from "@/components/ui/Gift";
import { Page } from "@/components/ui/Page";
import { PhotoImage } from "@/components/ui/PhotoImage";
import { Reveal } from "@/components/ui/Reveal";

export function Finale() {
  const { finale, myName } = birthday;
  const { replay } = useBook();
  const reduced = useReducedMotion();
  const frame = useRef<HTMLDivElement>(null);
    const [unwrapped, setUnwrapped] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const [slide, setSlide] = useState(0);
  const count = finale.photos.length;

  useEffect(() => {
    if (!unwrapped || reduced || count < 2) return;
    const timer = window.setInterval(() => setSlide((s) => (s + 1) % count), 3600);
    return () => clearInterval(timer);
  }, [unwrapped, reduced, count]);

  useEffect(() => {
    if (!unwrapped) return;
    throwConfetti(200, 0.5, 0.45);
    // The page changed under her finger: bring the top of it back into view.
    document.getElementById("finale")?.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
    title.current?.focus({ preventScroll: true });
  }, [unwrapped, reduced]);

  if (!unwrapped) {
    return (
      <Page id="finale" className="cloth text-ivory">
        <FloatingHearts stars className="-z-10 text-blush/50" />
        <Reveal className="text-center">
          <h2 className="page-title">{finale.giftTitle}</h2>
          <div className="mt-6">
            <Gift onOpen={() => setUnwrapped(true)} />
          </div>
        </Reveal>
      </Page>
    );
  }

  return (
    <Page id="finale" className="cloth text-ivory">
      <FloatingHearts stars className="-z-10 text-blush/50" />

      <div className="mx-auto grid max-w-5xl items-center gap-12 lg:min-h-[70svh] lg:grid-cols-[0.8fr_1fr] lg:gap-20">
        <motion.div
          ref={frame}
          className="mx-auto w-[min(76%,22rem)] lg:w-full"
          initial={{ opacity: 0, scale: 0.86 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.4, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <div className="bg-[linear-gradient(135deg,#f3d9a2,#c99a50_35%,#f6e2b6_52%,#b98840_78%,#ecc98a)] p-3 shadow-[0_24px_60px_rgb(60_10_25/0.45)]">
            <div className="bg-ivory p-5 shadow-[inset_0_2px_8px_rgb(74_51_43/0.35)] sm:p-7">
              <div className="relative aspect-[4/5] overflow-hidden">
                {finale.photos.map((photo, i) => (
                  <motion.div
                    key={i}
                    className="absolute inset-0"
                    initial={false}
                    animate={{ opacity: i === slide ? 1 : 0, scale: i === slide ? 1.07 : 1 }}
                    transition={{ opacity: { duration: 1.3 }, scale: { duration: 5, ease: "linear" } }}
                    aria-hidden={i !== slide}
                  >
                    <PhotoImage photo={photo} sizes="(min-width: 1024px) 360px, 70vw" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <div className="text-center lg:text-left">
          <Reveal delay={0.2}>
            <h2 ref={title} tabIndex={-1} className="page-title outline-none">{finale.title}</h2>
          </Reveal>
          <Reveal delay={0.35}>
            <p className="mt-5 text-lg lg:text-xl">{finale.subtitle}</p>
          </Reveal>
          <Reveal delay={0.5}>
            <p className="mt-8 font-hand text-[2.1rem] leading-[1.05] sm:text-[2.6rem]">
              {finale.message}
              <span className="mt-2 block text-blush">{myName}</span>
            </p>
          </Reveal>
          <Reveal delay={0.65}>
            <button className="cta cta-light mt-9" onClick={replay}>
              <RotateCcw size={19} aria-hidden />
              {finale.button}
            </button>
          </Reveal>
        </div>
      </div>
    </Page>
  );
}
