"use client";

import Script from "next/script";
import { useEffect } from "react";
import { site } from "@/lib/site";
import { track, type TrackEvent } from "@/lib/analytics";

/**
 * Loads GTM (preferred) or GA4 only when an ID is configured, and turns any
 * element with data-track="event_name" into a dataLayer event on click.
 */
export default function Analytics() {
  const { gtmId, ga4Id } = site.analytics;

  // First-touch attribution, stored for the session and sent with enquiries.
  useEffect(() => {
    try {
      if (sessionStorage.getItem("gl_attribution")) return;
      const p = new URLSearchParams(window.location.search);
      const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"];
      const data: Record<string, string> = {};
      keys.forEach((k) => {
        const v = p.get(k);
        if (v) data[k] = v.slice(0, 200);
      });
      if (document.referrer && !document.referrer.startsWith(window.location.origin)) data.referrer = document.referrer.slice(0, 500);
      data.landingPage = window.location.pathname;
      sessionStorage.setItem("gl_attribution", JSON.stringify(data));
    } catch {
      /* storage unavailable - attribution is optional */
    }
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-track]");
      if (!el) return;
      track(el.dataset.track as TrackEvent, {
        label: el.dataset.trackLabel,
        link_url: el.getAttribute("href") ?? undefined,
        page_path: window.location.pathname,
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (gtmId) {
    return (
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
      </Script>
    );
  }
  if (ga4Id) {
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`} strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga4Id}');`}
        </Script>
      </>
    );
  }
  return null;
}
