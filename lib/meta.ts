import type { Metadata } from "next";
import { plain } from "@/components/Rich";
import { getDict, href, HTML_LANG, isLocale } from "@/lib/i18n";

/** Title, description and language alternates for one page. */
export function meta(lang: string, path: string, rawTitle?: string): Metadata {
  const t = getDict(lang);
  const title = rawTitle ? plain(rawTitle) : undefined;
  return {
    title: title ? `${title} · Pi Education` : t.meta.siteTitle,
    description: t.meta.description,
    alternates: {
      canonical: href(lang, path),
      languages: { "en-IE": href("en", path), "zh-Hans": href("zh", path), "x-default": href("en", path) },
    },
    openGraph: { title: title ? `${title} · Pi Education` : t.meta.siteTitle, description: t.meta.description, locale: isLocale(lang) ? HTML_LANG[lang].replace("-", "_") : "en_IE", type: "website" },
  };
}
