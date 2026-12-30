"use client";

import { useRef } from "react";

/** Leans toward the mouse with a soft shine. Adapted from Aceternity UI's 3D Card; touch screens skip it. */
export function Tilt({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const card = useRef<HTMLSpanElement>(null);

  const lean = (e: React.PointerEvent) => {
    const el = card.current;
    if (!el || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    el.style.setProperty("--ry", `${(x - 0.5) * 18}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 14}deg`);
    el.style.setProperty("--gx", `${x * 100}%`);
    el.style.setProperty("--gy", `${y * 100}%`);
    el.style.setProperty("--shine", "1");
  };
  const rest = () => ["--ry", "--rx", "--shine"].forEach((p) => card.current?.style.removeProperty(p));

  return (
    <span className={`tilt ${className}`} onPointerMove={lean} onPointerLeave={rest}>
      <span ref={card} className="tilt-card">
        {children}
        <span className="tilt-shine" />
      </span>
    </span>
  );
}
