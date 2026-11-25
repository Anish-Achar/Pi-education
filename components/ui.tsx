import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Rich } from "@/components/Rich";
import { Symbols } from "@/components/Symbols";
import { cn } from "@/lib/cn";

export function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

/** A clearly marked gap for content Pi Education still needs to send. */
export function Ph({ children, label }: { children?: ReactNode; label: string }) {
  return (
    <span className="ph" title="Placeholder: to be filled in">
      <span aria-hidden="true">✎</span>
      {children ?? label}
    </span>
  );
}

export function PhBlock({ label, className }: { label: string; className?: string }) {
  return <div className={cn("ph-block", className)}>✎ {label}</div>;
}

export function Btn({
  href,
  children,
  variant = "gold",
  small,
  arrow = true,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "gold" | "navy" | "line";
  small?: boolean;
  arrow?: boolean;
  className?: string;
}) {
  const cls = cn("btn", `btn-${variant}`, small && "btn-sm", className);
  const inner = (
    <>
      {children}
      {arrow ? <Arrow /> : null}
    </>
  );
  return href.startsWith("/") ? (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  ) : (
    <a href={href} className={cls}>
      {inner}
    </a>
  );
}

export function d(ms: number): CSSProperties {
  return { "--d": `${ms}ms` } as CSSProperties;
}

export function PageHead({ eyebrow, title, lede, children }: { eyebrow: string; title: string; lede?: string; children?: ReactNode }) {
  return (
    <section className="grid-bg relative overflow-hidden border-b border-line">
      <Symbols className="max-md:opacity-60" />
      <div className="wrap relative py-16 md:py-24">
        <p className="eyebrow rise">{eyebrow}</p>
        <h1 className="h-page rise mt-4 max-w-[20ch]" style={d(80)}>
          <Rich text={title} />
        </h1>
        {lede ? (
          <p className="lede rise mt-5 max-w-[56ch]" style={d(160)}>
            {lede}
          </p>
        ) : null}
        {children ? (
          <div className="rise mt-8" style={d(240)}>
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function SectionTitle({ eyebrow, title, lede }: { eyebrow?: string; title: string; lede?: string }) {
  return (
    <div className="max-w-[640px]">
      {eyebrow ? <p className="eyebrow reveal">{eyebrow}</p> : null}
      <h2 className="h-section reveal mt-3" style={d(60)}>
        <Rich text={title} delay={350} />
      </h2>
      {lede ? (
        <p className="lede reveal mt-4" style={d(120)}>
          {lede}
        </p>
      ) : null}
    </div>
  );
}
