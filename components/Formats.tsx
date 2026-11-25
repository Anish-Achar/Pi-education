import type { Dict } from "@/content/en";
import { d } from "@/components/ui";

/** One-to-one vs pair: dots show the student count, gold for the tutor. */
export function Formats({ t }: { t: Dict }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {t.classesPage.formats.map((f, i) => (
        <article key={f.title} className="card lift reveal flex flex-col p-7" style={d(i * 80)}>
          <div className="flex items-end gap-2" aria-hidden="true">
            <span className="h-7 w-7 rounded-full bg-gold" />
            {Array.from({ length: i + 1 }).map((_, k) => (
              <span key={k} className="h-5 w-5 rounded-full bg-navy" />
            ))}
          </div>
          <h3 className="h-card mt-5">{f.title}</h3>
          <p className="muted mt-2">{f.text}</p>
          <ul className="check mt-5 grid gap-2 text-[0.97rem]">
            {f.points.map((pt) => <li key={pt}>{pt}</li>)}
          </ul>
        </article>
      ))}
    </div>
  );
}
