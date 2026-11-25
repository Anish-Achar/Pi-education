import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { ReviewCard } from "@/components/cards";
import { d, PageHead } from "@/components/ui";
import { getDict } from "@/lib/i18n";
import { meta } from "@/lib/meta";
import { site } from "@/site.config";

export async function generateMetadata({ params }: PageProps<"/[lang]/reviews">) {
  const { lang } = await params;
  return meta(lang, "/reviews", getDict(lang).reviewsPage.title);
}

export default async function Reviews({ params }: PageProps<"/[lang]/reviews">) {
  const { lang } = await params;
  if (!site.showReviews) notFound();
  const t = getDict(lang);
  return (
    <>
      <PageHead eyebrow={t.reviewsPage.eyebrow} title={t.reviewsPage.title} />
      <section className="section">
        <div className="wrap grid gap-4 md:grid-cols-3">
          {site.reviews.map((r, i) => (
            <div key={i} className="reveal" style={d(i * 80)}><ReviewCard review={r} t={t} /></div>
          ))}
        </div>
      </section>
      <CtaBand lang={lang} t={t} />
    </>
  );
}
