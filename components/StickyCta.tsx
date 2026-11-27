"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * On phones, a "Book a free trial" bar that stays at the bottom of the screen once
 * you've scrolled past the top. It steps aside where a booking button is already
 * on screen (sections marked data-hide-sticky) and on the booking page itself.
 */
export function StickyCta({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setCovered(visible.size > 0);
    });
    document.querySelectorAll("[data-hide-sticky]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  const show = scrolled && !covered && !pathname.endsWith("/book");
  return (
    <div className="sticky-cta sm:hidden" data-show={show} inert={!show}>
      <Link href={href} className="btn btn-gold w-full">
        {label}
      </Link>
    </div>
  );
}
