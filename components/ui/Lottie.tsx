"use client";

import { useEffect, useRef, type Ref, useImperativeHandle } from "react";
import type { AnimationItem } from "lottie-web";

export type LottieHandle = { play: (from: number, to: number, onDone?: () => void) => void };

/**
 * Plays a LottieFiles animation from /public/lottie. The player is only downloaded
 * when the animation gets close to the screen, and pauses when it is out of view.
 */
export function Lottie({
  src,
  className,
  loop,
  handle,
}: {
  src: string;
  className?: string;
  /** Frames to repeat, [first, last]. */
  loop: readonly [number, number];
  handle?: Ref<LottieHandle>;
}) {
  const box = useRef<HTMLSpanElement>(null);
  const item = useRef<AnimationItem | null>(null);
  const [first, last] = loop;

  useImperativeHandle(handle, () => ({
    play(from, to, onDone) {
      const anim = item.current;
      if (!anim || matchMedia("(prefers-reduced-motion: reduce)").matches) return onDone?.();
      anim.loop = false;
      if (onDone) {
        const off = anim.addEventListener("complete", () => {
          off();
          onDone();
        });
      }
      anim.playSegments([from, to], true);
    },
  }));

  useEffect(() => {
    let gone = false;
    let loading = false;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const load = async () => {
      loading = true;
      const [{ default: lottie }, data] = await Promise.all([
        import("lottie-web/build/player/lottie_light"),
        fetch(src).then((r) => r.json()),
      ]);
      if (gone || !box.current) return;
      const anim = lottie.loadAnimation({ container: box.current, renderer: "svg", loop: true, autoplay: false, animationData: data });
      item.current = anim;
      if (still) anim.goToAndStop(first, true);
      else anim.playSegments([first, last], true);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        const anim = item.current;
        // Decoration only: if it cannot load, the page simply goes without it.
        if (entry.isIntersecting && !loading) load().catch(() => {});
        else if (anim && !still) {
          if (!entry.isIntersecting) anim.pause();
          else if (anim.loop) anim.play();
        }
      },
      { rootMargin: "150px" },
    );
    observer.observe(box.current!);
    return () => {
      gone = true;
      observer.disconnect();
      item.current?.destroy();
      item.current = null;
    };
  }, [src, first, last]);

  return <span ref={box} className={`block ${className ?? ""}`} aria-hidden />;
}

/** A visitor for a corner of the page. */
export const Butterfly = ({ className }: { className?: string }) => (
  <Lottie src="/lottie/butterfly.json" loop={[0, 120]} className={`pointer-events-none ${className ?? ""}`} />
);
