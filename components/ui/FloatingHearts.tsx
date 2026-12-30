import { Heart, Star } from "./Doodles";

// Fixed values so the server and the browser draw the same thing.
const BITS = [
  [6, 16, 13, 0], [16, 11, 17, 7], [27, 20, 15, 3], [38, 10, 19, 11], [49, 14, 14, 5],
  [60, 18, 18, 1], [71, 10, 13, 9], [81, 21, 16, 4], [90, 13, 15, 12], [96, 17, 20, 6],
];

/** Decorative drift behind a section. The parent must be `relative`. */
export function FloatingHearts({ className = "text-rose/35", stars = false }: { className?: string; stars?: boolean }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {BITS.map(([left, size, duration, delay], i) => {
        const Bit = stars && i % 3 === 1 ? Star : Heart;
        return (
          <span
            key={left}
            className="drift"
            style={{ left: `${left}%`, width: size, animationDuration: `${duration}s`, animationDelay: `-${delay}s` }}
          >
            <Bit className="w-full" />
          </span>
        );
      })}
    </div>
  );
}
