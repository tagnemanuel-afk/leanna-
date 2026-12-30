import { Laugh, Smile, Sparkles, Sun, HandHeart, Zap, Fingerprint, type LucideIcon } from "lucide-react";
import { birthday } from "@/config/birthday";
import { Page } from "@/components/ui/Page";
import { Polaroid } from "@/components/ui/Polaroid";
import { Reveal } from "@/components/ui/Reveal";
import { Butterfly } from "@/components/ui/Lottie";
import { Marked } from "@/components/ui/Highlighter";
import { Tape } from "@/components/ui/Doodles";

const ICONS: LucideIcon[] = [Smile, Fingerprint, Sun, Laugh, HandHeart, Zap, Sparkles];
const PAPERS = ["bg-blush", "bg-ivory", "bg-lavender", "bg-[#f4dfb4]", "bg-ivory", "bg-blush", "bg-lavender"];
const TILT = [-2, 1.5, 2, -1.5, 2.5, -2, 1];

export function LittleThings() {
  const { title, photo, items } = birthday.littleThings;

  return (
    <Page id="you" className="bg-[#f9e9e6]! lg:py-24!">
      <Reveal>
        <h2 className="page-title max-w-4xl">
          <Marked text={title} pen="circle" color="#a8425c" />
        </h2>
      </Reveal>

      {/* On large screens the photo sits in the middle with the notes around it. */}
      <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-7 lg:grid-cols-3 lg:gap-x-10">
        <li className="relative col-span-2 mx-auto mb-4 w-3/5 max-w-64 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mb-0 lg:w-full lg:max-w-none lg:self-center">
          <Butterfly className="absolute -right-8 -top-9 z-10 w-20 rotate-[18deg] sm:w-24" />
          <Reveal rotate={-2}>
            <Polaroid photo={photo} sizes="(min-width: 1024px) 340px, 60vw" captionClass="text-3xl min-h-[2em]!" />
          </Reveal>
        </li>
        {items.map((text, i) => {
          const Icon = ICONS[i % ICONS.length];
          const last = i === items.length - 1 && items.length % 2 === 1;
          return (
            <li key={text} className={last ? "col-span-2 lg:col-span-1" : ""}>
              <Reveal rotate={TILT[i % TILT.length]} delay={(i % 3) * 0.1} className="h-full">
                <div
                  className={`relative flex h-full min-h-40 flex-col justify-between gap-5 p-4 pt-6 shadow-paper transition-transform duration-300 hover:-translate-y-1.5 sm:p-6 lg:min-h-52 ${PAPERS[i % PAPERS.length]}`}
                >
                  {i % 2 === 0 && <Tape tone="beige" className="-top-3 left-1/2 -translate-x-1/2 rotate-2" />}
                  <Icon size={30} strokeWidth={1.6} className="text-rose" aria-hidden />
                  <p className="font-serif text-xl leading-tight sm:text-2xl">{text}</p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Page>
  );
}
