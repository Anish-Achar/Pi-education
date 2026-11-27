import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Btn, d, PageHead } from "@/components/ui";
import { getDict, href } from "@/lib/i18n";
import { meta } from "@/lib/meta";

export async function generateMetadata({ params }: PageProps<"/[lang]/faq">) {
  const { lang } = await params;
  return meta(lang, "/faq", getDict(lang).faqPage.title);
}

export default async function FaqPage({ params }: PageProps<"/[lang]/faq">) {
  const { lang } = await params;
  const t = getDict(lang);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faqPage.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHead eyebrow={t.faqPage.eyebrow} title={t.faqPage.title} />
      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
          <div className="reveal"><Faq items={t.faqPage.items} /></div>
          <aside className="reveal" style={d(100)}>
            <div className="card grid-bg p-7 lg:sticky lg:top-[100px]">
              <h2 className="h-card">{t.faqPage.askTitle}</h2>
              <p className="muted mt-2 text-[0.97rem]">{t.faqPage.askText}</p>
              <div className="mt-6 grid gap-3">
                <Btn href={href(lang, "/book")} className="w-full">{t.common.trialCta}</Btn>
                <Btn href={href(lang, "/contact")} variant="line" arrow={false} className="w-full">{t.nav.contact}</Btn>
              </div>
            </div>
          </aside>
        </div>
      </section>
      <CtaBand lang={lang} t={t} />
    </>
  );
}
