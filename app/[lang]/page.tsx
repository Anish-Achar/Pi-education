import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Formats } from "@/components/Formats";
import { ResultsCard, ReviewCard, SubjectList, CredentialsCard, TutorCard } from "@/components/cards";
import { CountUp } from "@/components/CountUp";
import { Rich } from "@/components/Rich";
import { Symbols } from "@/components/Symbols";
import { Btn, d, SectionTitle } from "@/components/ui";
import { LC_SUBJECTS, JC_SUBJECTS } from "@/components/cards";
import { getDict, href } from "@/lib/i18n";
import { meta } from "@/lib/meta";
import mark from "@/public/brand/logo-mark-white.png";
import zeyu from "@/public/tutors/zeyu-huang.jpg";
import { site, siteUrl, visibleTutors } from "@/site.config";
import { DRAFT } from "@/lib/draft";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  return meta(lang, "/");
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  const t = getDict(lang);
  const h = t.home;

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: site.name,
    url: siteUrl,
    logo: `${siteUrl}/brand/logo-full.png`,
    email: site.email,
    description: t.meta.description,
    slogan: t.common.tagline,
    areaServed: { "@type": "Country", name: "Ireland" },
    founder: { "@type": "Person", name: "Zeyu Huang", alternateName: "Kobe" },
    availableLanguage: ["English", "Chinese"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c") }} />
      {/* hero */}
      <section className="grid-bg relative overflow-hidden border-b border-line">
        <Symbols className="max-md:opacity-60" />
        <div className="wrap relative grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="eyebrow rise">{h.eyebrow}</p>
            <h1 className="h-display rise mt-4" style={d(80)}><Rich text={h.title} delay={650} /></h1>
            <p className="lede rise mt-6 max-w-[48ch]" style={d(160)}>{h.lede}</p>
            <div className="rise mt-8 flex flex-wrap gap-3" style={d(240)}>
              <Btn href={href(lang, "/book")}>{t.common.trialCta}</Btn>
              <Btn href={href(lang, "/classes")} variant="line" arrow={false}>{h.secondary}</Btn>
            </div>
          </div>
          <div className="rise mx-auto w-full max-w-[440px]" style={d(300)}>
            <ResultsCard t={t} />
          </div>
        </div>
        <dl className="wrap relative grid grid-cols-2 gap-3 pb-10 lg:grid-cols-4">
          {h.stats.map((s, i) => (
            <div key={s.value} className="stat rise flex flex-col-reverse gap-1.5" style={d(420 + i * 80)}>
              <dt className="text-[0.88rem] leading-snug text-ink-2">{s.label}</dt>
              <dd className="font-serif text-[2.3rem] leading-none font-bold text-navy">
                <CountUp value={s.value} />
              </dd>
            </div>
          ))}
        </dl>
        {/* subjects drifting past */}
        <div className="ticker relative border-t border-line bg-paper/70 py-4" aria-hidden="true">
          {[0, 1].map((k) => (
            <ul key={k} className="ticker-track">
              {[...LC_SUBJECTS.map((x) => `${t.levels.lc} · ${t.subjectNames[x]}`), ...JC_SUBJECTS.map((x) => `${t.levels.jc} · ${t.subjectNames[x]}`)].map((x) => (
                <li key={x} className="rounded-[10px] border border-line-2 bg-paper px-3.5 py-1.5 text-[0.85rem] font-semibold whitespace-nowrap text-navy">{x}</li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* never big classes */}
      <section className="on-dark grid-bg-dark relative overflow-hidden bg-navy text-white">
        <Image src={mark} alt="" aria-hidden="true" className="pointer-events-none absolute -right-16 -bottom-24 w-[420px] opacity-[0.07] max-md:w-[280px]" />
        <div className="wrap relative grid items-center gap-8 py-16 md:grid-cols-[1fr_1.1fr] md:py-20">
          <h2 className="h-section reveal"><Rich text={h.smallTitle} delay={300} /></h2>
          <p className="reveal text-[1.15rem] leading-relaxed text-white/85" style={d(80)}>{h.smallText}</p>
        </div>
      </section>

      {/* method */}
      <section className="section">
        <div className="wrap">
          <SectionTitle eyebrow={h.methodEyebrow} title={h.methodTitle} />
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {h.method.map((m, i) => (
              <li key={m.title} className="card lift reveal p-7" style={d(i * 90)}>
                <span className="nbadge">{i + 1}</span>
                <h3 className="h-card mt-5">{m.title}</h3>
                <p className="muted mt-2">{m.text}</p>
              </li>
            ))}
          </ol>
          <p className="reveal mt-6 max-w-[70ch] border-l-4 border-gold pl-4 text-[1.05rem] text-ink-2">{h.pace}</p>
        </div>
      </section>

      {/* why */}
      <section className="section mist">
        <div className="wrap">
          <SectionTitle title={h.whyTitle} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {h.why.map((w, i) => (
              <article key={w.title} className="card lift reveal p-6" style={d((i % 3) * 70)}>
                <span className="block h-1 w-10 rounded-full bg-gold" aria-hidden="true" />
                <h3 className="h-card mt-4">{w.title}</h3>
                <p className="muted mt-2 text-[0.98rem]">{w.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* formats */}
      <section className="section">
        <div className="wrap">
          <SectionTitle title={h.formatsTitle} />
          <div className="mt-10"><Formats t={t} /></div>
        </div>
      </section>

      {/* founder */}
      <section className="section mist">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div className="reveal relative mx-auto w-full max-w-[420px] lg:order-2">
            <Image src={zeyu} alt="Zeyu “Kobe” Huang, founder of Pi Education" placeholder="blur" sizes="(min-width: 1024px) 420px, 90vw" className="aspect-[4/5] w-full rounded-[20px] object-cover object-top shadow-[0_30px_60px_-30px_rgb(16_39_68/0.45)]" />
            <div className="absolute -bottom-5 -left-4 rounded-2xl bg-navy px-5 py-3 text-white shadow-[0_20px_40px_-20px_rgb(16_39_68/0.6)]">
              <span className="num block font-serif text-[2rem] leading-none font-semibold">{site.founderPoints}</span>
              <span className="text-[0.8rem] text-white/80">{h.stats[3].label}</span>
            </div>
          </div>
          <div>
            <SectionTitle eyebrow={h.founderEyebrow} title={h.founderTitle} />
            <p className="lede reveal mt-5" style={d(120)}>{h.founderText}</p>
          </div>
        </div>
      </section>

      {/* subjects */}
      <section className="section">
        <div className="wrap">
          <SectionTitle title={h.subjectsTitle} lede={h.subjectsLede} />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <div className="reveal"><SubjectList t={t} level="lc" /></div>
            <div className="reveal" style={d(80)}><SubjectList t={t} level="jc" /></div>
          </div>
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
            {visibleTutors(DRAFT).map((tutor, i) => (
              <div key={i} className="reveal" style={d(i * 70)}><TutorCard tutor={tutor} t={t} /></div>
            ))}
            {visibleTutors(DRAFT).length % 4 !== 0 ? (
              <div className="reveal" style={d(200)}><CredentialsCard t={t} bookHref={href(lang, "/book")} /></div>
            ) : null}
          </div>
        </div>
      </section>

      {/* how to start */}
      <section className="section">
        <div className="wrap">
          <SectionTitle title={h.howTitle} />
          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {h.how.map((step, i) => (
              <li key={step.title} className="card lift reveal p-6" style={d(i * 80)}>
                <span className="nbadge nbadge-gold">{i + 1}</span>
                <h3 className="h-card mt-4">{step.title}</h3>
                <p className="muted mt-2 text-[0.98rem]">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {site.showReviews ? (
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
      ) : null}

      {/* faq */}
      <section className={site.showReviews ? "section" : "section mist"}>
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionTitle title={h.faqTitle} />
            <div className="reveal mt-6"><Btn href={href(lang, "/faq")} variant="line" small>{t.common.seeAll}</Btn></div>
          </div>
          <div className="reveal"><Faq items={t.faqPage.items.slice(0, 5)} /></div>
        </div>
      </section>

      <CtaBand lang={lang} t={t} />
    </>
  );
}
