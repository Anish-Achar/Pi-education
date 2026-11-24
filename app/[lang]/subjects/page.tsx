import { CtaBand } from "@/components/CtaBand";
import { SubjectList } from "@/components/cards";
import { d, PageHead, SectionTitle, Btn } from "@/components/ui";
import { getDict, href } from "@/lib/i18n";
import { meta } from "@/lib/meta";

export async function generateMetadata({ params }: PageProps<"/[lang]/subjects">) {
  const { lang } = await params;
  return meta(lang, "/subjects", getDict(lang).subjectsPage.title);
}

export default async function Subjects({ params }: PageProps<"/[lang]/subjects">) {
  const { lang } = await params;
  const t = getDict(lang);
  const p = t.subjectsPage;
  return (
    <>
      <PageHead eyebrow={p.eyebrow} title={p.title} lede={p.lede}>
        <Btn href={href(lang, "/book")}>{t.common.trialCta}</Btn>
      </PageHead>
      <section className="section">
        <h2 className="sr-only">{p.title}</h2>
        <div className="wrap grid gap-4 md:grid-cols-2">
          <div className="reveal"><SubjectList t={t} level="lc" /></div>
          <div className="reveal" style={d(80)}><SubjectList t={t} level="jc" /></div>
        </div>
      </section>
      <section className="section mist">
        <div className="wrap">
          <SectionTitle title={p.formatsTitle} />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {p.formats.map((f, i) => (
              <article key={f.title} className="card reveal p-7" style={d(i * 80)}>
                <h3 className="h-card">{f.title}</h3>
                <p className="muted mt-2">{f.text}</p>
                <ul className="check mt-5 grid gap-2">
                  {f.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid gap-6 md:grid-cols-2">
          <div className="card reveal p-7">
            <h2 className="h-card">{p.notesTitle}</h2>
            <p className="muted mt-2">{p.notesText}</p>
          </div>
          <div className="card reveal p-7" style={d(80)}>
            <h2 className="h-card">{t.home.masterclass.title}</h2>
            <p className="muted mt-2">{t.home.masterclass.text}</p>
          </div>
        </div>
      </section>
      <CtaBand lang={lang} t={t} />
    </>
  );
}
