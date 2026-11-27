import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import localFont from "next/font/local";
import logo from "@/public/brand/logo-full.png";
import "./globals.css";

const inter = localFont({ src: "./fonts/Inter.woff2", variable: "--font-inter", weight: "100 900", display: "swap" });
const serif = localFont({ src: "./fonts/SourceSerif4.woff2", variable: "--font-serif4", weight: "200 900", display: "swap" });

export const metadata: Metadata = {
  title: "Page not found · Pi Education",
  robots: { index: false },
};

/** Shown for any address that doesn't exist, in both languages. */
export default function GlobalNotFound() {
  return (
    <html lang="en-IE" className={`${inter.variable} ${serif.variable}`}>
      <body>
        <main className="grid-bg relative grid min-h-[100svh] place-items-center overflow-hidden px-6 py-16 text-center">
          <div className="relative">
            <Image src={logo} alt="Pi Education" priority className="mx-auto h-auto w-[220px]" />
            <p className="eyebrow mt-10">404</p>
            <h1 className="h-page mt-3">Page not found</h1>
            <p className="mt-2 text-[1.4rem] font-semibold text-ink-2" lang="zh-Hans">页面不存在</p>
            <p className="muted mx-auto mt-5 max-w-[42ch]">
              The page you&apos;re looking for has moved or doesn&apos;t exist.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href="/en" className="btn btn-gold">Home page</Link>
              <Link href="/zh" className="btn btn-line" lang="zh-Hans">返回首页</Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
