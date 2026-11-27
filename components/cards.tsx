import Image from "next/image";
import Link from "next/link";
import { DRAFT } from "@/lib/draft";
import { CountUp } from "@/components/CountUp";
import { Ph, PhBlock } from "@/components/ui";
import markWhite from "@/public/brand/logo-mark-white.png";
import type { Dict } from "@/content/en";
import { site, type Review, type Tutor } from "@/site.config";

type Row = { label: React.ReactNode; grade: string; points: string };

/**
 * The founder's Leaving Cert, set out like a results statement:
 * six H1s at 100 points each, plus the 25-point Higher Level Maths bonus = 625.
 * Higher Level Maths is known; the other five come from site.config.ts. Until all
 * five are filled in, the live site shows them as one "Five other subjects" row.
 */
export function ResultsCard({ t }: { t: Dict }) {
  const r = t.home.results;
  const sep = /^[a-z]/i.test(r.hl) ? " " : "";
  const others = site.founderOtherSubjects;
  const rows: Row[] = [{ label: `${r.hl}${sep}${r.maths}`, grade: "H1", points: "100" }];
  if (others.length === 5) {
    others.forEach((s) => rows.push({ label: t.subjectNames[s] ?? s, grade: "H1", points: "100" }));
  } else if (DRAFT) {
    for (let i = 2; i <= 6; i++) rows.push({ label: <Ph label={`${r.subject} ${i}`} />, grade: "H1", points: "100" });
  } else {
    rows.push({ label: r.others, grade: "H1 × 5", points: "500" });
  }
  return (
    <figure className="card overflow-hidden shadow-[0_30px_60px_-30px_rgb(19_41_75/0.35)]">
      <figcaption className="flex items-center justify-between bg-navy px-6 py-4 text-white">
        <span className="text-[0.8rem] font-semibold tracking-[0.12em] uppercase">{r.label}</span>
        <Image src={markWhite} alt="" aria-hidden="true" className="h-7 w-auto" />
      </figcaption>
      <table className="num rows-in w-full text-[0.95rem]">
        <thead className="sr-only">
          <tr><th>{r.subject}</th><th>Grade</th><th>{t.common.points}</th></tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-line" style={{ "--i": i } as React.CSSProperties}>
              <td className="px-6 py-3">{row.label}</td>
              <td className="px-2 py-3 font-semibold whitespace-nowrap text-navy">{row.grade}</td>
              <td className="px-6 py-3 text-right">{row.points}</td>
            </tr>
          ))}
          <tr className="border-b border-line text-ink-2" style={{ "--i": rows.length } as React.CSSProperties}>
            <td className="px-6 py-3" colSpan={2}>{r.bonus}</td>
            <td className="px-6 py-3 text-right">+25</td>
          </tr>
        </tbody>
        <tfoot>
          <tr className="bg-mist" style={{ "--i": rows.length + 1 } as React.CSSProperties}>
            <td className="px-6 py-4 font-semibold" colSpan={2}>{r.total}</td>
            <td className="px-6 py-4 text-right font-serif text-[2rem] leading-none font-semibold text-navy">
              <CountUp value={String(site.founderPoints)} duration={1800} />
            </td>
          </tr>
        </tfoot>
      </table>
      <p className="px-6 py-4 text-[0.85rem] text-ink-3">{r.note}</p>
    </figure>
  );
}

function initials(name: string) {
  return name.replace(/[“”"].*?[“”"]/g, "").split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("");
}

