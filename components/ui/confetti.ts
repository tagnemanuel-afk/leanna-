import type { Options, Shape } from "canvas-confetti";

const COLORS = ["#a8425c", "#f2c4cb", "#d5cbe8", "#e8b867", "#fffbf4", "#9fb59a"];
let heart: Shape | undefined;

/**
 * Throw paper confetti and hearts from anywhere. x and y are fractions of the screen.
 * Same engine as Magic UI's Confetti (canvas-confetti), loaded on first use.
 */
export async function throwConfetti(count = 110, x = 0.5, y = 0.45) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const { default: confetti } = await import("canvas-confetti");
  heart ??= confetti.shapeFromPath({
    path: "M12 21C5 16 2 12.4 2 8.4 2 5.3 4.4 3 7.2 3c2 0 3.8 1.1 4.8 3 1-1.9 2.8-3 4.8-3C19.6 3 22 5.3 22 8.4c0 4-3 7.6-10 12.6z",
  });
  const base: Options = { origin: { x, y }, colors: COLORS, zIndex: 50, ticks: 210, gravity: 0.85, decay: 0.92 };
  confetti({ ...base, particleCount: Math.round(count * 0.45), spread: 75, startVelocity: 46, shapes: ["square"] });
  confetti({ ...base, particleCount: Math.round(count * 0.35), spread: 130, startVelocity: 32, shapes: ["square"], scalar: 0.8 });
  confetti({ ...base, particleCount: Math.round(count * 0.2), spread: 110, startVelocity: 38, shapes: [heart], scalar: 1.3 });
}
