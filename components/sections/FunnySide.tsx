"use client";

import { useState } from "react";
import { motion, useAnimationControls } from "motion/react";
import { birthday, type Joke } from "@/config/birthday";
import { Page } from "@/components/ui/Page";
import { Marked } from "@/components/ui/Highlighter";
import { PhotoStack } from "@/components/ui/PhotoStack";
import { Reveal } from "@/components/ui/Reveal";

const TILT = [-1.5, 2, -2.5, 1.5, -1.5];
const SPAN = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7", "lg:col-span-6"];
const EMOJI_PATHS = [-90, -45, 0, 45, 90];

export function FunnySide() {
  const { title, intro, jokes, evidence, evidenceNext } = birthday.funny;

  return (
    <Page id="funny" className="bg-[#e6d0b1]!">
      <Reveal>
        <h2 className="page-title max-w-4xl">
          <Marked text={title} pen="underline" color="#a8425c" />
        </h2>
        <p className="mt-3">{intro}</p>
      </Reveal>

      <div className="mt-12 grid items-center gap-9 lg:grid-cols-12">
        {jokes.map((joke, i) => (
          <Reveal key={joke.text} rotate={TILT[i % TILT.length]} className={SPAN[i % SPAN.length]}>
            <JokeCard joke={joke} />
          </Reveal>
        ))}
        {evidence.length > 0 && (
          <Reveal className="mt-4 lg:col-span-6">
            <PhotoStack photos={evidence} nextLabel={evidenceNext} />
          </Reveal>
        )}
      </div>
    </Page>
  );
}

function JokeCard({ joke }: { joke: Joke }) {
  const wobble = useAnimationControls();
  const [bursts, setBursts] = useState<number[]>([]);
  const [open, setOpen] = useState(false);

  const laugh = () => {
    setOpen(true);
    wobble.start({ rotate: [0, -4, 4, -3, 2, 0], scale: [1, 1.03, 1], transition: { duration: 0.55 } });
    setBursts((b) => [...b.slice(-3), (b.at(-1) ?? 0) + 1]);
  };

  return (
    <motion.button className="relative block w-full text-left" animate={wobble} onClick={laugh}>
      <Look joke={joke} open={open} />
      {bursts.map((id) => (
        <span key={id} className="pointer-events-none absolute left-1/2 top-1/3" aria-hidden>
          {EMOJI_PATHS.map((x, i) => (
            <motion.span
              key={x}
              className="absolute text-4xl"
              initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
              animate={{ x: x * 1.3, y: [0, -90 - (i % 2) * 40, 50], opacity: [1, 1, 0], scale: 1, rotate: x }}
              transition={{ duration: 1.1, ease: "easeOut" }}
            >
              {joke.emoji}
            </motion.span>
          ))}
        </span>
      ))}
    </motion.button>
  );
}

/** Five props, one joke each. The text always comes from the config file. */
function Look({ joke, open }: { joke: Joke; open: boolean }) {
  const { text, emoji, look } = joke;

  switch (look) {
    case "ticket":
      return (
        <span className="relative flex items-stretch bg-rose text-ivory shadow-paper">
          <span className="absolute -left-3 top-1/2 size-6 -translate-y-1/2 rounded-full bg-[#e2cbac]" aria-hidden />
          <span className="absolute -right-3 top-1/2 size-6 -translate-y-1/2 rounded-full bg-[#e2cbac]" aria-hidden />
          <span className="flex-1 py-8 pl-8 pr-5 font-serif text-2xl leading-tight sm:text-[1.9rem]">{text}</span>
          <span className="grid w-20 shrink-0 place-items-center border-l-2 border-dashed border-ivory/60 text-4xl sm:w-28" aria-hidden>
            {emoji}
          </span>
        </span>
      );
    case "warning":
      return (
        <span className="block bg-[#f6d999] shadow-paper">
          <span className="warning-stripes block h-5" />
          <span className="flex items-center gap-4 px-5 py-6">
            <span className="text-4xl" aria-hidden>{emoji}</span>
            <span className="text-xl font-extrabold leading-tight sm:text-2xl">{text}</span>
          </span>
          <span className="warning-stripes block h-5" />
        </span>
      );
    case "dictionary":
      return (
        <span className="paper block px-6 py-7 shadow-paper">
          <span className="mb-2 block font-serif text-lg italic text-umber">
            nor·mal <span className="not-italic" aria-hidden>{emoji}</span>
          </span>
          <span className="block font-serif text-2xl leading-tight sm:text-[1.75rem]">{text}</span>
        </span>
      );
    case "classified": {
      // The last two words stay under black marker until the card is tapped.
      const words = text.split(" ");
      const hidden = words.splice(-2).join(" ");
      return (
        <span className="relative block bg-[#c9a877] px-6 pb-8 pt-10 shadow-paper">
          <span className="absolute -top-4 left-0 h-4 w-36 rounded-t-lg bg-[#c9a877]" aria-hidden />
          <span className="block font-hand text-[2.1rem] leading-none sm:text-[2.6rem]">
            {words.join(" ")}{" "}
            <span className={`box-decoration-clone px-1 transition-colors duration-500 ${open ? "" : "bg-cocoa text-cocoa"}`}>{hidden}</span>
          </span>
          <span className="absolute bottom-2 right-4 -rotate-12 text-4xl" aria-hidden>{emoji}</span>
        </span>
      );
    }
    case "receipt":
      return (
        <span className="block">
          <span className="block bg-ivory px-6 pb-4 pt-6">
            <span className="block text-xl font-medium leading-snug sm:text-2xl">{text}</span>
            <span className="mt-4 flex justify-between border-t-2 border-dashed border-cocoa/40 pt-3 font-semibold">
              <span>Total</span>
              <span aria-hidden>{emoji.repeat(3)}</span>
            </span>
          </span>
          <span className="receipt-edge" aria-hidden />
        </span>
      );
  }
}
