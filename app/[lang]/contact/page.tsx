import { ContactForm } from "@/components/Forms";
import { Btn, d, PageHead } from "@/components/ui";
import { getDict, href } from "@/lib/i18n";
import { meta } from "@/lib/meta";
import { site } from "@/site.config";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  return meta(lang, "/contact", getDict(lang).contactPage.title);
}

export default async function Contact({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  const t = getDict(lang);
  const p = t.contactPage;
  return (
    <>
      <PageHead eyebrow={p.eyebrow} title={p.title} lede={p.lede} />
      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="reveal">
            <p className="eyebrow">{p.emailLabel}</p>
            <a href={`mailto:${site.email}`} className="link mt-2 block text-[1.15rem] font-semibold break-words">{site.email}</a>
            <p className="muted mt-4">{p.languages}</p>
            <div className="card grid-bg mt-10 p-6">
              <h2 className="h-card">{p.trialTitle}</h2>
              <p className="muted mt-2 text-[0.97rem]">{p.trialText}</p>
              <div className="mt-5"><Btn href={href(lang, "/book")}>{t.common.trialCta}</Btn></div>
            </div>
          </div>
          <div className="card reveal p-6 sm:p-8" style={d(80)}>
            <ContactForm t={t.form} privacyHref={href(lang, "/privacy")} />
          </div>
        </div>
      </section>
    </>
  );
}
