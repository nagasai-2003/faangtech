import type { ReactNode } from "react";
import { team, type Member, type TeamGroup } from "@/data/content";
import { Face, Reveal } from "@/components/ui/bits";
import { sections as S, fill } from "@/data/site";

const ORDER: TeamGroup[] = ["Leadership", "Trainers", "Operations & marketing", "AI research interns", "Campus ambassadors"];

// ───────────── small line icons (stroke = currentColor) ─────────────
const Icon = ({ children, className = "w-[18px] h-[18px]" }: { children: ReactNode; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    {children}
  </svg>
);
const I = {
  team: (c?: string) => (
    <Icon className={c}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20a6 6 0 0 1 12 0M16 4.6a3.2 3.2 0 0 1 0 6.3M18 14.3A6 6 0 0 1 21 20" />
    </Icon>
  ),
  cap: (c?: string) => (
    <Icon className={c}>
      <path d="m2 9 10-5 10 5-10 5-10-5Z" />
      <path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5M22 9v5" />
    </Icon>
  ),
  award: (c?: string) => (
    <Icon className={c}>
      <circle cx="12" cy="9" r="6" />
      <path d="m9.5 9 1.8 1.8L14.8 7.5M8.5 14.2 7 22l5-3 5 3-1.5-7.8" />
    </Icon>
  ),
  crown: (c?: string) => (
    <Icon className={c}>
      <path d="m3 7 4.5 4L12 5l4.5 6L21 7l-2 11H5L3 7Z" />
    </Icon>
  ),
  user: (c?: string) => (
    <Icon className={c}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </Icon>
  ),
  code: (c?: string) => (
    <Icon className={c}>
      <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />
    </Icon>
  ),
  chart: (c?: string) => (
    <Icon className={c}>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </Icon>
  ),
  megaphone: (c?: string) => (
    <Icon className={c}>
      <path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1ZM15 8.5a4 4 0 0 1 0 7M18 6a7.5 7.5 0 0 1 0 12" />
    </Icon>
  ),
  spark: (c?: string) => (
    <Icon className={c}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
    </Icon>
  ),
  briefcase: (c?: string) => (
    <Icon className={c}>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
    </Icon>
  ),
};

/** Pick a role icon from the role text, so new people get a sensible one automatically. */
function roleIcon(role: string, c?: string) {
  const r = role.toLowerCase();
  if (/founder/.test(r)) return I.crown(c);
  if (/trainer|developer|engineer|mentor/.test(r)) return I.code(c);
  if (/\bai\b|intern|research/.test(r)) return I.spark(c);
  if (/analyst|account/.test(r)) return I.chart(c);
  if (/marketing|ambassador/.test(r)) return I.megaphone(c);
  return I.user(c);
}

const BADGES = [
  { label: ["Industry", "Experts"], icon: I.cap },
  { label: ["Mentorship", "& Guidance"], icon: I.team },
  { label: ["Placement", "Focused"], icon: I.award },
];

/** Heading with the last word in brand blue and a hand-drawn yellow underline. */
function HighlightTitle({ text }: { text: string }) {
  const t = text.trim();
  const cut = t.lastIndexOf(" ");
  const head = cut > 0 ? t.slice(0, cut + 1) : "";
  const last = cut > 0 ? t.slice(cut + 1) : t;
  return (
    <h2 className="h2">
      {head}
      <span className="relative inline-block text-blue whitespace-nowrap">
        {last}
        <svg viewBox="0 0 200 14" preserveAspectRatio="none" className="absolute left-0 -bottom-[0.18em] w-[104%] h-[0.3em] text-yellow" aria-hidden>
          <path d="M3 10.5C55 3.5 130 2 197 6.5" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        </svg>
      </span>
    </h2>
  );
}

function BigCard({ m, i }: { m: Member; i: number }) {
  return (
    <Reveal delay={Math.min(i, 6) * 0.06} className="h-full">
      <article className="group h-full flex flex-col rounded-[18px] overflow-hidden bg-paper border border-line border-b-[4px] border-b-blue card-shadow transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_22px_40px_-22px_rgba(31,95,214,0.45)]">
        <Face name={m.name} photo={m.photo} className="aspect-[4/5]" textClass="text-6xl" />
        <div className="flex flex-col gap-3 px-[clamp(16px,1.8vw,24px)] pt-4 pb-5 flex-1">
          <b className="font-display text-[clamp(17px,1.45vw,21px)] font-extrabold leading-snug tracking-[-0.01em]">{m.name}</b>
          <span className="self-start inline-flex items-center gap-1.5 rounded-full bg-blue-50 text-blue font-semibold text-[14px] px-3 py-1">
            {roleIcon(m.role, "w-[17px] h-[17px]")}
            {m.role}
          </span>
          {m.note && (
            <span className="mt-auto flex items-start gap-2.5 border-t border-line pt-3 text-[14px] text-ink2 font-medium leading-snug">
              <span className="text-ink2 mt-px">{I.briefcase("w-[18px] h-[18px]")}</span>
              {m.note}
            </span>
          )}
        </div>
      </article>
    </Reveal>
  );
}

function SmallCard({ m, i }: { m: Member; i: number }) {
  return (
    <Reveal delay={Math.min(i, 6) * 0.05} className="h-full">
      <article className="h-full flex flex-col rounded-[14px] overflow-hidden bg-paper border border-line border-b-[3px] border-b-blue/70 transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow)]">
        <Face name={m.name} photo={m.photo} className="aspect-[4/5]" textClass="text-4xl" />
        <div className="px-3 pt-2.5 pb-3 grid gap-1.5">
          <b className="text-[14.5px] leading-snug">{m.name}</b>
          <span className="justify-self-start inline-flex items-center gap-1 rounded-full bg-blue-50 text-blue font-semibold text-[12px] px-2 py-0.5 leading-snug">
            {roleIcon(m.role, "w-[13px] h-[13px] flex-none")}
            <span className="line-clamp-2">{m.role}</span>
          </span>
          {m.note && <span className="text-[12.5px] text-muted leading-snug">{m.note}</span>}
        </div>
      </article>
    </Reveal>
  );
}

/** Our team: leadership and trainers as large cards, everyone else in compact grids grouped by role. */
export function Mentors() {
  const groups = ORDER.map((g) => ({ g, people: team.filter((m) => m.group === g) })).filter((x) => x.people.length);
  const featured = groups.filter((x) => x.g === "Leadership" || x.g === "Trainers").flatMap((x) => x.people);
  const rest = groups.filter((x) => x.g !== "Leadership" && x.g !== "Trainers");
  return (
    <section id="team" className="section">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center mb-[clamp(28px,4vw,48px)]">
          <div className="grid gap-3 justify-items-start">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 text-blue px-3.5 py-1.5 text-[13px] font-bold tracking-[0.06em] uppercase">
              {I.team("w-[17px] h-[17px]")}
              {S.team.eyebrow}
            </span>
            <HighlightTitle text={S.team.title} />
            <p className="lead">{fill(S.team.lead, team.length)}</p>
          </div>
          {/* Phones: three even columns, icon above label. sm+: one row, icon beside label, divided by lines. */}
          <ul className="grid grid-cols-3 sm:flex sm:flex-nowrap" aria-label="What our team brings">
            {BADGES.map((b, k) => (
              <li
                key={b.label.join(" ")}
                className={`flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left px-1.5 sm:pl-5 sm:pr-5 ${k ? "border-l border-line" : "sm:pl-0"}`}
              >
                <span className="flex-none w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-paper border border-line card-shadow text-blue grid place-items-center">{b.icon("w-6 h-6")}</span>
                <span className="text-[13px] sm:text-[14.5px] font-bold text-ink leading-tight">
                  {b.label[0]}
                  <br />
                  {b.label[1]}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-[clamp(14px,1.6vw,22px)] grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {featured.map((m, i) => (
            <BigCard key={m.name} m={m} i={i} />
          ))}
        </div>

        {rest.map(({ g, people }) => (
          <div key={g} className="mt-10">
            <h3 className="font-mono text-[12px] tracking-[0.12em] uppercase text-muted mb-3.5">{g}</h3>
            <div className="grid gap-3.5 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {people.map((m, i) => (
                <SmallCard key={m.name} m={m} i={i} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
