"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Clip, Photo } from "@/config/birthday";
import { useBook } from "@/components/book/BookProvider";
import { Heart } from "./Doodles";

export type LightboxItem = ({ kind: "photo" } & Photo) | ({ kind: "video" } & Clip);

/** Fullscreen viewer on a native <dialog>, which handles focus and Escape for us. */
export function Lightbox({
  items,
  index,
  onChange,
}: {
  items: LightboxItem[];
  index: number | null;
  onChange: (index: number | null) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { setVideoOn } = useBook();
  const isOpen = index !== null;
  const item = isOpen ? items[index] : null;

  useEffect(() => {
    const el = dialog.current!;
    if (isOpen && !el.open) el.showModal();
    if (!isOpen && el.open) el.close();
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (item?.kind !== "video") setVideoOn(false);
  }, [item, setVideoOn]);

  const step = (by: number) => index !== null && onChange((index + by + items.length) % items.length);

  return (
    <dialog
      ref={dialog}
      aria-label="Memory"
      className="lightbox"
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).tagName === "VIDEO") return;
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget || (e.target as HTMLElement).dataset.backdrop) onChange(null);
      }}
    >
      <AnimatePresence mode="wait">
        {item && (
          <motion.div
            key={index}
            data-backdrop="true"
            className="flex h-full w-full items-center justify-center px-4 pb-24 pt-16"
            initial={{ opacity: 0, scale: 0.88, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            drag={item.kind === "photo" ? "x" : false}
            dragSnapToOrigin
            dragElastic={0.5}
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
              if (Math.abs(info.offset.x) > 70) step(info.offset.x < 0 ? 1 : -1);
            }}
          >
            <figure className="max-w-full bg-ivory p-3 pb-0 shadow-lift sm:p-4 sm:pb-0">
              {item.kind === "video" ? (
                <video
                  src={item.src}
                  poster={item.poster}
                  aria-label={item.alt}
                  controls
                  autoPlay
                  playsInline
                  className="mx-auto max-h-[62svh] max-w-full"
                  onPlay={() => setVideoOn(true)}
                  onPause={() => setVideoOn(false)}
                  onEnded={() => setVideoOn(false)}
                />
              ) : item.src ? (
                <DevelopingPhoto photo={item} />
              ) : (
                <div className="grid h-[50svh] w-[70vw] max-w-sm place-items-center bg-blush/60 text-rose">
                  <Heart className="w-16" />
                </div>
              )}
              <figcaption className="mx-auto max-w-md px-2 py-4 text-center font-hand text-[1.75rem] leading-[1.05]">
                {item.caption}
              </figcaption>
            </figure>
          </motion.div>
        )}
      </AnimatePresence>

      <button className="lightbox-button right-4 top-4" aria-label="Close" onClick={() => onChange(null)}>
        <X size={22} />
      </button>
      {items.length > 1 && (
        <div className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-5 text-ivory">
          <button className="lightbox-button static!" aria-label="Previous memory" onClick={() => step(-1)}>
            <ChevronLeft size={24} />
          </button>
          <span className="w-14 text-center text-sm font-semibold tabular-nums">
            {(index ?? 0) + 1} / {items.length}
          </span>
          <button className="lightbox-button static!" aria-label="Next memory" onClick={() => step(1)}>
            <ChevronRight size={24} />
          </button>
        </div>
      )}
    </dialog>
  );
}

/** Holds its shape while loading, then the picture develops like a real Polaroid. */
function DevelopingPhoto({ photo }: { photo: Photo }) {
  const [ready, setReady] = useState(false);
  return (
    <div className={`bg-beige ${ready ? "" : "h-[55svh] w-[min(75vw,24rem)]"}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        width={810}
        height={1080}
        sizes="90vw"
        loading="eager"
        draggable={false}
        onLoad={() => setReady(true)}
        className={`mx-auto h-auto max-h-[62svh] w-auto max-w-full transition-[opacity,filter] duration-700 ${ready ? "" : "opacity-0 sepia"}`}
      />
    </div>
  );
}