export function TutorCard({ tutor, t }: { tutor: Tutor; t: Dict }) {
  const showTeaches = tutor.subjects.length > 0 || DRAFT;
  return (
    <article className="card lift flex h-full flex-col overflow-hidden">
      {tutor.photo ? (
        <Image src={tutor.photo} alt={tutor.name ?? ""} width={800} height={800} sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw" className="aspect-square w-full object-cover object-top" />
      ) : DRAFT || !tutor.name ? (
        <PhBlock label={t.common.placeholder + " · photo"} className="aspect-square w-full rounded-none border-x-0 border-t-0" />
      ) : (
        <div className="grid aspect-square w-full place-items-center bg-mist font-serif text-[4rem] font-bold text-navy" aria-hidden="true">
          {initials(tutor.name)}
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="h-card">{tutor.name ?? <Ph label={t.common.placeholder + " · name"} />}</h3>
          {tutor.points ? (
            <span className="num shrink-0 rounded-full bg-navy px-2.5 py-1 text-[0.8rem] font-semibold text-white">
              {tutor.points} {t.common.points}
            </span>
          ) : DRAFT ? (
            <Ph label="--- pts" />
          ) : null}
        </div>
        {tutor.founder ? <p className="eyebrow mt-1">{t.common.founder}</p> : null}
        <dl className="mt-4 grid gap-2.5 text-[0.9rem]">
          <div>
            <dt className="text-ink-3">{t.tutorsPage.course}</dt>
            <dd>{tutor.course ? `${tutor.course}, ${t.common.tcd}` : DRAFT ? <Ph label={`${t.common.placeholder} · ${t.common.tcd}`} /> : t.common.tcd}</dd>
          </div>
          {tutor.grades?.length ? (
            <div>
              <dt className="text-ink-3">{t.tutorsPage.grades}</dt>
              <dd className="mt-1 flex flex-wrap gap-1.5">
                {tutor.grades.map(([g, sub]) => (
                  <span key={sub} className={`rounded-md px-2 py-0.5 text-[0.8rem] font-semibold ${g === "H1" ? "bg-navy text-white" : "bg-mist text-navy"}`}>
                    {g} · {t.subjectNames[sub] ?? sub}
                  </span>
                ))}
              </dd>
            </div>
          ) : null}
          {showTeaches ? (
            <div>
              <dt className="text-ink-3">{t.tutorsPage.teaches}</dt>
              <dd>{tutor.subjects.length ? tutor.subjects.map((s) => t.subjectNames[s] ?? s).join(", ") : <Ph label={`${t.common.placeholder} · subjects`} />}</dd>
            </div>
          ) : null}
        </dl>
      </div>
    </article>
  );
}

/** Fills out the tutor grid: what every Pi tutor has, and a way to meet one. */
export function CredentialsCard({ t, bookHref }: { t: Dict; bookHref: string }) {
  return (
    <article className="card grid-bg-dark flex h-full flex-col overflow-hidden bg-navy p-6 text-white">
      <h3 className="h-card text-white">{t.tutorsPage.everyTitle}</h3>
      <ul className="mt-5 grid gap-3 text-[0.95rem]">
        {t.tutorsPage.badges.map((b) => (
          <li key={b} className="flex items-start gap-3">
            <span className="mt-[0.35em] h-2.5 w-2.5 flex-none rounded-full bg-gold" aria-hidden="true" />
            {b}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-8">
        <Link href={bookHref} className="btn btn-gold btn-sm w-full">{t.tutorsPage.everyCta}</Link>
      </div>
    </article>
  );
}

export function ReviewCard({ review, t }: { review: Review; t: Dict }) {
  return (
    <figure className="card flex h-full flex-col p-6">
      <span className="font-serif text-[2.6rem] leading-none text-navy" aria-hidden="true">“</span>
      <blockquote className="mt-1 flex-1 text-[1.02rem]">
        {review.quote ?? <PhBlock label={`${t.common.placeholder} · review`} className="min-h-[96px]" />}
      </blockquote>
      <figcaption className="mt-5 text-[0.9rem]">
        <span className="font-semibold">{review.name ?? <Ph label="name" />}</span>
        <span className="block text-ink-3">{review.who ?? <Ph label="e.g. parent of a 6th-year student" />}</span>
      </figcaption>
    </figure>
  );
}

export const LC_SUBJECTS = ["Maths", "Applied Maths", "Physics", "Chemistry", "Biology", "English"];
export const JC_SUBJECTS = ["Maths", "Science", "English"];

export function SubjectList({ t, level }: { t: Dict; level: "lc" | "jc" }) {
  const list = level === "lc" ? LC_SUBJECTS : JC_SUBJECTS;
  return (
    <div className="card h-full p-6">
      <h3 className="h-card">{t.levels[level]}</h3>
      <ul className="mt-4 flex flex-wrap gap-2">
        {list.map((s) => (
          <li key={s} className="rounded-full border border-line-2 bg-paper px-3.5 py-1.5 text-[0.95rem]">
            {t.subjectNames[s]}
          </li>
        ))}
      </ul>
    </div>
  );
}
