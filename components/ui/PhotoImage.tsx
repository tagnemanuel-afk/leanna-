"use client";

import Image from "next/image";
import { useState } from "react";
import { ImagePlus } from "lucide-react";
import type { Photo } from "@/config/birthday";

/** Fills its parent. Falls back to a drawn placeholder if there is no photo yet. */
export function PhotoImage({ photo, sizes, eager }: { photo: Photo; sizes: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (!photo.src || failed) {
    return (
      <span className="absolute inset-0 grid place-items-center bg-blush/50 text-cocoa/60">
        <span className="flex flex-col items-center gap-1 font-hand text-xl leading-none">
          <ImagePlus size={26} strokeWidth={1.5} aria-hidden />
          photo goes here
        </span>
      </span>
    );
  }
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className="object-cover"
      style={{ objectPosition: photo.focus ?? "50% 50%" }}
      draggable={false}
      onError={() => setFailed(true)}
    />
  );
}
