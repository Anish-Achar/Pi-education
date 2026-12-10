import { notFound } from "next/navigation";
import { PageHead } from "@/components/ui";
import { getDict } from "@/lib/i18n";
import { DRAFT } from "@/lib/draft";
import { meta } from "@/lib/meta";
import { site } from "@/site.config";

export async function generateMetadata({ params }: PageProps<"/[lang]/terms">) {
  const { lang } = await params;
  return meta(lang, "/terms", getDict(lang).termsPage.title);
}

/** Hidden on the live site until Kobe confirms the terms (site.showTerms). */
export default async function Terms({ params }: PageProps<"/[lang]/terms">) {
  const { lang } = await params;
  if (!site.showTerms && !DRAFT) notFound();
  const p = getDict(lang).termsPage;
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
