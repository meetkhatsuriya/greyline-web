/**
 * Lightweight event helper. Pushes to the GTM / gtag dataLayer only.
 * Nothing is sent anywhere unless a GTM or GA4 ID is configured.
 */
export type TrackEvent =
  | "generate_lead"
  | "audit_request"
  | "discovery_call_click"
  | "whatsapp_click"
  | "email_click"
  | "cta_click"
  | "portfolio_click";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: TrackEvent, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag === "function") {
    // GA4-only setup (no GTM): send as a native GA4 event.
    window.gtag("event", event, params);
  } else {
    window.dataLayer.push({ event, ...params });
  }
}
