import { BookProvider } from "@/components/book/BookProvider";
import { BookNav } from "@/components/book/BookNav";
import { MusicPlayer } from "@/components/book/MusicPlayer";
import { Cover } from "@/components/sections/Cover";
import { Birthday } from "@/components/sections/Birthday";
import { MemoryWall } from "@/components/sections/MemoryWall";
import { LittleThings } from "@/components/sections/LittleThings";
import { FunnySide } from "@/components/sections/FunnySide";
import { Letter } from "@/components/sections/Letter";
import { Wishes } from "@/components/sections/Wishes";
import { Finale } from "@/components/sections/Finale";
import { BookPages } from "@/components/book/BookPages";

export default function Home() {
  return (
    <BookProvider>
      <main>
        <Cover />
        <BookPages>
          <Birthday />
          <MemoryWall />
          <LittleThings />
          <FunnySide />
          <Letter />
          <Wishes />
          <Finale />
        </BookPages>
      </main>
      <BookNav />
      <MusicPlayer />
    </BookProvider>
  );
}
