"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BookOpen, ChevronLeft, ChevronRight, X } from "lucide-react";
import { chapters } from "@/config/birthday";
import { useBook } from "./BookProvider";

export function BookNav() {
  const { opened, current, turnTo } = useBook();
  const [menu, setMenu] = useState(false);
  const box = useRef<HTMLElement>(null);
  const previous = chapters[current - 1];
  const next = chapters[current + 1];

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    const onDown = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setMenu(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [menu]);

  if (!opened) return null;

  return (
    <motion.nav
      ref={box}
      aria-label="Pages"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 z-40"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.4 }}
    >
      <AnimatePresence>
        {menu && (
          <motion.ol
            id="contents"
            className="paper absolute bottom-[calc(100%+0.75rem)] left-0 w-60 origin-bottom-left rounded-md p-3 shadow-lift"
            initial={{ opacity: 0, rotate: -4, y: 12 }}
            animate={{ opacity: 1, rotate: -1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22 }}
          >
            {chapters.map((c, i) => (
              <li key={c.id}>
                <button
                  className={`flex min-h-11 w-full items-baseline gap-2 rounded px-3 py-2 text-left font-hand text-2xl leading-none hover:bg-blush/40 ${i === current ? "text-rose" : ""}`}
                  aria-current={i === current ? "page" : undefined}
                  onClick={() => {
                    setMenu(false);
                    turnTo(c.id);
                  }}
                >
                  {c.label}
                  <span className="min-w-4 flex-1 border-b-2 border-dotted border-cocoa/30" aria-hidden />
                  <span>{i + 1}</span>
                </button>
              </li>
            ))}
          </motion.ol>
        )}
      </AnimatePresence>

      <div className="flex items-center rounded-full bg-ivory p-1 shadow-lift">
        <button className="bar-button" disabled={!previous} aria-label="Previous page" onClick={() => previous && turnTo(previous.id)}>
          <ChevronLeft size={22} />
        </button>
        <button
          className="flex h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold tabular-nums hover:bg-blush/40"
          aria-expanded={menu}
          aria-controls="contents"
          aria-label={`Contents, page ${current + 1} of ${chapters.length}`}
          onClick={() => setMenu((m) => !m)}
        >
          {menu ? <X size={18} /> : <BookOpen size={18} />}
          {current + 1} / {chapters.length}
        </button>
        <button className="bar-button" disabled={!next} aria-label="Next page" onClick={() => next && turnTo(next.id)}>
          <ChevronRight size={22} />
        </button>
      </div>
    </motion.nav>
  );
}
