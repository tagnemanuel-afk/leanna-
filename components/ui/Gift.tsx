"use client";

import { useRef, useState } from "react";
import { birthday } from "@/config/birthday";
import { throwConfetti } from "./confetti";
import { Lottie, type LottieHandle } from "./Lottie";

// Frames in gift.json: it wobbles, then bursts open.
const WOBBLE = [0, 50] as const;
const OPEN = [50, 90] as const;

/** Tap three times to unwrap. */
export function Gift({ onOpen }: { onOpen: () => void }) {
  const { giftHints } = birthday.finale;
  const lottie = useRef<LottieHandle>(null);
  const [taps, setTaps] = useState(0);

  const tap = () => {
    const next = taps + 1;
    if (next > 3) return;
    setTaps(next);
    throwConfetti(18 * next, 0.5, 0.5);
    if (next === 3) lottie.current?.play(OPEN[0], OPEN[1], onOpen);
  };

  return (
    <button className="mx-auto flex flex-col items-center" onClick={tap}>
      <span
        className="block transition-transform duration-300 ease-out"
        style={{ transform: `scale(${1 + Math.min(taps, 2) * 0.12}) rotate(${[0, -5, 5, 0][taps]}deg)` }}
      >
        <Lottie src="/lottie/gift.json" loop={WOBBLE} handle={lottie} className="aspect-square w-72 sm:w-96" />
      </span>
      <span className="font-hand text-3xl" aria-live="polite">
        {giftHints[Math.min(taps, giftHints.length - 1)]}
      </span>
    </button>
  );
}
