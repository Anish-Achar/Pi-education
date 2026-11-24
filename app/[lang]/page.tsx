import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Price, ResultsCard, ReviewCard, SubjectList, TutorCard } from "@/components/cards";
import { Btn, d, Ph, SectionTitle } from "@/components/ui";
import { getDict, href } from "@/lib/i18n";
import { meta } from "@/lib/meta";
import { site } from "@/site.config";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  return meta(lang, "/");
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  const t = getDict(lang);
  const h = t.home;

  return (
    <>
      {/* hero */}
      <section className="mist overflow-hidden border-b border-line">
        <div className="wrap grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="eyebrow rise">{h.eyebrow}</p>
            <h1 className="h-display rise mt-4" style={d(80)}>{h.title}</h1>
            <p className="lede rise mt-6 max-w-[50ch]" style={d(160)}>{h.lede}</p>
            <div className="rise mt-8 flex flex-wrap gap-3" style={d(240)}>
              <Btn href={href(lang, "/book")}>{t.common.trialCta}</Btn>
              <Btn href={href(lang, "/subjects")} variant="line" arrow={false}>{h.secondary}</Btn>
            </div>
          </div>
          <div className="rise mx-auto w-full max-w-[440px]" style={d(300)}>
            <ResultsCard t={t} />
          </div>
        </div>
        <ul className="wrap check grid gap-x-8 gap-y-3 border-t border-line py-6 text-[0.95rem] sm:grid-cols-2 lg:grid-cols-4">
          {h.trust.map((item, i) => (
            <li key={item} className="rise" style={d(400 + i * 60)}>
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* results so far */}
      <section className="section">
        <div className="wrap">
          <SectionTitle title={h.statsTitle} />
          <dl className="mt-10 grid gap-4 sm:grid-cols-3">
            {site.stats.map((s, i) => (
              <div key={s.key} className="card reveal p-6" style={d(i * 80)}>
                <dd className="num font-serif text-[2.6rem] leading-none font-semibold text-navy">
                  {s.value ?? <Ph label={t.common.placeholder} />}
                </dd>
                <dt className="muted mt-3">{h.statLabels[s.key]}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* subjects */}
      <section className="section mist">
        <div className="wrap">
          <SectionTitle title={h.subjectsTitle} lede={h.subjectsLede} />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <div className="reveal"><SubjectList t={t} level="lc" /></div>
            <div className="reveal" style={d(80)}><SubjectList t={t} level="jc" /></div>
          </div>
          <div className="card reveal mt-4 flex flex-wrap items-center justify-between gap-4 p-6" style={d(140)}>
            <div>
              <h3 className="h-card">{h.masterclass.title}</h3>
              <p className="muted mt-1 max-w-[60ch]">{h.masterclass.text}</p>
            </div>
            <Btn href={href(lang, "/subjects")} variant="line" small>{t.common.learnMore}</Btn>
          </div>
        </div>
      </section>

      {/* how it works */}
      <section className="section">
        <div className="wrap">
          <SectionTitle title={h.howTitle} />
          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {h.how.map((step, i) => (
              <li key={step.title} className="reveal border-t-2 border-navy pt-5" style={d(i * 80)}>
                <span className="num font-serif text-[1.6rem] font-semibold text-navy">{i + 1}</span>
                <h3 className="h-card mt-2">{step.title}</h3>
                <p className="muted mt-2 text-[0.98rem]">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* tutors */}
      <section className="section mist">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionTitle title={h.tutorsTitle} lede={h.tutorsLede} />
            <Btn href={href(lang, "/tutors")} variant="line" small>{t.common.seeAll}</Btn>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {site.tutors.map((tutor, i) => (
              <div key={i} className="reveal" style={d(i * 70)}><TutorCard tutor={tutor} t={t} /></div>
            ))}
          </div>
        </div>
      </section>

      {/* pricing preview */}
      <section className="section">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <SectionTitle title={h.pricingTitle} lede={h.pricingLede} />
          <div className="card reveal overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-mist text-[0.85rem] text-ink-2">
                <tr>
                  <th className="px-5 py-3 font-semibold"></th>
                  <th className="px-5 py-3 font-semibold">{t.pricingPage.oneToOne}</th>
                  <th className="px-5 py-3 font-semibold">{t.pricingPage.group}</th>
                </tr>
              </thead>
              <tbody>
                {(["lc", "jc"] as const).map((lv) => (
                  <tr key={lv} className="border-t border-line">
                    <th className="px-5 py-4 font-semibold">{t.levels[lv]}</th>
                    <td className="px-5 py-4"><Price value={site.prices[lv].oneToOne} t={t} /></td>
                    <td className="px-5 py-4"><Price value={site.prices[lv].group} t={t} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="border-t border-line px-5 py-3 text-[0.85rem] text-ink-3">{t.common.perLesson}</p>
          </div>
        </div>
      </section>

      {/* reviews */}
      <section className="section mist">
        <div className="wrap">
          <SectionTitle title={h.reviewsTitle} />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {site.reviews.map((r, i) => (
              <div key={i} className="reveal" style={d(i * 80)}><ReviewCard review={r} t={t} /></div>
            ))}
          </div>
        </div>
      </section>

      {/* faq */}
      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionTitle title={h.faqTitle} />
            <div className="reveal mt-6"><Btn href={href(lang, "/faq")} variant="line" small>{t.common.seeAll}</Btn></div>
          </div>
          <div className="reveal"><Faq items={t.faqPage.items.slice(0, 4)} /></div>
        </div>
      </section>

      <CtaBand lang={lang} t={t} />
    </>
  );
}
