import type { Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { Reveals } from "@/components/Reveals";
import { StickyCta } from "@/components/StickyCta";
import { getDict, href, HTML_LANG, isLocale, LOCALES } from "@/lib/i18n";
import { siteUrl } from "@/site.config";
import "../globals.css";

const inter = localFont({ src: "../fonts/Inter.woff2", variable: "--font-inter", weight: "100 900", display: "swap" });
const serif = localFont({ src: "../fonts/SourceSerif4.woff2", variable: "--font-serif4", weight: "200 900", display: "swap" });

const BOOT = `(function(){var d=document.documentElement;d.classList.add("js");setTimeout(function(){if(!window.__rz)d.classList.remove("js")},4000)})()`;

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
    <html lang={HTML_LANG[lang]} className={`${inter.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        {/* Runs before the page is painted, so scroll animations start hidden instead of flickering.
            If the main scripts never arrive, everything is shown after a few seconds anyway. */}
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body>
        <a href="#main" className="skip">{t.nav.skip}</a>
        <Nav lang={lang} t={t.nav} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer lang={lang} t={t} />
        <StickyCta href={href(lang, "/book")} label={t.common.trialCta} />
        <Reveals />
      </body>
    </html>
  );
}
