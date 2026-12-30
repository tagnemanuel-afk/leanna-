import type { Photo } from "@/config/birthday";
import { PhotoImage } from "./PhotoImage";
import { Tape } from "./Doodles";

/** The card itself. Wrap it in a button or a Reveal as needed. */
export function Polaroid({
  photo,
  sizes,
  tape = "pink",
  eager,
  captionClass = "text-[1.4rem] sm:text-2xl",
}: {
  photo: Photo;
  sizes: string;
  tape?: "pink" | "lavender" | "beige" | null;
  eager?: boolean;
  captionClass?: string;
}) {
  return (
    <span className="polaroid">
      {tape && <Tape tone={tape} className="-top-3 left-1/2 -translate-x-1/2 -rotate-3" />}
      <span className="relative block aspect-[4/5] overflow-hidden bg-beige">
        <PhotoImage photo={photo} sizes={sizes} eager={eager} />
      </span>
      <span className={`polaroid-caption ${captionClass}`}>{photo.caption}</span>
    </span>
  );
}
