"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "motion/react";
import { chapters, type ChapterId } from "@/config/birthday";

type Book = {
  opened: boolean;
  open: () => void;
  /** Index of the chapter on screen. */
  current: number;
  /** Go to a chapter with a page-turn. */
  turnTo: (id: ChapterId) => void;
  /** Roll all the way back to the cover. */
  replay: () => void;
  /** Goes up at each replay, so every surprise is wrapped again. */
  reading: number;
  /** True while a video plays, so the music can pause. */
  videoOn: boolean;
  setVideoOn: (on: boolean) => void;
};

const BookContext = createContext<Book | null>(null);

export function useBook() {
  const book = useContext(BookContext);
  if (!book) throw new Error("useBook must be used inside <BookProvider>");
  return book;
}

const COVERED_MS = 380;

export function BookProvider({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  const [opened, setOpened] = useState(false);
  const [current, setCurrent] = useState(0);
  const [reading, setReading] = useState(1);
  const [videoOn, setVideoOn] = useState(false);
  const [turning, setTurning] = useState<null | 1 | -1>(null);
  const currentRef = useRef(0);
  const busy = useRef(false);

  const open = useCallback(() => setOpened(true), []);

  // The book always starts on its cover.
  useEffect(() => {
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  // No scrolling past a closed cover.
  useEffect(() => {
    document.documentElement.style.overflow = opened ? "" : "hidden";
  }, [opened]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const middle = window.innerHeight / 2;
      let index = 0;
      chapters.forEach((c, i) => {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top <= middle) index = i;
      });
      currentRef.current = index;
      setCurrent(index);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const turnTo = useCallback(
    (id: ChapterId) => {
      const jump = () => {
        const el = document.getElementById(id);
        el?.scrollIntoView({ behavior: "instant", block: "start" });
        // Move focus with the page so keyboard and screen-reader users follow along.
        el?.focus({ preventScroll: true });
      };
      if (busy.current) return;
      if (reduced) return jump();
      busy.current = true;
      const target = chapters.findIndex((c) => c.id === id);
      setTurning(target >= currentRef.current ? 1 : -1);
      window.setTimeout(() => {
        jump();
        setTurning(null);
        busy.current = false;
      }, COVERED_MS);
    },
    [reduced],
  );

  const replay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
    // Once back at the start, close the book so it can be opened again.
    const started = Date.now();
    const timer = window.setInterval(() => {
      const arrived = window.scrollY < 4;
      if (arrived) {
        setOpened(false);
        setReading((r) => r + 1);
        document.getElementById("cover")?.focus({ preventScroll: true });
      }
      if (arrived || Date.now() - started > 5000) clearInterval(timer);
    }, 120);
  }, [reduced]);

  // Swipe sideways to turn a page, like a real book.
  useEffect(() => {
    if (!opened) return;
    let x = 0;
    let y = 0;
    let tracking = false;
    const start = (e: TouchEvent) => {
      const t = e.touches[0];
      const edge = t.clientX < 28 || t.clientX > window.innerWidth - 28; // leave browser gestures alone
      tracking = e.touches.length === 1 && !edge && !document.querySelector("dialog[open]") &&
        !(e.target as Element).closest?.("[data-no-swipe]"); // things that are dragged themselves
      x = t.clientX;
      y = t.clientY;
    };
    const end = (e: TouchEvent) => {
      if (!tracking) return;
      tracking = false;
      const t = e.changedTouches[0];
      const dx = t.clientX - x;
      if (Math.abs(dx) < 80 || Math.abs(t.clientY - y) > 45) return;
      const next = chapters[currentRef.current + (dx < 0 ? 1 : -1)];
      if (next) turnTo(next.id);
    };
    window.addEventListener("touchstart", start, { passive: true });
    window.addEventListener("touchend", end, { passive: true });
    return () => {
      window.removeEventListener("touchstart", start);
      window.removeEventListener("touchend", end);
    };
  }, [opened, turnTo]);

  const value = useMemo(
    () => ({ opened, open, current, turnTo, replay, reading, videoOn, setVideoOn }),
    [opened, open, current, turnTo, replay, reading, videoOn],
  );

  return (
    <BookContext.Provider value={value}>
      <MotionConfig reducedMotion="user">
        {children}
        <AnimatePresence custom={turning}>
          {turning && <TurningSheet key="sheet" direction={turning} />}
        </AnimatePresence>
      </MotionConfig>
    </BookContext.Provider>
  );
}

/** A blank sheet sweeps over the screen, then folds away along the spine. */
function TurningSheet({ direction }: { direction: 1 | -1 }) {
  const side = direction === 1 ? "100%" : "-100%";
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden [perspective:1800px]" aria-hidden>
      <motion.div
        className="paper absolute inset-0 shadow-[0_0_60px_rgb(74_51_43/0.35)]"
        style={{ transformOrigin: direction === 1 ? "left center" : "right center" }}
        initial={{ x: side, rotateY: direction * 25 }}
        animate={{ x: 0, rotateY: 0, transition: { duration: 0.34, ease: [0.3, 0, 0.3, 1] } }}
        exit={{ rotateY: direction * -96, transition: { duration: 0.6, ease: [0.5, 0, 0.3, 1] } }}
      />
    </div>
  );
}
