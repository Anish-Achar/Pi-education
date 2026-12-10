import type { MetadataRoute } from "next";
import { NAV } from "@/lib/i18n";
import { site, siteUrl } from "@/site.config";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...NAV.map((n) => n.path), "/book", "/privacy", ...(site.showTerms ? ["/terms"] : [])];
  // Each page also lists its other-language version, so Google shows each visitor the right one.
  const alternates = (p: string) => ({
    languages: { "en-IE": `${siteUrl}/en${p}`, "zh-Hans": `${siteUrl}/zh${p}`, "x-default": `${siteUrl}/en${p}` },
  });
  return paths.flatMap((p) => ["en", "zh"].map((l) => ({ url: `${siteUrl}/${l}${p}`, alternates: alternates(p) })));
}
