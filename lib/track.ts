// One place to send marketing events to GA4 and Meta Pixel (whichever is configured).
type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

const META_STANDARD: Record<string, string> = {
  generate_lead: "Lead",
  contact_whatsapp: "Contact",
  contact_call: "Contact",
  view_video: "ViewContent",
};

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", event, params);
    const meta = META_STANDARD[event];
    if (meta) window.fbq?.("track", meta, params);
    else window.fbq?.("trackCustom", event, params);
  } catch {
    /* analytics must never break the page */
  }
}
