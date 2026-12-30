"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import { birthday } from "@/config/birthday";
import { Page } from "@/components/ui/Page";
import { Reveal } from "@/components/ui/Reveal";
import { Polaroid } from "@/components/ui/Polaroid";
import { Lightbox, type LightboxItem } from "@/components/ui/Lightbox";
import { Butterfly } from "@/components/ui/Lottie";
import { Marked } from "@/components/ui/Highlighter";
import { Tilt } from "@/components/ui/Tilt";
import { Flower, Heart, Star, Tape } from "@/components/ui/Doodles";

const TILT = [-3.5, 2.5, -1.5, 3.5, 2, -3, 4, -2];
const DROP = ["", "lg:mt-10", "lg:mt-3", "lg:mt-14"];
const TAPES = ["pink", "lavender", "beige"] as const;

export function MemoryWall() {
  const { memories } = birthday;
  const [index, setIndex] = useState<number | null>(null);
  const items: LightboxItem[] = [
    ...memories.photos.map((p) => ({ kind: "photo" as const, ...p })),
    ...memories.clips.map((c) => ({ kind: "video" as const, ...c })),
  ];

  return (
    <Page id="memories" className="grid-paper">
      <Flower className="absolute -right-8 top-10 -z-10 w-32 rotate-12 sm:right-6 sm:w-44" />
      <Butterfly className="absolute right-3 top-32 w-16 -rotate-12 sm:right-40 sm:top-36 sm:w-24" />

      <Reveal>
        <h2 className="page-title max-w-[80%] sm:max-w-none">
          <Marked text={memories.title} />
       </h2>
        <p className="mt-3 text-umber">{memories.intro}</p>
      </Reveal>

      <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-4">
        {memories.photos.map((photo, i) => (
          <li key={i} className={`${i % 2 ? "mt-7 sm:mt-10" : ""} ${DROP[i % 4]}`}>
            <Reveal rotate={TILT[i % TILT.length]} delay={(i % 4) * 0.08}>
              <button
                className="block w-full text-left transition-transform duration-300 ease-out hover:z-10 hover:-translate-y-2 active:scale-[0.98]"
                onClick={() => setIndex(i)}
                aria-label={`Open photo: ${photo.caption}`}
              >
                <Tilt>
                  <Polaroid photo={photo} sizes="(min-width: 1024px) 260px, 45vw" tape={TAPES[i % 3]} />
                </Tilt>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      {memories.clips.length > 0 && (
        <>
          <Reveal className="mt-24 flex items-center gap-3">
            <h3 className="text-3xl sm:text-4xl">{memories.clipsTitle}</h3>
            <Heart className="w-7 shrink-0 text-rose" />
          </Reveal>
          <ul className="mt-9 flex flex-wrap items-start gap-x-6 gap-y-12 sm:gap-x-10">
            {memories.clips.map((clip, i) => {
              const wide = clip.shape === "landscape";
              return (
                <li key={clip.src} className={wide ? "w-full sm:w-[24rem]" : "w-[calc(50%-0.75rem)] sm:w-[13.5rem]"}>
                  <Reveal rotate={[-1.5, 2, -2][i % 3]} delay={i * 0.08}>
                    <button
                      className="group relative block w-full transition-transform duration-300 hover:-translate-y-2"
                      onClick={() => setIndex(memories.photos.length + i)}
                      aria-label={`Play video: ${clip.caption}`}
                    >
                      <Tape tone={TAPES[(i + 1) % 3]} className="-top-3 left-6 -rotate-6" />
                      <span className="block bg-cocoa p-2 pb-0 shadow-paper">
                        <span className={`relative block overflow-hidden ${wide ? "aspect-[16/9]" : "aspect-[9/14]"}`}>
                          <Image src={clip.poster} alt={clip.alt} fill sizes="(min-width: 640px) 384px, 90vw" className="object-cover" />
                          <span className="absolute inset-0 grid place-items-center">
                            <span className="grid h-14 w-14 place-items-center rounded-full bg-ivory text-rose shadow-lift transition-transform group-hover:scale-110">
                              <Play size={24} fill="currentColor" className="ml-1" aria-hidden />
                            </span>
                          </span>
                        </span>
                        <span className="grid min-h-14 place-items-center px-1 py-2 text-center font-hand text-[1.35rem] leading-none text-ivory">
                          {clip.caption}
                        </span>
                      </span>
                    </button>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </>
      )}

      <Lightbox items={items} index={index} onChange={setIndex} />
    </Page>
  );
}
