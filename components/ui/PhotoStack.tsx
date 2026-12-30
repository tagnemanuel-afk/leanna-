"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { Photo } from "@/config/birthday";
import { Polaroid } from "./Polaroid";

const TILT = [-3, 4, -6, 6, -4];

/** A pile of photos: flick the top one away to see the next. Idea from 21st.dev's Draggable Photo Stack. */
export function PhotoStack({ photos, nextLabel }: { photos: Photo[]; nextLabel: string }) {
  const [order, setOrder] = useState(() => photos.map((_, i) => i));
  const [leaving, setLeaving] = useState<{ id: number; side: number } | null>(null);

  const toss = (side: number) => {
    if (leaving || photos.length < 2) return;
    setLeaving({ id: order[0], side });
  };

  return (
    <div className="flex flex-col items-center gap-5" data-no-swipe>
      <div className="relative aspect-[4/5.9] w-48 sm:w-56">
        {photos.map((photo, id) => {
          const place = order.indexOf(id);
          const top = place === 0;
          const isLeaving = leaving?.id === id;
          return (
            <motion.div
              key={id}
              className={`absolute inset-0 ${top ? "cursor-grab active:cursor-grabbing" : ""}`}
              style={{ zIndex: photos.length - place }}
              aria-hidden={!top}
              initial={false}
              animate={
                isLeaving
                  ? { x: leaving.side * 230, rotate: leaving.side * 22, scale: 1 }
                  : { x: 0, y: place * 5, rotate: TILT[(id + (top ? 0 : place)) % TILT.length], scale: 1 - place * 0.03 }
              }
              transition={isLeaving ? { duration: 0.24, ease: "easeOut" } : { type: "spring", stiffness: 190, damping: 20 }}
              onAnimationComplete={() => {
                if (!isLeaving) return;
                // Can fire twice for one toss, so only move the photo while it is still on top.
                setOrder((o) => (o[0] === id ? [...o.slice(1), id] : o));
                setLeaving(null);
              }}
              drag={top && !leaving ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.8}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 70 || Math.abs(info.velocity.x) > 500) toss(Math.sign(info.offset.x) || 1);
              }}
            >
              <Polaroid photo={photo} sizes="224px" tape={null} captionClass="text-[1.7rem] min-h-[2em]!" />
            </motion.div>
          );
        })}
      </div>
      <button className="link-button inline-flex items-center gap-2 text-[#7a2a40]!" onClick={() => toss(1)}>
        {nextLabel} <ArrowRight size={18} aria-hidden />
      </button>
    </div>
  );
}
