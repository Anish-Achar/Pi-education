import type { Metadata } from "next";
import { plain } from "@/components/Rich";

import { getDict, href, HTML_LANG, isLocale } from "@/lib/i18n";

const OG_IMAGE = { url: "/og-image.png", width: 1200, height: 630, alt: "Pi Education: online grinds from students who scored 600+" };

/** Title, description and language alternates for one page. */
export function meta(lang: string, path: string, rawTitle?: string): Metadata {
  const t = getDict(lang);
  const title = rawTitle ? plain(rawTitle) : undefined;
  const pages: Record<string, string> = t.meta.pages;
  const description = pages[path] ?? t.meta.description;
  return {
    title: title ? `${title} · Pi Education` : t.meta.siteTitle,
    description,
    alternates: {
      canonical: href(lang, path),
      languages: { "en-IE": href("en", path), "zh-Hans": href("zh", path), "x-default": href("en", path) },
    },
    twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
    openGraph: { images: [OG_IMAGE], title: title ? `${title} · Pi Education` : t.meta.siteTitle, description, locale: isLocale(lang) ? HTML_LANG[lang].replace("-", "_") : "en_IE", type: "website" },
  };
}
