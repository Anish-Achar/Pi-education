"use client";

import { useId, useState } from "react";
import type { FormEvent } from "react";
import type { Dict } from "@/content/en";
import { site } from "@/site.config";

type Status = "idle" | "sending" | "sent" | "mail" | "error";

export function ContactForm({ t }: { t: Dict["contactPage"]["form"] }) {
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data.company) return; // spam trap
    if (!site.contactFormEndpoint) {
      const body = `${t.name}: ${data.name}\n${t.email}: ${data.email}\n${t.year}: ${data.year}\n${t.subject}: ${data.subject}\n\n${data.message}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Pi Education enquiry")}&body=${encodeURIComponent(body)}`;
      setStatus("mail");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(site.contactFormEndpoint, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const f = (name: string) => `${id}-${name}`;
  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-[0.9rem] font-medium" htmlFor={f("name")}>
          {t.name}
          <input id={f("name")} name="name" required autoComplete="name" className="field" />
        </label>
        <label className="grid gap-1.5 text-[0.9rem] font-medium" htmlFor={f("email")}>
          {t.email}
          <input id={f("email")} name="email" type="email" required autoComplete="email" className="field" />
        </label>
        <label className="grid gap-1.5 text-[0.9rem] font-medium" htmlFor={f("year")}>
          {t.year}
          <select id={f("year")} name="year" className="field">
            {t.yearOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5 text-[0.9rem] font-medium" htmlFor={f("subject")}>
          {t.subject}
          <input id={f("subject")} name="subject" className="field" />
        </label>
      </div>
      <label className="grid gap-1.5 text-[0.9rem] font-medium" htmlFor={f("message")}>
        {t.message}
        <textarea id={f("message")} name="message" required className="field" />
      </label>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute h-0 w-0 opacity-0" />
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-navy" disabled={status === "sending"}>
          {status === "sending" ? t.sending : t.send}
        </button>
        <p role="status" aria-live="polite" className="text-[0.9rem] text-ink-2">
          {status === "sent" ? t.sent : status === "mail" ? t.mail : status === "error" ? t.error : ""}
        </p>
      </div>
    </form>
  );
}
