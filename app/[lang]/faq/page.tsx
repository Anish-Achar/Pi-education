import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { PageHead } from "@/components/ui";
import { getDict } from "@/lib/i18n";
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
        <div className="wrap max-w-[860px]">
          <Faq items={t.faqPage.items} />
        </div>
      </section>
      <CtaBand lang={lang} t={t} />
    </>
  );
}
