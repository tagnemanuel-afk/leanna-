"use client";

import { Fragment, useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { annotate } from "rough-notation";

type Pen = "highlight" | "underline" | "circle" | "box";

/**
 * Hand-drawn marker strokes, adapted from Magic UI's Highlighter.
 * It redraws only when the words themselves change size, not on every page resize.
 */
function Highlighter({ children, pen, color }: { children: React.ReactNode; pen: Pen; color: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!seen || !el) return;
    const mark = annotate(el, {
      type: pen,
      color,
      strokeWidth: pen === "highlight" ? 1.5 : 3,
      animationDuration: 900,
      animate: !reduced,
      iterations: 2,
      padding: pen === "circle" ? 8 : 2,
    });
    let width = el.offsetWidth;
    // Let the text land on the page first.
    const timer = window.setTimeout(() => mark.show(), reduced ? 0 : 650);
    const observer = new ResizeObserver(() => {
      if (el.offsetWidth === width) return;
      width = el.offsetWidth;
      if (mark.isShowing()) {
        mark.hide();
        mark.show();
      }
    });
    observer.observe(el);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      mark.remove();
    };
  }, [seen, pen, color, reduced]);

  // The outer span anchors the drawing to the word, even while the title is still moving.
  return (
    <span className="relative isolate inline-block">
      <span ref={ref} className="relative z-1 inline-block">
        {children}
      </span>
    </span>
  );
}

/** Prints a config text, drawing over the words wrapped in *stars*. */
export function Marked({ text, pen = "highlight", color = "#f2c4cb" }: { text: string; pen?: Pen; color?: string }) {
  return text.split("*").map((part, i) =>
    i % 2 ? (
      <Highlighter key={i} pen={pen} color={color}>
        {part}
      </Highlighter>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
