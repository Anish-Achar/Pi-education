import { CtaBand } from "@/components/CtaBand";
import { CredentialsCard, TutorCard } from "@/components/cards";
import { d, PageHead } from "@/components/ui";
import { getDict, href } from "@/lib/i18n";
import { meta } from "@/lib/meta";
import { visibleTutors } from "@/site.config";
import { DRAFT } from "@/lib/draft";

export async function generateMetadata({ params }: PageProps<"/[lang]/tutors">) {
  const { lang } = await params;
  return meta(lang, "/tutors", getDict(lang).tutorsPage.title);
}

export default async function Tutors({ params }: PageProps<"/[lang]/tutors">) {
  const { lang } = await params;
  const t = getDict(lang);
  return (
    <>
      <PageHead eyebrow={t.tutorsPage.eyebrow} title={t.tutorsPage.title} lede={t.tutorsPage.lede}>
        <ul className="flex flex-wrap gap-2">
          {t.tutorsPage.badges.map((b) => (
            <li key={b} className="rounded-full bg-navy px-4 py-2 text-[0.9rem] font-semibold text-white">{b}</li>
          ))}
        </ul>
      </PageHead>
      <section className="section">
        <h2 className="sr-only">{t.tutorsPage.title}</h2>
        <div className="wrap grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visibleTutors(DRAFT).map((tutor, i) => (
            <div key={i} className="reveal" style={d(i * 70)}><TutorCard tutor={tutor} t={t} /></div>
          ))}
          {visibleTutors(DRAFT).length % 4 !== 0 ? (
            <div className="reveal" style={d(200)}><CredentialsCard t={t} bookHref={href(lang, "/book")} /></div>
          ) : null}
        </div>
      </section>
      <CtaBand lang={lang} t={t} />
    </>
  );
}
