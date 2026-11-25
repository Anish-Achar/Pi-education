import type { CSSProperties, ReactNode } from "react";

/**
 * Lets the copy mark words for emphasis:
 *   [[words]]  -> set in a navy box that sweeps in
 *   ((words))  -> set in a gold box
 *   {{words}}  -> a hand-drawn gold underline that draws itself
 */
export function Rich({ text, delay = 450 }: { text: string; delay?: number }) {
  const parts: ReactNode[] = [];
  const re = /\[\[(.+?)\]\]|\(\((.+?)\)\)|\{\{(.+?)\}\}/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const key = `r${i++}`;
    if (m[1] || m[2]) {
      parts.push(
        <span key={key} className={m[2] ? "hl hl-gold" : "hl"} style={{ "--hd": `${delay}ms` } as CSSProperties}>
          {m[1] ?? m[2]}
        </span>,
      );
    } else {
      parts.push(
        <span key={key} className="uline" style={{ "--ud": `${delay + 250}ms` } as CSSProperties}>
          {m[3]}
          <svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
            <path d="M2 7 C 20 2, 40 2, 55 5 S 85 9, 98 3" pathLength={1} />
          </svg>
        </span>,
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

/** The same text with the markers removed, for places that need plain text. */
export function plain(text: string): string {
  return text.replace(/\[\[(.+?)\]\]|\(\((.+?)\)\)|\{\{(.+?)\}\}/g, (_, a, b, c) => a ?? b ?? c);
}
