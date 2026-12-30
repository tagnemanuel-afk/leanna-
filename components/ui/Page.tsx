import { chapters, type ChapterId } from "@/config/birthday";

/** One sheet of the scrapbook: paper, binding holes, page number. */
export function Page({
  id,
  className = "",
  children,
}: {
  id: ChapterId;
  className?: string;
  children: React.ReactNode;
}) {
  const number = chapters.findIndex((c) => c.id === id) + 1;
  return (
    <section id={id} tabIndex={-1} aria-label={chapters[number - 1].label} className="page-wrap">
      <div className={`page ${className}`}>
        <span className="binding" aria-hidden />
        {children}
        <span className="page-number" aria-hidden>
          {number}
        </span>
      </div>
    </section>
  );
}
