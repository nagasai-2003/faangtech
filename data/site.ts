// Business details, top strip, hero numbers, CEO and demo videos.
// The values live in content/*.json and are edited from the admin panel (faangtechlab.com/admin).
import settings from "@/content/settings.json";
import announcementJson from "@/content/announcement.json";
import heroJson from "@/content/hero.json";
import videos from "@/content/videos.json";
import sectionsJson from "@/content/sections.json";

const digits = (s: string) => (s || "").replace(/[^\d+]/g, "");
/** Defaults first, then whatever the admin saved (missing fields fall back to the default). */
const merge = <T,>(defaults: T, saved: unknown): T => ({ ...defaults, ...((saved ?? {}) as Partial<T>) });

export const site = {
  ...settings,
  description: settings.seo?.description ?? "",
  phoneHref: `tel:${digits(settings.phone)}`,
  whatsapp: (settings.whatsapp || "").replace(/\D/g, ""),
  social: merge({ linkedin: "", instagram: "", youtube: "" }, settings.social),
};

/** `link`: where the strip's link goes (a URL opens in a new tab); empty = the demo booking form. */
export type Announcement = { show: boolean; text: string; highlight?: string; cta?: string; link?: string };
export const announcement = merge<Announcement>({ show: false, text: "" }, announcementJson);

export type Stat = { value: number; prefix?: string; suffix?: string; decimals?: number; label: string };
export const hero = heroJson as typeof heroJson & { minLpa?: number };
const statsRaw = merge<{ sample?: boolean; boxes: Stat[] }>({ sample: false, boxes: [] }, heroJson.stats);
export const stats = { sample: statsRaw.sample, items: Array.isArray(statsRaw.boxes) ? statsRaw.boxes : [] };

export type VideoInfo = { title: string; src?: string; youtubeId?: string; poster?: string; vertical?: boolean; length?: string };
export const ceo = videos.ceo as { name: string; role: string; photo: string; quote: string; video: VideoInfo };
export const demoVideo = merge<VideoInfo & { poster: string; length: string }>({ title: "Demo class", poster: "", length: "" }, videos.demo);

/** Section headings and small texts. `{count}` is replaced with the number of items where used. */
export const sections = sectionsJson;
export const fill = (text: string, count: number) => (text || "").replaceAll("{count}", String(count));

export const wa = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
