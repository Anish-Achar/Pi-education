import { PageHead } from "@/components/ui";
import { getDict } from "@/lib/i18n";
import { DRAFT } from "@/lib/draft";
import { meta } from "@/lib/meta";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  return meta(lang, "/privacy", getDict(lang).privacyPage.title);
}

export default async function Privacy({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  const t = getDict(lang);
  const p = t.privacyPage;
  return (
    <>
      <PageHead eyebrow={p.eyebrow} title={p.title} lede={p.lede} />
      <section className="section">
        <div className="wrap"><div className="max-w-[760px]">
          {DRAFT ? <p className="ph">✎ {p.draft}</p> : null}
          {p.sections.map((s) => (
            <div key={s.h} className="mt-10">
              <h2 className="h-card">{s.h}</h2>
              <p className="muted mt-2">{s.p}</p>
            </div>
          ))}
        </div></div>
      </section>
    </>
  );
}
