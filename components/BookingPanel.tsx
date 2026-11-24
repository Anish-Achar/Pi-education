"use client";

import dynamic from "next/dynamic";

const CalEmbed = dynamic(() => import("@/components/CalEmbed"), {
  ssr: false,
  loading: () => <div className="grid min-h-[560px] place-items-center text-ink-3">…</div>,
});

export function BookingPanel({ calLink }: { calLink: string }) {
  return (
    <div className="min-h-[560px]">
      <CalEmbed calLink={calLink} />
    </div>
  );
}
