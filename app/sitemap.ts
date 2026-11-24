import type { MetadataRoute } from "next";
import { NAV } from "@/lib/i18n";
import { siteUrl } from "@/site.config";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...NAV.map((n) => n.path), "/book", "/reviews", "/privacy"];
  return paths.flatMap((p) => ["en", "zh"].map((l) => ({ url: `${siteUrl}/${l}${p}` })));
}
