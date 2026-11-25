import type { CSSProperties } from "react";

/** Maths symbols drifting slowly behind a section. Purely decorative. */
const SYMBOLS = [
  { s: "π", x: "6%", y: "18%", size: 64, gold: true },
  { s: "∫", x: "44%", y: "8%", size: 58 },
  { s: "x²", x: "90%", y: "12%", size: 46 },
  { s: "√", x: "3%", y: "74%", size: 52 },
  { s: "Σ", x: "52%", y: "86%", size: 50 },
  { s: "Δ", x: "93%", y: "70%", size: 44, gold: true },
  { s: "θ", x: "30%", y: "60%", size: 40 },
  { s: "∞", x: "70%", y: "44%", size: 48 },
];

export function Symbols({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {SYMBOLS.map((m, i) => (
        <span
          key={m.s}
          className={m.gold ? "sym sym-gold" : "sym"}
          style={
            {
              left: m.x,
              top: m.y,
              fontSize: m.size,
              "--dur": `${8 + (i % 4) * 2}s`,
              "--del": `${-i * 1.3}s`,
              "--dx": `${i % 2 ? 12 : -12}px`,
              "--dy": `${i % 3 ? -16 : 14}px`,
              "--r0": `${-8 + i}deg`,
              "--r1": `${6 - i}deg`,
            } as CSSProperties
          }
        >
          {m.s}
        </span>
      ))}
    </div>
  );
}
