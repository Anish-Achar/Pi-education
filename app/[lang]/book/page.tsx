import { TrialForm } from "@/components/Forms";
import { d, PageHead } from "@/components/ui";
import { getDict, href } from "@/lib/i18n";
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
  return (
    <>
      <PageHead eyebrow={p.eyebrow} title={p.title} lede={p.lede} />
      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div className="reveal">
            <h2 className="h-card">{p.coverTitle}</h2>
            <ul className="check mt-4 grid gap-2.5">{p.cover.map((c) => <li key={c}>{c}</li>)}</ul>
            <p className="muted mt-8 text-[0.95rem]">
              {t.cta.or}{" "}
              <a href={`mailto:${site.email}`} className="link">{site.email}</a>
            </p>
          </div>
          <div className="card reveal p-6 sm:p-8" style={d(80)}>
            <TrialForm t={t.form} privacyHref={href(lang, "/privacy")} />
          </div>
        </div>
      </section>
    </>
  );
}
