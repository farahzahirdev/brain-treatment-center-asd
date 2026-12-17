"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";
import type { LandingContent } from "@/content/types";
import { mountAndBindGhlForm, unmountGhlEmbed } from "@/lib/ghlEmbed";

const FORM_MIN_HEIGHT = "900px";

export default function LeadForm({ form }: { form: NonNullable<LandingContent["form"]> }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const { id, name, height } = form;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const unbind = mountAndBindGhlForm(host, {
      id,
      name,
      height,
      iframeId: `inline-${id}`,
      minHeight: FORM_MIN_HEIGHT,
      borderRadius: "20px",
    });

    const iframe = host.querySelector("iframe");
    iframe?.setAttribute("data-cookie-consent", "true");
    iframe?.setAttribute("data-cookie-consent-provider", "auto");

    return () => {
      unbind();
      unmountGhlEmbed(host);
    };
  }, [id, name, height]);

  return (
    <>
      <div ref={hostRef} className="embed-host" style={{ minHeight: FORM_MIN_HEIGHT }} />
      <Script src="https://go.4tms.com/js/form_embed.js" strategy="afterInteractive" />
    </>
  );
}
