"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import type { Dict } from "@/content/en";
import { site } from "@/site.config";

type Status = "idle" | "sending" | "sent" | "mail" | "error" | "needContact";
type F = Dict["form"];

/**
 * Sends a form to Netlify Forms (see site.config.ts), falling back to the
 * visitor's email app with everything filled in.
 */
function useSubmit(t: F, formName: string, subject: string, labels: Record<string, string>) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data.company) return; // spam trap: real visitors never fill this in
    if ("phone" in data && !data.phone?.trim() && !data.email?.trim()) {
      setStatus("needContact");
      return;
    }

    const openEmail = () => {
      const body = Object.entries(data)
        .filter(([k, v]) => k !== "company" && v.trim())
        .map(([k, v]) => `${labels[k] ?? k}: ${v}`)
        .join("\n");
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mail");
    };

    if (site.forms !== "netlify") return openEmail();

    // Netlify Forms: post to the static copy of the form in public/__forms.html
    setStatus("sending");
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ "form-name": formName, ...data }).toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      openEmail(); // not on Netlify (e.g. a local preview) or it failed: fall back to email
    }
  }

  const message =
    status === "sent" ? t.sent : status === "mail" ? t.mail : status === "error" ? t.error : status === "needContact" ? t.needContact : "";
  return { status, onSubmit, message };
}

function Field({ id, label, hint, children, wide }: { id: string; label: string; hint?: string; children: ReactNode; wide?: boolean }) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={id} className="block text-[0.9rem] font-semibold">
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
      {hint ? <p className="mt-1 text-[0.8rem] text-ink-3">{hint}</p> : null}
    </div>
  );
}

const Honeypot = () => (
  <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute h-0 w-0 opacity-0" />
);

function Footer({ status, label, t, message, privacyHref }: { status: Status; label: string; t: F; message: string; privacyHref: string }) {
  return (
    <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
      <p className="w-full text-[0.8rem] text-ink-3">
        {t.privacyNote}<Link href={privacyHref} className="link">{t.privacyLink}</Link>{t.privacyEnd}
      </p>
      <button type="submit" className="btn btn-gold" disabled={status === "sending"}>
        {status === "sending" ? t.sending : label}
      </button>
      <p role="status" aria-live="polite" className="text-[0.9rem] text-ink-2">
        {message}
      </p>
    </div>
  );
}

/** The free-trial request: everything Pi Education asked to collect. */
export function TrialForm({ t, privacyHref }: { t: F; privacyHref: string }) {
  const id = useId();
  const f = (n: string) => `${id}-${n}`;
  const labels = {
    parentName: t.parentName, phone: t.phone, email: t.email, schoolYear: t.schoolYear, examYear: t.examYear,
    subjects: t.subjects, times: t.times, heard: t.heard, message: t.message,
  };
  const { status, onSubmit, message } = useSubmit(t, "free-trial", "Free trial request", labels);

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" noValidate={false}>
      <Field id={f("parentName")} label={t.parentName} wide>
        <input id={f("parentName")} name="parentName" required autoComplete="name" className="field" />
      </Field>
      <Field id={f("phone")} label={t.phone}>
        <input id={f("phone")} name="phone" type="tel" autoComplete="tel" className="field" />
      </Field>
      <Field id={f("email")} label={t.email}>
        <input id={f("email")} name="email" type="email" autoComplete="email" className="field" />
      </Field>
      <p className="-mt-3 text-[0.8rem] text-ink-3 sm:col-span-2">{t.contactHint}</p>
      <Field id={f("schoolYear")} label={t.schoolYear}>
        <select id={f("schoolYear")} name="schoolYear" required className="field" defaultValue="">
          <option value="" disabled>{t.choose}</option>
          {t.schoolYears.map((o) => <option key={o}>{o}</option>)}
        </select>
      </Field>
      <Field id={f("examYear")} label={t.examYear}>
        <input id={f("examYear")} name="examYear" inputMode="numeric" placeholder={t.examYearHint} className="field" />
      </Field>
      <Field id={f("subjects")} label={t.subjects} wide>
        <input id={f("subjects")} name="subjects" required className="field" />
      </Field>
      <Field id={f("times")} label={t.times} wide>
        <input id={f("times")} name="times" placeholder={t.timesHint} className="field" />
      </Field>
      <Field id={f("heard")} label={t.heard} wide>
        <select id={f("heard")} name="heard" className="field" defaultValue="">
          <option value="" disabled>{t.choose}</option>
          {t.heardOptions.map((o) => <option key={o}>{o}</option>)}
        </select>
      </Field>
      <Field id={f("message")} label={t.messageOptional} wide>
        <textarea id={f("message")} name="message" className="field" />
      </Field>
      <Honeypot />
      <Footer status={status} label={t.sendTrial} t={t} message={message} privacyHref={privacyHref} />
    </form>
  );
}

/** A general enquiry. */
export function ContactForm({ t, privacyHref }: { t: F; privacyHref: string }) {
  const id = useId();
  const f = (n: string) => `${id}-${n}`;
  const labels = { parentName: t.parentName, phone: t.phone, email: t.email, message: t.message };
  const { status, onSubmit, message } = useSubmit(t, "contact", "Pi Education enquiry", labels);

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <Field id={f("parentName")} label={t.parentName} wide>
        <input id={f("parentName")} name="parentName" required autoComplete="name" className="field" />
      </Field>
      <Field id={f("phone")} label={t.phone}>
        <input id={f("phone")} name="phone" type="tel" autoComplete="tel" className="field" />
      </Field>
      <Field id={f("email")} label={t.email}>
        <input id={f("email")} name="email" type="email" autoComplete="email" className="field" />
      </Field>
      <p className="-mt-3 text-[0.8rem] text-ink-3 sm:col-span-2">{t.contactHint}</p>
      <Field id={f("message")} label={t.message} wide>
        <textarea id={f("message")} name="message" required className="field" />
      </Field>
      <Honeypot />
      <Footer status={status} label={t.send} t={t} message={message} privacyHref={privacyHref} />
    </form>
  );
}
