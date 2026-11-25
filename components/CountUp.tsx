"use client";

import { useEffect, useRef } from "react";

/**
 * Counts a figure up from zero when it scrolls into view, e.g. "600+" or "Top 3%".
 * The final value is in the HTML from the start, so it reads correctly without scripts
 * and for anyone who prefers reduced motion.
 */
export function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const m = value.match(/^(\D*)(\d+)(.*)$/);
    if (!el || !m) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [, pre, num, post] = m;
    const target = Number(num);
    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = `${pre}${Math.round(target * eased)}${post}`;
          if (p < 1) frame = requestAnimationFrame(step);
        };
        el.textContent = `${pre}0${post}`;
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return (
    <span ref={ref} className="num" aria-label={value}>
      {value}
    </span>
  );
}
