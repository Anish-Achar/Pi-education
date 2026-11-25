import { CtaBand } from "@/components/CtaBand";
import { Formats } from "@/components/Formats";
import { SubjectList } from "@/components/cards";
import { Btn, d, PageHead, SectionTitle } from "@/components/ui";
import { getDict, href } from "@/lib/i18n";
import { meta } from "@/lib/meta";

export async function generateMetadata({ params }: PageProps<"/[lang]/classes">) {
  const { lang } = await params;
  return meta(lang, "/classes", getDict(lang).classesPage.title);
}

export default async function Classes({ params }: PageProps<"/[lang]/classes">) {
  const { lang } = await params;
  const t = getDict(lang);
  const p = t.classesPage;
  const h = t.home;
  return (
    <>
      <PageHead eyebrow={p.eyebrow} title={p.title} lede={p.lede}>
        <Btn href={href(lang, "/book")}>{t.common.trialCta}</Btn>
      </PageHead>

      <section className="section">
        <h2 className="sr-only">{h.formatsTitle}</h2>
        <div className="wrap"><Formats t={t} /></div>
      </section>

      <section className="section mist">
        <div className="wrap">
          <SectionTitle eyebrow={h.methodEyebrow} title={h.methodTitle} />
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {h.method.map((m, i) => (
              <li key={m.title} className="card reveal p-7" style={d(i * 90)}>
                <span className="num grid h-10 w-10 place-items-center rounded-full bg-navy font-serif text-[1.2rem] font-semibold text-white">{i + 1}</span>
                <h3 className="h-card mt-5">{m.title}</h3>
                <p className="muted mt-2">{m.text}</p>
              </li>
            ))}
          </ol>
          <p className="reveal mt-6 max-w-[70ch] border-l-4 border-gold pl-4 text-[1.05rem] text-ink-2">{h.pace}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-2">
          <div className="reveal">
            <h2 className="h-section">{p.detailsTitle}</h2>
            <ul className="check mt-6 grid gap-3 text-[1.05rem]">{p.details.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="grid gap-4">
            <div className="card reveal p-7" style={d(80)}>
              <h2 className="h-card">{p.masterTitle}</h2>
              <p className="muted mt-2">{p.masterText}</p>
            </div>
            <div className="card reveal p-7" style={d(140)}>
              <h2 className="h-card">{p.feesTitle}</h2>
              <p className="muted mt-2">{p.feesText}</p>
              <div className="mt-5"><Btn href={href(lang, "/contact")} variant="line" small>{p.feesCta}</Btn></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section mist">
        <div className="wrap">
          <SectionTitle title={h.subjectsTitle} lede={h.subjectsLede} />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <div className="reveal"><SubjectList t={t} level="lc" /></div>
            <div className="reveal" style={d(80)}><SubjectList t={t} level="jc" /></div>
          </div>
        </div>
      </section>

      <CtaBand lang={lang} t={t} />
    </>
  );
}
