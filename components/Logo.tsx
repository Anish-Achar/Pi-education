import Image from "next/image";
import mark from "@/public/brand/logo-mark.png";
import markWhite from "@/public/brand/logo-mark-white.png";
import wordmark from "@/public/brand/logo-wordmark.png";
import wordmarkWhite from "@/public/brand/logo-wordmark-white.png";

/** Pi Education's logo laid out in a row: the π-and-cap mark, then the wordmark. */
export function Logo({ onDark = false, size = 40, compact = false }: { onDark?: boolean; size?: number; compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Image src={onDark ? markWhite : mark} alt={compact ? "Pi Education" : ""} height={size} style={{ width: "auto", height: size }} priority />
      <Image
        src={onDark ? wordmarkWhite : wordmark}
        alt="Pi Education"
        className={compact ? "max-[479px]:hidden" : undefined}
        height={Math.round(size * 0.42)}
        style={{ width: "auto", height: Math.round(size * 0.42) }}
        priority
      />
    </span>
  );
}
