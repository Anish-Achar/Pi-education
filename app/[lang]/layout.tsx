import type { Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { Reveals } from "@/components/Reveals";
import { getDict, HTML_LANG, isLocale, LOCALES } from "@/lib/i18n";
import { siteUrl } from "@/site.config";
import "../globals.css";

const inter = localFont({ src: "../fonts/Inter.woff2", variable: "--font-inter", weight: "100 900", display: "swap" });
const serif = localFont({ src: "../fonts/SourceSerif4.woff2", variable: "--font-serif4", weight: "200 900", display: "swap" });

export const dynamicParams = false;
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const metadata = { metadataBase: new URL(siteUrl) };
export const viewport: Viewport = { themeColor: "#ffffff" };

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDict(lang);
  return (
    <html lang={HTML_LANG[lang]} className={`${inter.variable} ${serif.variable}`}>
      <body>
        <a href="#main" className="skip">{t.nav.skip}</a>
        <Nav lang={lang} t={t.nav} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer lang={lang} t={t} />
        <Reveals />
      </body>
    </html>
  );
}
