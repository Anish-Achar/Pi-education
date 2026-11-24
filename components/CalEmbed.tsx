"use client";

import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";

const NAMESPACE = "pi-trial";

/** The Cal.com booking calendar for the free trial class, in Pi Education's navy. */
export default function CalEmbed({ calLink }: { calLink: string }) {
  useEffect(() => {
    getCalApi({ namespace: NAMESPACE })
      .then((cal) => cal("ui", { theme: "light", layout: "month_view", cssVarsPerTheme: { light: { "cal-brand": "#13294b" }, dark: { "cal-brand": "#13294b" } } }))
      .catch(() => {});
  }, []);
  return (
    <Cal
      namespace={NAMESPACE}
      calLink={calLink}
      style={{ width: "100%", height: "100%", minHeight: 560, overflow: "auto" }}
      config={{ layout: "month_view", theme: "light" }}
    />
  );
}
