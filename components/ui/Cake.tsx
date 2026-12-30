"use client";

import { useState } from "react";
import { birthday } from "@/config/birthday";
import { throwConfetti } from "./confetti";

const CANDLES = ["#e79aa8", "#c4b6df", "#ecc27a", "#c4b6df", "#e79aa8"];

export function Cake() {
  const { cakeHint, cakeDone, relight } = birthday.celebration;
  const [lit, setLit] = useState(() => CANDLES.map(() => true));
  const allOut = lit.every((l) => !l);

  const blow = (index: number) => {
    const next = lit.map((l, i) => (i === index ? false : l));
    setLit(next);
    if (next.every((l) => !l)) throwConfetti(200, 0.5, 0.5);
  };

  return (
    <div className="mx-auto w-full max-w-[21rem] text-center">
      <div className="relative pt-[5.5rem]">
        <div className="absolute inset-x-[21%] top-1 z-10 flex">
          {CANDLES.map((color, i) => (
            <button
              key={i}
              className="relative flex h-28 w-1/5 flex-col items-center justify-end disabled:cursor-default"
              onClick={() => blow(i)}
              disabled={!lit[i]}
              aria-label={lit[i] ? `Blow out candle ${i + 1}` : `Candle ${i + 1} is out`}
            >
              {lit[i] ? (
                <svg viewBox="0 0 24 36" className="flame w-6 drop-shadow-[0_0_12px_#f5b94f]" aria-hidden>
                  <path d="M12 1c1 9 9 13 9 22a9 11 0 0 1-18 0C3 15 11 11 12 1z" fill="#f3a93c" />
                  <path d="M12 14c.5 5 4.5 7 4.5 12a4.5 6.5 0 0 1-9 0c0-5 4-7 4.5-12z" fill="#fff0bf" />
                </svg>
              ) : (
                <span className="smoke mb-2 h-4 w-4 rounded-full bg-umber/50 blur-[3px]" aria-hidden />
              )}
              <span className="h-1.5 w-0.5 bg-cocoa" aria-hidden />
              <span
                className="h-14 w-3 rounded-t-sm"
                style={{ background: `repeating-linear-gradient(-35deg, ${color} 0 7px, #fffbf4 7px 11px)` }}
                aria-hidden
              />
            </button>
          ))}
        </div>

        <svg viewBox="0 0 336 226" className="relative w-full" aria-hidden>
          <ellipse cx="168" cy="208" rx="164" ry="16" fill="#d5cbe8" />
          <ellipse cx="168" cy="203" rx="150" ry="11" fill="#fffbf4" />
          <path d="M34 104h268v88c0 12-268 12-268 0z" fill="#e9c79f" />
          <path d="M34 146h268v13H34z" fill="#fffbf4" />
          <path d="M34 150c22 8 44-6 67 0s44 6 67 0 44-6 67 0 45 6 67 0" fill="none" stroke="#a8425c" strokeWidth="5" />
          <path
            d="M34 98c0-13 268-13 268 0v27c0 13-20 13-20 0 0-9-18-9-18 0v14c0 13-22 13-22 0v-12c0-9-20-9-20 0v3c0 12-21 12-21 0v-1c0-9-19-9-19 0v15c0 14-23 14-23 0v-14c0-9-19-9-19 0 0 12-21 12-21 0v-1c0-9-18-9-18 0v11c0 13-22 13-22 0v-12c0-9-17-9-17 0 0 12-28 11-28-3z"
            fill="#f2c4cb"
          />
          <path d="M72 30h192v62c0 9-192 9-192 0z" fill="#e9c79f" />
          <path
            d="M72 24c0-11 192-11 192 0v20c0 12-19 12-19 0 0-8-17-8-17 0v12c0 12-21 12-21 0V45c0-8-18-8-18 0v2c0 11-20 11-20 0 0-8-18-8-18 0v14c0 12-21 12-21 0V46c0-8-18-8-18 0 0 11-20 11-20 0 0-8-20 8-20-4z"
            fill="#fffbf4"
          />
          {[92, 130, 168, 206, 244].map((x, i) => (
            <circle key={x} cx={x} cy={88} r="7" fill={i % 2 ? "#d5cbe8" : "#a8425c"} />
          ))}
          {[52, 91, 130, 168, 206, 245, 284].map((x, i) => (
            <circle key={x} cx={x} cy={190} r="8" fill={i % 2 ? "#a8425c" : "#fffbf4"} />
          ))}
        </svg>
      </div>
      <p className="mt-3 font-hand text-[1.7rem] leading-tight" role="status">
        {allOut ? cakeDone : cakeHint}
      </p>
      <button
        className={`link-button ${allOut ? "" : "invisible"}`}
        onClick={() => setLit(CANDLES.map(() => true))}
      >
        {relight}
      </button>
    </div>
  );
}
