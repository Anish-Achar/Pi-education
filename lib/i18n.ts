import { en, type Dict } from "@/content/en";
import { zh } from "@/content/zh";

export const LOCALES = ["en", "zh"] as const;
export type Locale = (typeof LOCALES)[number];

const DICTS: Record<Locale, Dict> = { en, zh };

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function getDict(lang: string): Dict {
  return DICTS[isLocale(lang) ? lang : "en"];
}

/** Address of a page in a given language, e.g. href("zh", "/tutors") -> "/zh/tutors". */
export function href(lang: string, path = "/"): string {
  return `/${lang}${path === "/" ? "" : path}`;
}

export const HTML_LANG: Record<Locale, string> = { en: "en-IE", zh: "zh-Hans" };

/** Pages in the navigation, in order. Keys match dict.nav. */
export const NAV = [
  { key: "subjects", path: "/subjects" },
  { key: "tutors", path: "/tutors" },
  { key: "pricing", path: "/pricing" },
  { key: "about", path: "/about" },
  { key: "faq", path: "/faq" },
  { key: "contact", path: "/contact" },
] as const;
