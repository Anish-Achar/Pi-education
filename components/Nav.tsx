"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { Arrow } from "@/components/ui";
import type { Dict } from "@/content/en";
import { href, NAV } from "@/lib/i18n";

export function Nav({ lang, t }: { lang: string; t: Dict["nav"] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const rest = pathname.replace(/^\/(en|zh)/, "") || "/";
  const other = lang === "en" ? "zh" : "en";

  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const behind = Array.from(document.querySelectorAll<HTMLElement>("main, footer, .sticky-cta"));
    behind.forEach((el) => (el.inert = true));
    return () => {
      behind.forEach((el) => (el.inert = false));
      document.documentElement.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = (path: string) => (rest === path ? "page" : undefined);

  return (
    <header className="nav-bar">
      <div className="wrap flex h-[68px] items-center gap-4">
        <Link href={href(lang)} aria-label="Pi Education" onClick={() => setOpen(false)}>
          <Logo size={42} compact />
        </Link>
        <nav aria-label="Main" className="ml-auto hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link key={item.key} href={href(lang, item.path)} className="nav-a" aria-current={current(item.path)}>
              {t[item.key]}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-2">
          <Link
            href={href(other, rest)}
            hrefLang={other === "zh" ? "zh-Hans" : "en-IE"}
            lang={other === "zh" ? "zh-Hans" : "en-IE"}
            className="btn btn-line btn-sm"
            title={t.switchLabel}
          >
            <span className="sr-only">{t.switchLabel}: </span>
            {t.switchTo}
          </Link>
          <Link href={href(lang, "/book")} className="btn btn-gold btn-sm hidden sm:inline-flex">
            {t.book}
          </Link>
          <button
            type="button"
            className="btn btn-line btn-sm lg:hidden"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? t.close : t.menu}
          </button>
        </div>
      </div>

      {open ? (
        <div id="menu" className="fixed inset-x-0 top-[68px] bottom-0 z-40 overflow-y-auto bg-paper lg:hidden">
          <ul className="wrap py-4">
            {NAV.map((item) => (
              <li key={item.key}>
                <Link
                  href={href(lang, item.path)}
                  onClick={() => setOpen(false)}
                  aria-current={current(item.path)}
                  className="flex items-center justify-between border-b border-line py-4 text-[1.35rem] font-semibold"
                >
                  {t[item.key]}
                  <span className="h-5 w-5 text-ink-3"><Arrow /></span>
                </Link>
              </li>
            ))}
            <li className="pt-6">
              <Link href={href(lang, "/book")} onClick={() => setOpen(false)} className="btn btn-gold w-full">
                {t.book}
              </Link>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
