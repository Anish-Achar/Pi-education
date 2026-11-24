import { BookingPanel } from "@/components/BookingPanel";
import { Btn, d, PageHead } from "@/components/ui";
import { getDict } from "@/lib/i18n";
import { meta } from "@/lib/meta";
import { site } from "@/site.config";

export async function generateMetadata({ params }: PageProps<"/[lang]/book">) {
  const { lang } = await params;
  return meta(lang, "/book", getDict(lang).bookPage.title);
}

export default async function Book({ params }: PageProps<"/[lang]/book">) {
  const { lang } = await params;
  const t = getDict(lang);
  const p = t.bookPage;
  const calLink = site.booking.calLink.trim();
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Free trial class")}`;
  return (
    <>
      <PageHead eyebrow={p.eyebrow} title={p.title} lede={p.lede} />
      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div className="reveal">
            <h2 className="h-card">{p.coverTitle}</h2>
            <ul className="check mt-4 grid gap-2.5">{p.cover.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
          <div className="reveal" style={d(80)}>
            {calLink ? (
              <div className="card overflow-hidden"><BookingPanel calLink={calLink} /></div>
            ) : (
              <div className="card p-8 sm:p-10">
                <p className="ph">✎ {t.common.placeholder} · Cal.com</p>
                <h2 className="h-section mt-5">{p.soonTitle}</h2>
                <p className="muted mt-3 max-w-[48ch]">{p.soonText}</p>
                <div className="mt-7"><Btn href={mailto} variant="navy">{p.soonButton}</Btn></div>
                <p className="mt-4 text-[0.9rem] text-ink-3">{site.email}</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
