"use client";

import { useBook } from "./BookProvider";

/** Everything after the cover: out of reach until the book is opened. */
export function BookPages({ children }: { children: React.ReactNode }) {
  const { opened, reading } = useBook();
  return <div key={reading} inert={!opened}>{children}</div>;
}
