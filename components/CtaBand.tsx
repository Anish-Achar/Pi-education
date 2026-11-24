import { Btn } from "@/components/ui";
import type { Dict } from "@/content/en";
import { href } from "@/lib/i18n";
import { site } from "@/site.config";

export function CtaBand({ lang, t }: { lang: string; t: Dict }) {
  return (
    <section className="bg-navy text-white">
      <div className="wrap grid items-center gap-8 py-16 md:grid-cols-[1.4fr_1fr] md:py-20">
        <div>
          <h2 className="h-section reveal">{t.cta.title}</h2>
          <p className="reveal mt-4 max-w-[48ch] text-[1.1rem] text-white/80">{t.cta.text}</p>
        </div>
        <div className="reveal flex flex-col items-start gap-3 md:items-end">
          <Btn href={href(lang, "/book")}>{t.common.trialCta}</Btn>
          <p className="text-[0.9rem] text-white/75">
            {t.cta.or}{" "}
            <a href={`mailto:${site.email}`} className="underline underline-offset-3">
              {site.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
