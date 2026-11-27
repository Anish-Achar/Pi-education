import { CtaBand } from "@/components/CtaBand";
import { ResultsCard } from "@/components/cards";
import Image from "next/image";
import { d, PageHead, SectionTitle } from "@/components/ui";
import zeyu from "@/public/tutors/zeyu-huang.jpg";
import { getDict } from "@/lib/i18n";
import { meta } from "@/lib/meta";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  return meta(lang, "/about", getDict(lang).aboutPage.eyebrow);
}

export default async function About({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  const t = getDict(lang);
  const p = t.aboutPage;
  return (
    <>
      <PageHead eyebrow={p.eyebrow} title={p.title} lede={p.lede} />
      <section className="section">
        <div className="wrap grid items-start gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionTitle title={p.storyTitle} />
            <div className="reveal mt-6 grid gap-4 text-[1.05rem] text-ink-2">
              {p.story.map((para) => <p key={para}>{para}</p>)}
            </div>
            <figure className="reveal mt-8 flex items-center gap-5">
              <Image src={zeyu} alt="Zeyu “Kobe” Huang" placeholder="blur" sizes="112px" className="h-28 w-28 rounded-full object-cover ring-4 ring-gold" />
              <figcaption>
                <span className="block font-semibold">Zeyu “Kobe” Huang</span>
                <span className="text-[0.95rem] text-ink-3">{t.common.founder} · {t.home.stats[3].value} {t.common.points}</span>
              </figcaption>
            </figure>
          </div>
          <div className="reveal mx-auto w-full max-w-[420px]" style={d(100)}><ResultsCard t={t} /></div>
        </div>
      </section>
      <section className="section mist">
        <div className="wrap">
          <SectionTitle title={p.valuesTitle} />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {p.values.map((v, i) => (
              <article key={v.title} className="card reveal p-7" style={d(i * 80)}>
                <h3 className="h-card">{v.title}</h3>
                <p className="muted mt-2">{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand lang={lang} t={t} />
    </>
  );
}
