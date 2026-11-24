import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Price } from "@/components/cards";
import { Btn, d, PageHead } from "@/components/ui";
import { getDict, href } from "@/lib/i18n";
import { meta } from "@/lib/meta";
import { site } from "@/site.config";

export async function generateMetadata({ params }: PageProps<"/[lang]/pricing">) {
  const { lang } = await params;
  return meta(lang, "/pricing", getDict(lang).pricingPage.title);
}

export default async function Pricing({ params }: PageProps<"/[lang]/pricing">) {
  const { lang } = await params;
  const t = getDict(lang);
  const p = t.pricingPage;
  return (
    <>
      <PageHead eyebrow={p.eyebrow} title={p.title} lede={p.lede} />
      <section className="section">
        <div className="wrap grid gap-4 md:grid-cols-2">
          {(["lc", "jc"] as const).map((lv, i) => (
            <article key={lv} className="card reveal flex flex-col p-7" style={d(i * 80)}>
              <h2 className="h-card">{t.levels[lv]}</h2>
              <dl className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-mist p-4">
                  <dt className="text-[0.85rem] text-ink-2">{p.oneToOne}</dt>
                  <dd className="mt-2 font-serif text-[2rem] leading-none font-semibold text-navy"><Price value={site.prices[lv].oneToOne} t={t} /></dd>
                </div>
                <div className="rounded-xl bg-mist p-4">
                  <dt className="text-[0.85rem] text-ink-2">{p.group}</dt>
                  <dd className="mt-2 font-serif text-[2rem] leading-none font-semibold text-navy"><Price value={site.prices[lv].group} t={t} /></dd>
                  <p className="mt-1 text-[0.8rem] text-ink-3">{p.perStudent}</p>
                </div>
              </dl>
              <p className="mt-3 text-[0.85rem] text-ink-3">{t.common.perLesson}</p>
              <div className="mt-auto pt-6"><Btn href={href(lang, "/book")} className="w-full">{t.common.trialCta}</Btn></div>
            </article>
          ))}
        </div>
        <div className="wrap mt-10">
          <div className="card reveal p-7">
            <h2 className="h-card">{p.included}</h2>
            <ul className="check mt-4 grid gap-2 sm:grid-cols-2">
              {p.includes.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        </div>
      </section>
      <section className="section mist">
        <div className="wrap max-w-[860px]">
          <Faq items={t.faqPage.items.filter((_, i) => [0, 3, 6].includes(i))} />
        </div>
      </section>
      <CtaBand lang={lang} t={t} />
    </>
  );
}
