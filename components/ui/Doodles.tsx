type P = { className?: string };

export const Heart = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M12 21C5 16 2 12.4 2 8.4 2 5.3 4.4 3 7.2 3c2 0 3.8 1.1 4.8 3 1-1.9 2.8-3 4.8-3C19.6 3 22 5.3 22 8.4c0 4-3 7.6-10 12.6z" />
  </svg>
);

export const Star = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M12 1.5c.8 6 3.6 9.3 10.5 10.5-6.9 1.2-9.7 4.5-10.5 10.5C11.2 16.5 8.4 13.2 1.5 12 8.4 10.8 11.2 7.5 12 1.5z" />
  </svg>
);

/** Loose pen line under a word. */
export const Underline = ({ className }: P) => (
  <svg viewBox="0 0 300 14" preserveAspectRatio="none" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden>
    <path d="M4 9C60 3 118 4 170 6s90 1 126-2M60 12c50-3 90-3 140-2" />
  </svg>
);

/** Small pressed flower, drawn in one colour plus a centre. */
export const Flower = ({
  className,
  petals = 6,
  petal = "#f2c4cb",
  centre = "#e8b867",
  slim = false,
}: P & { petals?: number; petal?: string; centre?: string; slim?: boolean }) => (
  <svg viewBox="0 0 100 100" className={className} aria-hidden>
    {Array.from({ length: petals }, (_, i) => (
      <ellipse
        key={i}
        cx="50"
        cy="25"
        rx={slim ? 8 : 14}
        ry="22"
        fill={petal}
        stroke="rgb(74 51 43 / 0.18)"
        transform={`rotate(${(360 / petals) * i} 50 50)`}
      />
    ))}
    <circle cx="50" cy="50" r={slim ? 15 : 10} fill={centre} />
  </svg>
);

export const Tape = ({ className = "", tone = "pink" }: P & { tone?: "pink" | "lavender" | "beige" }) => (
  <span className={`tape tape-${tone} ${className}`} aria-hidden />
);
