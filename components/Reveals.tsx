"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Fades sections in as they scroll into view. */
export function Reveals() {
  const pathname = usePathname();
  useEffect(() => {
    (window as unknown as { __rz?: boolean }).__rz = true;
    document.documentElement.classList.add("js");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
