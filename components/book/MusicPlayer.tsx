"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, SkipForward } from "lucide-react";
import { birthday } from "@/config/birthday";
import { useBook } from "./BookProvider";

export function MusicPlayer() {
  const tracks = birthday.music;
  const { videoOn } = useBook();
  const audio = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(0);
  const [wanted, setWanted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState(false);

  // `wanted` is what she asked for; a playing video only interrupts it.
  useEffect(() => {
    const el = audio.current;
    if (!el) return;
    if (wanted && !videoOn && !missing) {
      el.volume = 0.55;
      el.play().catch((e: DOMException) => {
        // AbortError just means the track changed while loading.
        if (e.name !== "AbortError") setWanted(false);
      });
    } else el.pause();
  }, [wanted, videoOn, index, missing]);

  if (tracks.length === 0) return null;
  const track = tracks[index];

  const skip = () => {
    setMissing(false);
    setIndex((i) => (i + 1) % tracks.length);
  };

  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex items-center rounded-full bg-ivory p-1 shadow-lift">
      <audio
        ref={audio}
        src={track.src}
        preload="none"
        loop={tracks.length === 1}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={skip}
        onError={() => {
          setMissing(true);
          setPlaying(false);
        }}
      />
      <button
        className="flex h-11 items-center gap-2 rounded-full px-3 hover:bg-blush/40 disabled:opacity-60"
        onClick={() => setWanted((w) => !w)}
        disabled={missing}
        aria-label={wanted ? `Pause ${track.title}` : `Play ${track.title}`}
      >
        {wanted ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
        <span className={`equalizer ${playing ? "is-playing" : ""}`} aria-hidden>
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="hidden text-sm font-semibold sm:inline">{missing ? "Song not found" : track.title}</span>
      </button>
      {tracks.length > 1 && (
        <button className="bar-button" aria-label="Next song" onClick={skip}>
          <SkipForward size={18} />
        </button>
      )}
    </div>
  );
}
