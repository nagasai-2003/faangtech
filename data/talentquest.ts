// FAANG TalentQuest page: faangtechlab.com/talent-quest (the printed QR points here).
// The values live in content/talentquest.json and are edited from the admin panel (faangtechlab.com/admin).
import tqJson from "@/content/talentquest.json";

type Item = { title: string; text: string };
const list = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);
const strList = (v: unknown) => list<unknown>(v).map((x) => (typeof x === "string" ? x : String((x as { text?: string })?.text ?? ""))).filter(Boolean);

export const tq = {
  ...tqJson,
  registerUrl: tqJson.registerUrl ?? "",
  testUrl: tqJson.testUrl ?? "",
  resultsUrl: tqJson.resultsUrl ?? "",
  registrationCloses: tqJson.registrationCloses ?? "",
  examDate: tqJson.examDate ?? "",
  resultsDate: tqJson.resultsDate ?? "",
  fee: tqJson.fee ?? "",
  duration: tqJson.duration ?? "",
  topics: list<Item>(tqJson.topics),
  benefits: list<Item>(tqJson.benefits),
  tracks: list<{ title: string; icon?: string }>(tqJson.tracks),
  steps: list<Item>(tqJson.steps),
  rules: strList(tqJson.rules),
  terms: strList(tqJson.terms),
  faq: list<{ q: string; a: string }>(tqJson.faq).filter((f) => f.q && f.a),
};

/** "2026-12-14" → "14 Dec 2026"; empty → fallback. */
export function tqDate(iso: string, fallback = "To be announced") {
  if (!iso) return fallback;
  const d = new Date(iso.length === 10 ? `${iso}T00:00:00+05:30` : `${iso}+05:30`);
  if (Number.isNaN(d.getTime())) return iso;
  const withTime = iso.length > 10;
  return d.toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", ...(withTime ? { hour: "numeric", minute: "2-digit" } : {}), timeZone: "Asia/Kolkata" });
}
