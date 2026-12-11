import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Ph } from "@/components/ui";
import { DRAFT } from "@/lib/draft";
import type { Dict } from "@/content/en";
import { href, NAV } from "@/lib/i18n";
import { site } from "@/site.config";

export function Footer({ lang, t }: { lang: string; t: Dict }) {
  const b = site.business;
  const businessLine = [b.legalName, b.address, b.registration].filter(Boolean).join(" · ");
  return (
    <footer className="border-t border-line bg-paper" data-hide-sticky>
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo size={44} />
          <p className="eyebrow mt-4 !text-gold-ink">{t.common.tagline}</p>
          <p className="muted mt-3 max-w-[34ch] text-[0.95rem]">{t.footer.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow">{t.footer.pages}</p>
          <ul className="mt-4 grid gap-2 text-[0.95rem]">
            {NAV.map((item) => (
              <li key={item.key}>
                <Link href={href(lang, item.path)} className="muted hover:text-ink">
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
            <li>
              <Link href={href(lang, "/privacy")} className="muted hover:text-ink">
                {t.footer.privacy}
              </Link>
            </li>
            {site.showTerms || DRAFT ? (
              <li>
                <Link href={href(lang, "/terms")} className="muted hover:text-ink">
                  {t.footer.terms}
                </Link>
              </li>
            ) : null}
          </ul>
        </nav>
        <div>
          <p className="eyebrow">{t.footer.contact}</p>
          <ul className="mt-4 grid gap-2 text-[0.95rem]">
            <li>
              <a href={`mailto:${site.email}`} className="muted hover:text-ink">
                {site.email}
              </a>
            </li>
            <li>
              <Link href={href(lang, "/book")} className="muted hover:text-ink">
                {t.nav.book}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-2 border-t border-line py-5 text-[0.85rem] text-ink-3">
        <p>
          © {process.env.NEXT_PUBLIC_BUILD_YEAR ?? "2026"} {site.name}. {t.footer.rights}
        </p>
        <p>
          {t.footer.madeBy}
          <a href={site.creditUrl} className="underline decoration-current/40 underline-offset-2 hover:text-gold-ink hover:decoration-current">rezonance</a>
        </p>
        <p className="w-full">{t.footer.independent}</p>
        {businessLine ? (
          <p className="w-full">{businessLine}</p>
        ) : DRAFT ? (
          <p className="w-full"><Ph label={`${t.footer.business}: legal name · postal address · registration no.`} /></p>
        ) : null}
      </div>
    </footer>
  );
}
